"use client";

import { useLocale } from "@/lib/i18n/locale-context";

const id = {
  program: "Program",
  test: "Tes",
  allPrograms: "Semua program",
  allTests: "Semua tes",
  excel: "Ekspor Excel",
  exporting: "Mengekspor…",
  exportScope: (total: number) => `Semua hasil sesuai filter: ${total} siswa`,
  exportEmpty: "Tidak ada hasil untuk diekspor",
  exportFailed: "Ekspor Excel gagal. Coba lagi.",
  optionsFailed: "Pilihan tes tidak dapat dimuat.",
  retry: "Coba lagi",
  sort: "Urutkan",
  ascending: "Naik",
  descending: "Turun",
  sortKeys: {
    last_completed: "Terakhir selesai",
    attempts: "Jumlah attempt",
    nilai_gabungan: "Nilai gabungan",
    kecepatan: "Kecepatan",
    ketahanan: "Ketahanan",
    ketelitian: "Ketelitian",
  },
};

const en: typeof id = {
  program: "Program",
  test: "Test",
  allPrograms: "All programs",
  allTests: "All tests",
  excel: "Export Excel",
  exporting: "Exporting…",
  exportScope: (total: number) => `All results matching filters: ${total} students`,
  exportEmpty: "No results to export",
  exportFailed: "Excel export failed. Try again.",
  optionsFailed: "Test options could not be loaded.",
  retry: "Try again",
  sort: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  sortKeys: {
    last_completed: "Last completed",
    attempts: "Attempt count",
    nilai_gabungan: "Combined score",
    kecepatan: "Speed",
    ketahanan: "Endurance",
    ketelitian: "Accuracy",
  },
};

export function useResultControlsT() {
  const { locale } = useLocale();
  return locale === "en" ? en : id;
}
