# SI-TARI: what is true now (for the SOP, deck and video)

Source: release repo `sitari-diskum-v3-release26112026`, `origin/main` at `2acabdd` (merge of PR #40, 2026-12-03). Synthetic suite on this PC: **618/618** pass. UI wording checked in the local preview with fictional data. "Not checked" = nothing was run against the live deployment.

## Changes since the older documents

| Change | Evidence |
|---|---|
| PIC list lives in sheet `Master_PIC` (`ID, Bidang, PIC, No_HP, Aktif`); one active row per bidang; changes show within about 2 minutes; a compiled fallback is used if no active row exists | `Admin/PicDirectory.js:1-9, 80-110`; `8a52030`, `dff720e` |
| Pimpinan Rapat comes from `Master_Pegawai` columns J `Urutan_Pimpinan`, K `Unit_Pimpinan` | `Admin/Setup.js:78`, `Admin/AgendaAttendanceData.js:20-33` |
| TLD form: both letter slots required, up to 5 files each, 5 MB per file, PDF or photo | `Tamu-Luar/IntakeRules.js:7-60`, `Tamu-Luar/Index.html:246-260` |
| Photos (meeting, TDD visit): 1–5 per upload, 5 MB each, 10 MB per upload, 10 per agenda or visit | `Admin/AgendaDocuments.js:228-232`, `Admin/TddModal.html:271` |
| Uploaded photos can be deleted (X); the Drive file goes to Trash; files trashed in Drive disappear from the app | PR #39, #40; `Admin/MeetingPhotos.html:101` |
| Meeting uploads get their own Drive folder | PR #38 (`1216611`) |
| Visits can be cancelled (**Batalkan Kunjungan**) and restored (**Pulihkan**); TLD only before arrival | PR #1; `Admin/VisitWorkflow.js:45-78` |
| Lainnya tab: **QR Formulir Tamu**, **Laporan Tamu Bulanan** and **Laporan Rapat Internal**, each PDF or Gambar (PNG) | PR #33–#35; `Admin/Index.html`, `Admin/Tools.html`, `Admin/RapatReport.html` |
| New dashboard layout, restyled public pages, tablet layout, last tab kept after refresh | PR #28–#37 |
| Faster visit modal (cache, prefetch) | PR #6, #12, #15 |
| Anonymous form text is protected against spreadsheet formulas | `docs/NEW_ACCOUNT_SETUP.md` limit 10 |
| Optional switch `EVIDENCE_PUBLIC_LINKS` (off unless exactly `true`) | `Admin/VisitWorkflowStorage.js:247-253` |
| Admin is open by link, no login (`ADMIN_DEMO_MODE`) | `docs/NEW_ACCOUNT_SETUP.md` Decisions; `Admin/VisitWorkflowStorage.js:48` |
| WhatsApp can be switched off; then the workflow continues and the button reads **Notifikasi dilewati (Fonnte nonaktif)** | `Admin/VisitNotifications.js:13-27`, `Admin/VisitModal.html:765-783` |

## Visit statuses the app shows

TLD: `Menunggu Konfirmasi` → (KONFIRMASI; status unchanged) → `Sudah Disposisi` → `Menunggu Kedatangan` → `Kelola SPPD` → `Selesai`; `Dibatalkan` possible before arrival. TDD: `Non-SPPD`, or `Dibatalkan` (`Admin/VisitWorkflow.js:1-135`).

Meetings: `Terjadwal`, `Berlangsung`, `Menunggu Foto`, `Menunggu E-notula`, `Selesai`, `Ditunda`, `Terkunci`, `Terlaksana`; cancelled agendas leave the active list (`Admin/Index.html:1764-1773`).

## Old documents that were wrong

| Old claim | Truth |
|---|---|
| New guests appear on an open dashboard without reload (PRD F1) | No polling for new data; reload the page. Only the clock and meeting labels refresh (`Admin/Index.html:1222-1232`) |
| Letters are not shared by public link (PRD §7) | TLD letters are "anyone with the link can view" (`Tamu-Luar/Code.js:260`) |
| Internal meetings reject over-capacity (PRD F10) | Internal meetings check room clash only; capacity is checked when booking a room for a visit (`Admin/VisitWorkflow.js:164`) |
| Admin access must be restricted before release (PRD §8) | Client chose open-by-link |
| QR works as part of the app | QR images are made by the outside service `api.qrserver.com`; the form or attendance link is sent to it, and showing a QR needs internet access to it (`Admin/Index.html:1104`) |

## Master data: what staff can really change

| Sheet | Effect of editing |
|---|---|
| `Master_PIC` | Yes: names, WhatsApp numbers, active flag |
| `Master_Pegawai` | Yes: names, NIP, jabatan, bidang, leaders (J/K). `Status_Aktif` is **not** read: remove the row to hide someone (`Admin/Code.js:758-770`) |
| `Master_OPD` | **No effect.** The OPD list is fixed in code (`Admin/Code.js:674`, `Admin/Presensi.html:315`) |
| `Master_Ruangan` | **Limited.** Only the 4 built-in rooms show; their names, capacity and location come from code (`Admin/MeetingRooms.js:1-22`). A new room needs a developer |

## GLOSSARY.md differs from the app

The app's labels were used. `GLOSSARY.md` also lists things the app does not have: statuses `Dikonfirmasi` (only a button label after KONFIRMASI) and `Ditolak`, a visitor cancellation link, `Selesai FO`, SPPD sign-off in the app, audit and notification logs. It calls Surat Tugas optional; the form requires it. It lacks `Sudah Disposisi`, `Menunggu Kedatangan`, `Kelola SPPD`.

## Known limits (from `docs/NEW_ACCOUNT_SETUP.md`)

Admin open to anyone with the link; letters viewable by link; no audit of who did what; manual backup only (File → Download → `.xlsx`); one consumer Google account owns everything; several Google accounts in one browser can break links; Drive previews need third-party cookies; photo thumbnails (limit 12) were later changed to load through the server (`28cbc6f`); public attendance page shows staff name, NIP and jabatan; one saved letter was once 0 bytes (a size check and retry was added later, `72aaa0b`).

## Assumed, not checked

- WhatsApp is active (owner statement, 3 December 2026; this replaces the "off at handover" note in the release docs). `EVIDENCE_PUBLIC_LINKS` is off (default). Live Script Properties not read.
- The live deployment runs this `main` (not checked).
