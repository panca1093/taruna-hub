package service

import (
	"context"
	"errors"
	"fmt"
	"sort"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/xuri/excelize/v2"

	"github.com/tarunaeduka/bimbel-tryout/api/internal/model"
	"github.com/tarunaeduka/bimbel-tryout/api/internal/repository"
)

var ErrExplanationsNotReleased = errors.New("explanations are not released yet")

const ResultExportMaxRows = 50000

var (
	ErrExportEmpty       = errors.New("no completed attempts to export")
	ErrExportTooManyRows = errors.New("too many attempts to export")
)

type ResultWorkbook struct {
	Data     []byte
	FileName string
}

type attemptSheet struct {
	Title  string
	Header []any
	Rows   [][]any
}

func checkedExportRows(n, cap int) error {
	if n == 0 {
		return ErrExportEmpty
	}
	if n > cap {
		return ErrExportTooManyRows
	}
	return nil
}

func exportSheetName(title string, used map[string]bool) string {
	base := strings.Map(func(r rune) rune {
		if strings.ContainsRune("[]:*?/\\", r) || r < 32 {
			return '_'
		}
		return r
	}, title)
	base = strings.Trim(base, " '")
	if base == "" {
		base = "Tes"
	}
	for n := 1; ; n++ {
		suffix := ""
		if n > 1 {
			suffix = fmt.Sprintf(" (%d)", n)
		}
		runes := []rune(base)
		name := strings.TrimRight(string(runes[:min(len(runes), 31-len(suffix))]), " '") + suffix
		if !used[strings.ToLower(name)] {
			used[strings.ToLower(name)] = true
			return name
		}
	}
}

