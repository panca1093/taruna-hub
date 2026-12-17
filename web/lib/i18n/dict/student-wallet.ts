"use client";

import { useLocale } from "@/lib/i18n/locale-context";

const id = {
  crumbDashboard: "Dashboard",
  title: "Saldo",
  description: "Saldo tersimpan dan riwayat pemakaiannya",
  balanceLabel: "Saldo saat ini",
  topUpHint: "Saldo bertambah setelah pembayaran top up dikonfirmasi.",
  topUpButton: "Top up saldo",
  requestsTitle: "Permintaan top up",
  requestsEmpty: "Belum ada permintaan top up.",
  colCode: "Kode",
  colStatus: "Status",
  rejectReason: (reason: string) => `Ditolak: ${reason}`,
  totalCredits: "Total masuk",
  totalDebits: "Total keluar",
  historyTitle: "Riwayat saldo",
  emptyTitle: "Belum ada transaksi saldo",
  filterType: "Jenis",
  emptyFilteredTitle: "Tidak ada transaksi yang cocok",
  emptyDescription: "Riwayat top up dan pemakaian saldomu akan muncul di sini.",
  colDate: "Tanggal",
  colType: "Tipe",
  colDescription: "Keterangan",
  colSource: "Referensi",
  colAmount: "Jumlah",
  colBalanceAfter: "Saldo berjalan",
  typeLabel: {
    opening: "Saldo awal",
    topup: "Top Up",
    spend: "Pemakaian",
    adjustment: "Penyesuaian",
  } as Record<string, string>,
  sourceLabel: {
    opening: "Saldo awal",
    topup: "Top up",
    order: "Pesanan",
    adjustment: "Penyesuaian staf",
    payment_exception: "Koreksi pembayaran",
  } as Record<string, string>,

  loading: "Memuat saldo…",
  loadErrorTitle: "Saldo gagal dimuat",
  loadErrorDescription: "Periksa koneksi lalu coba lagi.",
  retry: "Coba lagi",
};

const en: typeof id = {
  crumbDashboard: "Dashboard",
  title: "Balance",
  description: "Your stored balance and how it has been used",
  balanceLabel: "Current balance",
  topUpHint: "Your balance grows once a top-up payment is confirmed.",
  topUpButton: "Top up balance",
  requestsTitle: "Top-up requests",
  requestsEmpty: "No top-up requests yet.",
  colCode: "Code",
  colStatus: "Status",
  rejectReason: (reason: string) => `Rejected: ${reason}`,
  totalCredits: "Total in",
  totalDebits: "Total out",
  historyTitle: "Balance history",
  emptyTitle: "No balance activity yet",
  filterType: "Type",
  emptyFilteredTitle: "No matching transactions",
  emptyDescription: "Your top-ups and purchases paid by balance will appear here.",
  colDate: "Date",
  colType: "Type",
  colDescription: "Note",
  colSource: "Reference",
  colAmount: "Amount",
  colBalanceAfter: "Running balance",
  typeLabel: {
    opening: "Opening balance",
    topup: "Top Up",
    spend: "Spent",
    adjustment: "Adjustment",
  },
  sourceLabel: {
    opening: "Opening balance",
    topup: "Top up",
    order: "Order",
    adjustment: "Staff adjustment",
    payment_exception: "Payment correction",
  },

  loading: "Loading your balance…",
  loadErrorTitle: "Balance could not be loaded",
  loadErrorDescription: "Check the connection and try again.",
  retry: "Try again",
};

export function useStudentWalletT() {
  const { locale } = useLocale();
  return locale === "en" ? en : id;
}
