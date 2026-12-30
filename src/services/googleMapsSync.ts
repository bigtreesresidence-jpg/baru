import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType, isOwnerAccount } from './firebase';
import { MAPS_URL } from '../data/residenceData';

export interface LocationSyncSettings {
  placeId: string;
  searchQuery: string;
  mapsUrl: string;
  highlightNote: string;
}

export const DEFAULT_LOCATION_SETTINGS: LocationSyncSettings = {
  placeId: '',
  searchQuery: 'Big trees residence Soreang Bandung',
  mapsUrl: MAPS_URL,
  highlightNote: '8 Menit ke Gerbang Tol Soreang (Tol Soroja)',
};

export interface LiveGoogleMapsPhoto {
  id: string;
  uri: string;
  widthPx?: number;
  heightPx?: number;
  googleMapsURI?: string;
  authorName?: string;
  authorUri?: string;
}

export interface LiveGooglePlaceData {
  placeId: string;
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI: string;
  rating?: number;
  userRatingCount?: number;
  photos: LiveGoogleMapsPhoto[];
}

export type MediaItemCategory =
  | 'Google Maps & Lokasi'
  | 'Video Kawasan'
  | 'Denah & Rumah Contoh'
  | 'Interior'
  | 'Eksterior'
  | 'Kawasan'
  | 'Gambar Kerja';

export const MEDIA_ITEM_CATEGORIES: MediaItemCategory[] = [
  'Google Maps & Lokasi',
  'Video Kawasan',
  'Denah & Rumah Contoh',
  'Interior',
  'Eksterior',
  'Kawasan',
  'Gambar Kerja',
];

export interface CloudMediaItem {
  id: string;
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

const SETTINGS_COLLECTION = 'site_settings';
const LOCATION_DOC_ID = 'location';
const MEDIA_COLLECTION = 'media_items';

export function subscribeToLocationSettings(
  onData: (settings: LocationSyncSettings) => void
): () => void {
  const docRef = doc(db, SETTINGS_COLLECTION, LOCATION_DOC_ID);
  return onSnapshot(
    docRef,
    (snap) => {
      if (!snap.exists()) {
        onData({ ...DEFAULT_LOCATION_SETTINGS });
        return;
      }
      const data = snap.data();
      onData({
        placeId: typeof data.placeId === 'string' ? data.placeId : '',
        searchQuery:
          typeof data.searchQuery === 'string' && data.searchQuery.trim().length >= 2
            ? data.searchQuery
            : DEFAULT_LOCATION_SETTINGS.searchQuery,
        mapsUrl:
          typeof data.mapsUrl === 'string' && data.mapsUrl.startsWith('https://')
            ? data.mapsUrl
            : MAPS_URL,
        highlightNote:
          typeof data.highlightNote === 'string'
            ? data.highlightNote
            : DEFAULT_LOCATION_SETTINGS.highlightNote,
      });
    },
    (error) => {
      console.warn('Location settings listener fallback to defaults:', error);
      onData({ ...DEFAULT_LOCATION_SETTINGS });
    }
  );
}

export async function saveLocationSettings(
  settings: LocationSyncSettings,
  user: User | null
): Promise<LocationSyncSettings> {
  if (!isOwnerAccount(user) || !user) {
    throw new Error('Akses ditolak: hanya akun pemilik terverifikasi yang dapat memperbarui lokasi Google Maps.');
  }

  const placeId = settings.placeId.trim().slice(0, 200);
  const searchQuery = settings.searchQuery.trim().slice(0, 180);
  const mapsUrl = settings.mapsUrl.trim().slice(0, 1200);
  const highlightNote = settings.highlightNote.trim().slice(0, 200);

  if (placeId && !/^[a-zA-Z0-9_-]+$/.test(placeId)) {
    throw new Error('Format Google Place ID tidak valid.');
  }
  if (searchQuery.length < 2) {
    throw new Error('Nama / kata kunci pencarian lokasi minimal 2 karakter.');
  }
  if (mapsUrl && !mapsUrl.startsWith('https://')) {
    throw new Error('Link Google Maps harus diawali https://');
  }

  const docRef = doc(db, SETTINGS_COLLECTION, LOCATION_DOC_ID);
  const docPath = `${SETTINGS_COLLECTION}/${LOCATION_DOC_ID}`;

  const payload = {
    placeId,
    searchQuery,
    mapsUrl,
    highlightNote,
    updatedByUid: user.uid,
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, payload);
    } else {
      await setDoc(docRef, payload);
    }
    return { placeId, searchQuery, mapsUrl, highlightNote };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export function subscribeToMediaItems(
  isOwner: boolean,
  onData: (items: CloudMediaItem[]) => void
): () => void {
  const colRef = collection(db, MEDIA_COLLECTION);
  const q = isOwner
    ? query(colRef, limit(60))
    : query(colRef, where('published', '==', true), limit(60));

  return onSnapshot(
    q,
    (snap) => {
      const list: CloudMediaItem[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const cat = MEDIA_ITEM_CATEGORIES.includes(d.category as MediaItemCategory)
          ? (d.category as MediaItemCategory)
          : 'Google Maps & Lokasi';
        list.push({
          id: typeof d.id === 'string' ? d.id : docSnap.id,
          mediaType: d.mediaType === 'video' ? 'video' : 'photo',
          title: typeof d.title === 'string' ? d.title : 'Update Kawasan',
          description: typeof d.description === 'string' ? d.description : '',
          category: cat,
          mediaUrl: typeof d.mediaUrl === 'string' ? d.mediaUrl : '',
          thumbnailUrl: typeof d.thumbnailUrl === 'string' ? d.thumbnailUrl : '',
          sourceUrl: typeof d.sourceUrl === 'string' ? d.sourceUrl : '',
          orderIndex: typeof d.orderIndex === 'number' ? d.orderIndex : 10,
          published: typeof d.published === 'boolean' ? d.published : true,
        });
      });
      list.sort((a, b) => a.orderIndex - b.orderIndex);
      onData(list);
    },
    (error) => {
      console.warn('Media items real-time listener fallback:', error);
      onData([]);
    }
  );
}

