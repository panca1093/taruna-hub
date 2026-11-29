"use client";

import { useLocale } from "@/lib/i18n/locale-context";

const id = {
  pageSize: "Baris per halaman",
  previousPage: "Sebelumnya",
  nextPage: "Berikutnya",
  pageRange: (start: number, end: number, total: number) => `${start}–${end} dari ${total}`,
  cancel: "Batal",
  save: "Simpan",
  close: "Tutup",
  delete: "Hapus",
  edit: "Edit",
  confirm: "Konfirmasi",
  yesDelete: "Ya, Hapus",
  back: "Kembali",
  loading: "Memuat…",
  enableDarkMode: "Aktifkan mode gelap",
  enableLightMode: "Aktifkan mode terang",
  switchToEnglish: "Switch to English",
  switchToIndonesian: "Ganti ke Bahasa Indonesia",
  student: "Siswa",
  operator: "Operator",
  admin: "Admin",
  logout: "Keluar",
  logoutFailed: "Gagal keluar. Coba lagi.",
  selectPlaceholder: "Pilih...",
};

const en: typeof id = {
  pageSize: "Rows per page",
  previousPage: "Previous",
  nextPage: "Next",
  pageRange: (start: number, end: number, total: number) => `${start}–${end} of ${total}`,
  cancel: "Cancel",
  save: "Save",
  close: "Close",
  delete: "Delete",
  edit: "Edit",
  confirm: "Confirm",
  yesDelete: "Yes, Delete",
  back: "Back",
  loading: "Loading…",
  enableDarkMode: "Enable dark mode",
  enableLightMode: "Enable light mode",
  switchToEnglish: "Switch to English",
  switchToIndonesian: "Ganti ke Bahasa Indonesia",
  student: "Student",
  operator: "Operator",
  admin: "Admin",
  logout: "Log out",
  logoutFailed: "Could not log out. Try again.",
  selectPlaceholder: "Select...",
};

export function useCommonT() {
  const { locale } = useLocale();
  return locale === "en" ? en : id;
}
