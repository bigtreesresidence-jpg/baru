import React, { useState, useEffect, useRef } from 'react';
import { RESIDENCE_COLLECTION, ResidenceUnit, EstateLot, PHONE_DISPLAY, PHONE_NUMBER } from '../data/residenceData';
import {
  X,
  Calendar,
  Clock,
  Check,
  ShieldCheck,
  Download,
  AlertCircle,
  Trees,
  MessageCircle,
  Copy,
  CheckCheck,
  ExternalLink,
  Send,
  Smartphone,
  Settings2,
  FileSpreadsheet,
  Table,
  Trash2,
  RefreshCw,
  LogOut,
  Sparkles,
  Layers,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { googleSignIn, googleSignOut, initAuth, getAccessToken } from '../services/googleAuth';
import {
  SheetInfo,
  getStoredSheetInfo,
  createBookingSpreadsheet,
  appendLeadToSheet,
  syncAllLeadsToSheet,
  clearStoredSheetInfo,
} from '../services/googleSheetsService';

interface BookingTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedUnit?: ResidenceUnit | null;
  preselectedLot?: EstateLot | null;
}

export interface LeadRecord {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  lotCode: string;
  unitName: string;
  priceText: string;
  preferredDate: string;
  timeSession: string;
  notes: string;
  targetPhone: string;
  syncedToGoogleSheet?: boolean;
}

export const normalizeIndoPhone = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return '62' + digits.substring(1);
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  if (digits.length > 0) {
    return '62' + digits;
  }
  return '6281320150418';
};

export const formatDisplayPhone = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  let normalized = digits;
  if (normalized.startsWith('62')) {
    normalized = '0' + normalized.substring(2);
  }
  if (normalized.length >= 10) {
    return normalized.replace(/(\d{4})(\d{4})(\d+)/, '$1-$2-$3');
  }
  return raw;
};

