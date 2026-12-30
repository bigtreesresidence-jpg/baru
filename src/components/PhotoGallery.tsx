import React, { useState, useMemo } from 'react';
import { User } from 'firebase/auth';
import { GALLERY_PHOTOS, GalleryPhoto, MAPS_URL, PHONE_DISPLAY, WA_LINK } from '../data/residenceData';
import { EstateVisual } from './EstateVisual';
import {
  Eye,
  X,
  MessageCircle,
  ExternalLink,
  Play,
  Plus,
  Video,
  Image as ImageIcon,
  RefreshCw,
  MapPin,
  Pencil,
  Trash2,
  Check,
  Loader2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CloudMediaItem,
  LiveGooglePlaceData,
  MEDIA_ITEM_CATEGORIES,
  MediaItemCategory,
  deleteMediaItem,
  resolveVideoPlayer,
  saveMediaItem,
  slugifyMediaId,
} from '../services/googleMapsSync';
import { OWNER_EMAIL } from '../services/firebase';

interface PhotoGalleryProps {
  livePlace: LiveGooglePlaceData | null;
  mapsSyncStatus: 'idle' | 'loading' | 'synced' | 'error';
  onRefreshMapsSync: () => void;
  cloudMedia: CloudMediaItem[];
  currentUser: User | null;
  isOwner: boolean;
}

interface UnifiedGalleryItem {
  id: string;
  mediaType: 'photo' | 'video';
  title: string;
  description: string;
  category: string;
  imageSrc?: string;
  videoUrl?: string;
  visualType?: GalleryPhoto['type'];
  source: 'google-maps' | 'cloud' | 'curated';
  sourceUrl?: string;
  authorName?: string;
  authorUri?: string;
  cloudRecord?: CloudMediaItem;
}

interface MediaDraftForm {
  id: string;
  isNew: boolean;
  mediaType: 'photo' | 'video';
  title: string;
  description: string;
  category: MediaItemCategory;
  mediaUrl: string;
  thumbnailUrl: string;
  sourceUrl: string;
  orderIndex: number;
  published: boolean;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  livePlace,
  mapsSyncStatus,
  onRefreshMapsSync,
  cloudMedia,
  currentUser,
  isOwner,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [selectedItem, setSelectedItem] = useState<UnifiedGalleryItem | null>(null);

  // Owner Media Manager State
  const [editingMedia, setEditingMedia] = useState<MediaDraftForm | null>(null);
  const [savingMedia, setSavingMedia] = useState(false);
  const [deletingMedia, setDeletingMedia] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const googleMapsUrl = livePlace?.googleMapsURI || MAPS_URL;

  const unifiedItems = useMemo<UnifiedGalleryItem[]>(() => {
    const items: UnifiedGalleryItem[] = [];

    // 1. Owner Cloud Photos & Videos (Real-Time Sync from Firestore)
    for (const m of cloudMedia) {
      if (!isOwner && !m.published) continue;
      const resolvedVideo = m.mediaType === 'video' ? resolveVideoPlayer(m.mediaUrl) : null;
      items.push({
        id: m.id,
        mediaType: m.mediaType,
        title: m.title,
        description:
          m.description ||
          (m.mediaType === 'video'
            ? 'Video dokumentasi terbaru kawasan The Big Trees Residence.'
            : 'Update foto terbaru kawasan The Big Trees Residence.'),
        category: m.category,
        imageSrc:
          m.mediaType === 'photo'
            ? m.mediaUrl
            : m.thumbnailUrl || resolvedVideo?.autoThumbnail || '/assets/real/boulevard_twilight.jpg',
        videoUrl: m.mediaType === 'video' ? m.mediaUrl : undefined,
        source: 'cloud',
        sourceUrl: m.sourceUrl || undefined,
        cloudRecord: m,
      });
    }

    // 2. Automatic Live Google Maps Photos (Places API New — zero caching)
    if (livePlace?.photos && livePlace.photos.length > 0) {
      livePlace.photos.forEach((photo, idx) => {
        items.push({
          id: photo.id,
          mediaType: 'photo',
          title: `${livePlace.displayName} — Update Google Maps #${idx + 1}`,
          description: `Foto langsung tersinkronisasi dari profil Google Maps ${livePlace.displayName}.`,
          category: 'Foto Google Maps',
          imageSrc: photo.uri,
          source: 'google-maps',
          sourceUrl: photo.googleMapsURI || livePlace.googleMapsURI,
          authorName: photo.authorName,
          authorUri: photo.authorUri,
        });
      });
    }

    // 3. Curated Official Architectural Photos
    for (const photo of GALLERY_PHOTOS) {
      items.push({
        id: photo.id,
        mediaType: 'photo',
        title: photo.title,
        description: photo.description,
        category: photo.category,
        imageSrc: photo.imageSrc,
        visualType: photo.type,
        source: 'curated',
      });
    }

    return items;
  }, [cloudMedia, livePlace, isOwner]);

