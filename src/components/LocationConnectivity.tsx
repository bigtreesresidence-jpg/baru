import React, { useState, useEffect } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import { User } from 'firebase/auth';
import { CONNECTIVITY_HIGHLIGHTS, MAPS_URL, MAPS_EMBED_URL } from '../data/residenceData';
import {
  MapPin,
  Navigation,
  ExternalLink,
  RefreshCw,
  Star,
  Settings2,
  X,
  Check,
  Loader2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  LiveGooglePlaceData,
  LocationSyncSettings,
  saveLocationSettings,
} from '../services/googleMapsSync';
import { PlaceAutocompletePicker } from './GoogleMapsLiveBridge';
import { OWNER_EMAIL } from '../services/firebase';

interface LocationConnectivityProps {
  hasMapsApiKey: boolean;
  mapsQuotaExceeded: boolean;
  locationSettings: LocationSyncSettings;
  livePlace: LiveGooglePlaceData | null;
  mapsSyncStatus: 'idle' | 'loading' | 'synced' | 'error';
  onRefreshMapsSync: () => void;
  currentUser: User | null;
  isOwner: boolean;
}

const DEFAULT_CENTER = { lat: -7.0388362, lng: 107.5500728 };

const MapRecenterController: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    map.panTo({ lat, lng });
  }, [map, lat, lng]);
  return null;
};

