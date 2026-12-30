import React from 'react';
import { CheckCircle2, Landmark } from 'lucide-react';
import { PARTNER_BANKS } from '../data/residenceData';
import { BankLogo } from './BankLogo';

export const DeveloperHeritage: React.FC = () => {
  const credentials = [
    {
      label: 'Pengembang Resmi',
      value: 'PT. Baraya Cikal Abadi',
      note: 'Developer terpercaya di Kabupaten Bandung dan Jawa Barat',
    },
    {
      label: 'Pengesahan Rencana Tapak',
      value: 'DPUPR Kab. Bandung',
      note: 'SK No. 648.11 / 3244 - DPUPR Bidang Tata Ruang September 2024',
    },
    {
      label: 'Legalitas Kavling',
      value: 'SHM & PBG Ready',
      note: 'Sertifikat siap akad kredit dengan seluruh bank rekanan KPR',
    },
    {
      label: 'Garansi Konsumen',
      value: '100% Refundable',
      note: 'Booking fee Rp 5 Juta kembali utuh jika pengajuan KPR tidak disetujui',
    },
  ];

  const scrollToKpr = () => {
    document.getElementById('simulasi-kpr')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="text-xs uppercase tracking-[0.22em] text-emerald-700 mb-3 font-mono font-semibold">
              Integritas &amp; Kepastian Legalitas
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-slate-900 tracking-tight leading-tight mb-5">
              Komitmen PT. Baraya Cikal Abadi
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              The Big Trees Residence dikembangkan dengan prinsip kepastian hukum dan transparansi mutlak.
              Rencana tapak telah disahkan secara resmi oleh <strong className="text-slate-900 font-semibold">Dinas Pekerjaan Umum dan Tata Ruang (DPUPR) Kabupaten Bandung</strong>{' '}
              serta memenuhi seluruh regulasi sempadan jalan raya, saluran irigasi, dan ruang terbuka hijau.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-1 text-xs text-slate-700 font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Pengesahan DPUPR Kab. Bandung</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>One Gate System &amp; Pos Keamanan</span>
              </div>
            </div>
          </div>

          {/* Right Credentials Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {credentials.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:border-emerald-300 transition-colors"
              >
                <div className="text-xl sm:text-2xl font-serif text-emerald-800 font-semibold mb-2">
                  {item.value}
                </div>
                <div>
                  <div className="text-xs text-slate-900 font-semibold tracking-wide">{item.label}</div>
                  <div className="text-xs text-slate-500 mt-1 leading-relaxed">{item.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Official Banking Partners Logo Wall */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 font-semibold mb-2">
                <Landmark className="w-4 h-4" />
                <span>Kerja Sama Perbankan Resmi</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900">
                Didukung 6 Bank Rekanan KPR Konvensional &amp; Syariah
              </h3>
            </div>
            <button
              type="button"
              onClick={scrollToKpr}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              Bandingkan Simulasi 6 Bank →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PARTNER_BANKS.map((bank) => (
              <button
                key={bank.id}
                type="button"
                onClick={scrollToKpr}
                className="group bg-white border border-slate-200 hover:border-emerald-700/60 hover:shadow-md p-5 flex flex-col items-center justify-between gap-3 transition-all cursor-pointer text-center"
              >
                <div className="h-10 flex items-center justify-center w-full">
                  <BankLogo
                    bankId={bank.id}
                    size="md"
                    className="max-w-[130px] transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="pt-2.5 border-t border-slate-100 w-full">
                  <div className="text-xs font-semibold text-slate-900 leading-tight">
                    {bank.name}
                  </div>
                  <div className="text-[10px] font-mono text-emerald-700 mt-0.5">
                    Mulai {bank.defaultRate.toFixed(2)}%
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