  const googleMapsPhotoCount = livePlace?.photos?.length ?? 0;
  const videoCount = unifiedItems.filter((i) => i.mediaType === 'video').length;

  const categories = [
    'Semua',
    'Foto Google Maps',
    'Video',
    'Denah & Rumah Contoh',
    'Interior',
    'Eksterior',
    'Kawasan',
    'Gambar Kerja',
  ];

  const filteredItems = useMemo(() => {
    return unifiedItems.filter((item) => {
      if (activeCategory === 'Semua') return true;
      if (activeCategory === 'Video') return item.mediaType === 'video';
      if (activeCategory === 'Foto Google Maps') {
        return item.source === 'google-maps' || item.category === 'Google Maps & Lokasi';
      }
      return item.category === activeCategory;
    });
  }, [unifiedItems, activeCategory]);

  const openCreateMedia = (initialType: 'photo' | 'video') => {
    if (!isOwner) return;
    setFormError(null);
    setConfirmDelete(false);
    setEditingMedia({
      id: '',
      isNew: true,
      mediaType: initialType,
      title: '',
      description: '',
      category: initialType === 'video' ? 'Video Kawasan' : 'Google Maps & Lokasi',
      mediaUrl: '',
      thumbnailUrl: '',
      sourceUrl: '',
      orderIndex: 1,
      published: true,
    });
  };

  const openEditMedia = (record: CloudMediaItem) => {
    if (!isOwner) return;
    setSelectedItem(null);
    setFormError(null);
    setConfirmDelete(false);
    setEditingMedia({
      id: record.id,
      isNew: false,
      mediaType: record.mediaType,
      title: record.title,
      description: record.description,
      category: record.category,
      mediaUrl: record.mediaUrl,
      thumbnailUrl: record.thumbnailUrl,
      sourceUrl: record.sourceUrl,
      orderIndex: record.orderIndex,
      published: record.published,
    });
  };

