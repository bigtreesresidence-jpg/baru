import React, { useState } from 'react';
import {
  ESTATE_LOTS,
  EstateLot,
  RESIDENCE_COLLECTION,
  ResidenceUnit,
  SITE_PLAN_IMAGE_PATH,
  PHONE_NUMBER,
  PHONE_DISPLAY,
  WA_LINK,
  MAPS_URL
} from '../data/residenceData';
import {
  MapPin,
  ZoomIn,
  ZoomOut,
  Maximize2,
  FileText,
  ExternalLink,
  MessageCircle,
  Phone,
  Search,
  X,
  Camera
} from 'lucide-react';

interface InteractiveMasterplanProps {
  onSelectLotBooking: (lot: EstateLot) => void;
  onSelectLotKpr: (unit: ResidenceUnit) => void;
  onOpenPdfViewer: () => void;
}

export const InteractiveMasterplan: React.FC<InteractiveMasterplanProps> = ({
  onSelectLotBooking,
  onSelectLotKpr,
  onOpenPdfViewer,
}) => {
  const [selectedLot, setSelectedLot] = useState<EstateLot>(ESTATE_LOTS[8]);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewMode, setViewMode] = useState<'blueprint' | 'table'>('blueprint');
  const [selectedBlockFilter, setSelectedBlockFilter] = useState<'Semua' | 'A' | 'B' | 'C' | 'RUKO'>('Semua');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Ready Stock' | 'Booking' | 'Sudah Terjual' | 'Sudah Dihuni'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFullscreenModalOpen, setIsFullscreenModalOpen] = useState(false);
  const [isPhotoPreviewOpen, setIsPhotoPreviewOpen] = useState(false);

  const readyCount = ESTATE_LOTS.filter((l) => l.status === 'Ready Stock').length;
  const bookingCount = ESTATE_LOTS.filter((l) => l.status === 'Booking').length;
  const soldCount = ESTATE_LOTS.filter((l) => l.status === 'Sudah Terjual').length;
  const occupiedCount = ESTATE_LOTS.filter((l) => l.status === 'Sudah Dihuni').length;

  const filteredLots = ESTATE_LOTS.filter((lot) => {
    const matchBlock = selectedBlockFilter === 'Semua' || lot.block === selectedBlockFilter;
    const matchStatus = statusFilter === 'Semua' || lot.status === statusFilter;
    const matchSearch =
      lot.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      `blok ${lot.block}`.toLowerCase().includes(searchQuery.toLowerCase());
    return matchBlock && matchStatus && matchSearch;
  });

  const correspondingUnit =
    selectedLot.block === 'A'
      ? RESIDENCE_COLLECTION[0]
      : selectedLot.block === 'B'
      ? RESIDENCE_COLLECTION[1]
      : RESIDENCE_COLLECTION[2];

  const formatRupiah = (val: number) => {
    return 'Rp ' + val.toLocaleString('id-ID');
  };

  const getLotPhoto = (lot: EstateLot) => {
    if (lot.block === 'A') return '/assets/real/facade_front_night.jpg';
    if (lot.block === 'B') return '/assets/real/row_houses_twilight.jpg';
    if (lot.block === 'C') return '/assets/real/boulevard_twilight.jpg';
    return '/assets/real/aerial_drone.jpg';
  };

  const getStatusBadgeClasses = (status: EstateLot['status']) => {
    switch (status) {
      case 'Booking':
        return 'bg-amber-100 text-amber-900 font-semibold border-amber-300';
      case 'Sudah Terjual':
        return 'bg-emerald-100 text-emerald-900 font-semibold border-emerald-300';
      case 'Sudah Dihuni':
        return 'bg-rose-100 text-rose-900 font-semibold border-rose-300';
      case 'Ready Stock':
      default:
        return 'bg-slate-100 text-slate-900 font-semibold border-slate-300';
    }
  };

  const getStatusMarkerClasses = (lot: EstateLot, isSelected: boolean) => {
    const base = 'absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md select-none';
    const size = isSelected ? 'w-8 h-8 text-[11px] font-bold z-30 ring-4' : 'w-6 h-6 text-[9px] font-semibold z-20 hover:scale-125 hover:z-30';

    switch (lot.status) {
      case 'Booking':
        return `${base} ${size} ${isSelected ? 'bg-amber-400 text-slate-950 ring-amber-300 scale-125' : 'bg-amber-400 text-slate-950 ring-1 ring-amber-600'}`;
      case 'Sudah Terjual':
        return `${base} ${size} ${isSelected ? 'bg-emerald-600 text-white ring-emerald-300 scale-125' : 'bg-emerald-600 text-white ring-1 ring-emerald-800'}`;
      case 'Sudah Dihuni':
        return `${base} ${size} ${isSelected ? 'bg-rose-600 text-white ring-rose-300 scale-125' : 'bg-rose-600 text-white ring-1 ring-rose-800'}`;
      case 'Ready Stock':
      default:
        return `${base} ${size} ${isSelected ? 'bg-white text-slate-900 ring-emerald-600 scale-125' : 'bg-white text-slate-900 ring-1 ring-slate-500'}`;
    }
  };

  const lotWaLink = `https://wa.me/6281320150418?text=Halo%20The%20Big%20Trees%20Residence,%20saya%20tertarik%20dengan%20Kavling%20${encodeURIComponent(
    selectedLot.code
  )}%20(Status:%20${encodeURIComponent(selectedLot.status)},%20Tipe%2090/${selectedLot.lt},%20${selectedLot.hargaFormatted}).%20Mohon%20info%20ketersediaan%20dan%20promo%20Free%20DP.`;

  return (
    <section id="site-plan" className="py-24 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-emerald-700 mb-2">
              Rencana Tapak Asli & Peta Interaktif
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-slate-900 tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Site Plan & Status Kavling The Big Trees
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              Bagan resmi sesuai dokumen pengembang. Klik pada titik kavling untuk melihat denah, harga,
              foto rumah 2 lantai, dan simulasi KPR subsidi <strong className="text-slate-900 font-semibold">Free DP</strong>.
            </p>
          </div>

          {/* View Mode & Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-md">
              <button
                onClick={() => setViewMode('blueprint')}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer rounded-sm whitespace-nowrap ${
                  viewMode === 'blueprint'
                    ? 'bg-white text-slate-900 font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Peta Visual Interaktif
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer rounded-sm whitespace-nowrap ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tabel Kavling ({ESTATE_LOTS.length})
              </button>
            </div>

            <button
              onClick={onOpenPdfViewer}
              className="px-3.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center gap-1.5 cursor-pointer rounded-md whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Lihat Site Plan DPUPR</span>
            </button>
          </div>
        </div>

        {/* Legend Bar */}
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md mb-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="text-slate-600 font-semibold mr-1">
              Filter Status:
            </span>

            <button
              onClick={() => setStatusFilter(statusFilter === 'Ready Stock' ? 'Semua' : 'Ready Stock')}
              className={`px-2.5 py-1 border rounded-sm transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                statusFilter === 'Ready Stock'
                  ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white ring-1 ring-slate-500" />
              <span>Ready Stock ({readyCount})</span>
            </button>

            <button
              onClick={() => setStatusFilter(statusFilter === 'Booking' ? 'Semua' : 'Booking')}
              className={`px-2.5 py-1 border rounded-sm transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                statusFilter === 'Booking'
                  ? 'bg-amber-500 text-white border-amber-600 font-semibold'
                  : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 ring-1 ring-amber-600" />
              <span>Booking ({bookingCount})</span>
            </button>

            <button
              onClick={() => setStatusFilter(statusFilter === 'Sudah Terjual' ? 'Semua' : 'Sudah Terjual')}
              className={`px-2.5 py-1 border rounded-sm transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                statusFilter === 'Sudah Terjual'
                  ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                  : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <span>Sudah Terjual ({soldCount})</span>
            </button>

            <button
              onClick={() => setStatusFilter(statusFilter === 'Sudah Dihuni' ? 'Semua' : 'Sudah Dihuni')}
              className={`px-2.5 py-1 border rounded-sm transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                statusFilter === 'Sudah Dihuni'
                  ? 'bg-rose-600 text-white border-rose-600 font-semibold'
                  : 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
              <span>Sudah Dihuni ({occupiedCount})</span>
            </button>

            {statusFilter !== 'Semua' && (
              <button
                onClick={() => setStatusFilter('Semua')}
                className="text-xs text-slate-600 hover:text-slate-900 underline cursor-pointer ml-1"
              >
                Reset
              </button>
            )}
          </div>

          <div className="text-xs text-slate-500 hidden sm:block">
            Klik titik kavling di peta untuk melihat rincian
          </div>
        </div>

        {/* Masterplan Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Site Plan Canvas */}
          <div className="lg:col-span-8 bg-white border border-slate-200 p-4 sm:p-5 rounded-md shadow-sm relative flex flex-col justify-between">
            {/* Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-slate-900 font-semibold">
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>Peta Rencana Tapak Resmi — Skala 1:500</span>
              </div>

              {viewMode === 'blueprint' ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(0.9, z - 0.2))}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-sm cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-slate-600 text-xs min-w-[40px] text-center font-mono tabular-nums">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(2.0, z + 0.2))}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-sm cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsFullscreenModalOpen(true)}
                    className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-sm cursor-pointer flex items-center gap-1.5 text-xs font-medium whitespace-nowrap"
                    title="Fullscreen"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Layar Penuh</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                    <input
                      type="text"
                      placeholder="Cari kavling (A-01, B-08)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-slate-50 border border-slate-200 pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-700 rounded-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            {viewMode === 'blueprint' ? (
              <div className="space-y-4">
                {/* Scrollable & Zoomable Map Container */}
                <div className="relative overflow-auto max-h-[620px] bg-slate-50 border border-slate-200 p-2 sm:p-4 rounded-sm">
                  <div
                    style={{
                      transform: `scale(${zoomLevel})`,
                      transformOrigin: 'top center',
                      transition: 'transform 0.2s ease-out'
                    }}
                    className="relative inline-block w-full min-w-[650px]"
                  >
                    <img
                      src={SITE_PLAN_IMAGE_PATH}
                      alt="Site Plan Resmi The Big Trees Residence"
                      className="w-full h-auto block select-none pointer-events-none rounded-sm"
                    />

                    {filteredLots.map((lot) => {
                      const isSelected = selectedLot.id === lot.id;
                      const markerClasses = getStatusMarkerClasses(lot, isSelected);
                      const shortCode = lot.code.replace('RUKO ', 'R').replace('A-', 'A').replace('B-', 'B').replace('C-', 'C');

                      return (
                        <div
                          key={lot.id}
                          style={{
                            left: `${lot.posX}%`,
                            top: `${lot.posY}%`
                          }}
                          onClick={() => setSelectedLot(lot)}
                          className={markerClasses}
                          title={`${lot.code} - ${lot.status} (${lot.hargaFormatted})`}
                        >
                          <span>{shortCode}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Block Filter Selector */}
                <div className="pt-2">
                  <div className="text-xs text-slate-500 font-medium mb-2.5 flex items-center justify-between">
                    <span>Filter Cepat Menurut Blok Jalan:</span>
                    <span className="text-emerald-700 font-semibold">Total 34 Kavling (Residensial & Ruko)</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { block: 'A' as const, title: 'Blok A (ROW 8M)', sub: 'Kavling A-01 s/d A-15', type: 'Tipe 90/98 & 90/84', accent: 'text-emerald-800' },
                      { block: 'B' as const, title: 'Blok B (ROW 7M)', sub: 'Kavling B-01 s/d B-13', type: 'Tipe 90/84 & 90/78', accent: 'text-emerald-800' },
                      { block: 'C' as const, title: 'Blok C (ROW 6M)', sub: 'Kavling C-01 s/d C-08', type: 'Tipe 90/72 (Ekonomis)', accent: 'text-emerald-800' },
                      { block: 'RUKO' as const, title: 'Area Ruko', sub: 'Ruko 01 & Ruko 02', type: 'Kavling 112.5 Jl. Utama', accent: 'text-amber-800' },
                    ].map((b) => (
                      <button
                        key={b.block}
                        onClick={() => {
                          setSelectedBlockFilter(selectedBlockFilter === b.block ? 'Semua' : b.block);
                          const lot = ESTATE_LOTS.find((l) => l.block === b.block);
                          if (lot) setSelectedLot(lot);
                        }}
                        className={`p-3 border rounded-sm text-left cursor-pointer transition-colors ${
                          selectedBlockFilter === b.block
                            ? 'bg-emerald-50 border-emerald-600'
                            : 'bg-slate-50 hover:bg-white border-slate-200'
                        }`}
                      >
                        <div className={`text-xs font-semibold ${b.accent}`}>{b.title}</div>
                        <div className="text-[11px] text-slate-700 mt-0.5">{b.sub}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{b.type}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Mode 2: Interactive Table */
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {(['Semua', 'A', 'B', 'C', 'RUKO'] as const).map((blk) => (
                    <button
                      key={blk}
                      onClick={() => setSelectedBlockFilter(blk)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                        selectedBlockFilter === blk
                          ? 'bg-emerald-700 text-white font-semibold'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {blk === 'Semua' ? 'Semua Blok' : blk === 'RUKO' ? 'Area Ruko' : `Blok ${blk}`}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-sm max-h-[520px]">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 sticky top-0 z-10 font-semibold">
                      <tr>
                        <th className="p-3">Kavling</th>
                        <th className="p-3">LB / LT</th>
                        <th className="p-3">Harga Jual</th>
                        <th className="p-3">Free DP</th>
                        <th className="p-3">Angsuran 25 Th</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredLots.map((lot) => {
                        const isSelected = selectedLot.id === lot.id;
                        return (
                          <tr
                            key={lot.id}
                            onClick={() => setSelectedLot(lot)}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-emerald-50 text-slate-900 font-semibold'
                                : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <td className="p-3 font-semibold text-slate-900 font-mono">
                              {lot.code}
                            </td>
                            <td className="p-3 font-mono tabular-nums">{lot.lb} / {lot.lt} m²</td>
                            <td className="p-3 text-emerald-800 font-semibold font-mono tabular-nums">{lot.hargaFormatted}</td>
                            <td className="p-3 text-amber-800 font-mono tabular-nums">{formatRupiah(lot.freeDp)}</td>
                            <td className="p-3 font-mono tabular-nums">{formatRupiah(lot.angsuran25Th)}/bln</td>
                            <td className="p-3">
                              <span
                                className={`px-2 py-0.5 text-[11px] rounded-sm border whitespace-nowrap ${getStatusBadgeClasses(
                                  lot.status
                                )}`}
                              >
                                {lot.status}
                              </span>
                            </td>
                            <td className="p-3">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedLot(lot);
                                }}
                                className="text-emerald-700 font-semibold hover:underline cursor-pointer"
                              >
                                Pilih
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Selected Lot Exact Details & Unit Photos */}
          <div className="lg:col-span-4 bg-white border border-slate-200 p-5 sm:p-6 rounded-md shadow-sm flex flex-col justify-between">
            <div>
              {/* Header with Code & Status */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-3">
                <div>
                  <span className="text-xs font-semibold text-emerald-700">
                    Detail Kavling Terpilih
                  </span>
                  <div className="text-2xl sm:text-3xl font-serif text-slate-900 font-semibold mt-0.5">
                    Kavling {selectedLot.code}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Blok {selectedLot.block} · {selectedLot.orientation}
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 text-[11px] rounded-sm border shrink-0 ${getStatusBadgeClasses(
                    selectedLot.status
                  )}`}
                >
                  {selectedLot.status}
                </span>
              </div>

              {/* Photo of the Unit */}
              <div className="py-4 border-b border-slate-100">
                <div className="relative rounded-sm overflow-hidden border border-slate-200 bg-slate-100 group">
                  <img
                    src={getLotPhoto(selectedLot)}
                    alt={`Fasad Rumah 2 Lantai Kavling ${selectedLot.code}`}
                    className="w-full h-36 object-cover object-center group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onClick={() => setIsPhotoPreviewOpen(true)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] text-white">
                    <span className="font-medium">
                      Tampak Fasad 2 Lantai
                    </span>
                    <button
                      onClick={() => setIsPhotoPreviewOpen(true)}
                      className="p-1.5 bg-slate-950/70 hover:bg-slate-950 text-white rounded-sm cursor-pointer"
                      title="Perbesar Foto"
                    >
                      <Camera className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-medium hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Foto di Google Maps</span>
                  </a>
                  <span className="text-slate-500">Soreang, Bandung</span>
                </div>
              </div>

              {/* Price & Dimension Figures */}
              <div className="py-4 space-y-2.5 text-xs border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Tipe Bangunan:</span>
                  <span className="text-slate-900 font-semibold">Tipe 90/{selectedLot.lt} (2 Lantai)</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Luas Bangunan (LB):</span>
                  <span className="text-slate-900 font-mono tabular-nums">{selectedLot.lb} m²</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Luas Tanah (LT):</span>
                  <span className="text-slate-900 font-mono tabular-nums font-semibold">{selectedLot.lt} m²</span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-700 font-medium">Harga Jual Unit:</span>
                  <span className="text-lg font-serif text-emerald-800 font-bold tabular-nums">
                    {selectedLot.hargaFormatted}
                  </span>
                </div>

                {/* Free DP Highlight */}
                <div className="p-3 bg-emerald-50 border border-emerald-200 space-y-1 rounded-sm">
                  <div className="flex items-center justify-between text-emerald-900">
                    <span className="font-semibold">Free DP Unit:</span>
                    <span className="font-mono font-bold tabular-nums">{formatRupiah(selectedLot.freeDp)}</span>
                  </div>
                  <div className="text-[11px] text-emerald-800">
                    Subsidi developer! Cukup bayar Booking Fee Rp 5 Juta.
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Plafon Pengajuan KPR:</span>
                  <span className="text-slate-900 font-mono font-semibold tabular-nums">
                    {formatRupiah(selectedLot.plafon)}
                  </span>
                </div>
              </div>

              {/* Exact KPR Installments */}
              <div className="py-3.5 space-y-1.5 text-xs border-b border-slate-100">
                <div className="text-xs text-slate-600 font-semibold mb-1.5 flex items-center justify-between">
                  <span>Estimasi Acuan (4.25%):</span>
                  <a
                    href="#simulasi-kpr"
                    className="text-emerald-700 hover:underline font-medium"
                  >
                    Ganti Bank &amp; Bunga →
                  </a>
                </div>

                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Tenor 10 Tahun:</span>
                  <span className="text-slate-900 font-mono font-medium tabular-nums">{formatRupiah(selectedLot.angsuran10Th)} / bln</span>
                </div>

                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Tenor 15 Tahun:</span>
                  <span className="text-slate-900 font-mono font-medium tabular-nums">{formatRupiah(selectedLot.angsuran15Th)} / bln</span>
                </div>

                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Tenor 20 Tahun:</span>
                  <span className="text-slate-900 font-mono font-medium tabular-nums">{formatRupiah(selectedLot.angsuran20Th)} / bln</span>
                </div>

                <div className="flex justify-between py-2 bg-emerald-50 px-2.5 rounded-sm mt-1">
                  <span className="text-emerald-900 font-semibold">Tenor 25 Tahun:</span>
                  <span className="text-emerald-800 font-serif font-bold text-base tabular-nums">
                    {formatRupiah(selectedLot.angsuran25Th)} / bln
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact & Actions */}
            <div className="mt-5 space-y-2.5">
              <button
                onClick={() => onSelectLotBooking(selectedLot)}
                className="w-full py-3 px-4 text-xs tracking-wide font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-sm shadow-sm"
              >
                <span>Booking Kavling {selectedLot.code} (Rp 5 Jt)</span>
              </button>

              <a
                href={lotWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Kavling {selectedLot.code} via WA</span>
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="w-full py-2 px-4 text-xs font-medium text-slate-700 border border-slate-200 hover:border-slate-400 transition-colors flex items-center justify-center gap-2 cursor-pointer text-center rounded-sm"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-700" />
                <span>Telepon: {PHONE_DISPLAY}</span>
              </a>

              <button
                onClick={() => onSelectLotKpr(correspondingUnit)}
                className="w-full py-1.5 text-xs font-medium text-slate-500 hover:text-emerald-700 transition-colors cursor-pointer text-center"
              >
                Buka Kalkulator KPR Lengkap →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Preview Modal */}
      {isPhotoPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setIsPhotoPreviewOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white border border-slate-200 rounded-md p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <h4 className="text-lg font-serif text-slate-900 font-semibold">
                  Tampak Fasad Kavling {selectedLot.code} — The Big Trees Residence
                </h4>
                <p className="text-xs text-slate-500">
                  Rumah 2 Lantai Tipe 90 · Soreang, Bandung
                </p>
              </div>
              <button
                onClick={() => setIsPhotoPreviewOpen(false)}
                className="p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-100 p-2 flex items-center justify-center rounded-sm">
              <img
                src={getLotPhoto(selectedLot)}
                alt={`Fasad ${selectedLot.code}`}
                className="max-h-[60vh] w-auto object-contain rounded-sm"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-medium hover:underline flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Lihat Foto Tambahan di Google Maps</span>
              </a>

              <a
                href={lotWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-sm flex items-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat Marketing: {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen High-Definition Site Plan Modal */}
      {isFullscreenModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setIsFullscreenModalOpen(false)}
        >
          <div
            className="relative w-full max-w-7xl h-[94vh] bg-white border border-slate-200 rounded-md flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-emerald-700" />
                <div>
                  <h3 className="text-base sm:text-lg font-serif text-slate-900 font-semibold">
                    Rencana Tapak Resmi "The Big Trees" — PT. Baraya Cikal Abadi
                  </h3>
                  <div className="text-xs text-slate-500">
                    Desa Ciluncat, Kec. Cangkuang, Kab. Bandung · Disahkan DPUPR Kab. Bandung
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsFullscreenModalOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-slate-100 p-4 flex items-center justify-center relative">
              <div className="relative inline-block w-[1200px] max-w-none bg-white p-2 rounded-sm shadow-md">
                <img
                  src={SITE_PLAN_IMAGE_PATH}
                  alt="Full High Resolution Site Plan The Big Trees Residence"
                  className="w-full h-auto block select-none"
                />

                {ESTATE_LOTS.map((lot) => {
                  const isSelected = selectedLot.id === lot.id;
                  const markerClasses = getStatusMarkerClasses(lot, isSelected);
                  const shortCode = lot.code.replace('RUKO ', 'R').replace('A-', 'A').replace('B-', 'B').replace('C-', 'C');

                  return (
                    <div
                      key={`fs-${lot.id}`}
                      style={{
                        left: `${lot.posX}%`,
                        top: `${lot.posY}%`
                      }}
                      onClick={() => {
                        setSelectedLot(lot);
                        setIsFullscreenModalOpen(false);
                      }}
                      className={markerClasses}
                      title={`${lot.code} - ${lot.status} (${lot.hargaFormatted})`}
                    >
                      <span>{shortCode}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="px-6 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-600">
              <span className="text-emerald-800 font-medium">
                Klik pada nomor kavling untuk memilih dan melihat rincian harga
              </span>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-semibold hover:underline flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Konsultasi Kavling: {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
