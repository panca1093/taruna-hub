package service

import (
	"context"
	"strings"
	"testing"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/tarunaeduka/bimbel-tryout/api/internal/model"
)

type rescoreBeforeParts func()

func (rescore rescoreBeforeParts) TraceQueryStart(ctx context.Context, _ *pgx.Conn, data pgx.TraceQueryStartData) context.Context {
	if strings.Contains(data.SQL, "FROM tryout_session_parts") && strings.Contains(data.SQL, "session_id = ANY") {
		rescore()
	}
	return ctx
}

func (rescoreBeforeParts) TraceQueryEnd(context.Context, *pgx.Conn, pgx.TraceQueryEndData) {}

func TestResultExportConcurrentRescore(t *testing.T) {
	h := newResultHarness(t)
	ctx := context.Background()
	q := h.question(t)
	tr := h.tryoutOf(t, nil, q)
	_, p := h.enrolledStudentOf(t, tr)
	sid := h.take(t, p, tr, map[uuid.UUID]string{q.ID: optID(t, q, "4")})
	in := asInput(q)
	in.Correct = []string{optID(t, q, "3")}
	cfg := h.pool.Config()
	var rescored bool
	cfg.ConnConfig.Tracer = rescoreBeforeParts(func() {
		if _, err := h.q.update(t, h.tenant(), q.ID, in); err != nil {
			t.Fatal(err)
		}
		rescored = true
	})
	db, err := pgxpool.NewWithConfig(ctx, cfg)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	h.rs.db = db
	book, err := h.rs.Export(ctx, h.scopeA(), h.staff(model.RoleAdmin), StaffResultFilter{})
	f := readWorkbook(t, book, err, 1)
	result, err := h.rt.Result(ctx, h.scopeA(), p, sid)
	if err != nil || !rescored || result.Score != 0 {
		t.Fatalf("rescore did not commit: %+v, %v", result, err)
	}
	rows, err := f.GetRows(f.GetSheetList()[1])
	if err != nil || len(rows) != 2 || len(rows[1]) < 7 || rows[1][5] != "100" || rows[1][6] != "100" {
		t.Fatalf("want pre-rescore total and part of 100, got %v (%v)", rows, err)
	}
}