  const handleSaveMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMedia || !isOwner || !currentUser) return;
    setFormError(null);

    const trimmedTitle = editingMedia.title.trim();
    const trimmedUrl = editingMedia.mediaUrl.trim();

    if (trimmedTitle.length < 2) {
      setFormError('Judul minimal 2 karakter.');
      return;
    }
    if (!trimmedUrl.startsWith('https://') && !trimmedUrl.startsWith('/assets/')) {
      setFormError('Masukkan URL lengkap diawali https:// (YouTube, YouTube Shorts, Google Drive, MP4, atau link foto).');
      return;
    }

    const mediaId = editingMedia.isNew ? slugifyMediaId(trimmedTitle) : editingMedia.id;
    const autoThumb =
      editingMedia.mediaType === 'video' && !editingMedia.thumbnailUrl.trim()
        ? resolveVideoPlayer(trimmedUrl).autoThumbnail
        : editingMedia.thumbnailUrl.trim();

    setSavingMedia(true);
    try {
      await saveMediaItem(
        {
          id: mediaId,
          mediaType: editingMedia.mediaType,
          title: trimmedTitle,
          description: editingMedia.description.trim(),
          category: editingMedia.category,
          mediaUrl: trimmedUrl,
          thumbnailUrl: autoThumb,
          sourceUrl: editingMedia.sourceUrl.trim(),
          orderIndex: Number(editingMedia.orderIndex) || 1,
          published: editingMedia.published,
        },
        currentUser
      );
      setEditingMedia(null);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Gagal menyimpan foto/video.');
    } finally {
      setSavingMedia(false);
    }
  };

  const handleDeleteMedia = async () => {
    if (!editingMedia || !isOwner || !currentUser || editingMedia.isNew) return;
    setDeletingMedia(true);
    setFormError(null);
    try {
      await deleteMediaItem(editingMedia.id, currentUser);
      setEditingMedia(null);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Gagal menghapus media.');
    } finally {
      setDeletingMedia(false);
    }
  };

  const resolvedLightboxVideo =
    selectedItem?.mediaType === 'video' && selectedItem.videoUrl
      ? resolveVideoPlayer(selectedItem.videoUrl)
      : null;

  return (
    <section id="galeri-foto" className="py-24 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-emerald-700 mb-2">
              Galeri Foto Google Maps &amp; Video Kawasan
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-slate-900 tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Galeri Foto &amp; Video The Big Trees Residence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              Foto terbaru dari profil Google Maps otomatis masuk ke galeri ini, lengkap dengan video tur kawasan, rumah contoh 2 lantai, dan gambar kerja resmi.
            </p>
          </div>

          {/* Right Controls: Sync Google Maps + Owner Add Video/Photo */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onRefreshMapsSync}
              disabled={mapsSyncStatus === 'loading'}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-emerald-700 hover:text-emerald-800 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-emerald-700 ${
                  mapsSyncStatus === 'loading' ? 'animate-spin' : ''
                }`}
              />
              <span>
                {mapsSyncStatus === 'loading'
                  ? 'Sinkronisasi...'
                  : `Sync Foto Maps (${googleMapsPhotoCount})`}
              </span>
            </button>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Buka Google Maps</span>
            </a>

            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={() => openCreateMedia('video')}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>+ Tambah Video</span>
                </button>
                <button
                  type="button"
                  onClick={() => openCreateMedia('photo')}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Tambah Foto</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pb-8 border-b border-slate-100 mb-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const badgeCount =
              cat === 'Foto Google Maps'
                ? googleMapsPhotoCount
                : cat === 'Video'
                ? videoCount
                : null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                <span>{cat}</span>
                {badgeCount !== null && badgeCount > 0 && (
                  <span
                    className={`ml-1.5 font-mono text-[10px] ${
                      isActive ? 'text-emerald-300' : 'text-emerald-700'
                    }`}
                  >
                    ({badgeCount})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Empty State for Video or Maps tab */}
        {filteredItems.length === 0 ? (
          <div className="py-14 px-6 border border-slate-200 bg-slate-50 text-center space-y-3">
            <p className="text-sm text-slate-600">
              {activeCategory === 'Video'
                ? 'Belum ada video kawasan yang ditambahkan.'
                : 'Belum ada foto pada kategori ini saat ini.'}
            </p>
            {isOwner && activeCategory === 'Video' && (
              <button
                type="button"
                onClick={() => openCreateMedia('video')}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Tambah Video YouTube / MP4 / Drive Pertama</span>
              </button>
            )}
          </div>
        ) : (
          /* Media Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group bg-white border border-slate-200 hover:border-emerald-600/60 transition-all duration-200 overflow-hidden cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                {/* Media Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  {item.imageSrc ? (
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : item.visualType ? (
                    <EstateVisual type={item.visualType} aspectRatio="16:9" />
                  ) : null}

                  {/* Play / Zoom Overlay */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                      item.mediaType === 'video'
                        ? 'bg-slate-950/35 group-hover:bg-slate-950/50 opacity-100'
                        : 'bg-slate-950/35 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <span className="p-3 bg-white text-emerald-800 rounded-full shadow-lg">
                      {item.mediaType === 'video' ? (
                        <Play className="w-5 h-5 fill-emerald-700 text-emerald-700 ml-0.5" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </span>
                  </div>

                  {/* Category / Source Marker */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md flex items-center gap-1 ${
                        item.mediaType === 'video'
                          ? 'bg-emerald-700/95'
                          : item.source === 'google-maps'
                          ? 'bg-slate-900/85'
                          : 'bg-slate-950/75'
                      }`}
                    >
                      {item.source === 'google-maps' && <MapPin className="w-2.5 h-2.5 text-emerald-300" />}
                      {item.mediaType === 'video' && <Video className="w-2.5 h-2.5" />}
                      <span>{item.mediaType === 'video' ? 'Video' : item.category}</span>
                    </span>
                  </div>

                  {isOwner && item.cloudRecord && !item.cloudRecord.published && (
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-amber-500 text-white text-[10px] font-mono font-semibold">
                      Draft
                    </div>
                  )}
                </div>

                {/* Caption */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-base font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    {/* Mandatory Google Maps Photo Author Attribution */}
                    {item.source === 'google-maps' && item.authorName && (
                      <div
                        className="mt-2 text-[10px] text-slate-500 font-mono truncate"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Foto oleh:{' '}
                        {item.authorUri ? (
                          <a
                            href={item.authorUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-700 hover:underline"
                          >
                            {item.authorName}
                          </a>
                        ) : (
                          <span>{item.authorName}</span>
                        )}{' '}
                        (Google Maps)
                      </div>
                    )}
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      {item.mediaType === 'video' ? 'Klik untuk putar video' : 'Klik untuk perbesar'}
                    </span>
                    <div className="flex items-center gap-2">
                      {isOwner && item.cloudRecord && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditMedia(item.cloudRecord!);
                          }}
                          className="text-emerald-800 hover:text-emerald-950 font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      )}
                      <span className="text-emerald-700 font-semibold">
                        {item.mediaType === 'video' ? 'Putar →' : 'Lihat →'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* LIGHTBOX MODAL (PHOTO & VIDEO PLAYER)                                 */}
      {/* ===================================================================== */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white border border-slate-200 overflow-hidden shadow-2xl flex flex-col my-auto max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 gap-4">
              <div className="min-w-0">
                <span className="text-xs font-mono uppercase tracking-wider font-semibold text-emerald-700">
                  {selectedItem.mediaType === 'video' ? 'Video Kawasan' : selectedItem.category}
                </span>
                <h3 className="font-serif text-xl text-slate-900 font-semibold truncate">
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
                aria-label="Tutup tampilan"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Media Stage */}
            <div className="p-4 bg-slate-950 flex items-center justify-center overflow-auto max-h-[64vh]">
              {selectedItem.mediaType === 'video' && resolvedLightboxVideo ? (
                resolvedLightboxVideo.kind === 'iframe' ? (
                  <div className="w-full aspect-video max-w-3xl bg-black">
                    <iframe
                      src={resolvedLightboxVideo.src}
                      title={selectedItem.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  </div>
                ) : resolvedLightboxVideo.kind === 'mp4' ? (
                  <video
                    src={resolvedLightboxVideo.src}
                    controls
                    autoPlay
                    className="max-h-[58vh] w-full max-w-3xl bg-black"
                  />
                ) : (
                  <div className="py-12 text-center text-white space-y-3">
                    <p className="text-sm text-slate-200">
                      Video ini tersimpan di tautan eksternal.
                    </p>
                    <a
                      href={resolvedLightboxVideo.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold uppercase tracking-wider"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Buka Video</span>
                    </a>
                  </div>
                )
              ) : selectedItem.imageSrc ? (
                <img
                  src={selectedItem.imageSrc}
                  alt={selectedItem.title}
                  className="max-h-[58vh] w-auto object-contain mx-auto"
                />
              ) : selectedItem.visualType ? (
                <div className="w-full max-w-2xl bg-white">
                  <EstateVisual type={selectedItem.visualType} aspectRatio="16:9" />
                </div>
              ) : null}
            </div>

            {/* Lightbox Footer */}
            <div className="p-6 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-lg">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedItem.description}
                </p>
                {selectedItem.source === 'google-maps' && (
                  <div className="text-xs text-slate-500 font-mono flex flex-wrap items-center gap-2">
                    {selectedItem.authorName && (
                      <span>
                        Atribusi Google Maps:{' '}
                        {selectedItem.authorUri ? (
                          <a
                            href={selectedItem.authorUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-700 underline"
                          >
                            {selectedItem.authorName}
                          </a>
                        ) : (
                          selectedItem.authorName
                        )}
                      </span>
                    )}
                    {selectedItem.sourceUrl && (
                      <a
                        href={selectedItem.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        <span>Lihat di Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {isOwner && selectedItem.cloudRecord && (
                  <button
                    type="button"
                    onClick={() => openEditMedia(selectedItem.cloudRecord!)}
                    className="px-4 py-2.5 text-xs font-semibold text-emerald-800 border border-emerald-700 hover:bg-emerald-50 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                )}
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors flex items-center gap-2 cursor-pointer shadow-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Tanya via WhatsApp: {PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* OWNER-ONLY PHOTO & VIDEO UPLOADER / CMS MODAL                         */}
      {/* ===================================================================== */}
      {isOwner && editingMedia && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-xl shadow-2xl border border-slate-200 my-auto overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-slate-900">
                  {editingMedia.isNew ? 'Tambah Foto atau Video Terbaru' : 'Edit Foto / Video'}
                </h3>
                <div className="text-[11px] font-mono text-emerald-700 flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Otomatis tampil real-time di website · {OWNER_EMAIL}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingMedia(null)}
                className="p-2 text-slate-500 hover:text-slate-900 cursor-pointer"
                aria-label="Tutup editor media"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMedia} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Media Type Toggle */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setEditingMedia({
                      ...editingMedia,
                      mediaType: 'video',
                      category: 'Video Kawasan',
                    })
                  }
                  className={`py-2.5 text-xs font-semibold border flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    editingMedia.mediaType === 'video'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>Video (YouTube / Shorts / Drive / MP4)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setEditingMedia({
                      ...editingMedia,
                      mediaType: 'photo',
                      category: 'Google Maps & Lokasi',
                    })
                  }
                  className={`py-2.5 text-xs font-semibold border flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    editingMedia.mediaType === 'photo'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Foto Tambahan</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                  Judul {editingMedia.mediaType === 'video' ? 'Video' : 'Foto'}
                </label>
                <input
                  type="text"
                  required
                  maxLength={180}
                  value={editingMedia.title}
                  onChange={(e) => setEditingMedia({ ...editingMedia, title: e.target.value })}
                  placeholder={
                    editingMedia.mediaType === 'video'
                      ? 'Contoh: Video Tur Rumah Contoh 2 Lantai Big Trees Residence'
                      : 'Contoh: Update Progres Boulevard Terbaru'
                  }
                  className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                  {editingMedia.mediaType === 'video'
                    ? 'Link Video (YouTube, YouTube Shorts, Google Drive, Vimeo, atau MP4)'
                    : 'Link URL Foto (https://...)'}
                </label>
                <input
                  type="url"
                  required
                  value={editingMedia.mediaUrl}
                  onChange={(e) => setEditingMedia({ ...editingMedia, mediaUrl: e.target.value })}
                  placeholder={
                    editingMedia.mediaType === 'video'
                      ? 'https://www.youtube.com/watch?v=... atau https://youtube.com/shorts/...'
                      : 'https://...'
                  }
                  className="w-full px-3 py-2 border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Kategori Galeri
                  </label>
                  <select
                    value={editingMedia.category}
                    onChange={(e) =>
                      setEditingMedia({
                        ...editingMedia,
                        category: e.target.value as MediaItemCategory,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 text-xs bg-white text-slate-900 focus:outline-none focus:border-emerald-700"
                  >
                    {MEDIA_ITEM_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    URL Thumbnail Custom (Opsional)
                  </label>
                  <input
                    type="url"
                    value={editingMedia.thumbnailUrl}
                    onChange={(e) =>
                      setEditingMedia({ ...editingMedia, thumbnailUrl: e.target.value })
                    }
                    placeholder="Kosongkan agar otomatis dari YouTube/Drive"
                    className="w-full px-3 py-2 border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                  Keterangan Singkat
                </label>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={editingMedia.description}
                  onChange={(e) =>
                    setEditingMedia({ ...editingMedia, description: e.target.value })
                  }
                  placeholder="Jelaskan singkat isi foto atau video terbaru..."
                  className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingMedia.published}
                  onChange={(e) =>
                    setEditingMedia({ ...editingMedia, published: e.target.checked })
                  }
                  className="accent-emerald-700 w-4 h-4"
                />
                <span>Tampilkan langsung ke seluruh pengunjung website</span>
              </label>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  {!editingMedia.isNew &&
                    (confirmDelete ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-red-700 font-medium">Yakin hapus?</span>
                        <button
                          type="button"
                          onClick={handleDeleteMedia}
                          disabled={deletingMedia}
                          className="px-3 py-1.5 bg-red-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          {deletingMedia ? 'Menghapus...' : 'Ya, Hapus'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(false)}
                          className="px-2.5 py-1.5 border border-slate-300 text-xs text-slate-700 cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="px-3 py-2 text-xs text-red-700 hover:bg-red-50 border border-red-200 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditingMedia(null)}
                    className="px-4 py-2 border border-slate-300 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={savingMedia}
                    className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                  >
                    {savingMedia ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Simpan ke Galeri</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
