package handler

import (
	"bytes"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/xuri/excelize/v2"
)

func checkExportHTTP(t *testing.T, call func(string, string) *httptest.ResponseRecorder, path, student, operator, admin string) {
	t.Helper()
	for token, status := range map[string]int{"": 401, student: 403, operator: 200, admin: 200} {
		rec := call(path, token)
		if rec.Code != status {
			t.Fatalf("status %d want %d: %s", rec.Code, status, rec.Body.String())
		}
		if status == 200 {
			if rec.Header().Get("Content-Type") != "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || !strings.Contains(rec.Header().Get("Content-Disposition"), `.xlsx"`) || !strings.Contains(rec.Header().Get("Cache-Control"), "no-store") {
				t.Fatal(rec.Header())
			}
			f, err := excelize.OpenReader(bytes.NewReader(rec.Body.Bytes()))
			if err != nil {
				t.Fatal(err)
			}
			rows, err := f.GetRows("Attempts")
			f.Close()
			if err != nil || len(rows) != 2 {
				t.Fatalf("rows %v: %v", rows, err)
			}
		}
	}
	for _, query := range []string{"?q=nothing-matches", "?program_id=" + uuid.NewString()} {
		rec := call(path+query, admin)
		if rec.Code != 404 || !strings.Contains(rec.Body.String(), "export_empty") {
			t.Fatalf("empty: %d %s", rec.Code, rec.Body.String())
		}
	}
	for _, query := range []string{"?program_id=nope", "?q=" + strings.Repeat("x", 101)} {
		rec := call(path+query, admin)
		if rec.Code != 422 {
			t.Fatalf("validation: %d %s", rec.Code, rec.Body.String())
		}
	}
}

func TestTryoutExportHTTP(t *testing.T) {
	f := newRuntimeHTTPFixture(t)
	f.enroll(t, f.studentA)
	f.completeAttempt(t, f.tokenA)
	path := "/api/v1/admin/results/export"
	call := func(path, token string) *httptest.ResponseRecorder { return f.call(http.MethodGet, path, nil, token) }
	checkExportHTTP(t, call, path, f.tokenA, f.tokenOperatorA, f.tokenAdminA)
	rec := sendTryoutJSON(f.e, http.MethodGet, f.hostB, path+"?tryout_id="+f.tryout.ID.String(), nil, f.tokenAdmB)
	if rec.Code != 404 || !strings.Contains(rec.Body.String(), "export_empty") {
		t.Fatalf("foreign ID: %d %s", rec.Code, rec.Body.String())
	}
	rec = call(path+"?tryout_id="+f.tryout.ID.String()+"&program_id="+f.tryout.ProgramID.String(), f.tokenOperatorA)
	if rec.Code != 200 {
		t.Fatal(rec.Body.String())
	}
}

func TestKecermatanExportHTTP(t *testing.T) {
	f := newKecHTTPFixture(t)
	f.credit(t, f.studentA, 1)
	view := decodeInto[kecSessionResponse](t, f.call(http.MethodPost, f.testPath("/sessions"), nil, f.tokenA))
	f.clock.Advance(30 * time.Minute)
	done := f.call(http.MethodGet, kecSessionPath(view.ID, ""), nil, f.tokenA)
	if done.Code != 200 {
		t.Fatal(done.Body.String())
	}
	path := "/api/v1/admin/kecermatan-results/export"
	call := func(path, token string) *httptest.ResponseRecorder { return f.call(http.MethodGet, path, nil, token) }
	checkExportHTTP(t, call, path, f.tokenA, f.tokenOperatorA, f.tokenAdminA)
	rec := sendTryoutJSON(f.e, http.MethodGet, f.hostB, path+"?test_id="+f.test.ID.String(), nil, f.tokenAdmB)
	if rec.Code != 404 || !strings.Contains(rec.Body.String(), "export_empty") {
		t.Fatalf("foreign ID: %d %s", rec.Code, rec.Body.String())
	}
	rec = call(path+"?test_id="+f.test.ID.String()+"&program_id="+f.test.ProgramID.String(), f.tokenOperatorA)
	if rec.Code != 200 {
		t.Fatal(rec.Body.String())
	}
}
