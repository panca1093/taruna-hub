package service

import (
	"bytes"
	"context"
	"errors"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/xuri/excelize/v2"

	"github.com/tarunaeduka/bimbel-tryout/api/internal/model"
)

func readWorkbook(t *testing.T, book ResultWorkbook, err error, count int) *excelize.File {
	t.Helper()
	if err != nil {
		t.Fatal(err)
	}
	f, err := excelize.OpenReader(bytes.NewReader(book.Data))
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = f.Close() })
	rows, err := f.GetRows("Attempts")
	if err != nil || len(rows) != count+1 {
		t.Fatalf("rows = %d, want %d: %v", len(rows), count+1, err)
	}
	seen := map[string]bool{}
	for _, row := range rows[1:] {
		if seen[row[5]] {
			t.Fatalf("duplicate session %s", row[5])
		}
		seen[row[5]] = true
	}
	for _, sheet := range f.GetSheetList() {
		lines, err := f.GetRows(sheet)
		if err != nil {
			t.Fatal(err)
		}
		for _, h := range lines[0] {
			for _, bad := range []string{"average", "rata-rata", "progress", "rank", "peringkat", "participants", "peserta", "nilai_akhir", "nilai gabungan", "combined"} {
				if strings.Contains(strings.ToLower(h), bad) {
					t.Fatalf("forbidden header %q", h)
				}
			}
		}
	}
	return f
}

func TestResultExportEveryAttempt(t *testing.T) {
	h := newResultHarness(t)
	ctx := context.Background()
	q := h.question(t)
	tr := h.tryoutOf(t, nil, q)
	a, p := h.enrolledStudentOf(t, tr)
	_, b := h.enrolledStudentOf(t, tr)
	ids := []uuid.UUID{h.take(t, p, tr, nil), h.take(t, p, tr, map[uuid.UUID]string{q.ID: optID(t, q, "4")}), h.take(t, p, tr, nil), h.take(t, b, tr, nil)}
	if _, err := h.rt.Start(ctx, h.scopeA(), p, tr.ID); err != nil {
		t.Fatal(err)
	}
	if _, err := h.pool.Exec(ctx, `UPDATE tryout_results SET attempt_number = 8 WHERE session_id = $1`, ids[2]); err != nil {
		t.Fatal(err)
	}
	if _, err := h.pool.Exec(ctx, `UPDATE users SET name = '=1+1' WHERE id = $1`, a.ID); err != nil {
		t.Fatal(err)
	}
	book, err := h.rs.Export(ctx, h.scopeA(), h.staff(model.RoleOperator), StaffResultFilter{})
	f := readWorkbook(t, book, err, 4)
	rows, _ := f.GetRows("Attempts")
	for _, id := range ids {
		detail, err := h.rs.StaffStudentResults(ctx, h.scopeA(), h.staff(model.RoleAdmin), a.ID, tr.ID)
		if err != nil {
			t.Fatal(err)
		}
		for _, at := range detail.Attempts {
			if at.SessionID == id {
				found := false
				for _, row := range rows[1:] {
					if row[5] == id.String() {
						found = true
						score, _ := strconv.ParseFloat(row[7], 64)
						if score != at.Score {
							t.Fatalf("score %v != %v", score, at.Score)
						}
					}
				}
				if !found {
					t.Fatal("missing attempt")
				}
			}
		}
	}
	sheets := f.GetSheetList()
	sub, _ := f.GetRows(sheets[1])
	if sub[0][6] != "Subtes" || len(sub) != 5 {
		t.Fatalf("subtests %v", sub)
	}
	for _, row := range sub[1:] {
		total, _ := strconv.ParseFloat(row[5], 64)
		score, _ := strconv.ParseFloat(row[6], 64)
		if score != total {
			t.Fatalf("subtest score %v != %v", score, total)
		}
	}
	if _, err := h.rs.export(ctx, h.scopeA(), h.staff(model.RoleAdmin), StaffResultFilter{}, 3); !errors.Is(err, ErrExportTooManyRows) {
		t.Fatalf("cap: %v", err)
	}
	for _, row := range rows[1:] {
		if row[5] == ids[2].String() && row[6] != "8" {
			t.Fatalf("attempt gap lost: %v", row)
		}
	}
	for _, filter := range []StaffResultFilter{{TryoutID: &tr.ID, ProgramID: &tr.ProgramID}, {Search: "=1+1"}} {
		book, err := h.rs.Export(ctx, h.scopeA(), h.staff(model.RoleAdmin), filter)
		n := 4
		if filter.Search != "" {
			n = 3
		}
		readWorkbook(t, book, err, n)
	}
	foreign := uuid.New()
	for _, filter := range []StaffResultFilter{{TryoutID: &foreign}, {ProgramID: &foreign}, {Search: "no match"}} {
		book, err := h.rs.Export(ctx, h.scopeA(), h.staff(model.RoleAdmin), filter)
		if !errors.Is(err, ErrExportEmpty) || len(book.Data) != 0 {
			t.Fatalf("empty: %v", err)
		}
	}
	if _, err := h.rs.Export(ctx, h.scopeA(), p, StaffResultFilter{}); !errors.Is(err, ErrRuntimeForbidden) {
		t.Fatalf("student: %v", err)
	}
	if _, err := h.rs.Export(ctx, h.scope(h.q.b), h.principal(h.q.b, model.RoleAdmin), StaffResultFilter{}); !errors.Is(err, ErrExportEmpty) {
		t.Fatalf("tenant: %v", err)
	}
}

