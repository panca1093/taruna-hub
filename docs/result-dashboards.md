# Result dashboards (P21)

Staff filter completed results. The owner decision of 2026-11-29 adds a synchronous Excel workbook
of every completed attempt for reporting alongside, not instead of, the browser-built PDFs
(see [RECONCILIATION](../requirement/RECONCILIATION.md) section 2). There is no exports table, job,
history or ready email. The old asynchronous export infrastructure was removed on 2026-11-21
(migration 000031); its old bucket files and dead River rows are not used by these downloads.

## Dashboards

- `GET /api/v1/admin/results` (tryouts): one row per student and tryout, only for students with at least one
  completed attempt. Filters `tryout_id`, `program_id`, `q` (case-insensitive name substring, `%` and `_` literal, at
  most 100 characters), `limit`, `offset`; `total` counts student rows. Each row has `attempts_completed`,
  `average_score`, `latest_score`, the student's current rank and participant count (D04: average of all attempts,
  ties share a rank and the next skips, the same numbers as the leaderboard and the student's own result page),
  `irt_warning` (true when any IRT-mode attempt of the student holds a question version answered by fewer than 30
  distinct students), the avatar and `last_completed_at`. Order: most recent activity, name, ids; with `tryout_id`, rank comes first (ranks of different tryouts are not comparable).
- `GET /api/v1/admin/results/students/{student_id}/tryouts/{tryout_id}`: the student's `ranking` on the tryout and
  every completed attempt, newest first, each with its score, `irt_warning` and per-subtest scores. A student or
  tryout outside the tenant, or a student without a completed attempt, is 404 ("Hasil siswa tidak ditemukan.").
- `GET /api/v1/admin/kecermatan-results`: one row per student and test with at least one completed
  attempt. Filters `test_id`, `program_id`, `q`, `limit`, `offset`; `total` counts student/test rows.
  Rows contain `attempts_completed`, `progress` (combined score and three composites), `last_completed_at`
  and `remaining_attempts` (unused credits now, not at completion time). No leaderboard.
  Server-side `sort` keys: `last_completed` (Terakhir selesai, default), `attempts` (Jumlah attempt),
  `nilai_gabungan`, `kecepatan`, `ketahanan`, `ketelitian`; `dir=asc|desc` (default `desc`). There is
  no sorting by attempts left and no client-side sorting. Tryout ordering is unchanged.

Admin and Operator only; every query is scoped to the tenant.

## Web lists and filters

Both results pages show Program then Tes in a wrapping toolbar. Test options are restricted to the
chosen program; changing program clears an incompatible test. Options load independently from results,
walking the test list in batches of 100 until its total is reached; failure has a separate retry.
Search is a debounced student-name filter. Changing filters, search or kecermatan sort resets page one
and clears PDF selection. Changing only page or page size preserves the selected row objects and count.

The shared Pagination component replaces rows using `limit=size, offset=(page-1)*size`: 20 by default,
50 or 100, localized start–end / total, Previous / Next disabled at bounds, hidden at zero total.
Page state is local, not in the URL. Size changes reset page one; shrinking totals clamp to the last
valid page. Pending requests show loading/skeleton content; superseded responses are ignored and
failures use each list's retry state.

This navigation also covers `/admin/kecermatan`, `/admin/orders`, `/admin/products`, `/admin/questions`,
`/admin/students`, `/admin/topups`, `/admin/tryouts`, `/admin/users`, `/student/orders`, the wallet
transaction list, `/catalog`, the orders revenue days table (`days_total`), and the question picker.
The picker retains selected question objects across pages and renders every selected question in
Terpilih, independent of the currently loaded page or search. Monitoring and website publication
history retain their existing polling/cursor behavior; aggregate tables and dashboard previews do not paginate.

## Excel workbooks

- `GET /api/v1/admin/results/export`: `program_id`, `tryout_id`, `q`.
- `GET /api/v1/admin/kecermatan-results/export`: `program_id`, `test_id`, `q`.
- Admin and Operator only, authenticated with the same bearer-token/refresh flow as the list client;
  student access is forbidden. Every query remains tenant-scoped.
- Membership is every completed attempt matching the active filters across all pages, not the current
  page or the PDF selection. Search follows the list's case-insensitive student-name substring rules,
  with `%` and `_` literal. The toolbar's “Semua hasil sesuai filter: N siswa” uses the list total
  (student/test rows); it is not an attempt count.
- Each workbook has an `Attempts` sheet plus one sheet per test. Tryout test sheets add per-subtest
  score columns; kecermatan test sheets add per-kolom benar/salah/kosong columns. No averages, rank,
  `nilai_akhir`, combined score or progress columns are exported. Counts/scores are numeric cells;
  student names are literal strings rather than formulas.
- Attempts are ordered by student name/id, test title/id and stored attempt number ascending, independent
  of the kecermatan list's sort. Timestamps are real Excel datetimes in fixed WIB (+07:00), including
  filename timestamps (`hasil-tryout-YYYYMMDD-HHMM.xlsx` / `hasil-kecermatan-YYYYMMDD-HHMM.xlsx`).
- Synchronous, `Cache-Control: no-store`, XLSX response; the web fetches a blob through the authenticated
  client and downloads using `Content-Disposition`. No export persistence, background job or email.
- Zero attempts: `404 export_empty` (“Tidak ada hasil untuk diekspor” in the web).
  More than 50000 attempts: `422 export_too_many_rows`, displaying the server message. Other failures
  show a generic export error. No empty/partial/error file is downloaded.

## PDFs are unchanged

Single-student PDFs remain on the detail pages; bulk PDFs use the same browser capture sheets,
one selected student/test row per sheet, capped at 30. Tryout bulk still uses the latest completed
attempt. Selected row objects survive page and page-size changes, so off-page students are not
silently omitted. Progress, failure/retry and the 30-student cap message are unchanged. Excel is an
additional report format, not a replacement for these PDFs.
