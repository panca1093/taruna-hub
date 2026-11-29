package service

import (
	"context"
	"errors"
	"reflect"
	"sort"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/tarunaeduka/bimbel-tryout/api/internal/model"
)

func TestKecermatanSortAcrossPages(t *testing.T) {
	h := newKecHarness(t)
	tenant := h.t.q.a
	ctx := context.Background()
	first, second := h.testIn(t, tenant), h.testIn(t, tenant)
	a, ap := h.named(t, tenant, first, "Same", 6)
	h.grant(t, tenant, a, second, 1)
	_, bp := h.named(t, tenant, first, "Same", 2)
	_, cp := h.named(t, tenant, first, "Alpha", 1)
	for i := 0; i < 6; i++ {
		h.finish(t, tenant, ap, first, 10+i)
	}
	h.finish(t, tenant, ap, second, 25)
	h.finish(t, tenant, bp, first, 10)
	h.finish(t, tenant, bp, first, 40)
	h.finish(t, tenant, cp, first, 15)
	// Stored metrics differ from the attempt order, so page-local sorting cannot pass.
	if _, err := h.pool.Exec(ctx, `UPDATE kecermatan_results SET kecepatan = CASE WHEN attempt_number = 1 THEN 90 ELSE 30 END,
  ketahanan = CASE WHEN user_id = $2 THEN 60 ELSE 20 END, ketelitian = CASE WHEN test_id = $3 THEN 40 ELSE 80 END,
  nilai_akhir = CASE WHEN user_id = $2 THEN 10 ELSE 50 END,
  completed_at = $4 WHERE tenant_id = $1`, tenant.ID, a.ID, second.ID, h.clock.Now()); err != nil {
		t.Fatal(err)
	}
	base, total := h.staffRows(t, tenant, KecResultFilter{})
	if len(base) != 4 || total != 4 {
		t.Fatalf("pairs %d/%d", len(base), total)
	}
	for _, row := range base {
		detail, err := h.rt.StaffStudentResults(ctx, h.scope(tenant), h.t.principal(tenant, model.RoleAdmin), row.StudentID, row.TestID)
		if err != nil || !reflect.DeepEqual(row.Progress, detail.Progress) {
			t.Fatalf("progress mismatch: %v", err)
		}
		if row.StudentID == a.ID && row.TestID == first.ID && row.Progress.Kecepatan != 30 {
			t.Fatalf("window not five most recent: %+v", row.Progress)
		}
	}
	value := func(r KecStudentSummary, key string) float64 {
		switch key {
		case "attempts":
			return float64(r.AttemptsCompleted)
		case "last_completed":
			return float64(r.LastCompletedAt.Unix())
		case "kecepatan":
			return r.Progress.Kecepatan
		case "ketahanan":
			return r.Progress.Ketahanan
		case "ketelitian":
			return r.Progress.Ketelitian
		default:
			return r.Progress.NilaiGabungan
		}
	}
	for _, key := range []string{"last_completed", "attempts", "nilai_gabungan", "kecepatan", "ketahanan", "ketelitian"} {
		for _, dir := range []string{"asc", "desc"} {
			t.Run(key+"/"+dir, func(t *testing.T) {
				expected := append([]KecStudentSummary(nil), base...)
				sort.Slice(expected, func(i, j int) bool {
					a, b := expected[i], expected[j]
					av, bv := value(a, key), value(b, key)
					if av != bv {
						if dir == "asc" {
							return av < bv
						}
						return av > bv
					}
					if a.StudentName != b.StudentName {
						return a.StudentName < b.StudentName
					}
					if a.StudentID != b.StudentID {
						return a.StudentID.String() < b.StudentID.String()
					}
					return a.TestID.String() < b.TestID.String()
				})
				full, _ := h.staffRows(t, tenant, KecResultFilter{Sort: key, Dir: dir})
				one, n := h.staffRows(t, tenant, KecResultFilter{Sort: key, Dir: dir, Limit: 2})
				two, m := h.staffRows(t, tenant, KecResultFilter{Sort: key, Dir: dir, Limit: 2, Offset: 2})
				pages := append(one, two...)
				if n != 4 || m != 4 || !reflect.DeepEqual(pages, full) || !reflect.DeepEqual(full, expected) {
					t.Fatalf("incorrect global ordering for %s %s", key, dir)
				}
				empty, n := h.staffRows(t, tenant, KecResultFilter{Sort: key, Dir: dir, Limit: 2, Offset: 20})
				if len(empty) != 0 || n != 4 {
					t.Fatal("offset past end")
				}
				narrowed, n := h.staffRows(t, tenant, KecResultFilter{Sort: key, Dir: dir, TestID: &second.ID, ProgramID: &second.ProgramID, Search: "Same"})
				if len(narrowed) != 1 || n != 1 {
					t.Fatal("sort changed filter")
				}
			})
		}
	}
	for _, f := range []KecResultFilter{{Sort: "remaining_attempts"}, {Sort: "attempts DESC; DROP TABLE users"}, {Dir: "up"}} {
		_, _, err := h.rt.StaffResults(ctx, h.scope(tenant), h.t.principal(tenant, model.RoleAdmin), f)
		var input *InputError
		if !errors.As(err, &input) {
			t.Fatalf("invalid sorting: %v", err)
		}
	}
}

func TestKecermatanSortNilLastAndTies(t *testing.T) {
	small, big := uuid.MustParse("00000000-0000-0000-0000-000000000001"), uuid.MustParse("00000000-0000-0000-0000-000000000002")
	for _, key := range []string{"nilai_gabungan", "kecepatan", "ketahanan", "ketelitian"} {
		for _, dir := range []string{"asc", "desc"} {
			rows := []KecStudentSummary{{KecStudentRow: model.KecStudentRow{StudentName: "A"}}, {KecStudentRow: model.KecStudentRow{StudentName: "B", StudentID: big}, Progress: &KecProgress{}}, {KecStudentRow: model.KecStudentRow{StudentName: "B", StudentID: small, TestID: big}, Progress: &KecProgress{}}, {KecStudentRow: model.KecStudentRow{StudentName: "B", StudentID: small, TestID: small, LastCompletedAt: time.Now()}, Progress: &KecProgress{}}}
			sortKecProgress(rows, key, dir)
			if rows[3].Progress != nil || rows[0].TestID != small || rows[1].TestID != big || rows[2].StudentID != big {
				t.Fatalf("tie/nil ordering %s %s: %+v", key, dir, rows)
			}
		}
	}
}
