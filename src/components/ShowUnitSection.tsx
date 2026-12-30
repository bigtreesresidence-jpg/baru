import React, { useState } from 'react';
import {
  SHOW_UNIT_CONCEPTS,
  ShowUnitConcept,
  ShowUnitItem,
  ARCHITECTURAL_ROOM_POINTS,
  ArchitecturalRoomPoint,
  WA_LINK
} from '../data/residenceData';
import {
  Sparkles,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  Compass,
  MessageCircle,
  Eye,
  FileText,
} from 'lucide-react';

interface ShowUnitSectionProps {
  onOpenBooking: () => void;
  onOpenKpr: () => void;
}

export const ShowUnitSection: React.FC<ShowUnitSectionProps> = ({
  onOpenBooking,
  onOpenKpr
}) => {
  const [mainViewMode, setMainViewMode] = useState<'denah' | 'interior'>('denah');
  const [selectedFloorPlan, setSelectedFloorPlan] = useState<'both' | 'lantai-1' | 'lantai-2'>('both');
  const [selectedRoomPoint, setSelectedRoomPoint] = useState<ArchitecturalRoomPoint | null>(null);
  const [activeConceptId, setActiveConceptId] = useState<'alt1-classic' | 'alt2-minimalis'>('alt1-classic');
  const [roomFilter, setRoomFilter] = useState<string>('Semua');

  const [lightboxItem, setLightboxItem] = useState<{
    concept: ShowUnitConcept;
    item: ShowUnitItem;
    index: number;
  } | null>(null);

  const [isBlueprintZoomOpen, setIsBlueprintZoomOpen] = useState(false);

  const currentConcept =
    SHOW_UNIT_CONCEPTS.find((c) => c.id === activeConceptId) || SHOW_UNIT_CONCEPTS[0];

  const roomCategories = [
    'Semua',
    'Ruang Tamu & Foyer',
    'Dapur & Ruang Makan',
    'Courtyard & Taman',
    'Kamar Tidur & Kerja',
    'Balkon & Servis'
  ];

  const filteredItems = currentConcept.items.filter((item) => {
    if (roomFilter === 'Semua') return true;
    return item.roomCategory === roomFilter;
  });

  const handleOpenLightbox = (item: ShowUnitItem) => {
    const idx = currentConcept.items.findIndex((i) => i.id === item.id);
    setLightboxItem({
      concept: currentConcept,
      item,
      index: idx >= 0 ? idx : 0
    });
  };

  const handlePrevLightbox = () => {
    if (!lightboxItem) return;
    const newIdx =
      lightboxItem.index > 0
        ? lightboxItem.index - 1
        : lightboxItem.concept.items.length - 1;
    setLightboxItem({
      ...lightboxItem,
      item: lightboxItem.concept.items[newIdx],
      index: newIdx
    });
  };

  const handleNextLightbox = () => {
    if (!lightboxItem) return;
    const newIdx =
      lightboxItem.index < lightboxItem.concept.items.length - 1
        ? lightboxItem.index + 1
        : 0;
    setLightboxItem({
      ...lightboxItem,
      item: lightboxItem.concept.items[newIdx],
      index: newIdx
    });
  };

  return (
    <section
      id="denah-dan-interior"
      className="py-24 bg-slate-50 border-t border-slate-200/80 relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-700 mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Dokumen Arsitektur & Desain Resmi</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-slate-900 tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Denah Layout & Desain Rumah Contoh
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Rancangan arsitektur 2 lantai The Big Trees Residence (LB 90 m²) dengan tata ruang optimal,
            ventilasi silang alami, serta 2 alternatif konsep interior: <strong className="text-slate-900 font-semibold">Modern Classic Luxury</strong> dan <strong className="text-slate-900 font-semibold">Modern Minimalis Japandi</strong>.
          </p>

          {/* Primary View Switcher: Denah 2D vs Interior 3D */}
          <div className="mt-8 inline-flex flex-wrap justify-center p-1.5 bg-white border border-slate-200 rounded-md shadow-sm">
            <button
              onClick={() => setMainViewMode('denah')}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide rounded-sm transition-all cursor-pointer whitespace-nowrap ${
                mainViewMode === 'denah'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>1. Denah Layout Arsitektur (2D)</span>
            </button>
            <button
              onClick={() => setMainViewMode('interior')}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide rounded-sm transition-all cursor-pointer whitespace-nowrap ${
                mainViewMode === 'interior'
                  ? 'bg-amber-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>2. Desain 3D Rumah Contoh (2 Alternatif)</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: DENAH LAYOUT ARSITEKTUR RESMI (2D) */}
        {mainViewMode === 'denah' && (
          <div className="space-y-8">
            {/* Floor Selection & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 border border-slate-200 rounded-md shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500 mr-2">
                  Tampilan Denah:
                </span>
                {[
                  { id: 'both', label: 'Lantai 1 & 2 Lengkap' },
                  { id: 'lantai-1', label: 'Lantai 1 (Ground Floor)' },
                  { id: 'lantai-2', label: 'Lantai 2 (Upper Floor)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedFloorPlan(opt.id as any)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      selectedFloorPlan === opt.id
                        ? 'bg-emerald-700 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsBlueprintZoomOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-emerald-800 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-colors rounded-sm cursor-pointer whitespace-nowrap"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Perbesar Fullscreen</span>
                </button>
                <a
                  href="/assets/aistudio/INTERIOR_RUMAH_CONTOH_MINIMALIS-1_cae01acd.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 hover:border-slate-400 bg-white transition-colors rounded-sm cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Buka PDF Denah</span>
                </a>
              </div>
            </div>

            {/* Blueprint Image Display & 14-Point Room Guide */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Blueprint Image */}
              <div className="lg:col-span-7 bg-white border border-slate-200 p-5 rounded-md shadow-sm relative">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs text-slate-500 mb-4">
                  <span className="text-slate-900 font-semibold">Denah Layout Resmi Pengembang</span>
                  <span className="font-mono tabular-nums">Skala 1:100 · LB 90 m²</span>
                </div>

                <div
                  className="relative group cursor-zoom-in bg-slate-50 border border-slate-100 rounded-sm overflow-hidden flex items-center justify-center p-3 min-h-[460px]"
                  onClick={() => setIsBlueprintZoomOpen(true)}
                >
                  <img
                    src={
                      selectedFloorPlan === 'both'
                        ? '/assets/denah_layout_arsitektur_official.jpg'
                        : selectedFloorPlan === 'lantai-1'
                        ? '/assets/denah_lantai_1.jpg'
                        : '/assets/denah_lantai_2.jpg'
                    }
                    alt="Denah Arsitektur The Big Trees Residence"
                    className="max-h-[580px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />

                  <div className="absolute bottom-4 right-4 bg-slate-900/85 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-white rounded-sm flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Klik untuk memperbesar</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
                  <span>Indikator Merah: Titik Kamera 3D</span>
                  <span>·</span>
                  <span>Indikator Biru: Kamar Mandi / Servis</span>
                  <span>·</span>
                  <span>Area Hijau: Inner Courtyard Zen</span>
                </div>
              </div>

              {/* Right Column: 14 Architectural Room Points Directory */}
              <div className="lg:col-span-5 bg-white border border-slate-200 p-5 rounded-md shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-slate-900">Panduan Zona Ruangan (1 – 14)</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Klik nomor ruangan untuk melihat spesifikasi detail:
                    </p>
                  </div>
                  <span className="text-xs font-mono font-medium text-emerald-800">
                    14 Zona
                  </span>
                </div>

                <div className="max-h-[500px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                  {ARCHITECTURAL_ROOM_POINTS.map((room) => {
                    const isSelected = selectedRoomPoint?.num === room.num;
                    return (
                      <div
                        key={room.num}
                        onClick={() => setSelectedRoomPoint(isSelected ? null : room)}
                        className={`p-3.5 rounded-sm border transition-all cursor-pointer text-left ${
                          isSelected
                            ? 'bg-emerald-50/70 border-emerald-500/60 shadow-xs'
                            : 'bg-slate-50/70 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                                isSelected
                                  ? 'bg-emerald-700 text-white'
                                  : room.floor === 'Lantai 1'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              {room.num}
                            </span>
                            <div>
                              <div className="text-xs font-semibold text-slate-900 line-clamp-1">
                                {room.name}
                              </div>
                              <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5 mt-0.5 tabular-nums">
                                <span>{room.floor}</span>
                                <span>·</span>
                                <span className="text-emerald-700 font-semibold">{room.size}</span>
                              </div>
                            </div>
                          </div>

                          <span className="text-[11px] text-slate-500 font-medium shrink-0">
                            {room.category}
                          </span>
                        </div>

                        {isSelected && (
                          <div className="mt-2.5 pt-2.5 border-t border-emerald-200/70 text-xs text-slate-700 leading-relaxed">
                            {room.description}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* WhatsApp Consultation Footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-600">
                    Ingin survei denah langsung di lokasi?
                  </div>
                  <a
                    href={`${WA_LINK}&text=Halo%20The%20Big%20Trees%20Residence,%20saya%20ingin%20jadwalkan%20survei%20denah%20dan%20rumah%20contoh.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-sm hover:bg-emerald-800 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Sales</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: DESAIN 3D RUMAH CONTOH (2 ALTERNATIF PILIHAN) */}
        {mainViewMode === 'interior' && (
          <div className="space-y-8">
            {/* Concept Switcher Tabs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SHOW_UNIT_CONCEPTS.map((concept) => {
                const isActive = concept.id === activeConceptId;
                const isAlt1 = concept.id === 'alt1-classic';
                return (
                  <button
                    key={concept.id}
                    onClick={() => {
                      setActiveConceptId(concept.id);
                      setRoomFilter('Semua');
                    }}
                    className={`p-6 rounded-md border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? isAlt1
                          ? 'bg-amber-50/50 border-amber-600 shadow-md'
                          : 'bg-emerald-50/50 border-emerald-700 shadow-md'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                        <span
                          className={`font-semibold ${
                            isAlt1 ? 'text-amber-800' : 'text-emerald-700'
                          }`}
                        >
                          {concept.badge}
                        </span>
                        <span className="font-mono text-slate-500 tabular-nums">
                          {concept.items.length} Foto Render HD
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-slate-900 tracking-tight">
                        {concept.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {concept.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-medium">
                      <span className="text-slate-600">
                        Gaya: <strong className="text-slate-900">{concept.style}</strong>
                      </span>
                      <span className={isActive ? (isAlt1 ? 'text-amber-800 font-semibold' : 'text-emerald-700 font-semibold') : 'text-slate-500'}>
                        {isActive ? 'Sedang Ditampilkan' : 'Pilih Konsep Ini →'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Room Filter Tabs & PDF Reference Link */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-3.5 border border-slate-200 rounded-md shadow-sm">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-slate-500 mr-2">
                  Zona Ruang:
                </span>
                {roomCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setRoomFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      roomFilter === cat
                        ? activeConceptId === 'alt1-classic'
                          ? 'bg-amber-700 text-white font-semibold'
                          : 'bg-emerald-700 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <a
                href={currentConcept.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 hover:border-slate-400 rounded-sm transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 text-amber-700" />
                <span>Buka PDF Desain Lengkap</span>
              </a>
            </div>

            {/* Photos Showcase Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleOpenLightbox(item)}
                  className="group bg-white border border-slate-200 hover:border-emerald-600/50 rounded-md overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  {/* Photo Slot */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="p-2.5 bg-white text-emerald-800 rounded-full shadow-lg">
                        <Eye className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="absolute top-2.5 left-2.5 bg-slate-950/75 backdrop-blur-md px-2 py-0.5 text-[10px] font-medium text-white rounded-sm">
                      {item.roomCategory}
                    </div>

                    <div className="absolute top-2.5 right-2.5 bg-slate-950/75 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono text-slate-200 rounded-sm">
                      Hal. {item.pageNumber}
                    </div>
                  </div>

                  {/* Caption & Highlights */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-serif text-base font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 font-medium truncate">
                      {item.highlights.slice(0, 2).join(' · ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Actions CTA */}
            <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
              <div>
                <div className="text-xs font-semibold tracking-wider text-emerald-700 mb-1">
                  Tertarik Mengaplikasikan Desain Ini?
                </div>
                <h3 className="font-serif text-2xl font-semibold text-slate-900">
                  Konsultasikan Penataan Interior & Layout Custom dengan Arsitek Kami
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl leading-relaxed">
                  Unit 2 lantai The Big Trees Residence siap huni dengan struktur kokoh bata merah,
                  memungkinkan fleksibilitas custom interior sesuai kebutuhan keluarga Anda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={onOpenKpr}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:border-slate-500 hover:text-slate-900 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Hitung Angsuran KPR
                </button>
                <button
                  onClick={onOpenBooking}
                  className="px-5 py-2.5 text-xs font-semibold bg-emerald-700 text-white rounded-sm hover:bg-emerald-800 transition-colors cursor-pointer shadow-sm whitespace-nowrap"
                >
                  Jadwalkan Kunjungan Rumah Contoh
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* LIGHTBOX MODAL: FULLSCREEN PHOTO INSPECTION */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white border border-slate-200 rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <div className="text-xs font-medium text-emerald-700">
                  {lightboxItem.concept.badge} · Halaman {lightboxItem.item.pageNumber} dari{' '}
                  {lightboxItem.concept.items.length}
                </div>
                <h3 className="font-serif text-xl font-semibold text-slate-900 mt-0.5">
                  {lightboxItem.item.title}
                </h3>
              </div>

              <button
                onClick={() => setLightboxItem(null)}
                className="p-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer rounded-sm hover:bg-slate-200/60"
                aria-label="Tutup"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative bg-slate-100 flex-1 flex items-center justify-center overflow-hidden min-h-[380px] max-h-[62vh] p-4">
              <img
                src={lightboxItem.item.imageSrc}
                alt={lightboxItem.item.title}
                className="max-h-[58vh] max-w-full object-contain rounded-sm shadow-sm"
              />

              <button
                onClick={handlePrevLightbox}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white text-slate-900 rounded-full border border-slate-200 shadow-md transition-all cursor-pointer"
                aria-label="Foto Sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNextLightbox}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white text-slate-900 rounded-full border border-slate-200 shadow-md transition-all cursor-pointer"
                aria-label="Foto Berikutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 bg-white border-t border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {lightboxItem.item.description}
                </p>
                <div className="text-xs text-emerald-800 font-medium">
                  {lightboxItem.item.highlights.join(' · ')}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={`${WA_LINK}&text=Halo%20The%20Big%20Trees%20Residence,%20saya%20tertarik%20dengan%20desain%20${encodeURIComponent(
                    lightboxItem.concept.name
                  )}%20-${encodeURIComponent(lightboxItem.item.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-emerald-700 text-white rounded-sm hover:bg-emerald-800 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Tanya Desain Ini via WA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BLUEPRINT FULLSCREEN ZOOM MODAL */}
      {isBlueprintZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setIsBlueprintZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-6xl bg-white border border-slate-200 rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[95vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <div className="text-xs font-semibold text-emerald-700">
                  Blueprint Arsitektur Skala Penuh
                </div>
                <div className="text-slate-900 font-serif text-xl font-semibold">
                  Denah Tata Ruang Resmi Lantai 1 & Lantai 2 (14 Zona Ruang)
                </div>
              </div>
              <button
                onClick={() => setIsBlueprintZoomOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer rounded-sm hover:bg-slate-200/60"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-auto p-6 flex-1 flex items-center justify-center bg-slate-50 min-h-[400px]">
              <img
                src="/assets/denah_layout_arsitektur_official.jpg"
                alt="Denah Fullscreen Arsitektur The Big Trees Residence"
                className="max-h-[78vh] w-auto object-contain rounded-sm shadow-sm bg-white p-2 border border-slate-200"
              />
            </div>

            <div className="p-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <div>
                <strong className="text-slate-900">Lantai 1:</strong> Carport (1), Ruang Tamu (2), Kamar 1 (3), Ruang Makan (4), Dapur (5), KM 1 (6), Tangga (7), Courtyard Zen (8)
              </div>
              <div>
                <strong className="text-slate-900">Lantai 2:</strong> Balkon (9), Laundry (10), Kamar Anak (11), KM 2 (12), Master Suite (13), Kamar 3/Kerja (14)
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