export function slugifyMediaId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  const suffix = Date.now().toString(36).slice(-5);
  return cleaned.length >= 2 ? `media-${cleaned}-${suffix}` : `media-${suffix}`;
}

export async function saveMediaItem(
  item: CloudMediaItem,
  user: User | null
): Promise<CloudMediaItem> {
  if (!isOwnerAccount(user) || !user) {
    throw new Error('Akses ditolak: hanya akun pemilik terverifikasi yang dapat menambah foto atau video.');
  }

  const id = item.id.trim();
  const title = item.title.trim().slice(0, 180);
  const description = item.description.trim().slice(0, 500);
  const mediaUrl = item.mediaUrl.trim().slice(0, 1200);
  const thumbnailUrl = item.thumbnailUrl.trim().slice(0, 1200);
  const sourceUrl = item.sourceUrl.trim().slice(0, 1200);
  const orderIndex = Math.max(0, Math.min(10000, Number(item.orderIndex) || 1));

  if (!/^[a-zA-Z0-9_-]{2,128}$/.test(id)) throw new Error('ID media tidak valid.');
  if (title.length < 2) throw new Error('Judul foto/video minimal 2 karakter.');
  if (!mediaUrl.startsWith('https://') && !mediaUrl.startsWith('/assets/')) {
    throw new Error('URL foto/video harus diawali https://');
  }
  if (thumbnailUrl && !thumbnailUrl.startsWith('https://') && !thumbnailUrl.startsWith('/assets/')) {
    throw new Error('URL thumbnail harus diawali https://');
  }
  if (sourceUrl && !sourceUrl.startsWith('https://')) {
    throw new Error('URL sumber harus diawali https://');
  }

  const docRef = doc(db, MEDIA_COLLECTION, id);
  const docPath = `${MEDIA_COLLECTION}/${id}`;

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, {
        mediaType: item.mediaType,
        title,
        description,
        category: item.category,
        mediaUrl,
        thumbnailUrl,
        sourceUrl,
        orderIndex,
        published: Boolean(item.published),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        id,
        mediaType: item.mediaType,
        title,
        description,
        category: item.category,
        mediaUrl,
        thumbnailUrl,
        sourceUrl,
        orderIndex,
        published: Boolean(item.published),
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return {
      ...item,
      id,
      title,
      description,
      mediaUrl,
      thumbnailUrl,
      sourceUrl,
      orderIndex,
      published: Boolean(item.published),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function deleteMediaItem(mediaId: string, user: User | null): Promise<void> {
  if (!isOwnerAccount(user) || !user) {
    throw new Error('Akses ditolak: hanya akun pemilik terverifikasi yang dapat menghapus media.');
  }
  const docPath = `${MEDIA_COLLECTION}/${mediaId}`;
  try {
    await deleteDoc(doc(db, MEDIA_COLLECTION, mediaId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

/**
 * Parses YouTube, YouTube Shorts, Vimeo, Google Drive, or direct MP4 URLs
 * into a clean playable video embed/source + automatic thumbnail.
 */
export function resolveVideoPlayer(rawUrl: string): {
  kind: 'iframe' | 'mp4' | 'external';
  src: string;
  autoThumbnail: string;
} {
  const url = rawUrl.trim();

  // YouTube watch / youtu.be / shorts / embed
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1];
    return {
      kind: 'iframe',
      src: `https://www.youtube.com/embed/${id}?rel=0`,
      autoThumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    };
  }

  // Google Drive file preview
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    const fileId = driveMatch[1];
    return {
      kind: 'iframe',
      src: `https://drive.google.com/file/d/${fileId}/preview`,
      autoThumbnail: `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`,
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      autoThumbnail: '',
    };
  }

  // Direct HTML5 video file
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return {
      kind: 'mp4',
      src: url,
      autoThumbnail: '',
    };
  }

  return {
    kind: 'external',
    src: url,
    autoThumbnail: '',
  };
}
