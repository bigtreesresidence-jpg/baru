import React, { useState, useEffect } from 'react';
import {
  X,
  DollarSign,
  Check,
  Copy,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Eye,
  Sparkles,
} from 'lucide-react';
import {
  AdSenseConfig,
  buildAdsTxtLine,
  isValidPublisherId,
  isValidSlotId,
} from '../services/adsenseService';

interface AdSenseSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AdSenseConfig;
  ownerEmail: string;
  onSave: (nextConfig: AdSenseConfig) => Promise<void>;
}

export const AdSenseSettingsModal: React.FC<AdSenseSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  ownerEmail,
  onSave,
}) => {
  const [form, setForm] = useState<AdSenseConfig>(config);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedAdsTxt, setCopiedAdsTxt] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(config);
      setErrorMsg(null);
      setSuccessMsg(null);
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const publisherValid = isValidPublisherId(form.publisherId);
  const slotTopValid = isValidSlotId(form.slotTopBanner);
  const slotArticleValid = isValidSlotId(form.slotInArticle);
  const slotBottomValid = isValidSlotId(form.slotBottomBanner);
  const adsTxtLine = buildAdsTxtLine(form.publisherId);

  const handleCopyAdsTxt = async () => {
    try {
      await navigator.clipboard.writeText(adsTxtLine);
      setCopiedAdsTxt(true);
      setTimeout(() => setCopiedAdsTxt(false), 2000);
    } catch {
      setCopiedAdsTxt(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!publisherValid) {
      setErrorMsg('Publisher ID harus diawali "ca-pub-" diikuti 16 digit angka (contoh: ca-pub-1234567890123456).');
      return;
    }
    if (!slotTopValid || !slotArticleValid || !slotBottomValid) {
      setErrorMsg('Kode Slot ID harus berupa 6–20 digit angka tanpa spasi atau huruf.');
      return;
    }
    if (form.enabled && !form.publisherId.trim()) {
      setErrorMsg('Masukkan Publisher ID Google AdSense terlebih dahulu sebelum mengaktifkan monetisasi.');
      return;
    }

    setSaving(true);
    try {
      await onSave({
        ...form,
        publisherId: form.publisherId.trim(),
        slotTopBanner: form.slotTopBanner.trim(),
        slotInArticle: form.slotInArticle.trim(),
        slotBottomBanner: form.slotBottomBanner.trim(),
      });
      setSuccessMsg('Pengaturan monetisasi Google AdSense berhasil disimpan & langsung aktif di website.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menyimpan pengaturan AdSense.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adsense-modal-title"
    >
      <div className="bg-white border border-slate-200 w-full max-w-2xl shadow-2xl my-8 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="adsense-modal-title"
                className="font-serif text-xl sm:text-2xl font-semibold text-slate-900"
              >
                Monetisasi Google AdSense
              </h2>
              <div className="text-[11px] font-mono text-emerald-700 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Khusus Pemilik: {ownerEmail}</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
            aria-label="Tutup panel AdSense"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5">
              <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Master Switch */}
          <div className="p-4 border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Aktifkan Monetisasi Google AdSense
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Memuat skrip resmi <code className="text-emerald-800 font-mono">adsbygoogle.js</code> dan meta verifikasi akun AdSense otomatis.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={form.enabled}
                onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
              />
              <div className="w-11 h-6 bg-slate-300 peer-checked:bg-emerald-700 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:w-5 after:h-5 after:transition-all peer-checked:after:translate-x-5" />
            </label>
          </div>

          {/* Publisher ID */}
          <div className="space-y-1.5">
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold">
              Google AdSense Publisher ID
            </label>
            <input
              type="text"
              value={form.publisherId}
              onChange={(e) => setForm({ ...form, publisherId: e.target.value })}
              placeholder="ca-pub-1234567890123456"
              className={`w-full px-3.5 py-2.5 border text-sm font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 ${
                publisherValid
                  ? 'border-slate-300 focus:border-emerald-700 focus:ring-emerald-700/15'
                  : 'border-red-400 focus:border-red-600 focus:ring-red-600/15'
              }`}
            />
            <p className="text-[11px] text-slate-500">
              Salin dari Dasbor AdSense → Akun → Informasi Akun (diawali <span className="font-mono text-slate-700">ca-pub-</span> diikuti 16 angka).
            </p>
          </div>

          {/* 3 Ad Slots */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold">
              Kode Data-Ad-Slot Penempatan Iklan (Opsional)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-slate-600 font-medium mb-1">
                  Slot Banner Atas
                </label>
                <input
                  type="text"
                  value={form.slotTopBanner}
                  onChange={(e) => setForm({ ...form, slotTopBanner: e.target.value })}
                  placeholder="1234567890"
                  className={`w-full px-3 py-2 border text-xs font-mono bg-white text-slate-900 focus:outline-none ${
                    slotTopValid ? 'border-slate-300 focus:border-emerald-700' : 'border-red-400'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-600 font-medium mb-1">
                  Slot Dalam Artikel
                </label>
                <input
                  type="text"
                  value={form.slotInArticle}
                  onChange={(e) => setForm({ ...form, slotInArticle: e.target.value })}
                  placeholder="2345678901"
                  className={`w-full px-3 py-2 border text-xs font-mono bg-white text-slate-900 focus:outline-none ${
                    slotArticleValid ? 'border-slate-300 focus:border-emerald-700' : 'border-red-400'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-600 font-medium mb-1">
                  Slot Banner Bawah
                </label>
                <input
                  type="text"
                  value={form.slotBottomBanner}
                  onChange={(e) => setForm({ ...form, slotBottomBanner: e.target.value })}
                  placeholder="3456789012"
                  className={`w-full px-3 py-2 border text-xs font-mono bg-white text-slate-900 focus:outline-none ${
                    slotBottomValid ? 'border-slate-300 focus:border-emerald-700' : 'border-red-400'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="p-3.5 border border-slate-200 flex items-start gap-3 cursor-pointer hover:bg-slate-50 transition-colors">
              <input
                type="checkbox"
                checked={form.autoAdsEnabled}
                onChange={(e) => setForm({ ...form, autoAdsEnabled: e.target.checked })}
                className="mt-0.5 accent-emerald-700 w-4 h-4"
              />
              <div>
                <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Auto Ads Google</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Biarkan Google menempatkan iklan otomatis meski kode slot manual kosong.
                </p>
              </div>
            </label>

            <label className="p-3.5 border border-slate-200 flex items-start gap-3 cursor-pointer hover:bg-slate-50 transition-colors">
              <input
                type="checkbox"
                checked={form.showPreviewPlaceholders}
                onChange={(e) => setForm({ ...form, showPreviewPlaceholders: e.target.checked })}
                className="mt-0.5 accent-emerald-700 w-4 h-4"
              />
              <div>
                <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Preview Posisi Slot (Pemilik)</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Tampilkan kotak lokasi slot iklan hanya saat Anda login sebagai pemilik.
                </p>
              </div>
            </label>
          </div>

          {/* ads.txt Helper */}
          <div className="p-4 bg-slate-900 text-slate-100 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                Cuplikan Wajib ads.txt
              </span>
              <button
                type="button"
                onClick={handleCopyAdsTxt}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedAdsTxt ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAdsTxt ? 'Tersalin' : 'Salin ads.txt'}</span>
              </button>
            </div>
            <code className="block text-xs font-mono text-slate-200 break-all bg-slate-950/70 px-3 py-2 border border-slate-800">
              {adsTxtLine}
            </code>
          </div>

          {/* Actions */}
          <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Simpan Pengaturan AdSense</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