func buildAttemptWorkbook(header []any, rows [][]any, sheets []attemptSheet) ([]byte, error) {
	f := excelize.NewFile()
	defer func() { _ = f.Close() }()
	if err := f.SetSheetName("Sheet1", "Attempts"); err != nil {
		return nil, err
	}
	format := "yyyy-mm-dd hh:mm:ss"
	style, err := f.NewStyle(&excelize.Style{CustomNumFmt: &format})
	if err != nil {
		return nil, err
	}
	used := map[string]bool{"attempts": true, "history": true}
	all := append([]attemptSheet{{Title: "Attempts", Header: header, Rows: rows}}, sheets...)
	for i, sheet := range all {
		name := "Attempts"
		if i > 0 {
			name = exportSheetName(sheet.Title, used)
			if _, err := f.NewSheet(name); err != nil {
				return nil, err
			}
		}
		stream, err := f.NewStreamWriter(name)
		if err != nil {
			return nil, err
		}
		if err := stream.SetRow("A1", sheet.Header); err != nil {
			return nil, err
		}
		for j, row := range sheet.Rows {
			cells := append([]any(nil), row...)
			for k, v := range cells {
				if at, ok := v.(time.Time); ok {
					local := at.In(wib)
					// Excel serials have no timezone; preserve the WIB wall clock rather than the UTC instant.
					wall := time.Date(local.Year(), local.Month(), local.Day(), local.Hour(), local.Minute(), local.Second(), local.Nanosecond(), time.UTC)
					cells[k] = excelize.Cell{StyleID: style, Value: wall}
				}
			}
			cell, err := excelize.CoordinatesToCellName(1, j+2)
			if err != nil {
				return nil, err
			}
			if err := stream.SetRow(cell, cells); err != nil {
				return nil, err
			}
		}
		if err := stream.Flush(); err != nil {
			return nil, err
		}
	}
	buf, err := f.WriteToBuffer()
	if err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

func (s *ResultService) Export(ctx context.Context, scope HostScope, principal model.Principal, f StaffResultFilter) (ResultWorkbook, error) {
	return s.export(ctx, scope, principal, f, ResultExportMaxRows)
}

func (s *ResultService) export(ctx context.Context, scope HostScope, principal model.Principal, f StaffResultFilter, cap int) (ResultWorkbook, error) {
	tenantID, err := staffTenant(scope, principal)
	if err != nil {
		return ResultWorkbook{}, err
	}
	if utf8.RuneCountInString(f.Search) > 100 {
		return ResultWorkbook{}, &InputError{Fields: map[string]string{"q": ReasonResultQuery}}
	}
	tx, err := s.db.BeginTx(ctx, pgx.TxOptions{IsoLevel: pgx.RepeatableRead, AccessMode: pgx.ReadOnly})
	if err != nil {
		return ResultWorkbook{}, runtimeError(err)
	}
	defer func() { _ = tx.Rollback(context.WithoutCancel(ctx)) }()
	rows, err := s.repo.ExportAttempts(ctx, tx, tenantID, repository.StaffResultFilter{TryoutID: f.TryoutID, ProgramID: f.ProgramID, Search: f.Search, Limit: cap + 1})
	if err != nil {
		return ResultWorkbook{}, runtimeError(err)
	}
	if err := checkedExportRows(len(rows), cap); err != nil {
		return ResultWorkbook{}, err
	}
	parts := map[uuid.UUID][]model.PartResult{}
	under := map[uuid.UUID]bool{}
	for start := 0; start < len(rows); start += 1000 {
		var ids, irt []uuid.UUID
		for _, a := range rows[start:min(start+1000, len(rows))] {
			ids = append(ids, a.SessionID)
			if a.ScoringMode == "irt" {
				irt = append(irt, a.SessionID)
			}
		}
		got, err := s.repo.SessionParts(ctx, tx, tenantID, ids)
		if err != nil {
			return ResultWorkbook{}, runtimeError(err)
		}
		for id, p := range got {
			parts[id] = p
		}
		if len(irt) > 0 {
			flags, err := s.repo.IRTUnderThreshold(ctx, tx, tenantID, irt, s.irtMin)
			if err != nil {
				return ResultWorkbook{}, runtimeError(err)
			}
			for id, flag := range flags {
				under[id] = flag
			}
		}
	}
	if err := tx.Commit(ctx); err != nil {
		return ResultWorkbook{}, runtimeError(err)
	}
	var table [][]any
	var sheets []attemptSheet
	byTest := map[uuid.UUID]int{}
	columns := map[uuid.UUID][]model.PartResult{}
	for _, a := range rows {
		if _, ok := byTest[a.TryoutID]; !ok {
			byTest[a.TryoutID] = len(sheets)
			sheets = append(sheets, attemptSheet{Title: a.TryoutTitle})
		}
		for _, p := range parts[a.SessionID] {
			found := false
			for _, old := range columns[a.TryoutID] {
				if old.SubtestID == p.SubtestID {
					found = true
					break
				}
			}
			if !found {
				columns[a.TryoutID] = append(columns[a.TryoutID], p)
			}
		}
	}
	for id, cols := range columns {
		sort.SliceStable(cols, func(i, j int) bool {
			if cols[i].Position != cols[j].Position {
				return cols[i].Position < cols[j].Position
			}
			return cols[i].SubtestID.String() < cols[j].SubtestID.String()
		})
		columns[id] = cols
	}
	for id, i := range byTest {
		sheets[i].Header = []any{"ID siswa", "Nama siswa", "ID sesi", "Percobaan ke", "Selesai pada (WIB)", "Skor total"}
		for _, p := range columns[id] {
			sheets[i].Header = append(sheets[i].Header, p.Name)
		}
	}
	for _, a := range rows {
		warning := "Tidak"
		if under[a.SessionID] {
			warning = "Ya"
		}
		table = append(table, []any{a.StudentID.String(), a.StudentName, a.TryoutID.String(), a.TryoutTitle, a.ProgramCode, a.SessionID.String(), a.AttemptNumber, a.Score, a.ScoringMode, a.ScoringVersion, a.Correct, a.Answered, a.Total, warning, a.CompletedAt})
		line := []any{a.StudentID.String(), a.StudentName, a.SessionID.String(), a.AttemptNumber, a.CompletedAt, a.Score}
		for _, col := range columns[a.TryoutID] {
			var value any
			for _, p := range parts[a.SessionID] {
				if p.SubtestID == col.SubtestID {
					value = percent(p.EarnedPoints, p.MaxPoints)
					break
				}
			}
			line = append(line, value)
		}
		i := byTest[a.TryoutID]
		sheets[i].Rows = append(sheets[i].Rows, line)
	}
	data, err := buildAttemptWorkbook([]any{"ID siswa", "Nama siswa", "ID tryout", "Tryout", "Program", "ID sesi", "Percobaan ke", "Skor total", "Mode skor", "Versi skor", "Benar", "Dijawab", "Jumlah soal", "Peringatan IRT", "Selesai pada (WIB)"}, table, sheets)
	return ResultWorkbook{Data: data, FileName: "hasil-tryout-" + s.now().In(wib).Format("20060102-1504") + ".xlsx"}, err
}

const (
	ReasonResultQuery = "result_query"

	// IRTMinStudents is the PRD's calibration floor: fewer distinct students than this on one question version
	// makes the result carry an IRT warning (D04).
	IRTMinStudents = 30

	defaultResultLimit = 50
	maxResultLimit     = 100
)

type ResultOption func(*ResultService)

func WithResultClock(now func() time.Time) ResultOption {
	return func(s *ResultService) { s.now = now }
}

// WithIRTThreshold lets a test calibrate with a handful of students instead of thirty.
func WithIRTThreshold(n int) ResultOption {
	return func(s *ResultService) { s.irtMin = n }
}

// ResultService reads what P16 persisted: current ranks, the controlled review and the staff result list. Ranking is
// computed from PostgreSQL on every call; nothing here stores a rank, so no rank can be stale.
type ResultService struct {
	db     *pgxpool.Pool
	rt     *RuntimeService
	repo   *repository.ResultRepository
	rtRepo *repository.RuntimeRepository
	now    func() time.Time
	irtMin int
}

func NewResultService(rt *RuntimeService, repo *repository.ResultRepository, rtRepo *repository.RuntimeRepository, opts ...ResultOption) *ResultService {
	s := &ResultService{db: rt.db, rt: rt, repo: repo, rtRepo: rtRepo, now: time.Now, irtMin: IRTMinStudents}
	for _, opt := range opts {
		opt(s)
	}
	return s
}

// ResultDetail is a completed attempt with the student's current rank on the tryout and the explanation release.
type ResultDetail struct {
	Result    model.Result
	Ranking   model.Ranking
	ReleaseAt *time.Time
	Released  bool
}

func released(at *time.Time, now time.Time) bool { return at == nil || !now.Before(*at) }

// Detail is the owner's result plus the live rank. The rank is the student's average over all completed attempts
// of this tryout, so every attempt of the same student shows the same rank.
func (s *ResultService) Detail(ctx context.Context, scope HostScope, principal model.Principal, sessionID uuid.UUID) (ResultDetail, error) {
	result, err := s.rt.Result(ctx, scope, principal, sessionID)
	if err != nil {
		return ResultDetail{}, err
	}
	rank, ok, err := s.repo.Ranking(ctx, s.db, result.TenantID, result.TryoutID, result.UserID)
	if err != nil {
		return ResultDetail{}, runtimeError(err)
	}
	if !ok {
		return ResultDetail{}, fmt.Errorf("result %s has no score total", sessionID)
	}
	at, err := s.repo.TryoutRelease(ctx, s.db, result.TenantID, result.TryoutID)
	if err != nil {
		return ResultDetail{}, runtimeError(err)
	}
	return ResultDetail{Result: result, Ranking: rank, ReleaseAt: at, Released: released(at, s.now())}, nil
}

// ReviewItem is one question of the review with the student's own answer.
type ReviewItem struct {
	Question model.ReviewQuestion
	Answer   []string
	Correct  bool
}

type ReviewSubtest struct {
	Part      model.PartResult
	Questions []ReviewItem
}

type Review struct {
	Result   model.Result
	Subtests []ReviewSubtest
}

// Review returns questions, the student's answers, keys and explanations of one completed attempt of their own.
// Before the tryout's release time it answers ErrExplanationsNotReleased and reads nothing but the release time,
// so a key or an explanation cannot leave by any path.
func (s *ResultService) Review(ctx context.Context, scope HostScope, principal model.Principal, sessionID uuid.UUID) (Review, error) {
	view, err := s.rt.Session(ctx, scope, principal, sessionID)
	if err != nil {
		return Review{}, err
	}
	if view.Result == nil {
		return Review{}, ErrNotCompleted
	}
	a := view.Attempt
	at, err := s.repo.TryoutRelease(ctx, s.db, a.TenantID, a.TryoutID)
	if err != nil {
		return Review{}, runtimeError(err)
	}
	if !released(at, s.now()) {
		return Review{}, ErrExplanationsNotReleased
	}
	questions, err := s.repo.ReviewQuestions(ctx, s.db, a.TenantID, a.ID)
	if err != nil {
		return Review{}, runtimeError(err)
	}
	for i := range questions {
		resolveAttempt(&questions[i].AttemptQuestion)
		questions[i].Explanation = resolveDoc(questions[i].Explanation)
	}
	saved, err := s.rtRepo.Answers(ctx, s.db, a.TenantID, a.ID, nil)
	if err != nil {
		return Review{}, runtimeError(err)
	}
	answers := make(map[uuid.UUID][]string, len(saved))
	for _, ans := range saved {
		answers[ans.QuestionID] = ans.Answer
	}
	out := Review{Result: *view.Result}
	bySubtest := make(map[uuid.UUID]int, len(view.Result.Parts))
	for _, p := range view.Result.Parts {
		bySubtest[p.SubtestID] = len(out.Subtests)
		out.Subtests = append(out.Subtests, ReviewSubtest{Part: p, Questions: []ReviewItem{}})
	}
	for _, q := range questions {
		given := answers[q.QuestionID]
		if given == nil {
			given = []string{}
		}
		_, _, correct := scoreQuestion(q.AttemptQuestion, given, a.Weights)
		i := bySubtest[q.SubtestID]
		out.Subtests[i].Questions = append(out.Subtests[i].Questions, ReviewItem{Question: q, Answer: given, Correct: correct})
	}
	return out, nil
}

func staffTenant(scope HostScope, principal model.Principal) (uuid.UUID, error) {
	tenantID, err := questionTenant(scope, principal)
	if err != nil {
		return uuid.Nil, err
	}
	if !isStaff(principal.Role) {
		return uuid.Nil, ErrRuntimeForbidden
	}
	return tenantID, nil
}

func checkedResultPage(limit, offset int, fields map[string]string) (int, int) {
	if limit == 0 {
		limit = defaultResultLimit
	}
	if limit < 1 || limit > maxResultLimit {
		fields["limit"] = ReasonResultQuery
	}
	if offset < 0 {
		fields["offset"] = ReasonResultQuery
	}
	return limit, offset
}

// Leaderboard is one page of a tryout's standings for Admin and Operator.
func (s *ResultService) Leaderboard(ctx context.Context, scope HostScope, principal model.Principal, tryoutID uuid.UUID, limit, offset int) ([]model.Standing, int, error) {
	tenantID, err := staffTenant(scope, principal)
	if err != nil {
		return nil, 0, err
	}
	fields := map[string]string{}
	limit, offset = checkedResultPage(limit, offset, fields)
	if len(fields) > 0 {
		return nil, 0, &InputError{Fields: fields}
	}
	if _, err := s.repo.TryoutRelease(ctx, s.db, tenantID, tryoutID); err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			return nil, 0, ErrTryoutNotFound
		}
		return nil, 0, runtimeError(err)
	}
	standings, total, err := s.repo.Leaderboard(ctx, s.db, tenantID, tryoutID, limit, offset)
	return standings, total, runtimeError(err)
}

