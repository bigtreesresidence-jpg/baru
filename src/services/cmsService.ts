import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType, isOwnerAccount } from './firebase';
import {
  PropertyArticle,
  ArticleCategory,
  ARTICLE_CATEGORIES,
  DEFAULT_PROPERTY_ARTICLES,
} from '../data/defaultArticles';
import {
  AdSenseConfig,
  DEFAULT_ADSENSE_CONFIG,
  isValidPublisherId,
  isValidSlotId,
} from './adsenseService';

const ARTICLES_COLLECTION = 'articles';
const SETTINGS_COLLECTION = 'site_settings';
const ADSENSE_DOC_ID = 'adsense';

function isValidCategory(val: unknown): val is ArticleCategory {
  return typeof val === 'string' && ARTICLE_CATEGORIES.includes(val as ArticleCategory);
}

function sanitizeStringList(list: string[]): string[] {
  return list
    .map((item) => item.trim().slice(0, 290))
    .filter((item) => item.length > 0)
    .slice(0, 8);
}

export function slugifyArticleId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  const suffix = Date.now().toString(36).slice(-5);
  return cleaned.length >= 2 ? `artikel-${cleaned}-${suffix}` : `artikel-${suffix}`;
}

export async function fetchArticles(isOwner: boolean): Promise<PropertyArticle[]> {
  const colRef = collection(db, ARTICLES_COLLECTION);
  const q = isOwner
    ? query(colRef, limit(100))
    : query(colRef, where('published', '==', true), limit(100));

  const mergedMap = new Map<string, PropertyArticle>();
  for (const def of DEFAULT_PROPERTY_ARTICLES) {
    mergedMap.set(def.id, { ...def, isCustom: false, fromFirestore: false });
  }

  try {
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      const id = typeof data.id === 'string' ? data.id : docSnap.id;
      const isDefault = DEFAULT_PROPERTY_ARTICLES.some((d) => d.id === id);

      const parsed: PropertyArticle = {
        id,
        title: typeof data.title === 'string' ? data.title : 'Artikel Properti',
        category: isValidCategory(data.category) ? data.category : 'Plus Minus Properti',
        summary: typeof data.summary === 'string' ? data.summary : '',
        content: typeof data.content === 'string' ? data.content : '',
        pros: Array.isArray(data.pros) ? data.pros.filter((p): p is string => typeof p === 'string') : [],
        cons: Array.isArray(data.cons) ? data.cons.filter((c): c is string => typeof c === 'string') : [],
        coverImage:
          typeof data.coverImage === 'string' && data.coverImage.length > 0
            ? data.coverImage
            : '/assets/real/boulevard_twilight.jpg',
        readTime: typeof data.readTime === 'string' ? data.readTime : '5 menit baca',
        publishedDate: typeof data.publishedDate === 'string' ? data.publishedDate : 'Mei 2025',
        orderIndex: typeof data.orderIndex === 'number' ? data.orderIndex : 99,
        published: typeof data.published === 'boolean' ? data.published : true,
        isCustom: !isDefault,
        fromFirestore: true,
      };

      mergedMap.set(id, parsed);
    });
  } catch (error) {
    // Log structured error info per Firebase integration pattern, while gracefully returning defaults for public visitors
    if (isOwner) {
      handleFirestoreError(error, OperationType.LIST, ARTICLES_COLLECTION);
    } else {
      console.warn('Firestore articles read fallback to bundled defaults:', error);
    }
  }

  return Array.from(mergedMap.values()).sort((a, b) => a.orderIndex - b.orderIndex);
}