func TestKecermatanExportEveryAttempt(t *testing.T) {
	h := newKecHarness(t)
	tenant := h.t.q.a
	test := h.testIn(t, tenant)
	ctx := context.Background()
	_, a := h.named(t, tenant, test, "=1+1", 4)
	_, b := h.named(t, tenant, test, "+SUM(A1)", 1)
	ids := []uuid.UUID{h.finish(t, tenant, a, test, 10), h.finish(t, tenant, a, test, 20), h.finish(t, tenant, a, test, 30), h.finish(t, tenant, b, test, 40)}
	h.start(t, tenant, a, test)
	staff := h.t.principal(tenant, model.RoleOperator)
	book, err := h.rt.Export(ctx, h.scope(tenant), staff, KecResultFilter{})
	f := readWorkbook(t, book, err, 4)
	rows, _ := f.GetRows("Attempts")
	sub, _ := f.GetRows(f.GetSheetList()[1])
	if sub[0][5] != "Kolom 1 Benar" || sub[0][6] != "Kolom 1 Salah" || sub[0][7] != "Kolom 1 Kosong" {
		t.Fatal(sub[0])
	}
	for _, id := range ids {
		detail, err := h.rt.StaffResult(ctx, h.scope(tenant), staff, id)
		if err != nil {
			t.Fatal(err)
		}
		found := false
		for _, row := range rows[1:] {
			if row[5] == id.String() {
				for i, want := range []float64{detail.Result.Kecepatan, detail.Result.Ketahanan, detail.Result.Ketelitian} {
					got, err := strconv.ParseFloat(row[7+i], 64)
					if err != nil || got != want {
						t.Fatalf("stored metric %v != %v", got, want)
					}
				}
			}
		}
		for _, row := range sub[1:] {
			if row[2] == id.String() {
				found = true
				for i, k := range detail.Kolom {
					for j, v := range []int{intOf(k.Benar), intOf(k.Salah), intOf(k.Kosong)} {
						if row[5+i*3+j] != strconv.Itoa(v) {
							t.Fatalf("kolom %v", row)
						}
					}
				}
			}
		}
		if !found {
			t.Fatal("missing kolom")
		}
	}
	for i, row := range rows[1:] {
		cell, _ := excelize.CoordinatesToCellName(2, i+2)
		formula, _ := f.GetCellFormula("Attempts", cell)
		if formula != "" || (row[1] != "=1+1" && row[1] != "+SUM(A1)") {
			t.Fatalf("formula %q name %q", formula, row[1])
		}
	}
	if _, err := h.rt.export(ctx, h.scope(tenant), staff, KecResultFilter{}, 3); !errors.Is(err, ErrExportTooManyRows) {
		t.Fatalf("cap: %v", err)
	}
	for _, filter := range []KecResultFilter{{TestID: &test.ID, ProgramID: &test.ProgramID}, {Search: "=1+1"}} {
		n := 4
		if filter.Search != "" {
			n = 3
		}
		book, err := h.rt.Export(ctx, h.scope(tenant), staff, filter)
		readWorkbook(t, book, err, n)
	}
	foreign := uuid.New()
	for _, filter := range []KecResultFilter{{TestID: &foreign}, {ProgramID: &foreign}, {Search: "none"}} {
		book, err := h.rt.Export(ctx, h.scope(tenant), staff, filter)
		if !errors.Is(err, ErrExportEmpty) || len(book.Data) > 0 {
			t.Fatalf("empty: %v", err)
		}
	}
	if _, err := h.rt.Export(ctx, h.scope(h.t.q.b), h.t.principal(h.t.q.b, model.RoleAdmin), KecResultFilter{}); !errors.Is(err, ErrExportEmpty) {
		t.Fatalf("tenant: %v", err)
	}
}

