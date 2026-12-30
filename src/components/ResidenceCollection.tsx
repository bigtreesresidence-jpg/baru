import React, { useState } from 'react';
import { RESIDENCE_COLLECTION, ResidenceUnit } from '../data/residenceData';
import { EstateVisual } from './EstateVisual';
import { Layers, ArrowUpRight, Calculator } from 'lucide-react';

interface ResidenceCollectionProps {
  onSelectUnit: (unit: ResidenceUnit) => void;
  onSelectForKpr: (unit: ResidenceUnit) => void;
  onSelectForBooking: (unit: ResidenceUnit) => void;
}

export const ResidenceCollection: React.FC<ResidenceCollectionProps> = ({
  onSelectUnit,
  onSelectForKpr,
  onSelectForBooking,
}) => {
  const [filter, setFilter] = useState<'all' | 'blok-a' | 'blok-b' | 'blok-c'>('all');

  const filteredUnits = RESIDENCE_COLLECTION.filter((unit) => {
    if (filter === 'blok-a') return unit.id === 'tipe-90-98-grand';
    if (filter === 'blok-b') return unit.id === 'tipe-90-84-pine';
    if (filter === 'blok-c') return unit.id === 'tipe-90-72-cedar';
    return true;
  });

  return (
    <section id="koleksi-unit" className="py-24 bg-white border-t border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Heading & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-emerald-700 mb-3">
              Pilihan Tipe Unit 2 Lantai
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-slate-900 tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Koleksi Hunian The Big Trees Residence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Semua unit mengusung luas bangunan 90 m² dengan rancangan 2 lantai fungsional.
              Didukung program <strong className="text-slate-900 font-semibold">Free DP Unit</strong> serta pembiayaan KPR rekanan <strong className="text-emerald-800 font-semibold">BTN, BSN, Bank DKI, BRI, Mandiri &amp; BNI</strong>.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-md shrink-0">
            {[
              { id: 'all', label: 'Semua Tipe' },
              { id: 'blok-a', label: 'Blok A (ROW 8M)' },
              { id: 'blok-b', label: 'Blok B (ROW 7M)' },
              { id: 'blok-c', label: 'Blok C (ROW 6M)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Units Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredUnits.map((unit) => {
            const visualType =
              unit.id === 'tipe-90-98-grand'
                ? 'grand'
                : unit.id === 'tipe-90-84-pine'
                ? 'pine'
                : 'cedar';

            return (
              <div
                key={unit.id}
                className="bg-white border border-slate-200 hover:border-emerald-600/40 transition-all duration-200 flex flex-col justify-between group overflow-hidden rounded-lg shadow-sm hover:shadow-lg"
              >
                {/* Visual Header */}
                <div className="relative overflow-hidden aspect-[16/9] bg-slate-100">
                  {unit.image ? (
                    <img
                      src={unit.image}
                      alt={unit.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <EstateVisual type={visualType} aspectRatio="16:9" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
                    <span className="bg-slate-950/75 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-emerald-300 rounded-sm">
                      {unit.badge}
                    </span>
                    <span className="bg-slate-950/75 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono tabular-nums rounded-sm">
                      LB {unit.buildingSize} / LT {unit.landSize} m²
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 text-[11px] font-medium text-white/95">
                    Foto Asli Unit Siap Huni
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2">
                      <span>{unit.floors} Lantai</span>
                      <span aria-hidden="true">·</span>
                      <span>Booking Rp 5 Jt</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 font-semibold">Free DP Unit</span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-slate-900 tracking-tight mb-2">
                      {unit.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                      {unit.description}
                    </p>

                    {/* Room & Capacity Specs */}
                    <div className="grid grid-cols-4 gap-2 py-4 border-y border-slate-100 text-center text-xs">
                      <div>
                        <div className="text-slate-900 text-lg font-serif font-semibold tabular-nums">{unit.bedrooms}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">Kamar Tidur</div>
                      </div>
                      <div>
                        <div className="text-slate-900 text-lg font-serif font-semibold tabular-nums">{unit.bathrooms}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">Kamar Mandi</div>
                      </div>
                      <div>
                        <div className="text-slate-900 text-lg font-serif font-semibold tabular-nums">{unit.garages}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">Carport</div>
                      </div>
                      <div>
                        <div className="text-emerald-700 text-lg font-serif font-semibold tabular-nums">{unit.floors}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">Lantai</div>
                      </div>
                    </div>

                    {/* Bullet Highlights */}
                    <ul className="mt-4 space-y-2 text-xs text-slate-600">
                      {unit.features.slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Actions Footer */}
                  <div className="mt-8 pt-5 border-t border-slate-100">
                    <div className="flex items-baseline justify-between mb-4">
                      <span className="text-xs text-slate-500 font-medium">
                        Harga Jual Unit
                      </span>
                      <span className="text-2xl font-serif text-emerald-800 font-semibold tabular-nums">
                        {unit.priceFormatted}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onSelectUnit(unit)}
                        className="w-full py-2.5 px-3 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer rounded-sm whitespace-nowrap"
                      >
                        <Layers className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Denah & Spek</span>
                      </button>

                      <button
                        onClick={() => onSelectForKpr(unit)}
                        className="w-full py-2.5 px-3 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer rounded-sm whitespace-nowrap"
                      >
                        <Calculator className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Simulasi KPR</span>
                      </button>
                    </div>

                    <button
                      onClick={() => onSelectForBooking(unit)}
                      className="w-full mt-2.5 py-3 px-4 text-xs tracking-wide font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-sm shadow-sm whitespace-nowrap"
                    >
                      <span>Booking Kavling (Rp 5 Juta)</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