export const BookingTourModal: React.FC<BookingTourModalProps> = ({
  isOpen,
  onClose,
  preselectedUnit,
  preselectedLot,
}) => {
  if (!isOpen) return null;

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedUnitId, setSelectedUnitId] = useState(
    preselectedUnit
      ? preselectedUnit.id
      : preselectedLot
      ? preselectedLot.block === 'A'
        ? RESIDENCE_COLLECTION[0].id
        : preselectedLot.block === 'B'
        ? RESIDENCE_COLLECTION[1].id
        : RESIDENCE_COLLECTION[2].id
      : RESIDENCE_COLLECTION[0].id
  );
  const [selectedLotCode, setSelectedLotCode] = useState(
    preselectedLot ? preselectedLot.code : 'A-01'
  );
  const [preferredDate, setPreferredDate] = useState('2026-10-25');
  const [timeSession, setTimeSession] = useState<'pagi' | 'siang' | 'sore'>('pagi');
  const [notes, setNotes] = useState('');

  // Delivery Channel: 'both' (DOBEL WA + Sheets), 'whatsapp', 'sheets'
  const [deliveryChannel, setDeliveryChannel] = useState<'both' | 'whatsapp' | 'sheets'>(() => {
    return (localStorage.getItem('btr_delivery_channel') as any) || 'both';
  });

  // Target WhatsApp phone (allows user to redirect to their own 08xxxxxxxxx)
  const [targetPhone, setTargetPhone] = useState(() => {
    return localStorage.getItem('btr_target_phone') || PHONE_NUMBER;
  });
  const [isEditingTargetPhone, setIsEditingTargetPhone] = useState(false);
  const [tempTargetPhone, setTempTargetPhone] = useState(targetPhone);
  const [activeTab, setActiveTab] = useState<'form' | 'leads'>('form');

  // Google Auth & Google Sheets State
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [isSigningInGoogle, setIsSigningInGoogle] = useState(false);
  const [activeSheet, setActiveSheet] = useState<SheetInfo | null>(() => getStoredSheetInfo());
  const [isCreatingSheet, setIsCreatingSheet] = useState(false);
  const [sheetSyncSuccess, setSheetSyncSuccess] = useState<string | null>(null);
  const [sheetSyncError, setSheetSyncError] = useState<string | null>(null);
  const [isBatchSyncing, setIsBatchSyncing] = useState(false);

  // Submission States & Double-submit Guard
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingCode, setBookingCode] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [copied, setCopied] = useState(false);
  const [copiedSheetTsv, setCopiedSheetTsv] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [waLinkDirect, setWaLinkDirect] = useState('');
  const [leadsArchive, setLeadsArchive] = useState<LeadRecord[]>([]);

  // Load leads from storage
  const refreshLeads = () => {
    try {
      const data = JSON.parse(localStorage.getItem('btr_leads_archive') || '[]');
      setLeadsArchive(Array.isArray(data) ? data : []);
    } catch {
      setLeadsArchive([]);
    }
  };

  useEffect(() => {
    refreshLeads();
    const unsubscribe = initAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleToken(token);
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
      }
    );
    return () => {
      unsubscribe();
    };
  }, [isOpen]);

  const selectedUnitObj =
    RESIDENCE_COLLECTION.find((u) => u.id === selectedUnitId) || RESIDENCE_COLLECTION[0];

  const handleChannelChange = (channel: 'both' | 'whatsapp' | 'sheets') => {
    setDeliveryChannel(channel);
    localStorage.setItem('btr_delivery_channel', channel);
  };

  const handleSaveTargetPhone = () => {
    const cleaned = tempTargetPhone.trim();
    if (cleaned) {
      setTargetPhone(cleaned);
      localStorage.setItem('btr_target_phone', cleaned);
    }
    setIsEditingTargetPhone(false);
  };

  const handleResetTargetPhoneDefault = () => {
    setTargetPhone(PHONE_NUMBER);
    setTempTargetPhone(PHONE_NUMBER);
    localStorage.setItem('btr_target_phone', PHONE_NUMBER);
    setIsEditingTargetPhone(false);
  };

  // Google Login Handler
  const handleGoogleLogin = async () => {
    setIsSigningInGoogle(true);
    setSheetSyncError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setGoogleToken(result.accessToken);

        let currentSheet = getStoredSheetInfo();
        if (!currentSheet) {
          setIsCreatingSheet(true);
          try {
            currentSheet = await createBookingSpreadsheet(result.accessToken);
            setActiveSheet(currentSheet);
            setSheetSyncSuccess(`Google Spreadsheet berhasil dibuat otomatis: "${currentSheet.title}"`);
          } catch (err: any) {
            console.error('Error creating initial sheet:', err);
            setSheetSyncError(err.message || 'Gagal membuat Google Sheet baru.');
          } finally {
            setIsCreatingSheet(false);
          }
        } else {
          setActiveSheet(currentSheet);
          setSheetSyncSuccess(`Terhubung ke Google Sheets: "${currentSheet.title}"`);
        }
      }
    } catch (err: any) {
      console.error('Google sign in error:', err);
      setSheetSyncError(err.message || 'Gagal login dengan akun Google.');
    } finally {
      setIsSigningInGoogle(false);
    }
  };

  const handleGoogleLogout = async () => {
    await googleSignOut();
    setGoogleUser(null);
    setGoogleToken(null);
    setSheetSyncSuccess(null);
  };

  const handleCreateNewSheetManually = async () => {
    const token = googleToken || (await getAccessToken());
    if (!token) {
      setSheetSyncError('Silakan login dengan Google terlebih dahulu.');
      return;
    }
    setIsCreatingSheet(true);
    setSheetSyncError(null);
    try {
      const newSheet = await createBookingSpreadsheet(token);
      setActiveSheet(newSheet);
      setSheetSyncSuccess(`Spreadsheet baru berhasil dibuat: "${newSheet.title}"`);
    } catch (err: any) {
      setSheetSyncError(err.message || 'Gagal membuat spreadsheet baru di Google Drive.');
    } finally {
      setIsCreatingSheet(false);
    }
  };

  const handleSyncAllToGoogleSheet = async () => {
    const token = googleToken || (await getAccessToken());
    if (!token) {
      setSheetSyncError('Silakan login dengan Google terlebih dahulu.');
      return;
    }
    if (!activeSheet) {
      setSheetSyncError('Spreadsheet belum dipilih atau dibuat.');
      return;
    }
    if (leadsArchive.length === 0) {
      setSheetSyncError('Belum ada data calon pembeli untuk disinkronkan.');
      return;
    }

    setIsBatchSyncing(true);
    setSheetSyncError(null);
    try {
      const count = await syncAllLeadsToSheet(leadsArchive, activeSheet.id, token);
      setSheetSyncSuccess(`Berhasil menyinkronkan ${count} data reservasi ke Google Sheet!`);
    } catch (err: any) {
      setSheetSyncError(err.message || 'Gagal menyinkronkan data ke Google Sheet.');
    } finally {
      setIsBatchSyncing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent double execution / race conditions
    if (isSubmittingRef.current || isSubmitting) return;

    const newErrors: { [key: string]: string } = {};
    if (!fullName.trim()) newErrors.fullName = 'Nama lengkap pemohon wajib diisi.';
    if (!phone.trim()) newErrors.phone = 'Nomor WhatsApp aktif wajib diisi.';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Alamat email valid wajib diisi.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const lotCode = preselectedLot ? preselectedLot.code : selectedLotCode;
      const randomCode =
        'BTR-' +
        lotCode.replace(/\s+/g, '') +
        '-' +
        Math.floor(1000 + Math.random() * 9000);
      setBookingCode(randomCode);

      const sessionLabel =
        timeSession === 'pagi'
          ? 'Pagi (09:00 WIB)'
          : timeSession === 'siang'
          ? 'Siang (13:00 WIB)'
          : 'Sore (15:30 WIB)';

      const priceText = preselectedLot
        ? preselectedLot.hargaFormatted
        : selectedUnitObj.priceFormatted;

      // Build structured WhatsApp message
      const waText =
`*FORMULIR PENDAFTARAN & BOOKING KAVLING*
*THE BIG TREES RESIDENCE*
----------------------------------------
*No. Registrasi:* ${randomCode}
*Nama Pemohon:* ${fullName}
*Nomor WhatsApp:* ${phone}
*Email:* ${email}

*Pilihan Kavling & Unit:*
- Kavling: ${lotCode}
- Tipe Unit: ${selectedUnitObj.name}
- Harga Unit: ${priceText}
- Booking Fee: Rp 5.000.000 (100% Refundable)
- Program Promo: FREE DP UNIT & KPR Bank Rekanan (BTN, BSN, Bank DKI, BRI, Mandiri, BNI)

*Jadwal Rencana Survey Lokasi:*
- Tanggal: ${preferredDate}
- Waktu: ${sessionLabel}
${notes.trim() ? `- Catatan: ${notes.trim()}\n` : ''}----------------------------------------
Halo Marketing The Big Trees Residence (PT Baraya Cikal Abadi), saya telah mengisi formulir pemesanan ini melalui website. Mohon konfirmasi jadwal survey lokasi dan ketersediaan unit. Terima kasih.`;

      const normalizedTarget = normalizeIndoPhone(targetPhone);
      const waUrl = `https://wa.me/${normalizedTarget}?text=${encodeURIComponent(waText)}`;
      setWaLinkDirect(waUrl);

      // Save lead to browser localStorage
      const newLead: LeadRecord = {
        id: randomCode,
        createdAt: new Date().toISOString(),
        fullName,
        phone,
        email,
        lotCode,
        unitName: selectedUnitObj.name,
        priceText,
        preferredDate,
        timeSession: sessionLabel,
        notes: notes.trim(),
        targetPhone: normalizedTarget,
        syncedToGoogleSheet: false,
      };

      // 1. Google Sheets Channel (if enabled)
      if (deliveryChannel === 'both' || deliveryChannel === 'sheets') {
        const token = googleToken || (await getAccessToken());
        if (token && activeSheet) {
          appendLeadToSheet(newLead, activeSheet.id, token)
            .then(() => {
              newLead.syncedToGoogleSheet = true;
              setSheetSyncSuccess(`Data booking #${randomCode} otomatis tercatat di Google Sheet Anda!`);
            })
            .catch((err) => {
              console.warn('Gagal append otomatis ke Google Sheet:', err);
            });
        }
      }

      // Archive in local storage
      try {
        const existingLeads: LeadRecord[] = JSON.parse(
          localStorage.getItem('btr_leads_archive') || '[]'
        );
        const updated = [newLead, ...existingLeads];
        localStorage.setItem('btr_leads_archive', JSON.stringify(updated));
        setLeadsArchive(updated);
      } catch (err) {
        console.warn('Could not store lead to localStorage:', err);
      }

      // 2. WhatsApp Channel (if enabled): Trigger EXACTLY ONCE
      if (deliveryChannel === 'both' || deliveryChannel === 'whatsapp') {
        const directLink = document.createElement('a');
        directLink.href = waUrl;
        directLink.target = '_blank';
        directLink.rel = 'noopener noreferrer';
        document.body.appendChild(directLink);
        directLink.click();
        document.body.removeChild(directLink);
      }

      setIsSubmitted(true);
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleExportCsv = () => {
    const leads: LeadRecord[] = leadsArchive;
    if (leads.length === 0) return;

    const headers = [
      'ID Registrasi',
      'Waktu Dibuat',
      'Nama Pemohon',
      'WhatsApp',
      'Email',
      'Kavling',
      'Tipe Unit',
      'Harga',
      'Rencana Survey',
      'Sesi Waktu',
      'Catatan',
      'Nomor Tujuan WA',
    ];

    const escapeCsv = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;

    const rows = leads.map((l) => [
      escapeCsv(l.id),
      escapeCsv(new Date(l.createdAt).toLocaleString('id-ID')),
      escapeCsv(l.fullName),
      escapeCsv(l.phone),
      escapeCsv(l.email),
      escapeCsv(l.lotCode),
      escapeCsv(l.unitName),
      escapeCsv(l.priceText),
      escapeCsv(l.preferredDate),
      escapeCsv(l.timeSession),
      escapeCsv(l.notes),
      escapeCsv(l.targetPhone),
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rekap-Leads-TheBigTrees-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyForGoogleSheets = () => {
    const leads: LeadRecord[] = leadsArchive;
    if (leads.length === 0) return;

    const headers = [
      'No Registrasi',
      'Waktu Registrasi',
      'Nama Pemohon',
      'No WhatsApp',
      'Email',
      'Kavling',
      'Tipe Unit',
      'Harga Unit',
      'Tanggal Survey',
      'Sesi Waktu',
      'Catatan',
    ];

    const rows = leads.map((l) => [
      l.id,
      new Date(l.createdAt).toLocaleString('id-ID'),
      l.fullName,
      l.phone,
      l.email,
      l.lotCode,
      l.unitName,
      l.priceText,
      l.preferredDate,
      l.timeSession,
      l.notes || '-',
    ]);

    const tsvContent = [headers.join('\t'), ...rows.map((r) => r.join('\t'))].join('\n');

    navigator.clipboard.writeText(tsvContent);
    setCopiedSheetTsv(true);
    setTimeout(() => setCopiedSheetTsv(false), 3000);
  };

  const handleClearArchive = () => {
    if (window.confirm('Hapus seluruh riwayat rekap data booking dari browser ini?')) {
      localStorage.removeItem('btr_leads_archive');
      setLeadsArchive([]);
    }
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/70 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <Trees className="w-5 h-5 text-emerald-700" />
            <div>
              <div className="text-[10px] uppercase tracking-widest text-emerald-700 font-mono font-semibold">
                The Big Trees Residence · PT. Baraya Cikal Abadi
              </div>
              <h3 className="font-serif text-lg sm:text-xl text-slate-900 font-semibold tracking-tight">
                Booking Kavling · Saluran WhatsApp & Google Sheets
              </h3>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
            aria-label="Tutup form"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* View Switcher Tabs: Form vs Lead Database */}
        <div className="flex flex-wrap items-center justify-between px-6 py-2.5 bg-white border-b border-slate-200 text-xs gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-3 py-1.5 font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'form'
                  ? 'bg-emerald-700 text-white font-semibold'
                  : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70'
              }`}
            >
              Formulir Booking
            </button>
            <button
              onClick={() => {
                refreshLeads();
                setActiveTab('leads');
              }}
              className={`px-3 py-1.5 font-mono uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'leads'
                  ? 'bg-emerald-700 text-white font-semibold'
                  : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70'
              }`}
            >
              <FileSpreadsheet className={`w-3.5 h-3.5 ${activeTab === 'leads' ? 'text-white' : 'text-emerald-700'}`} />
              <span>Google Sheets ({leadsArchive.length})</span>
            </button>
          </div>

          {/* Google Sync Status / Sign In Button */}
          <div className="flex items-center gap-2">
            {googleUser ? (
              <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1">
                <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                <span className="max-w-[120px] truncate">{googleUser.email || googleUser.displayName}</span>
                <button
                  onClick={handleGoogleLogout}
                  title="Keluar akun Google"
                  className="text-slate-500 hover:text-slate-900 ml-1 cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleGoogleLogin}
                disabled={isSigningInGoogle}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-300 text-slate-800 text-[11px] font-medium hover:bg-slate-50 transition-colors shadow-xs cursor-pointer disabled:opacity-60"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
                <span>{isSigningInGoogle ? 'Menghubungkan...' : 'Hubungkan Google'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab 2: Leads Database & Google Sheets Sync */}
        {activeTab === 'leads' ? (
          <div className="p-6 overflow-y-auto flex-1 space-y-5 bg-white">
            {/* Google Sheets Account & Integration Banner */}
            <div className="p-4 bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-emerald-700 font-semibold">
                    Otomasi Google Workspace
                  </div>
                  <h4 className="font-serif text-base text-slate-900 font-semibold flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                    Penyimpanan Otomatis ke Google Sheets Baru
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {googleUser
                      ? `Terhubung sebagai ${googleUser.email || googleUser.displayName}. Setiap data booking otomatis tersimpan ke Google Drive Anda.`
                      : 'Hubungkan akun Google Anda dengan satu klik agar setiap booking otomatis tersimpan ke Google Sheets baru.'}
                  </p>
                </div>

                {!googleUser ? (
                  <button
                    onClick={handleGoogleLogin}
                    disabled={isSigningInGoogle}
                    className="px-4 py-2.5 bg-white border border-slate-300 text-slate-900 font-medium text-xs hover:bg-slate-100 transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-50"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 48 48">
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    <span>Masuk dengan Akun Google</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    {activeSheet ? (
                      <a
                        href={activeSheet.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                      >
                        <span>Buka Spreadsheet</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        onClick={handleCreateNewSheetManually}
                        disabled={isCreatingSheet}
                        className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isCreatingSheet ? 'Membuat...' : 'Buat Sheet Baru'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Active Sheet Card */}
              {activeSheet && (
                <div className="pt-2.5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-2 text-slate-700 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    <span className="text-slate-500">File Aktif:</span>
                    <strong className="text-slate-900">{activeSheet.title}</strong>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleSyncAllToGoogleSheet}
                      disabled={isBatchSyncing || leadsArchive.length === 0}
                      className="text-emerald-700 hover:text-emerald-900 font-mono font-semibold underline flex items-center gap-1 cursor-pointer disabled:opacity-40"
                    >
                      <RefreshCw className={`w-3 h-3 ${isBatchSyncing ? 'animate-spin' : ''}`} />
                      <span>{isBatchSyncing ? 'Menyinkronkan...' : `Sinkronkan Semua Data (${leadsArchive.length})`}</span>
                    </button>
                    <button
                      onClick={handleCreateNewSheetManually}
                      disabled={isCreatingSheet}
                      className="text-slate-600 hover:text-slate-900 font-mono underline cursor-pointer"
                    >
                      + Buat File Sheet Baru
                    </button>
                  </div>
                </div>
              )}

              {/* Status alerts */}
              {sheetSyncSuccess && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{sheetSyncSuccess}</span>
                </div>
              )}
              {sheetSyncError && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{sheetSyncError}</span>
                </div>
              )}
            </div>

            {/* Offline / Manual Export Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="font-semibold text-slate-900">Ekspor Data Cadangan:</span>
                <span className="text-slate-600 ml-1.5">Unduh CSV atau salin tabel langsung ke clipboard</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCsv}
                  disabled={leadsArchive.length === 0}
                  className="px-3 py-1.5 bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 font-mono uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40 flex items-center gap-1.5 border border-slate-300"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Unduh CSV</span>
                </button>
                <button
                  onClick={handleCopyForGoogleSheets}
                  disabled={leadsArchive.length === 0}
                  className="px-3 py-1.5 bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 font-mono uppercase tracking-wider transition-colors cursor-pointer border border-slate-300 disabled:opacity-40 flex items-center gap-1.5"
                >
                  {copiedSheetTsv ? (
                    <>
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-700 font-semibold">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Salin Tabel (TSV)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Table of leads */}
            {leadsArchive.length === 0 ? (
              <div className="p-10 text-center text-slate-500 font-mono text-xs border border-slate-200 bg-slate-50">
                Belum ada data reservasi booking yang terekam. Silakan kirim formulir booking untuk mencoba.
              </div>
            ) : (
              <div className="border border-slate-200 overflow-x-auto max-h-72">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider border-b border-slate-200 sticky top-0">
                    <tr>
                      <th className="p-2.5">No. ID</th>
                      <th className="p-2.5">Nama Pemohon</th>
                      <th className="p-2.5">WhatsApp</th>
                      <th className="p-2.5">Kavling</th>
                      <th className="p-2.5">Tipe Unit</th>
                      <th className="p-2.5">Tgl Survey</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 bg-white">
                    {leadsArchive.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50">
                        <td className="p-2.5 text-emerald-700 font-semibold">{lead.id}</td>
                        <td className="p-2.5 font-sans font-semibold text-slate-900">{lead.fullName}</td>
                        <td className="p-2.5">{lead.phone}</td>
                        <td className="p-2.5 font-semibold text-emerald-800">{lead.lotCode}</td>
                        <td className="p-2.5">{lead.unitName}</td>
                        <td className="p-2.5 text-slate-500">{lead.preferredDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <button
                onClick={() => setActiveTab('form')}
                className="text-xs text-slate-700 hover:text-emerald-800 font-mono underline cursor-pointer"
              >
                ← Kembali ke Formulir Booking
              </button>
              {leadsArchive.length > 0 && (
                <button
                  onClick={handleClearArchive}
                  className="text-xs text-red-600 hover:text-red-700 font-mono flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Riwayat Browser</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Tab 1: Form / Receipt View */
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-white">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Highlight Jaminan */}
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-xs text-slate-700 space-y-1">
                  <div className="text-emerald-900 font-mono font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Jaminan Booking Fee Rp 5.000.000 — 100% Refundable</span>
                  </div>
                  <div className="text-emerald-900/80 leading-relaxed">
                    Sesuai ketentuan resmi PT. Baraya Cikal Abadi: jika pengajuan KPR Anda tidak disetujui Bank,
                    Booking Fee akan dikembalikan utuh 100% tanpa potongan.
                  </div>
                </div>

                {/* Delivery Channel Selector: DOBEL (WhatsApp + Google Sheets) vs Single */}
                <div className="p-3.5 bg-slate-50 border border-slate-200 text-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-slate-700 font-semibold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Saluran Pengiriman Booking:</span>
                    </span>
                    <span className="text-[10px] text-emerald-800 font-mono font-semibold">
                      {deliveryChannel === 'both'
                        ? 'DOBEL (WA + Sheets)'
                        : deliveryChannel === 'whatsapp'
                        ? 'Hanya WhatsApp'
                        : 'Hanya Google Sheets'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleChannelChange('both')}
                      className={`p-2.5 text-left border transition-colors cursor-pointer flex flex-col justify-between ${
                        deliveryChannel === 'both'
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <div className={`font-semibold text-xs ${deliveryChannel === 'both' ? 'text-emerald-800' : 'text-slate-900'}`}>
                        DOBEL SALURAN
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1">WA + Google Sheets</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleChannelChange('whatsapp')}
                      className={`p-2.5 text-left border transition-colors cursor-pointer flex flex-col justify-between ${
                        deliveryChannel === 'whatsapp'
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <div className={`font-semibold text-xs ${deliveryChannel === 'whatsapp' ? 'text-emerald-800' : 'text-slate-900'}`}>
                        Hanya WhatsApp
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1">Buka Chat Langsung</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleChannelChange('sheets')}
                      className={`p-2.5 text-left border transition-colors cursor-pointer flex flex-col justify-between ${
                        deliveryChannel === 'sheets'
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <div className={`font-semibold text-xs ${deliveryChannel === 'sheets' ? 'text-emerald-800' : 'text-slate-900'}`}>
                        Hanya Sheets
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1">Catat ke Spreadsheet</div>
                    </button>
                  </div>
                </div>

                {/* WhatsApp & Google Sheets Configuration Line */}
                <div className="p-3.5 bg-slate-50 border border-slate-200 text-xs space-y-2">
                  {/* WhatsApp Target Phone */}
                  {(deliveryChannel === 'both' || deliveryChannel === 'whatsapp') && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                          <span className="text-slate-600 font-mono">
                            WhatsApp Penerima: <strong className="text-emerald-800">{formatDisplayPhone(targetPhone)}</strong>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsEditingTargetPhone(!isEditingTargetPhone)}
                          className="text-[11px] text-emerald-700 hover:text-emerald-900 underline font-mono font-medium flex items-center gap-1 cursor-pointer"
                        >
                          <Settings2 className="w-3 h-3" />
                          <span>{isEditingTargetPhone ? 'Tutup' : 'Ganti Nomor'}</span>
                        </button>
                      </div>

                      {isEditingTargetPhone && (
                        <div className="pt-2 border-t border-slate-200 space-y-2">
                          <label className="block text-[11px] text-slate-600 font-mono">
                            Masukkan Nomor WhatsApp Penerima (Contoh: 081234567890):
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="tel"
                              value={tempTargetPhone}
                              onChange={(e) => setTempTargetPhone(e.target.value)}
                              placeholder="08xxxxxxxxx"
                              className="flex-1 bg-white border border-slate-300 px-3 py-1.5 text-xs text-slate-900 font-mono focus:outline-none focus:border-emerald-700"
                            />
                            <button
                              type="button"
                              onClick={handleSaveTargetPhone}
                              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs font-mono uppercase tracking-wider cursor-pointer"
                            >
                              Simpan
                            </button>
                            <button
                              type="button"
                              onClick={handleResetTargetPhoneDefault}
                              className="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-mono cursor-pointer"
                              title="Reset ke default hotline marketing"
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Google Sheets Status */}
                  {(deliveryChannel === 'both' || deliveryChannel === 'sheets') && (
                    <div className="pt-1.5 border-t border-slate-200 flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5 font-mono text-slate-600">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Google Sheets:</span>
                        {googleUser && activeSheet ? (
                          <span className="text-emerald-800 font-semibold truncate max-w-[200px]">
                            {activeSheet.title}
                          </span>
                        ) : (
                          <span className="text-slate-500">Belum terhubung</span>
                        )}
                      </div>
                      {!googleUser ? (
                        <button
                          type="button"
                          onClick={handleGoogleLogin}
                          className="text-emerald-700 hover:text-emerald-900 underline font-mono font-medium cursor-pointer"
                        >
                          Hubungkan Google
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveTab('leads')}
                          className="text-emerald-700 hover:text-emerald-900 underline font-mono font-medium cursor-pointer"
                        >
                          Lihat Sheet ↗
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Preselected Lot Badge */}
                {preselectedLot && (
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200 text-xs font-mono flex items-center justify-between">
                    <span className="text-slate-700">
                      Kavling Terpilih: <strong className="text-slate-900">{preselectedLot.code}</strong> (Blok {preselectedLot.block})
                    </span>
                    <span className="text-emerald-800 font-bold tabular-nums">{preselectedLot.hargaFormatted}</span>
                  </div>
                )}

                {/* Input Calon Pembeli */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 font-mono font-medium mb-1.5">
                      Nama Lengkap Calon Pembeli *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      placeholder="Contoh: Rian Anggara"
                      className="w-full bg-white border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 transition-colors"
                    />
                    {errors.fullName && (
                      <div className="text-red-600 text-xs mt-1 font-mono">{errors.fullName}</div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-600 font-mono font-medium mb-1.5">
                        Nomor WhatsApp Calon Pembeli *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        placeholder="0812-3456-7890"
                        className="w-full bg-white border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 font-mono"
                      />
                      {errors.phone && (
                        <div className="text-red-600 text-xs mt-1 font-mono">{errors.phone}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-600 font-mono font-medium mb-1.5">
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="nama@email.com"
                        className="w-full bg-white border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700"
                      />
                      {errors.email && (
                        <div className="text-red-600 text-xs mt-1 font-mono">{errors.email}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Unit Type Selection */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-mono font-medium mb-1.5">
                    Tipe Unit Pilihan
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {RESIDENCE_COLLECTION.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setSelectedUnitId(u.id)}
                        className={`p-2.5 text-xs text-left border transition-colors cursor-pointer ${
                          selectedUnitId === u.id
                            ? 'border-emerald-700 bg-emerald-50 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <div className="font-semibold text-slate-900 truncate">{u.name}</div>
                        <div className="text-[11px] text-emerald-700 font-mono font-semibold mt-0.5 tabular-nums">{u.priceFormatted}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Survey Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 font-mono font-medium mb-1.5">
                      Rencana Tanggal Survey Lokasi
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-white border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 font-mono font-medium mb-1.5">
                      Pilihan Waktu Kunjungan
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'pagi', label: 'Pagi (09:00)' },
                        { id: 'siang', label: 'Siang (13:00)' },
                        { id: 'sore', label: 'Sore (15:30)' },
                      ].map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setTimeSession(s.id as any)}
                          className={`py-2.5 text-xs font-mono text-center border transition-colors cursor-pointer ${
                            timeSession === s.id
                              ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-semibold'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-mono font-medium mb-1.5">
                    Catatan Tambahan / Pertanyaan KPR
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Misal: Saya ingin konsultasi KPR 20 tahun atau ingin survey akhir pekan ini."
                    className="w-full bg-white border border-slate-300 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700"
                  />
                </div>

                {/* PRIMARY ACTION BUTTON: Single click submission with debounced guard */}
                <div className="space-y-2 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 text-sm uppercase tracking-widest font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-all cursor-pointer shadow-md flex items-center justify-center gap-2.5 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>
                      {isSubmitting
                        ? 'Memproses Data...'
                        : deliveryChannel === 'both'
                        ? 'Kirim Booking: Masuk WhatsApp & Google Sheets'
                        : deliveryChannel === 'sheets'
                        ? 'Simpan Booking ke Google Sheets'
                        : 'Kirim Booking ke WhatsApp'}
                    </span>
                    <Send className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </button>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 font-mono px-1">
                    <span>
                      {deliveryChannel === 'both'
                        ? 'Saluran Dobel: 1x klik membuka WhatsApp & merekam Google Sheets'
                        : deliveryChannel === 'sheets'
                        ? 'Langsung tersimpan rapi ke Google Sheets Anda'
                        : 'Langsung diarahkan ke chat WhatsApp'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        refreshLeads();
                        setActiveTab('leads');
                      }}
                      className="text-emerald-700 hover:text-emerald-900 font-semibold underline cursor-pointer"
                    >
                      Buka Google Sheets
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              /* Confirmation Receipt View */
              <div className="space-y-6 text-center py-2">
                <div className="w-14 h-14 bg-emerald-50 border-2 border-emerald-700 rounded-full flex items-center justify-center mx-auto text-emerald-700">
                  <Check className="w-8 h-8" />
                </div>

                <div>
                  <h4 className="font-serif text-2xl text-slate-900 font-semibold">Booking Berhasil Diproses!</h4>
                  <p className="text-xs text-slate-600 mt-1.5 max-w-md mx-auto leading-relaxed">
                    Data reservasi kavling telah berhasil diproses melalui saluran pilihan Anda.
                  </p>
                </div>

                {/* Status Badges for Channels */}
                <div className="max-w-md mx-auto space-y-2">
                  {(deliveryChannel === 'both' || deliveryChannel === 'whatsapp') && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-left text-xs text-slate-700 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                        <div>
                          <div className="text-[10px] text-emerald-700 uppercase font-mono font-semibold">Saluran WhatsApp:</div>
                          <div className="font-semibold text-slate-900">
                            Tab WhatsApp dibuka ke {formatDisplayPhone(targetPhone)}
                          </div>
                        </div>
                      </div>
                      <a
                        href={waLinkDirect}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 bg-white hover:bg-emerald-100 text-emerald-800 font-mono text-[10px] uppercase tracking-wider transition-colors inline-flex items-center gap-1 border border-emerald-300 shrink-0"
                      >
                        <span>Buka Ulang</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}

                  {(deliveryChannel === 'both' || deliveryChannel === 'sheets') && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-left text-xs text-slate-700 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4 text-emerald-700 shrink-0" />
                        <div>
                          <div className="text-[10px] text-emerald-700 uppercase font-mono font-semibold">Saluran Google Sheets:</div>
                          <div className="font-semibold text-slate-900">
                            {activeSheet ? activeSheet.title : 'Tersimpan di database sistem'}
                          </div>
                        </div>
                      </div>
                      {activeSheet ? (
                        <a
                          href={activeSheet.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-[10px] font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-1 shrink-0"
                        >
                          <span>Buka Sheet</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveTab('leads')}
                          className="px-2.5 py-1 bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 font-mono text-[10px] uppercase tracking-wider inline-flex items-center gap-1 shrink-0"
                        >
                          <span>Lihat Rekap</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Ticket Receipt Box */}
                <div className="max-w-md mx-auto bg-slate-50 border-2 border-emerald-700/30 p-5 text-left relative shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-emerald-700 font-mono font-semibold">
                        Tiket Registrasi Booking
                      </div>
                      <div className="font-serif text-base text-slate-900 font-semibold mt-0.5">
                        The Big Trees Residence
                      </div>
                    </div>
                    <span className="text-xs font-mono font-semibold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2.5 py-1">
                      {bookingCode}
                    </span>
                  </div>

                  <div className="py-3.5 space-y-2 text-xs font-mono">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Pemohon:</span>
                      <span className="text-slate-900 font-sans font-semibold text-right">{fullName}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">WhatsApp:</span>
                      <span className="text-emerald-800 font-semibold">{phone}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Kavling & Unit:</span>
                      <span className="text-slate-900 font-semibold text-right">
                        {preselectedLot ? preselectedLot.code : selectedLotCode} ({selectedUnitObj.name})
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Booking Fee:</span>
                      <span className="text-emerald-800 font-semibold text-right">Rp 5.000.000 (100% Refundable)</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Jadwal Survey:</span>
                      <span className="text-slate-900 font-semibold">{preferredDate} ({timeSession.toUpperCase()})</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>PT. Baraya Cikal Abadi</span>
                    </span>
                    <span className="text-emerald-700 font-mono font-semibold">Status: Terverifikasi</span>
                  </div>
                </div>

                {/* Secondary Action Buttons */}
                <div className="max-w-md mx-auto space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        const summary = `BUKTI REGISTRASI BOOKING KAVLING\nTHE BIG TREES RESIDENCE - PT BARAYA CIKAL ABADI\nNo: ${bookingCode}\nNama: ${fullName}\nNo WA: ${phone}\nEmail: ${email}\nKavling: ${preselectedLot ? preselectedLot.code : selectedLotCode} (${selectedUnitObj.name})\nTanggal Survey: ${preferredDate} (${timeSession.toUpperCase()})\nHotline Marketing: ${formatDisplayPhone(targetPhone)}`;
                        navigator.clipboard.writeText(summary);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 3000);
                      }}
                      className="py-2.5 px-3 text-xs uppercase tracking-wider text-slate-700 bg-white border border-slate-300 hover:border-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer flex items-center justify-center gap-1.5 font-mono"
                    >
                      {copied ? (
                        <>
                          <CheckCheck className="w-3.5 h-3.5 text-emerald-700" />
                          <span className="text-emerald-700 font-semibold">Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Salin Format Chat</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        const ticketText = `================================================
BUKTI REGISTRASI PEMESANAN KAVLING
THE BIG TREES RESIDENCE - SOREANG, BANDUNG
PT. BARAYA CIKAL ABADI
================================================
Nomor Registrasi : ${bookingCode}
Waktu Registrasi : ${new Date().toLocaleString('id-ID')}

DATA PEMOHON:
- Nama Lengkap   : ${fullName}
- Nomor WhatsApp : ${phone}
- Alamat Email   : ${email}

DATA UNIT & KAVLING:
- Kavling Dipilih: ${preselectedLot ? preselectedLot.code : selectedLotCode}
- Tipe Bangunan  : ${selectedUnitObj.name}
- Harga Jual     : ${preselectedLot ? preselectedLot.hargaFormatted : selectedUnitObj.priceFormatted}
- Booking Fee    : Rp 5.000.000 (100% Refundable jika KPR ditolak)
- Program Promo  : FREE DP UNIT & KPR Bank Rekanan (BTN, BSN, Bank DKI, BRI, Mandiri, BNI)

JADWAL SURVEY LOKASI:
- Tanggal Survey : ${preferredDate}
- Sesi Waktu     : ${timeSession.toUpperCase()}
- Catatan        : ${notes || '-'}

LOKASI PROYEK:
Jl. Raya Soreang - Banjaran, Kec. Cangkuang, Kab. Bandung
Marketing Hotline: ${formatDisplayPhone(targetPhone)}
================================================
Simpan bukti ini dan tunjukkan saat kunjungan survey lokasi.
`;
                        const blob = new Blob([ticketText], { type: 'text/plain;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `Tiket-Booking-${bookingCode}.txt`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                        setDownloadSuccess(true);
                        setTimeout(() => setDownloadSuccess(false), 3000);
                      }}
                      className="py-2.5 px-3 text-xs uppercase tracking-wider text-slate-700 bg-white border border-slate-300 hover:border-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer flex items-center justify-center gap-1.5 font-mono"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{downloadSuccess ? 'File Diunduh!' : 'Unduh Tiket (.txt)'}</span>
                    </button>
                  </div>

                  {/* Google Sheets button in receipt */}
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        refreshLeads();
                        setActiveTab('leads');
                      }}
                      className="text-emerald-700 hover:text-emerald-900 font-mono font-semibold underline flex items-center gap-1 cursor-pointer"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      <span>Rekap Lengkap Google Sheets</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="text-slate-600 hover:text-slate-900 font-mono cursor-pointer"
                    >
                      Selesai / Tutup
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
