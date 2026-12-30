import React from 'react';
import { X, Download, FileText, ExternalLink, ShieldCheck, MapPin } from 'lucide-react';
import { PDF_SITE_PLAN_PATH } from '../data/residenceData';

interface OfficialPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfficialPdfModal: React.FC<OfficialPdfModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const currentPdfPath = PDF_SITE_PLAN_PATH;
  const currentFileName = '02._SITE_PLAN_-_BIG_TREES_RESIDENCE.pdf';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-700 font-semibold">
                Dokumen Legal Pengembang & DPUPR
              </div>
              <h3 className="font-serif text-lg sm:text-xl text-slate-900 font-semibold tracking-tight">
                Site Plan Resmi — Rencana Tapak The Big Trees Residence (Skala 1:500)
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer hover:bg-slate-200/70"
            aria-label="Tutup PDF modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Action Controls & Direct Download Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-700 shrink-0" />
            <span>Dokumen Cetak Asli: Blok A, B, C & Fasilitas Jalan Cor Beton</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={currentPdfPath}
              download={currentFileName}
              className="px-4 py-2 text-xs uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-800 font-semibold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh File Site Plan PDF</span>
            </a>

            <a
              href={currentPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs uppercase tracking-wider text-slate-700 hover:text-emerald-800 border border-slate-300 hover:border-emerald-700 hover:bg-emerald-50 transition-colors flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Buka di Tab Baru</span>
            </a>
          </div>
        </div>

        {/* PDF Embedded Frame & Content */}
        <div className="flex-1 min-h-[500px] max-h-[72vh] bg-slate-100 relative flex flex-col">
          <iframe
            src={`${currentPdfPath}#toolbar=1&navpanes=0`}
            title="Site Plan Resmi The Big Trees Residence"
            className="w-full h-full flex-1 border-0"
          />
        </div>

        {/* Footer Notes from DPUPR */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-600 font-mono gap-2">
          <span className="flex items-center gap-2 text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Pengesahan Rencana Tapak PT. Baraya Cikal Abadi & Dinas PUTR Kabupaten Bandung</span>
          </span>
          <span className="text-emerald-700 font-medium flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Jl. Raya Soreang - Banjaran, Desa Ciluncat, Kec. Cangkuang</span>
          </span>
        </div>
      </div>
    </div>
  );
};
