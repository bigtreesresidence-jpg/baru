import React from 'react';
import { Trees, Compass, ShieldCheck, Droplets } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  const pillars = [
    {
      index: '01',
      title: 'Hunian 2 Lantai Modern Tropical',
      description:
        'Seluruh unit mengusung rancang bangun 2 lantai seluas 90 m² dengan tata ruang efisien 3 kamar tidur, plafon tinggi, bukaan kaca optimal, dan balkon santai berudara sejuk.',
      detail: 'Luas Bangunan 90 m² · 3 Kamar Tidur · 2 Lantai',
      icon: Compass,
    },
    {
      index: '02',
      title: 'Infrastruktur Jalan Cor Beton Lebar',
      description:
        'Akses jalan internal dirancang sangat leluasa dengan ROW 8 meter (Blok A), ROW 7 meter (Blok B), dan ROW 6 meter (Blok C) beralas cor beton tebal dan paving block rapi.',
      detail: 'Boulevard ROW 8M · ROW 7M · ROW 6M',
      icon: Trees,
    },
    {
      index: '03',
      title: 'Drainase Ramah Lingkungan & Biofilter',
      description:
        'Sistem tata kelola lingkungan terencana dengan saluran irigasi Cisalak, sistem biofilter, bak penampungan air limbah tertutup, kolam resapan, serta fasilitas TPS 3R.',
      detail: 'Saluran Irigasi Cisalak · Kolam Resapan · TPS 3R',
      icon: Droplets,
    },
    {
      index: '04',
      title: 'One Gate System & Area Komersial Ruko',
      description:
        'Keamanan terpusat 24 jam dengan gerbang pos jaga di akses masuk Jl. Raya Soreang - Banjaran, dilengkapi kavling ruko komersial dan area parkir ruko mandiri di bagian depan.',
      detail: 'Pos Jaga 24 Jam · Ruko Komersial Kav. 112,5',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="fasilitas-kawasan" className="py-24 bg-slate-50 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-semibold tracking-wider text-emerald-700 mb-3">
            Standar Kawasan Residensial
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-slate-900 font-semibold tracking-tight leading-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Kenyamanan Hidup Asri di Koridor Soreang Banjaran
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal leading-relaxed">
            The Big Trees Residence memadukan keindahan alam pegunungan Bandung Selatan dengan kemudahan
            akses perkotaan. Ditunjang fasilitas infrastruktur tertata, lingkungan hijau bebas banjir, dan
            legalitas terjamin oleh <strong className="text-slate-900 font-semibold">PT. Baraya Cikal Abadi</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.index}
                className="flex flex-col justify-between p-7 bg-white border border-slate-200 hover:border-emerald-600/40 transition-all duration-200 rounded-lg shadow-sm hover:shadow-md group hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl text-emerald-700 font-semibold tabular-nums">
                      {pillar.index}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-emerald-700 transition-colors" />
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-slate-900 mb-3 leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 font-medium">
                  {pillar.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