export async function saveArticle(
  article: PropertyArticle,
  user: User | null
): Promise<PropertyArticle> {
  if (!isOwnerAccount(user) || !user) {
    throw new Error('Akses ditolak: hanya akun pemilik terverifikasi yang dapat menyimpan artikel.');
  }

  const cleanId = article.id.trim();
  if (!/^[a-zA-Z0-9_-]{2,128}$/.test(cleanId)) {
    throw new Error('ID artikel tidak valid.');
  }

  const title = article.title.trim().slice(0, 220);
  const summary = article.summary.trim().slice(0, 600);
  const content = article.content.trim().slice(0, 15000);
  const coverImage = (article.coverImage.trim() || '/assets/real/boulevard_twilight.jpg').slice(0, 500);
  const readTime = (article.readTime.trim() || '5 menit baca').slice(0, 40);
  const publishedDate = (article.publishedDate.trim() || 'Mei 2025').slice(0, 40);
  const orderIndex = Math.max(0, Math.min(10000, Number(article.orderIndex) || 1));
  const pros = sanitizeStringList(article.pros);
  const cons = sanitizeStringList(article.cons);

  if (title.length < 3) throw new Error('Judul artikel minimal 3 karakter.');
  if (summary.length < 10) throw new Error('Ringkasan artikel minimal 10 karakter.');
  if (content.length < 20) throw new Error('Isi artikel minimal 20 karakter.');
  if (!isValidCategory(article.category)) throw new Error('Kategori artikel tidak valid.');

  const docRef = doc(db, ARTICLES_COLLECTION, cleanId);
  const docPath = `${ARTICLES_COLLECTION}/${cleanId}`;

  try {
    const existingSnap = await getDoc(docRef);

    if (existingSnap.exists()) {
      await updateDoc(docRef, {
        title,
        category: article.category,
        summary,
        content,
        pros,
        cons,
        coverImage,
        readTime,
        publishedDate,
        orderIndex,
        published: Boolean(article.published),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        id: cleanId,
        title,
        category: article.category,
        summary,
        content,
        pros,
        cons,
        coverImage,
        readTime,
        publishedDate,
        orderIndex,
        published: Boolean(article.published),
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    const isDefault = DEFAULT_PROPERTY_ARTICLES.some((d) => d.id === cleanId);
    return {
      ...article,
      id: cleanId,
      title,
      summary,
      content,
      pros,
      cons,
      coverImage,
      readTime,
      publishedDate,
      orderIndex,
      published: Boolean(article.published),
      isCustom: !isDefault,
      fromFirestore: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function deleteArticleFromCloud(
  articleId: string,
  user: User | null
): Promise<void> {
  if (!isOwnerAccount(user) || !user) {
    throw new Error('Akses ditolak: hanya akun pemilik yang dapat menghapus artikel.');
  }
  const docPath = `${ARTICLES_COLLECTION}/${articleId}`;
  try {
    await deleteDoc(doc(db, ARTICLES_COLLECTION, articleId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function fetchAdSenseSettings(): Promise<AdSenseConfig> {
  const docPath = `${SETTINGS_COLLECTION}/${ADSENSE_DOC_ID}`;
  try {
    const snap = await getDoc(doc(db, SETTINGS_COLLECTION, ADSENSE_DOC_ID));
    if (!snap.exists()) {
      return { ...DEFAULT_ADSENSE_CONFIG };
    }
    const data = snap.data();
    return {
      enabled: Boolean(data.enabled),
      publisherId: typeof data.publisherId === 'string' ? data.publisherId : '',
      slotTopBanner: typeof data.slotTopBanner === 'string' ? data.slotTopBanner : '',
      slotInArticle: typeof data.slotInArticle === 'string' ? data.slotInArticle : '',
      slotBottomBanner: typeof data.slotBottomBanner === 'string' ? data.slotBottomBanner : '',
      autoAdsEnabled: Boolean(data.autoAdsEnabled),
      showPreviewPlaceholders:
        typeof data.showPreviewPlaceholders === 'boolean' ? data.showPreviewPlaceholders : true,
    };
  } catch (error) {
    console.warn(`Could not load ${docPath}, using defaults:`, error);
    return { ...DEFAULT_ADSENSE_CONFIG };
  }
}

export async function saveAdSenseSettings(
  config: AdSenseConfig,
  user: User | null
): Promise<AdSenseConfig> {
  if (!isOwnerAccount(user) || !user) {
    throw new Error('Akses ditolak: pengaturan AdSense hanya dapat diubah oleh akun pemilik.');
  }

  const publisherId = config.publisherId.trim();
  const slotTopBanner = config.slotTopBanner.trim();
  const slotInArticle = config.slotInArticle.trim();
  const slotBottomBanner = config.slotBottomBanner.trim();

  if (!isValidPublisherId(publisherId)) {
    throw new Error('Format Publisher ID tidak valid. Contoh benar: ca-pub-1234567890123456');
  }
  if (!isValidSlotId(slotTopBanner) || !isValidSlotId(slotInArticle) || !isValidSlotId(slotBottomBanner)) {
    throw new Error('Format Slot ID tidak valid. Masukkan hanya 6–20 digit angka dari Google AdSense.');
  }

  const docRef = doc(db, SETTINGS_COLLECTION, ADSENSE_DOC_ID);
  const docPath = `${SETTINGS_COLLECTION}/${ADSENSE_DOC_ID}`;

  const payload = {
    enabled: Boolean(config.enabled),
    publisherId,
    slotTopBanner,
    slotInArticle,
    slotBottomBanner,
    autoAdsEnabled: Boolean(config.autoAdsEnabled),
    showPreviewPlaceholders: Boolean(config.showPreviewPlaceholders),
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
    return {
      enabled: payload.enabled,
      publisherId: payload.publisherId,
      slotTopBanner: payload.slotTopBanner,
      slotInArticle: payload.slotInArticle,
      slotBottomBanner: payload.slotBottomBanner,
      autoAdsEnabled: payload.autoAdsEnabled,
      showPreviewPlaceholders: payload.showPreviewPlaceholders,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}
