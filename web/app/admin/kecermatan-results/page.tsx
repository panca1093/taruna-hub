"use client";

import { useEffect, useState } from "react";
import { Pagination } from "@/components/pagination";
import { usePagination } from "@/lib/use-pagination";
import { ResultFilters, ResultExcelExport, useResultOptions } from "@/components/admin/result-controls";
import { SelectInput } from "@/components/ui/form";
import { useResultControlsT } from "@/lib/i18n/dict/result-controls";
import { useRouter } from "next/navigation";
import { Button, toast } from "@heroui/react";
import { BarChart3, CloudOff, Download } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useBulkSheetPdf } from "@/components/capture-stage";
import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { GradientAvatar } from "@/components/gradient-avatar";
import { Icon } from "@/components/icon";
import { KecermatanResultCaptureSheet } from "@/components/kecermatan-result-capture-sheet";
import { SearchField } from "@/components/filter-menu";
import { api, type KecermatanStaffStudentRow, type KecermatanResultFilters } from "@/lib/api/client";
import { useKecermatanResultsT } from "@/lib/i18n/dict/results";

const MAX_SELECTED = 30;
const SEARCH_DEBOUNCE_MS = 300;

const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(
    new Date(iso),
  );

const rowKey = (r: KecermatanStaffStudentRow) => `${r.student_id}:${r.test_id}`;