type StaffResultFilter struct {
	TryoutID  *uuid.UUID
	ProgramID *uuid.UUID
	Search    string
	Limit     int
	Offset    int
}

// StaffStudentRow is one student on one tryout. IRTWarning is staff-only and never part of a student response.
type StaffStudentRow struct {
	model.StaffStudentResult
	Avatar     string
	IRTWarning bool
}

// StaffResults lists one row per student and tryout with at least one completed attempt, for Admin and Operator.
func (s *ResultService) StaffResults(ctx context.Context, scope HostScope, principal model.Principal, f StaffResultFilter) ([]StaffStudentRow, int, error) {
	tenantID, err := staffTenant(scope, principal)
	if err != nil {
		return nil, 0, err
	}
	fields := map[string]string{}
	f.Limit, f.Offset = checkedResultPage(f.Limit, f.Offset, fields)
	if utf8.RuneCountInString(f.Search) > 100 {
		fields["q"] = ReasonResultQuery
	}
	if len(fields) > 0 {
		return nil, 0, &InputError{Fields: fields}
	}
	rows, total, err := s.repo.StaffStudentResults(ctx, s.db, tenantID, repository.StaffResultFilter{
		TryoutID: f.TryoutID, ProgramID: f.ProgramID, Search: f.Search, Limit: f.Limit, Offset: f.Offset,
	})
	if err != nil {
		return nil, 0, runtimeError(err)
	}
	out := make([]StaffStudentRow, len(rows))
	if len(rows) == 0 {
		return out, total, nil
	}
	pairs := make([]repository.StudentTryout, len(rows))
	for i, r := range rows {
		pairs[i] = repository.StudentTryout{StudentID: r.StudentID, TryoutID: r.TryoutID}
	}
	attempts, err := s.repo.StaffAttempts(ctx, s.db, tenantID, pairs)
	if err != nil {
		return nil, 0, runtimeError(err)
	}
	under, err := s.irtFlags(ctx, tenantID, attempts)
	if err != nil {
		return nil, 0, err
	}
	for i, r := range rows {
		out[i] = StaffStudentRow{StaffStudentResult: r, Avatar: staffAvatarOf(r)}
		for _, a := range attempts[pairs[i]] {
			if under[a.SessionID] {
				out[i].IRTWarning = true
			}
		}
	}
	return out, total, nil
}

