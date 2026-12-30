import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, Trees, FileText, MessageCircle, Lock } from 'lucide-react';
import { PHONE_NUMBER, PHONE_DISPLAY, WA_LINK } from '../data/residenceData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenPdfViewer: () => void;
  isOwner?: boolean;
  onOpenOwnerPanel?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPdfViewer,
  isOwner,
  onOpenOwnerPanel,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#"
              className="text-xl font-serif tracking-[0.18em] uppercase text-slate-900 hover:text-emerald-700 transition-colors flex items-center gap-2 font-semibold"
            >
              <Trees className="w-5 h-5 text-emerald-700" />
              <span>The Big Trees Residence</span>
            </a>
            <div className="text-[11px] uppercase tracking-widest text-emerald-700 font-mono font-semibold">
              Hunian Modern 2 Lantai Soreang - Banjaran
            </div>
            <p className="text-slate-600 text-xs leading-relaxed max-w-md">
              Kawasan hunian asri modern tropical di Jl. Raya Soreang - Banjaran, Desa Ciluncat, Kec. Cangkuang,
              Kabupaten Bandung. Dilengkapi fasilitas jalan cor beton lebar, biofilter sanitasi ramah lingkungan,
              promo Free DP Unit, dan kerja sama KPR resmi bersama Bank BTN, BSN, Bank DKI, BRI, Mandiri, serta BNI.
            </p>
            <div className="pt-2 text-slate-500 font-mono text-[11px]">
              Pengembang Resmi: <strong className="text-slate-800">PT. Baraya Cikal Abadi</strong>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs uppercase tracking-widest text-slate-900 font-mono font-semibold mb-4">
              Navigasi Halaman
            </div>
            <ul className="space-y-2.5 text-slate-600">
              <li>
                <a href="#koleksi-unit" className="hover:text-emerald-700 transition-colors">
                  Pilihan Tipe Unit 90
                </a>
              </li>
              <li>
                <a href="#denah-dan-interior" className="hover:text-emerald-700 transition-colors">
                  Denah 2D & Rumah Contoh 3D
                </a>
              </li>
              <li>
                <a href="#site-plan" className="hover:text-emerald-700 transition-colors">
                  Site Plan Rencana Tapak Asli
                </a>
              </li>
              <li>
                <a href="#simulasi-kpr" className="hover:text-emerald-700 transition-colors">
                  Kalkulator Angsuran KPR (6 Bank)
                </a>
              </li>
              <li>
                <a href="#artikel-properti" className="hover:text-emerald-700 transition-colors">
                  20 Artikel &amp; Panduan Properti
                </a>
              </li>
              <li>
                <a href="#galeri-foto" className="hover:text-emerald-700 transition-colors">
                  Galeri Foto & Gambar Kerja
                </a>
              </li>
              <li>
                <a href="#lokasi-maps" className="hover:text-emerald-700 transition-colors">
                  Lokasi & Rute Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Marketing Gallery & Official Contact */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs uppercase tracking-widest text-slate-900 font-mono font-semibold mb-4">
              Kontak Marketing Resmi
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-700">
                  Jl. Raya Soreang - Banjaran, Desa Ciluncat, Kec. Cangkuang, Kab. Bandung, Jawa Barat 40377
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-700 shrink-0" />
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="text-slate-900 font-mono hover:text-emerald-700 transition-colors text-sm font-semibold tabular-nums"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 font-mono font-medium hover:underline tabular-nums"
                >
                  WhatsApp: {PHONE_DISPLAY}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="text-slate-700 font-mono">marketing@thebigtreesresidence.com</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat WhatsApp ({PHONE_DISPLAY})</span>
              </a>
              <button
                onClick={onOpenPdfViewer}
                className="px-3.5 py-2 border border-slate-300 hover:border-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 text-slate-700 text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-700" />
                <span>Site Plan DPUPR</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <p className="max-w-2xl leading-relaxed">
            * Seluruh data harga, plafon KPR, dan simulasi angsuran bersumber dari ketentuan resmi
            The Big Trees Residence bekerja sama dengan Bank BTN, BSN, Bank DKI, BRI, Mandiri, dan BNI. Rencana tapak disahkan oleh DPUPR Kabupaten Bandung.
          </p>

          <div className="flex items-center gap-5 shrink-0">
            {onOpenOwnerPanel && (
              <button
                type="button"
                onClick={onOpenOwnerPanel}
                className="flex items-center gap-1.5 text-slate-500 hover:text-emerald-800 transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3 text-emerald-700" />
                <span>{isOwner ? 'Monetisasi AdSense' : 'Panel Pemilik'}</span>
              </button>
            )}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-600 hover:text-emerald-800 transition-colors cursor-pointer font-medium"
              aria-label="Kembali ke atas halaman"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="w-3.5 h-3.5 text-emerald-700" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