func TestKecermatanExportTestSheetCollisionsAndFilters(t *testing.T) {
	h := newKecHarness(t)
	tenant := h.t.q.a
	first, second := h.testIn(t, tenant), h.testIn(t, tenant)
	_, a := h.named(t, tenant, first, "Alpha", 1)
	_, b := h.named(t, tenant, second, "Bravo", 1)
	h.finish(t, tenant, a, first, 10)
	h.finish(t, tenant, b, second, 20)
	ctx := context.Background()
	title := strings.Repeat("Same title ", 4)
	if _, err := h.pool.Exec(ctx, `UPDATE kecermatan_tests SET title = $2 WHERE id = ANY($1)`, []uuid.UUID{first.ID, second.ID}, title); err != nil {
		t.Fatal(err)
	}
	staff := h.t.principal(tenant, model.RoleAdmin)
	book, err := h.rt.Export(ctx, h.scope(tenant), staff, KecResultFilter{})
	f := readWorkbook(t, book, err, 2)
	names := f.GetSheetList()
	if len(names) != 3 || names[1] != title[:31] || names[2] != strings.TrimRight(title[:27], " ")+" (2)" {
		t.Fatal(names)
	}
	for _, filter := range []KecResultFilter{{TestID: &first.ID}, {Search: "brAV"}, {TestID: &second.ID, ProgramID: &second.ProgramID, Search: "Bravo"}} {
		book, err := h.rt.Export(ctx, h.scope(tenant), staff, filter)
		readWorkbook(t, book, err, 1)
		rows, total, err := h.rt.StaffResults(ctx, h.scope(tenant), staff, filter)
		if err != nil || len(rows) != 1 || total != 1 {
			t.Fatalf("list/export membership: %v", err)
		}
	}
	foreign := h.testIn(t, h.t.q.b)
	_, other := h.named(t, h.t.q.b, foreign, "Other tenant", 1)
	h.finish(t, h.t.q.b, other, foreign, 25)
	book, err = h.rt.Export(ctx, h.scope(tenant), staff, KecResultFilter{})
	readWorkbook(t, book, err, 2)
	if _, err := h.rt.Export(ctx, h.scope(tenant), staff, KecResultFilter{TestID: &foreign.ID}); !errors.Is(err, ErrExportEmpty) {
		t.Fatalf("foreign test: %v", err)
	}
}

func TestExportWorkbookStringsDatesAndSheetNames(t *testing.T) {
	title := strings.Repeat("a", 40)
	at := time.Date(2026, 1, 2, 20, 4, 5, 0, time.UTC)
	data, err := buildAttemptWorkbook([]any{"Nama siswa", "Tes", "Selesai pada (WIB)", "Skor"}, [][]any{{"=1+1", "+SUM(A1)", at, 12.5}}, []attemptSheet{{Title: title, Header: []any{"ID"}}, {Title: title + "b", Header: []any{"ID"}}, {Title: "ATTEMPTS", Header: []any{"ID"}}, {Title: "[]:*?/\\", Header: []any{"ID"}}})
	if err != nil {
		t.Fatal(err)
	}
	f, err := excelize.OpenReader(bytes.NewReader(data))
	if err != nil {
		t.Fatal(err)
	}
	defer f.Close()
	names := f.GetSheetList()
	if names[1] != strings.Repeat("a", 31) || names[2] != strings.Repeat("a", 27)+" (2)" || names[3] != "ATTEMPTS (2)" {
		t.Fatal(names)
	}
	for cell, want := range map[string]string{"A2": "=1+1", "B2": "+SUM(A1)", "C2": "2026-01-03 03:04:05", "D2": "12.5"} {
		got, err := f.GetCellValue("Attempts", cell)
		if err != nil || got != want {
			t.Fatalf("%s = %q want %q: %v", cell, got, want, err)
		}
		formula, _ := f.GetCellFormula("Attempts", cell)
		if formula != "" {
			t.Fatal(formula)
		}
	}
	raw, err := f.GetCellValue("Attempts", "C2", excelize.Options{RawCellValue: true})
	if _, parse := strconv.ParseFloat(raw, 64); err != nil || parse != nil {
		t.Fatalf("date not numeric: %q %v", raw, err)
	}
}
