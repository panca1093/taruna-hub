"use client";

import { Button } from "@heroui/react";
import { SelectInput } from "@/components/ui/form";
import { useCommonT } from "@/lib/i18n/dict/common";

export function Pagination({ page, size, total, loading = false, onPageChange, onSizeChange }: {
  page: number;
  size: number;
  total: number;
  loading?: boolean;
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
}) {
  const t = useCommonT();
  if (total === 0) return null;
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-3 text-label text-muted">
      <SelectInput
        label={t.pageSize}
        className="w-44"
        selectedKey={String(size)}
        options={[20, 50, 100].map((value) => ({ id: String(value), label: String(value) }))}
        onSelectionChange={(value) => value && onSizeChange(Number(value))}
        isDisabled={loading}
      />
      <span role="status">{loading ? t.loading : t.pageRange((page - 1) * size + 1, Math.min(page * size, total), total)}</span>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" isDisabled={loading || page <= 1} onPress={() => onPageChange(page - 1)}>{t.previousPage}</Button>
        <Button variant="secondary" size="sm" isDisabled={loading || page * size >= total} onPress={() => onPageChange(page + 1)}>{t.nextPage}</Button>
      </div>
    </div>
  );
}