export default function KecermatanResultsPage() {
  const t = useKecermatanResultsT();
  const controlsT = useResultControlsT();
  const [sort, setSort] = useState<NonNullable<KecermatanResultFilters["sort"]>>("last_completed");
  const [dir, setDir] = useState<NonNullable<KecermatanResultFilters["dir"]>>("desc");
  const router = useRouter();
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [selectedRows, setSelectedRows] = useState<Record<string, KecermatanStaffStudentRow>>({});
  const bulk = useBulkSheetPdf();
  const options = useResultOptions("kecermatan");
  const [testFilter, setTestFilter] = useState("all");
  const [programFilter, setProgramFilter] = useState("all");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState<KecermatanStaffStudentRow[] | null>(null);
  const [total, setTotal] = useState(0);
  const [loadFailed, setLoadFailed] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);
  const pagination = usePagination([testFilter, programFilter, search, sort, dir], reloadKey);

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = searchInput.trim();
      if (next === search) return;
      setRows(null);
      setSelected(new Set());
      setSelectedRows({});
      setLoadFailed(false);
      setSearch(next);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, search]);

  const filters = {
    test_id: testFilter === "all" ? undefined : testFilter,
    program_id: programFilter === "all" ? undefined : programFilter,
    q: search || undefined,
  };

  useEffect(() => {
    let cancelled = false;

    api.kecermatanResults
      .list({
        test_id: testFilter === "all" ? undefined : testFilter,
        program_id: programFilter === "all" ? undefined : programFilter,
        q: search || undefined,
        sort,
        dir,
        limit: pagination.size,
        offset: pagination.offset,
      })
      .then((page) => {
        if (cancelled) return;
        if (!pagination.acceptTotal(page.total)) return;
        setLoadFailed(false);
        setRows(page.results);
        setTotal(page.total);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testFilter, programFilter, search, sort, dir, reloadKey, pagination.page, pagination.size]);

  const working = bulk.status === "working";

  const downloadPdf = async () => {
    const chosen = Object.values(selectedRows).filter((r) => selected.has(rowKey(r)));
    if (chosen.length === 0) return;
    const saved = await bulk.run(
      chosen,
      async (row) => <KecermatanResultCaptureSheet detail={await api.kecermatanResults.student(row.student_id, row.test_id)} />,
      `hasil-kecermatan-${chosen.length}-siswa-${new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" })}.pdf`,
    );
    if (saved) toast.success(t.bulkDone(chosen.length));
  };

  const changeTest = (next: string) => {
    if (next === testFilter) return;
    setRows(null);
    setSelected(new Set());
    setSelectedRows({});
    setLoadFailed(false);
    setTestFilter(next);
  };
  const changeProgram = (next: string) => {
    if (next === programFilter) return;
    setRows(null);
    setSelected(new Set());
    setSelectedRows({});
    setLoadFailed(false);
    setProgramFilter(next);
    if (testFilter !== "all" && next !== "all" && !options.tests.some((test) => test.id === testFilter && test.program_id === next)) setTestFilter("all");
  };
  const selectRows = (keys: Set<string>) => {
    setSelected(keys);
    setSelectedRows((prev) => Object.fromEntries([
      ...Object.entries(prev).filter(([key]) => keys.has(key)),
      ...(rows ?? []).filter((row) => keys.has(rowKey(row))).map((row) => [rowKey(row), row] as const),
    ]));
  };
  const filtering = search !== "" || testFilter !== "all" || programFilter !== "all";

  const columns: Column<KecermatanStaffStudentRow>[] = [
    {
      key: "student",
      header: t.colStudent,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <GradientAvatar user={{ name: r.student_name, avatar: r.student_avatar }} size="sm" />
          <span className="font-medium text-foreground">{r.student_name}</span>
        </div>
      ),
    },
    { key: "test", header: t.colTest, render: (r) => r.test_title },
    { key: "attempts", header: t.colAttempts, render: (r) => <span className="font-mono text-label">{r.attempts_completed}</span> },
    { key: "combined", header: t.colCombined, render: (r) => <span className="font-mono font-semibold text-foreground">{r.progress.nilai_gabungan}</span> },
    { key: "speed", header: t.colSpeed, render: (r) => <span className="font-mono text-label">{r.progress.kecepatan}</span> },
    { key: "stamina", header: t.colStamina, render: (r) => <span className="font-mono text-label">{r.progress.ketahanan}</span> },
    { key: "accuracy", header: t.colAccuracy, render: (r) => <span className="font-mono text-label">{r.progress.ketelitian}</span> },
    { key: "quota", header: t.colQuota, render: (r) => <span className="font-mono text-label">{r.remaining_attempts}</span> },
    { key: "lastCompleted", header: t.colLastCompleted, render: (r) => formatDateTime(r.last_completed_at) },
  ];

  const body = loadFailed ? (
    <EmptyState
      icon={CloudOff}
      title={t.loadErrorTitle}
      description={t.loadErrorDescription}
      action={
        <Button
          variant="primary"
          size="sm"
          onPress={() => {
            setLoadFailed(false);
            setRows(null);
            setReloadKey((key) => key + 1);
          }}
        >
          {t.retry}
        </Button>
      }
    />
  ) : rows === null || pagination.loading ? (
    <p className="py-14 text-center text-caption text-muted">{t.loading}</p>
  ) : rows.length === 0 ? (
    <EmptyState icon={BarChart3} title={filtering ? t.noMatchTitle : t.emptyTitle} description={filtering ? t.noMatchDescription : t.emptyDescription} />
  ) : (
    <>
      {bulk.status === "error" && (
        <div role="alert" className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-tile border border-danger bg-danger-soft px-4 py-3 text-caption text-danger">
          <span>
            <strong className="font-medium">{t.bulkFailedTitle}.</strong> {t.bulkFailed(bulk.done, bulk.total)}
          </span>
          <Button variant="secondary" size="sm" onPress={() => void downloadPdf()}>
            {t.bulkRetry}
          </Button>
        </div>
      )}
      {selected.size >= MAX_SELECTED && <p className="mb-3 text-label text-muted">{t.bulkCap(MAX_SELECTED)}</p>}
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={rowKey}
        onRowClick={(row) => router.push(`/admin/kecermatan-results/${row.test_id}/${row.student_id}`)}
        selectedKeys={selected}
        onSelectionChange={selectRows}
        maxSelected={MAX_SELECTED}
        isSelectionDisabled={working}
        selectAllLabel={t.selectAll}
        selectRowLabel={(r) => t.selectRow(r.student_name)}
        footer={<Pagination {...pagination} total={total} />}
      />
    </>
  );

  return (
    <AppShell
      title={t.pageTitle}
      description={t.resultCount(total)}
      actions={
        <Button variant="primary" size="sm" isDisabled={selected.size === 0 || working} onPress={() => void downloadPdf()}>
          <Icon icon={Download} size="xs" /> {working ? t.bulkProgress(bulk.page, bulk.total) : t.bulkPdf(selected.size)}
        </Button>
      }
    >
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <ResultFilters options={options} program={programFilter} test={testFilter} onProgramChange={changeProgram} onTestChange={changeTest} />
        <SearchField value={searchInput} onChange={(value) => setSearchInput(value.slice(0, 100))} placeholder={t.searchPlaceholder} />
      </div>
      <ResultExcelExport total={total} disabled={searchInput.trim() !== search || pagination.loading || loadFailed || rows === null} download={() => api.kecermatanResults.export(filters)} />
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <SelectInput label={controlsT.sort} className="w-full sm:w-64" selectedKey={sort}
          options={Object.entries(controlsT.sortKeys).map(([id, label]) => ({ id, label }))}
          onSelectionChange={(value) => {
            if (!value || value === sort) return;
            setSort(value as NonNullable<KecermatanResultFilters["sort"]>);
            setSelected(new Set());
            setSelectedRows({});
            setLoadFailed(false);
          }} />
        <Button variant="secondary" size="sm" onPress={() => {
          setDir((prev) => prev === "asc" ? "desc" : "asc");
          setSelected(new Set());
          setSelectedRows({});
          setLoadFailed(false);
        }}>{dir === "asc" ? controlsT.ascending : controlsT.descending}</Button>
      </div>

      {body}
      {bulk.stage}
    </AppShell>
  );
}
