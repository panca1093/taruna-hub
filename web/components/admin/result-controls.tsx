"use client";

import { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { Download } from "lucide-react";
import { Icon } from "@/components/icon";
import { SelectInput } from "@/components/ui/form";
import { api, ApiError, type Program, type TryoutSummary } from "@/lib/api/client";
import { useResultControlsT } from "@/lib/i18n/dict/result-controls";

type TestOption = Pick<TryoutSummary, "id" | "title" | "program_id">;

export function useResultOptions(kind: "tryout" | "kecermatan") {
  const [tests, setTests] = useState<TestOption[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const all: TestOption[] = [];
      for (let offset = 0; ; offset += 100) {
        const page = kind === "tryout" ? await api.tryouts.list({ limit: 100, offset }) : await api.kecermatan.list({ limit: 100, offset });
        if (cancelled) return;
        const items = "tryouts" in page ? page.tryouts : page.tests;
        all.push(...items);
        if (all.length >= page.total) break;
        if (items.length === 0) throw new Error("incomplete test options");
      }
      const list = await api.programs.list();
      if (cancelled) return;
      setTests(all);
      setPrograms(list.programs);
      setFailed(false);
    };
    void load().catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [kind, reload]);
  return { tests, programs, failed, retry: () => setReload((prev) => prev + 1) };
}

export function ResultFilters({ options, program, test, onProgramChange, onTestChange }: {
  options: ReturnType<typeof useResultOptions>;
  program: string;
  test: string;
  onProgramChange: (value: string) => void;
  onTestChange: (value: string) => void;
}) {
  const t = useResultControlsT();
  return (
    <>
      <SelectInput className="w-full min-w-0 sm:w-48" label={t.program} selectedKey={program}
        options={[{ id: "all", label: t.allPrograms }, ...options.programs.map((p) => ({ id: p.id, label: p.name }))]}
        onSelectionChange={(value) => value && onProgramChange(value)} />
      <SelectInput className="w-full min-w-0 sm:w-64" label={t.test} selectedKey={test}
        options={[{ id: "all", label: t.allTests }, ...options.tests.filter((item) => program === "all" || item.program_id === program).map((item) => ({ id: item.id, label: item.title }))]}
        onSelectionChange={(value) => value && onTestChange(value)} />
      {options.failed && <div role="alert" className="flex flex-wrap items-center gap-2 text-label text-danger">
        {t.optionsFailed}<Button variant="ghost" size="sm" onPress={options.retry}>{t.retry}</Button>
      </div>}
    </>
  );
}

export function ResultExcelExport({ total, disabled, download }: {
  total: number;
  disabled: boolean;
  download: () => Promise<{ blob: Blob; filename: string }>;
}) {
  const t = useResultControlsT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const run = async () => {
    setBusy(true);
    setError("");
    try {
      const { blob, filename } = await download();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      setError(err instanceof ApiError && err.status === 404 && err.code === "export_empty" ? t.exportEmpty
        : err instanceof ApiError && err.status === 422 && err.code === "export_too_many_rows" ? err.message : t.exportFailed);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <Button variant="secondary" size="sm" isDisabled={busy || disabled} onPress={() => void run()}>
        <Icon icon={Download} size="sm" />{busy ? t.exporting : t.excel}
      </Button>
      {!disabled && <span className="text-label text-muted">{t.exportScope(total)}</span>}
      {error && <p role="alert" className="text-label text-danger">{error}</p>}
    </div>
  );
}
