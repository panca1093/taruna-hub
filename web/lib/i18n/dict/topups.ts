"use client";

import { useLocale } from "@/lib/i18n/locale-context";

const id = {
  pageTitle: "Permintaan Top-up",
  pageDescription: "Periksa bukti transfer sebelum saldo ditambahkan.",

  tabPending: "Menunggu",
  tabApproved: "Disetujui",
  tabRejected: "Ditolak",
  topupApproved: "Top-up disetujui",
  topupRejected: "Top-up ditolak",
  approveNotifDescription: "Saldo siswa bertambah dan notifikasi dikirim ke email dan WhatsApp.",
  colCode: "Kode",
  colStudent: "Siswa",
  colAmount: "Jumlah",
  colDate: "Tanggal",
  colStatus: "Status",
  emptyTitle: "Tidak ada permintaan top-up",
  searchPlaceholder: "Cari kode, nama, atau email siswa",
  filterStatus: "Status",
  emptyFilteredTitle: "Tidak ada permintaan yang cocok",
  reject: "Tolak",
  approve: "Setujui Top-up",
  close: "Tutup",
  detailStudent: "Siswa",
  detailStatus: "Status",
  detailRejectReason: "Alasan penolakan",
  proofUploadedBy: "Diunggah oleh siswa saat mengajukan top-up",
  proofNotUploaded: "Belum ada bukti transfer diunggah.",
  proofOpen: "Klik untuk membuka bukti transfer",
  proofOpenFailed: "Bukti transfer gagal dibuka",
  loading: "Memuat permintaan top-up…",
  loadErrorTitle: "Permintaan top-up gagal dimuat",
  loadErrorDescription: "Periksa koneksi lalu coba lagi.",
  retry: "Coba lagi",

  actionFailed: "Aksi gagal",
  rejectReasonLabel: "Alasan penolakan",
  rejectReasonHint: "Alasan dikirim ke siswa bersama notifikasi penolakan.",
  rejectConfirm: "Tolak Top-up",
  back: "Kembali",
};

const en: typeof id = {
  pageTitle: "Top-up Requests",
  pageDescription: "Check the transfer proof before the balance is credited.",

  tabPending: "Pending",
  tabApproved: "Approved",
  tabRejected: "Rejected",
  topupApproved: "Top-up approved",
  topupRejected: "Top-up rejected",
  approveNotifDescription: "The student's balance increased and a notification was sent by email and WhatsApp.",
  colCode: "Code",
  colStudent: "Student",
  colAmount: "Amount",
  colDate: "Date",
  colStatus: "Status",
  emptyTitle: "No top-up requests",
  searchPlaceholder: "Search code, student name or email",
  filterStatus: "Status",
  emptyFilteredTitle: "No matching requests",
  reject: "Reject",
  approve: "Approve Top-up",
  close: "Close",
  detailStudent: "Student",
  detailStatus: "Status",
  detailRejectReason: "Rejection reason",
  proofUploadedBy: "Uploaded by the student with the request",
  proofNotUploaded: "No transfer proof uploaded yet.",
  proofOpen: "Click to open the transfer proof",
  proofOpenFailed: "The transfer proof could not be opened",
  loading: "Loading top-up requests…",
  loadErrorTitle: "Top-up requests could not be loaded",
  loadErrorDescription: "Check the connection and try again.",
  retry: "Try again",

  actionFailed: "Action failed",
  rejectReasonLabel: "Rejection reason",
  rejectReasonHint: "The reason is sent to the student with the rejection notification.",
  rejectConfirm: "Reject Top-up",
  back: "Back",
};

export function useTopupsT() {
  const { locale } = useLocale();
  return locale === "en" ? en : id;
}