func staffAvatarOf(r model.StaffStudentResult) string {
	return avatarOf(model.User{ID: r.StudentID, AvatarKey: r.AvatarKey, Gender: r.Gender, BirthDate: r.BirthDate})
}

// irtFlags flags the IRT-mode attempts that hold a question version answered by too few distinct students.
func (s *ResultService) irtFlags(ctx context.Context, tenantID uuid.UUID, attempts map[repository.StudentTryout][]model.StaffAttempt) (map[uuid.UUID]bool, error) {
	var ids []uuid.UUID
	for _, list := range attempts {
		for _, a := range list {
			if a.ScoringMode == "irt" {
				ids = append(ids, a.SessionID)
			}
		}
	}
	if len(ids) == 0 {
		return map[uuid.UUID]bool{}, nil
	}
	under, err := s.repo.IRTUnderThreshold(ctx, s.db, tenantID, ids, s.irtMin)
	if err != nil {
		return nil, runtimeError(err)
	}
	return under, nil
}

// StaffStudentDetail is one student's standing and completed attempts on one tryout.
type StaffStudentDetail struct {
	Student  StaffStudentRow
	Ranking  model.Ranking
	Attempts []model.StaffAttempt
}

// StaffStudentResults is one student's completed attempts on one tryout, newest first. A student or tryout outside
// the tenant, or a student without a completed attempt, is not found.
func (s *ResultService) StaffStudentResults(ctx context.Context, scope HostScope, principal model.Principal, studentID, tryoutID uuid.UUID) (StaffStudentDetail, error) {
	tenantID, err := staffTenant(scope, principal)
	if err != nil {
		return StaffStudentDetail{}, err
	}
	rows, _, err := s.repo.StaffStudentResults(ctx, s.db, tenantID, repository.StaffResultFilter{TryoutID: &tryoutID, StudentID: &studentID, Limit: 1})
	if err != nil {
		return StaffStudentDetail{}, runtimeError(err)
	}
	if len(rows) == 0 {
		return StaffStudentDetail{}, ErrStudentResultNotFound
	}
	row := rows[0]
	pair := repository.StudentTryout{StudentID: studentID, TryoutID: tryoutID}
	byPair, err := s.repo.StaffAttempts(ctx, s.db, tenantID, []repository.StudentTryout{pair})
	if err != nil {
		return StaffStudentDetail{}, runtimeError(err)
	}
	attempts := byPair[pair]
	ids := make([]uuid.UUID, len(attempts))
	for i, a := range attempts {
		ids[i] = a.SessionID
	}
	parts, err := s.repo.SessionParts(ctx, s.db, tenantID, ids)
	if err != nil {
		return StaffStudentDetail{}, runtimeError(err)
	}
	under, err := s.irtFlags(ctx, tenantID, byPair)
	if err != nil {
		return StaffStudentDetail{}, err
	}
	detail := StaffStudentDetail{
		Student:  StaffStudentRow{StaffStudentResult: row, Avatar: staffAvatarOf(row)},
		Ranking:  model.Ranking{Rank: row.Rank, Participants: row.Participants, Average: row.Average, Attempts: row.AttemptsCounted},
		Attempts: attempts,
	}
	for i := range detail.Attempts {
		a := &detail.Attempts[i]
		a.IRTWarning = under[a.SessionID]
		for _, p := range parts[a.SessionID] {
			p.Score = percent(p.EarnedPoints, p.MaxPoints)
			a.Subtests = append(a.Subtests, p)
		}
	}
	return detail, nil
}
