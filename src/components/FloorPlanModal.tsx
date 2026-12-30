import React, { useState } from 'react';
import {
  ResidenceUnit,
  SHOW_UNIT_CONCEPTS,
  ShowUnitItem,
  ARCHITECTURAL_ROOM_POINTS
} from '../data/residenceData';
import {
  X,
  Check,
  ArrowRight,
  Sparkles,
  FileText
} from 'lucide-react';

interface FloorPlanModalProps {
  unit: ResidenceUnit | null;
  onClose: () => void;
  onSelectForKpr: (unit: ResidenceUnit) => void;
  onSelectForBooking: (unit: ResidenceUnit) => void;
}

export const FloorPlanModal: React.FC<FloorPlanModalProps> = ({
  unit,
  onClose,
  onSelectForKpr,
  onSelectForBooking,
}) => {
  if (!unit) return null;

  const [activeTab, setActiveTab] = useState<'denah' | 'interior' | 'spesifikasi' | 'fitur'>('denah');
  const [selectedFloorIndex, setSelectedFloorIndex] = useState(0);
  const [denahViewType, setDenahViewType] = useState<'blueprint-arsitektur' | 'vektor'>('blueprint-arsitektur');

  // Interior 3D Show Unit within Modal
  const [interiorConceptId, setInteriorConceptId] = useState<'alt1-classic' | 'alt2-minimalis'>('alt1-classic');
  const [selectedInteriorPhoto, setSelectedInteriorPhoto] = useState<ShowUnitItem | null>(null);

  const currentFloor = unit.floorPlans[selectedFloorIndex] || unit.floorPlans[0];
  const activeConcept = SHOW_UNIT_CONCEPTS.find((c) => c.id === interiorConceptId) || SHOW_UNIT_CONCEPTS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-700 uppercase tracking-widest font-mono font-semibold">
              <span>{unit.badge}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">2 Lantai · LB {unit.buildingSize} m² / LT {unit.landSize} m²</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-900 font-bold tabular-nums">{unit.priceFormatted}</span>
            </div>
            <h3 className="font-serif text-2xl text-slate-900 font-semibold tracking-tight mt-0.5">
              {unit.name}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
            aria-label="Tutup modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center gap-2 px-6 py-3 border-b border-slate-200 bg-white">
          <button
            onClick={() => setActiveTab('denah')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
              activeTab === 'denah'
                ? 'bg-emerald-700 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70'
            }`}
          >
            Denah Arsitektur 2D
          </button>
          <button
            onClick={() => setActiveTab('interior')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
              activeTab === 'interior'
                ? 'bg-amber-700 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Desain 3D Rumah Contoh</span>
          </button>
          <button
            onClick={() => setActiveTab('spesifikasi')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
              activeTab === 'spesifikasi'
                ? 'bg-emerald-700 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70'
            }`}
          >
            Spesifikasi Bangunan & Material
          </button>
          <button
            onClick={() => setActiveTab('fitur')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
              activeTab === 'fitur'
                ? 'bg-emerald-700 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70'
            }`}
          >
            Keunggulan & Promo Free DP
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 flex-1 space-y-6 bg-white">
          {/* TAB 1: DENAH 2D ARSITEKTUR */}
          {activeTab === 'denah' && (
            <div className="space-y-6">
              {/* Floor Switcher & View Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 border border-slate-200">
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">
                    Pilih Lantai:
                  </div>
                  <div className="flex gap-2 mt-2">
                    {unit.floorPlans.map((floor, idx) => (
                      <button
                        key={floor.level}
                        onClick={() => setSelectedFloorIndex(idx)}
                        className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                          selectedFloorIndex === idx
                            ? 'bg-emerald-700 text-white font-semibold'
                            : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-700'
                        }`}
                      >
                        {floor.level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-1">
                    Format:
                  </span>
                  <button
                    onClick={() => setDenahViewType('blueprint-arsitektur')}
                    className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                      denahViewType === 'blueprint-arsitektur'
                        ? 'bg-emerald-700 text-white font-semibold'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Gambar Denah Asli
                  </button>
                  <button
                    onClick={() => setDenahViewType('vektor')}
                    className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                      denahViewType === 'vektor'
                        ? 'bg-emerald-700 text-white font-semibold'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Skema Vektor
                  </button>
                </div>
              </div>

              {/* View Content */}
              {denahViewType === 'blueprint-arsitektur' ? (
                <div className="border border-slate-200 bg-slate-50 p-6 relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs text-slate-500 font-mono">
                    <span className="text-emerald-800 font-semibold">
                      DENAH ARSITEKTUR RESMI — {currentFloor.level.toUpperCase()}
                    </span>
                    <span>SKALA 1:100 · LUAS BANGUNAN 90 m²</span>
                  </div>

                  <div className="py-6 flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="max-w-md w-full bg-white p-3 flex items-center justify-center border border-slate-200 shadow-xs">
                      <img
                        src={
                          selectedFloorIndex === 0
                            ? '/assets/denah_lantai_1.jpg'
                            : '/assets/denah_lantai_2.jpg'
                        }
                        alt={`Denah ${currentFloor.level}`}
                        className="max-h-[460px] w-auto object-contain"
                      />
                    </div>

                    {/* Room list for this floor */}
                    <div className="flex-1 w-full space-y-3">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold">
                        Distribusi Ruangan {currentFloor.level}:
                      </h4>
                      <div className="space-y-2">
                        {ARCHITECTURAL_ROOM_POINTS.filter((r) =>
                          selectedFloorIndex === 0 ? r.floor === 'Lantai 1' : r.floor === 'Lantai 2'
                        ).map((room) => (
                          <div
                            key={room.num}
                            className="bg-white p-3 border border-slate-200 flex items-start justify-between gap-3"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 text-[11px] font-mono font-bold flex items-center justify-center shrink-0">
                                {room.num}
                              </span>
                              <div>
                                <div className="text-xs text-slate-900 font-semibold">{room.name}</div>
                                <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                                  {room.description}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs text-emerald-800 font-mono font-semibold shrink-0 tabular-nums">{room.size}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Crisp Light Architectural Vector Blueprint Diagram */
                <div className="border border-slate-200 bg-slate-50 p-6 relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs text-slate-500 font-mono">
                    <span className="text-slate-900 font-semibold">THE BIG TREES RESIDENCE — SKEMA VEKTOR {currentFloor.level.toUpperCase()}</span>
                    <span>SKALA 1:100 · LB 90 m²</span>
                  </div>

                  <div className="py-6 flex justify-center">
                    <svg
                      viewBox="0 0 760 420"
                      className="w-full max-w-2xl h-auto border border-slate-200 bg-white shadow-xs"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern id="gridBlueprintModal" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
                        </pattern>
                      </defs>
                      <rect width="760" height="420" fill="#f8fafc" />
                      <rect width="760" height="420" fill="url(#gridBlueprintModal)" />

                      <rect x="100" y="40" width="560" height="340" fill="#ffffff" stroke="#0f172a" strokeWidth="3.5" />

                      {selectedFloorIndex === 0 ? (
                        <g>
                          <rect x="100" y="40" width="260" height="200" fill="#f1f5f9" stroke="#047857" strokeWidth="2" />
                          <text x="230" y="138" fill="#0f172a" fontSize="13" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            CARPORT 2 MOBIL (5.0m × 4.8m)
                          </text>
                          <text x="230" y="158" fill="#047857" fontSize="10" fontFamily="monospace" textAnchor="middle">
                            Rabat Beton &amp; Paving
                          </text>

                          <rect x="100" y="240" width="160" height="140" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
                          <text x="180" y="314" fill="#065f46" fontSize="11" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            TAMAN DEPAN
                          </text>

                          <rect x="360" y="40" width="300" height="200" fill="#ffffff" stroke="#047857" strokeWidth="2" />
                          <text x="510" y="128" fill="#0f172a" fontSize="13" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            LIVING &amp; DINING ROOM
                          </text>
                          <text x="510" y="148" fill="#475569" fontSize="10" fontFamily="monospace" textAnchor="middle">
                            Lantai Granit 60×60
                          </text>

                          <rect x="260" y="240" width="220" height="140" fill="#f8fafc" stroke="#047857" strokeWidth="2" />
                          <text x="370" y="314" fill="#0f172a" fontSize="11" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            KAMAR TIDUR 1
                          </text>

                          <rect x="480" y="240" width="180" height="140" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
                          <text x="570" y="298" fill="#0f172a" fontSize="11" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            DAPUR &amp; BACKYARD
                          </text>
                          <text x="570" y="318" fill="#065f46" fontSize="10" fontFamily="monospace" textAnchor="middle">
                            Taman Sirkulasi Belakang
                          </text>
                        </g>
                      ) : (
                        <g>
                          <rect x="100" y="40" width="340" height="220" fill="#ffffff" stroke="#047857" strokeWidth="2" />
                          <text x="270" y="140" fill="#0f172a" fontSize="14" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            MASTER BEDROOM (4.5m × 3.8m)
                          </text>
                          <text x="270" y="164" fill="#047857" fontSize="10" fontFamily="monospace" textAnchor="middle">
                            Akses Langsung ke Balkon Depan
                          </text>

                          <rect x="100" y="260" width="200" height="120" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
                          <text x="200" y="324" fill="#065f46" fontSize="11" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            BALKON KISI KAYU
                          </text>

                          <rect x="440" y="40" width="220" height="180" fill="#f8fafc" stroke="#047857" strokeWidth="2" />
                          <text x="550" y="132" fill="#0f172a" fontSize="12" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            KAMAR TIDUR 2 (ANAK)
                          </text>

                          <rect x="300" y="260" width="360" height="120" fill="#f1f5f9" stroke="#047857" strokeWidth="2" />
                          <text x="480" y="324" fill="#0f172a" fontSize="11" fontWeight="600" fontFamily="monospace" textAnchor="middle">
                            RUANG KELUARGA &amp; KM 2
                          </text>
                        </g>
                      )}
                    </svg>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: DESAIN 3D RUMAH CONTOH (2 ALTERNATIF) */}
          {activeTab === 'interior' && (
            <div className="space-y-6">
              {/* Concept Selector */}
              <div className="flex flex-wrap items-center gap-3 bg-slate-50 p-3.5 border border-slate-200">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest mr-2">
                  Pilih Konsep Desain:
                </span>
                <button
                  onClick={() => {
                    setInteriorConceptId('alt1-classic');
                    setSelectedInteriorPhoto(null);
                  }}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    interiorConceptId === 'alt1-classic'
                      ? 'bg-amber-700 text-white font-semibold'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-amber-700'
                  }`}
                >
                  Alternatif 1: Modern Classic Luxury
                </button>
                <button
                  onClick={() => {
                    setInteriorConceptId('alt2-minimalis');
                    setSelectedInteriorPhoto(null);
                  }}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    interiorConceptId === 'alt2-minimalis'
                      ? 'bg-emerald-700 text-white font-semibold'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-700'
                  }`}
                >
                  Alternatif 2: Modern Minimalis Japandi
                </button>
              </div>

              {/* Concept Info Banner */}
              <div className="p-4 bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-mono text-emerald-700 font-semibold uppercase tracking-wider">
                    {activeConcept.badge} · {activeConcept.items.length} Sudut Pandang 3D
                  </div>
                  <a
                    href={activeConcept.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-slate-700 hover:text-emerald-800 flex items-center gap-1 font-medium"
                  >
                    <FileText className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Lihat PDF Lengkap</span>
                  </a>
                </div>
                <div className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {activeConcept.description}
                </div>
              </div>

              {/* Photos Gallery Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[460px] overflow-y-auto p-1">
                {activeConcept.items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedInteriorPhoto(item)}
                    className="group bg-white border border-slate-200 hover:border-emerald-700 overflow-hidden cursor-pointer transition-all flex flex-col justify-between shadow-xs"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute top-1.5 left-1.5 bg-white/95 border border-slate-200 px-1.5 py-0.5 text-[9px] font-mono text-emerald-800 font-semibold">
                        Hal. {item.pageNumber}
                      </div>
                    </div>
                    <div className="p-2.5">
                      <div className="text-xs font-semibold text-slate-900 line-clamp-1 group-hover:text-emerald-800 transition-colors">
                        {item.title}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                        {item.roomCategory}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Single photo inspect card within modal */}
              {selectedInteriorPhoto && (
                <div className="p-4 bg-slate-50 border border-emerald-300 flex flex-col md:flex-row items-center gap-6">
                  <div className="max-w-md w-full overflow-hidden bg-white border border-slate-200">
                    <img
                      src={selectedInteriorPhoto.imageSrc}
                      alt={selectedInteriorPhoto.title}
                      className="w-full h-auto object-contain max-h-[320px]"
                    />
                  </div>
                  <div className="flex-1 space-y-2 text-left">
                    <div className="text-xs font-mono text-emerald-700 font-semibold uppercase tracking-wider">
                      {selectedInteriorPhoto.roomCategory} · Halaman {selectedInteriorPhoto.pageNumber}
                    </div>
                    <h4 className="font-serif text-lg text-slate-900 font-semibold">
                      {selectedInteriorPhoto.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {selectedInteriorPhoto.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 text-[11px] font-mono text-emerald-800">
                      {selectedInteriorPhoto.highlights.map((hl, i) => (
                        <React.Fragment key={i}>
                          {i > 0 && <span className="text-slate-300" aria-hidden="true">·</span>}
                          <span>{hl}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SPESIFIKASI BANGUNAN */}
          {activeTab === 'spesifikasi' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {unit.specifications.map((specGroup, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 p-5">
                  <h4 className="text-xs uppercase tracking-widest text-emerald-700 font-mono font-semibold pb-2 mb-4 border-b border-slate-200">
                    {specGroup.category}
                  </h4>
                  <div className="space-y-3.5">
                    {specGroup.details.map((item, i) => (
                      <div key={i} className="text-xs">
                        <div className="text-slate-500 font-mono">{item.label}</div>
                        <div className="text-slate-900 font-semibold mt-0.5 leading-snug">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: KEUNGGULAN & FITUR */}
          {activeTab === 'fitur' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {unit.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 bg-slate-50 border border-slate-200"
                  >
                    <div className="w-5 h-5 bg-emerald-50 border border-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-900 tracking-wide">{feature}</div>
                      <div className="text-[11px] text-slate-600 mt-1">
                        Spesifikasi resmi PT. Baraya Cikal Abadi di The Big Trees Residence.
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center gap-6 text-xs text-slate-500 font-mono">
            <div>
              <span>LT: </span>
              <span className="text-slate-900 font-semibold tabular-nums">{unit.landSize} m²</span>
            </div>
            <div>
              <span>LB: </span>
              <span className="text-slate-900 font-semibold tabular-nums">{unit.buildingSize} m²</span>
            </div>
            <div>
              <span>Harga: </span>
              <span className="text-emerald-800 font-serif text-base font-semibold tabular-nums">{unit.priceFormatted}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onSelectForKpr(unit);
              }}
              className="px-4 py-2 text-xs uppercase tracking-wider text-slate-800 bg-white border border-slate-300 hover:border-emerald-700 hover:text-emerald-800 font-medium transition-colors cursor-pointer"
            >
              Simulasi Angsuran KPR
            </button>
            <button
              onClick={() => {
                onClose();
                onSelectForBooking(unit);
              }}
              className="px-5 py-2 text-xs uppercase tracking-widest font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors cursor-pointer flex items-center gap-2 shadow-xs"
            >
              <span>Booking Unit Ini</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
