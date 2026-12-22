package handler

import (
	"net/http"
	"strings"
	"testing"
)

func TestKecermatanSortHTTP(t *testing.T) {
	f := newKecHTTPFixture(t)
	for _, query := range []string{"sort=remaining_attempts", "sort=kecepatan%20desc", "dir=up"} {
		rec := f.call(http.MethodGet, "/api/v1/admin/kecermatan-results?"+query, nil, f.tokenAdminA)
		if rec.Code != 422 || !strings.Contains(rec.Body.String(), "validation_failed") {
			t.Fatalf("%s: %d %s", query, rec.Code, rec.Body.String())
		}
	}
	for _, key := range []string{"last_completed", "attempts", "nilai_gabungan", "kecepatan", "ketahanan", "ketelitian"} {
		for _, dir := range []string{"asc", "desc"} {
			rec := f.call(http.MethodGet, "/api/v1/admin/kecermatan-results?sort="+key+"&dir="+dir, nil, f.tokenOperatorA)
			if rec.Code != 200 {
				t.Fatalf("%s/%s: %d %s", key, dir, rec.Code, rec.Body.String())
			}
		}
	}
}