export const LocationConnectivity: React.FC<LocationConnectivityProps> = ({
  hasMapsApiKey,
  mapsQuotaExceeded,
  locationSettings,
  livePlace,
  mapsSyncStatus,
  onRefreshMapsSync,
  currentUser,
  isOwner,
}) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);

  // Owner Location Sync Modal State
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [draftPlaceId, setDraftPlaceId] = useState(locationSettings.placeId);
  const [draftSearchQuery, setDraftSearchQuery] = useState(locationSettings.searchQuery);
  const [draftMapsUrl, setDraftMapsUrl] = useState(locationSettings.mapsUrl);
  const [draftHighlightNote, setDraftHighlightNote] = useState(locationSettings.highlightNote);
  const [matchedPreviewLabel, setMatchedPreviewLabel] = useState<string>('');
  const [savingLocation, setSavingLocation] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  const activeCategory = CONNECTIVITY_HIGHLIGHTS[activeCategoryIndex];

  const activePosition = livePlace?.location ?? DEFAULT_CENTER;
  const activeName = livePlace?.displayName || 'The Big Trees Residence';
  const activeAddress =
    livePlace?.formattedAddress ||
    'Jl. Raya Soreang - Banjaran, Desa Ciluncat, Kec. Cangkuang, Kab. Bandung';
  const activeMapsUrl = livePlace?.googleMapsURI || locationSettings.mapsUrl || MAPS_URL;

  const canRenderInteractiveMap = hasMapsApiKey && !mapsQuotaExceeded;

  const openSyncModal = () => {
    setDraftPlaceId(locationSettings.placeId || livePlace?.placeId || '');
    setDraftSearchQuery(locationSettings.searchQuery);
    setDraftMapsUrl(locationSettings.mapsUrl || livePlace?.googleMapsURI || MAPS_URL);
    setDraftHighlightNote(locationSettings.highlightNote);
    setMatchedPreviewLabel(livePlace ? `${livePlace.displayName} — ${livePlace.formattedAddress}` : '');
    setSaveError(null);
    setSaveSuccess(null);
    setIsSyncModalOpen(true);
  };

  const handleSaveLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOwner || !currentUser) return;
    setSaveError(null);
    setSaveSuccess(null);
    setSavingLocation(true);
    try {
      await saveLocationSettings(
        {
          placeId: draftPlaceId,
          searchQuery: draftSearchQuery,
          mapsUrl: draftMapsUrl,
          highlightNote: draftHighlightNote,
        },
        currentUser
      );
      setSaveSuccess('Lokasi Google Maps berhasil diperbarui! Peta & foto Google Maps langsung tersinkronisasi.');
      onRefreshMapsSync();
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Gagal menyimpan pengaturan lokasi.');
    } finally {
      setSavingLocation(false);
    }
  };

  return (
    <section id="lokasi-maps" className="py-24 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.22em] text-emerald-700 mb-3 font-mono font-semibold flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Aksesibilitas &amp; Sinkronisasi Google Maps Live</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-slate-900 tracking-tight leading-tight mb-4">
              Lokasi Strategis di Jalur Utama Soreang - Banjaran
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Terletak langsung di tepi <strong className="text-slate-900 font-semibold">{activeAddress}</strong>.
              Terhubung langsung ke profil Google Maps resmi sehingga pembaruan titik lokasi maupun foto kawasan otomatis tampil di website.
            </p>
          </div>

          {/* Live Sync Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {canRenderInteractiveMap && (
              <button
                type="button"
                onClick={onRefreshMapsSync}
                disabled={mapsSyncStatus === 'loading'}
                className="px-3.5 py-2 border border-slate-300 hover:border-emerald-700 hover:text-emerald-800 text-slate-700 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer bg-white"
                title="Ambil data lokasi & foto terbaru dari Google Maps"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-emerald-700 ${
                    mapsSyncStatus === 'loading' ? 'animate-spin' : ''
                  }`}
                />
                <span>
                  {mapsSyncStatus === 'loading' ? 'Menyinkronkan...' : 'Sync Google Maps'}
                </span>
              </button>
            )}

            {isOwner && (
              <button
                type="button"
                onClick={openSyncModal}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Update Pin Google Maps</span>
              </button>
            )}
          </div>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Proximity Metrics */}
          <div className="lg:col-span-6 space-y-6">
            {/* Live Rating Banner when synced from Google Maps */}
            {livePlace && typeof livePlace.rating === 'number' && (
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-700 text-white flex items-center justify-center font-serif text-lg font-bold shrink-0">
                    {livePlace.rating.toFixed(1)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.round(livePlace.rating || 0)
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                      <span className="text-xs font-semibold text-slate-900 ml-1">
                        {livePlace.displayName}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      {livePlace.userRatingCount
                        ? `${livePlace.userRatingCount} ulasan terverifikasi · `
                        : ''}
                      {livePlace.photos.length} foto tersinkronisasi dari Google Maps
                    </div>
                  </div>
                </div>
                <a
                  href={activeMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1"
                >
                  <span>Lihat Profil Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            {/* Category Segmented Tabs */}
            <div className="flex flex-wrap gap-2 pb-1">
              {CONNECTIVITY_HIGHLIGHTS.map((cat, idx) => (
                <button
                  key={cat.category}
                  type="button"
                  onClick={() => setActiveCategoryIndex(idx)}
                  className={`px-3.5 py-2 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
                    activeCategoryIndex === idx
                      ? 'bg-emerald-700 text-white font-semibold shadow-xs'
                      : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat.category.split(' ')[0]} {cat.category.split(' ')[1]}
                </button>
              ))}
            </div>

            {/* List of Travel Times */}
            <div className="space-y-3">
              {activeCategory.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50/70 border border-slate-200 p-4 sm:p-5 flex items-center justify-between hover:bg-white hover:border-emerald-300 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                      <Navigation className="w-4 h-4 text-emerald-700" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 tracking-tight">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">
                        Jarak: {item.distance}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 pl-4">
                    <div className="text-sm font-serif text-emerald-800 font-semibold tabular-nums">
                      {item.time}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono uppercase">
                      Estimasi Waktu
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={activeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-wider font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors cursor-pointer shadow-sm"
              >
                <MapPin className="w-4 h-4" />
                <span>Buka Rute Navigasi di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Live Interactive Google Maps Platform Map */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono pb-3 border-b border-slate-200 gap-2">
              <span className="flex items-center gap-2 text-slate-900 font-semibold truncate">
                <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="truncate uppercase">GOOGLE MAPS: {activeName}</span>
              </span>
              <span className="text-emerald-700 font-semibold font-mono tabular-nums shrink-0">
                {activePosition.lat.toFixed(4)}, {activePosition.lng.toFixed(4)}
              </span>
            </div>

            {/* Interactive Map Canvas (explicit height per CF2) */}
            <div className="relative h-[380px] sm:h-[420px] w-full overflow-hidden border border-slate-200 bg-white">
              {canRenderInteractiveMap ? (
                <GoogleMap
                  defaultCenter={activePosition}
                  defaultZoom={16}
                  mapId="DEMO_MAP_ID"
                  gestureHandling="cooperative"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  className="w-full h-full"
                >
                  <MapRecenterController lat={activePosition.lat} lng={activePosition.lng} />
                  <AdvancedMarker
                    position={activePosition}
                    title={activeName}
                    onClick={() => setInfoWindowOpen((prev) => !prev)}
                  >
                    <Pin
                      background="#047857"
                      borderColor="#064e3b"
                      glyphColor="#ffffff"
                    />
                  </AdvancedMarker>

                  {infoWindowOpen && (
                    <InfoWindow
                      position={activePosition}
                      onCloseClick={() => setInfoWindowOpen(false)}
                    >
                      <div className="max-w-[240px] p-1 text-slate-900">
                        <div className="font-serif text-sm font-bold text-slate-900">
                          {activeName}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-snug">
                          {activeAddress}
                        </p>
                        <a
                          href={activeMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline mt-2"
                        >
                          <span>Buka di Google Maps</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              ) : (
                <iframe
                  title={`Google Maps ${activeName}`}
                  src={MAPS_EMBED_URL}
                  className="w-full h-full border-0"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}

              {/* Subtle Top-Left Info Overlay */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md p-2.5 border border-slate-200 shadow-md text-left text-xs max-w-[260px] pointer-events-none z-10">
                <div className="font-serif text-sm text-slate-900 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-700 shrink-0" />
                  <span className="truncate">{activeName}</span>
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 leading-snug line-clamp-2">
                  {activeAddress}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-mono pt-1">
              <span>* {locationSettings.highlightNote || '8 Menit ke Gerbang Tol Soreang (Tol Soroja)'}</span>
              <a
                href={activeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-semibold hover:underline flex items-center gap-1"
              >
                <span>Buka Pin Penuh</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* OWNER-ONLY GOOGLE MAPS LOCATION SYNC MODAL */}
      {isOwner && isSyncModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-xl shadow-2xl border border-slate-200 my-auto overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-slate-900">
                  Sinkronisasi Profil Google Maps
                </h3>
                <div className="text-[11px] font-mono text-emerald-700 flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Khusus Pemilik: {OWNER_EMAIL}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSyncModalOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-900 cursor-pointer"
                aria-label="Tutup pengaturan lokasi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLocation} className="p-6 space-y-5">
              {saveError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{saveError}</span>
                </div>
              )}

              {saveSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2">
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                  <span>{saveSuccess}</span>
                </div>
              )}

              {canRenderInteractiveMap && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold">
                    Cari &amp; Pilih Titik Google Maps Resmi (Otomatis)
                  </label>
                  <PlaceAutocompletePicker
                    onSelectPlace={(sel) => {
                      setDraftPlaceId(sel.placeId);
                      setDraftSearchQuery(sel.displayName || draftSearchQuery);
                      if (sel.googleMapsURI) setDraftMapsUrl(sel.googleMapsURI);
                      setMatchedPreviewLabel(
                        `${sel.displayName}${sel.formattedAddress ? ` — ${sel.formattedAddress}` : ''}`
                      );
                    }}
                  />
                  <p className="text-[11px] text-slate-500">
                    Ketik nama perumahan di Google Maps lalu pilih dari daftar. Setiap kali Anda memperbarui lokasi atau mengunggah foto baru di Google Maps, website akan otomatis memuat pembaruan tersebut.
                  </p>
                </div>
              )}

              {matchedPreviewLabel && (
                <div className="p-3 bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950">
                  <div className="font-mono text-[10px] uppercase text-emerald-700 font-semibold">
                    Profil Google Maps Terpilih
                  </div>
                  <div className="mt-0.5 font-medium">{matchedPreviewLabel}</div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Kata Kunci Pencarian Lokasi
                  </label>
                  <input
                    type="text"
                    required
                    value={draftSearchQuery}
                    onChange={(e) => setDraftSearchQuery(e.target.value)}
                    placeholder="Big trees residence Soreang Bandung"
                    className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Google Place ID (Otomatis)
                  </label>
                  <input
                    type="text"
                    value={draftPlaceId}
                    onChange={(e) => setDraftPlaceId(e.target.value)}
                    placeholder="Otomatis terisi saat memilih lokasi"
                    className="w-full px-3 py-2 border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                  Link Profil Google Maps (Opsional)
                </label>
                <input
                  type="url"
                  value={draftMapsUrl}
                  onChange={(e) => setDraftMapsUrl(e.target.value)}
                  placeholder="https://www.google.com/maps/place/..."
                  className="w-full px-3 py-2 border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                  Catatan Akses Utama
                </label>
                <input
                  type="text"
                  maxLength={200}
                  value={draftHighlightNote}
                  onChange={(e) => setDraftHighlightNote(e.target.value)}
                  placeholder="8 Menit ke Gerbang Tol Soreang (Tol Soroja)"
                  className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsSyncModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="submit"
                  disabled={savingLocation}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                >
                  {savingLocation ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Simpan &amp; Sinkronkan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
