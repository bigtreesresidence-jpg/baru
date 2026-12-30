import React, { useState, useEffect, useMemo } from 'react';
import { User } from 'firebase/auth';
import {
  BookOpen,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  AlertCircle,
  Loader2,
  Lock,
  LogOut,
  DollarSign,
  ArrowRight,
  ThumbsUp,
  AlertTriangle,
  MessageCircle,
  Calculator,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from 'lucide-react';
import {
  PropertyArticle,
  ArticleCategory,
  ARTICLE_CATEGORIES,
  ARTICLE_COVER_OPTIONS,
  DEFAULT_PROPERTY_ARTICLES,
} from '../data/defaultArticles';
import {
  fetchArticles,
  saveArticle,
  deleteArticleFromCloud,
  slugifyArticleId,
} from '../services/cmsService';
import { OWNER_EMAIL } from '../services/firebase';
import { AdSenseConfig } from '../services/adsenseService';
import { AdSenseSlot } from './AdSenseSlot';
import { WA_LINK } from '../data/residenceData';

interface PropertyArticlesSectionProps {
  currentUser: User | null;
  isOwner: boolean;
  authLoading: boolean;
  onOwnerLogin: () => Promise<void>;
  onOwnerLogout: () => Promise<void>;
  adsenseConfig: AdSenseConfig;
  onOpenAdSenseSettings: () => void;
  onJumpToKpr: () => void;
}

interface ArticleDraftForm {
  id: string;
  isNew: boolean;
  isCustom: boolean;
  fromFirestore: boolean;
  title: string;
  category: ArticleCategory;
  summary: string;
  content: string;
  prosText: string;
  consText: string;
  coverImage: string;
  readTime: string;
  publishedDate: string;
  orderIndex: number;
  published: boolean;
}

export const PropertyArticlesSection: React.FC<PropertyArticlesSectionProps> = ({
  currentUser,
  isOwner,
  authLoading,
  onOwnerLogin,
  onOwnerLogout,
  adsenseConfig,
  onOpenAdSenseSettings,
  onJumpToKpr,
}) => {
  const [articles, setArticles] = useState<PropertyArticle[]>(DEFAULT_PROPERTY_ARTICLES);
  const [loadingArticles, setLoadingArticles] = useState(true);
  const [activeCategory, setActiveCategory] = useState<'Semua' | ArticleCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const [readingArticle, setReadingArticle] = useState<PropertyArticle | null>(null);
  const [editingDraft, setEditingDraft] = useState<ArticleDraftForm | null>(null);
  const [savingArticle, setSavingArticle] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletingArticle, setDeletingArticle] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  useEffect(() => {
    let active = true;
    setLoadingArticles(true);
    fetchArticles(isOwner)
      .then((list) => {
        if (active) {
          setArticles(list);
        }
      })
      .catch((err) => {
        console.error('Failed loading articles:', err);
      })
      .finally(() => {
        if (active) setLoadingArticles(false);
      });
    return () => {
      active = false;
    };
  }, [isOwner]);

  const visibleArticles = useMemo(() => {
    return articles.filter((a) => (isOwner ? true : a.published));
  }, [articles, isOwner]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleArticles.filter((article) => {
      const matchCategory =
        activeCategory === 'Semua' || article.category === activeCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [visibleArticles, activeCategory, searchQuery]);

  const displayedArticles = useMemo(() => {
    if (showAll || activeCategory !== 'Semua' || searchQuery.trim().length > 0) {
      return filteredArticles;
    }
    return filteredArticles.slice(0, 6);
  }, [filteredArticles, showAll, activeCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: visibleArticles.length };
    for (const cat of ARTICLE_CATEGORIES) {
      counts[cat] = visibleArticles.filter((a) => a.category === cat).length;
    }
    return counts;
  }, [visibleArticles]);

  const handleLoginClick = async () => {
    setLoginBusy(true);
    try {
      await onOwnerLogin();
    } catch {
      // Popup closed or cancelled by user
    } finally {
      setLoginBusy(false);
    }
  };

  const openCreateEditor = () => {
    if (!isOwner) return;
    const nextOrder =
      articles.reduce((max, item) => Math.max(max, item.orderIndex), 0) + 1;
    const nowMonthYear = new Date().toLocaleDateString('id-ID', {
      month: 'long',
      year: 'numeric',
    });
    setEditorError(null);
    setConfirmDelete(false);
    setEditingDraft({
      id: '',
      isNew: true,
      isCustom: true,
      fromFirestore: false,
      title: '',
      category: 'Plus Minus Properti',
      summary: '',
      content: '',
      prosText: '',
      consText: '',
      coverImage: ARTICLE_COVER_OPTIONS[0].url,
      readTime: '5 menit baca',
      publishedDate: nowMonthYear,
      orderIndex: nextOrder,
      published: true,
    });
  };

  const openEditEditor = (article: PropertyArticle) => {
    if (!isOwner) return;
    setEditorError(null);
    setConfirmDelete(false);
    setReadingArticle(null);
    setEditingDraft({
      id: article.id,
      isNew: false,
      isCustom: Boolean(article.isCustom),
      fromFirestore: Boolean(article.fromFirestore),
      title: article.title,
      category: article.category,
      summary: article.summary,
      content: article.content,
      prosText: article.pros.join('\n'),
      consText: article.cons.join('\n'),
      coverImage: article.coverImage,
      readTime: article.readTime,
      publishedDate: article.publishedDate,
      orderIndex: article.orderIndex,
      published: article.published,
    });
  };

  const handleSaveEditor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDraft || !isOwner || !currentUser) return;
    setEditorError(null);

    const trimmedTitle = editingDraft.title.trim();
    const trimmedSummary = editingDraft.summary.trim();
    const trimmedContent = editingDraft.content.trim();

    if (trimmedTitle.length < 3) {
      setEditorError('Judul artikel minimal 3 karakter.');
      return;
    }
    if (trimmedSummary.length < 10) {
      setEditorError('Ringkasan artikel minimal 10 karakter.');
      return;
    }
    if (trimmedContent.length < 20) {
      setEditorError('Isi artikel minimal 20 karakter.');
      return;
    }

    const articleId = editingDraft.isNew
      ? slugifyArticleId(trimmedTitle)
      : editingDraft.id;

    const pros = editingDraft.prosText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 8);
    const cons = editingDraft.consText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 8);

    setSavingArticle(true);
    try {
      const saved = await saveArticle(
        {
          id: articleId,
          title: trimmedTitle,
          category: editingDraft.category,
          summary: trimmedSummary,
          content: trimmedContent,
          pros,
          cons,
          coverImage: editingDraft.coverImage || ARTICLE_COVER_OPTIONS[0].url,
          readTime: editingDraft.readTime.trim() || '5 menit baca',
          publishedDate: editingDraft.publishedDate.trim() || 'Mei 2025',
          orderIndex: Number(editingDraft.orderIndex) || 1,
          published: editingDraft.published,
        },
        currentUser
      );

      setArticles((prev) => {
        const idx = prev.findIndex((a) => a.id === saved.id);
        const next =
          idx >= 0
            ? prev.map((a) => (a.id === saved.id ? saved : a))
            : [...prev, saved];
        return next.sort((a, b) => a.orderIndex - b.orderIndex);
      });

      setEditingDraft(null);
      showToast(
        editingDraft.isNew
          ? 'Artikel baru berhasil dipublikasikan ke website.'
          : 'Perubahan artikel berhasil disimpan secara langsung.'
      );
    } catch (err) {
      setEditorError(
        err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan artikel.'
      );
    } finally {
      setSavingArticle(false);
    }
  };

  const handleDeleteArticle = async () => {
    if (!editingDraft || !isOwner || !currentUser || editingDraft.isNew) return;
    setDeletingArticle(true);
    setEditorError(null);
    try {
      await deleteArticleFromCloud(editingDraft.id, currentUser);
      const refreshed = await fetchArticles(true);
      setArticles(refreshed);
      setEditingDraft(null);
      showToast(
        editingDraft.isCustom
          ? 'Artikel berhasil dihapus.'
          : 'Artikel dikembalikan ke versi bawaan.'
      );
    } catch (err) {
      setEditorError(
        err instanceof Error ? err.message : 'Gagal menghapus artikel.'
      );
    } finally {
      setDeletingArticle(false);
    }
  };

  return (
    <section
      id="artikel-properti"
      className="py-20 bg-white border-t border-slate-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Toast feedback */}
        {toastMessage && (
          <div className="mb-6 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-medium">
              <Check className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Section Header + Discreet Owner Access */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-emerald-700 font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>Wawasan &amp; Edukasi Properti</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-tight">
              {visibleArticles.length} Panduan Properti, Plus Minus &amp; Strategi KPR
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kupas tuntas kelebihan dan kekurangan investasi properti, keuntungan membeli rumah dari sekarang,
              untung rugi KPR konvensional maupun syariah, hingga panduan legalitas sebelum akad.
            </p>
          </div>

          {/* Owner Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {isOwner ? (
              <>
                <button
                  type="button"
                  onClick={openCreateEditor}
                  className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tulis Artikel Baru</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAdSenseSettings}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Monetisasi AdSense</span>
                </button>
                <button
                  type="button"
                  onClick={onOwnerLogout}
                  className="px-3 py-2.5 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                  title={`Keluar dari ${currentUser?.email}`}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </>
            ) : currentUser ? (
              <div className="flex items-center gap-3 px-3.5 py-2 bg-slate-50 border border-slate-200 text-xs text-slate-600">
                <span>
                  Akses edit khusus akun pemilik ({OWNER_EMAIL}).
                </span>
                <button
                  type="button"
                  onClick={onOwnerLogout}
                  className="text-slate-800 font-semibold hover:text-emerald-700 underline cursor-pointer shrink-0"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleLoginClick}
                disabled={authLoading || loginBusy}
                className="px-3.5 py-2 border border-slate-300 hover:border-emerald-700 hover:text-emerald-800 text-slate-600 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {loginBusy ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-emerald-700" />
                )}
                <span>Kelola Artikel &amp; AdSense (Pemilik)</span>
              </button>
            )}
          </div>
        </div>

        {/* Owner Verified Strip */}
        {isOwner && (
          <div className="mt-5 px-4 py-3 bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-emerald-950">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                <strong>Mode Editor Pemilik Aktif</strong> ({OWNER_EMAIL}) — Klik tombol <strong>Edit</strong> pada artikel mana saja untuk mengetik atau memperbarui isi secara langsung.
              </span>
            </div>
            <span className="font-mono text-[11px] text-emerald-800 shrink-0">
              AdSense: {adsenseConfig.enabled ? 'Aktif' : 'Belum Aktif'}
            </span>
          </div>
        )}

        {/* Category Filter & Search */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['Semua', ...ARTICLE_CATEGORIES] as const).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors border cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {cat}{' '}
                  <span
                    className={`ml-1 font-mono text-[11px] ${
                      isActive ? 'text-emerald-300' : 'text-slate-400'
                    }`}
                  >
                    ({categoryCounts[cat] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari artikel KPR, plus minus..."
              className="w-full pl-9 pr-3 py-2 border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-emerald-700"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {loadingArticles && articles.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
            <span>Memuat koleksi artikel properti...</span>
          </div>
        ) : displayedArticles.length === 0 ? (
          <div className="py-16 text-center border border-slate-200 bg-slate-50 mt-8">
            <p className="text-sm text-slate-600">
              Tidak ditemukan artikel yang cocok dengan kata kunci tersebut.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedArticles.map((article) => (
              <article
                key={article.id}
                className="group border border-slate-200 bg-white hover:border-emerald-700/60 hover:shadow-md transition-all flex flex-col overflow-hidden"
              >
                {/* Cover Image */}
                <div
                  onClick={() => setReadingArticle(article)}
                  className="relative aspect-[16/10] bg-slate-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  {isOwner && !article.published && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-amber-500 text-white text-[10px] font-mono uppercase tracking-wider font-semibold">
                      Draft (Tersembunyi)
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-[11px] font-mono text-emerald-700 font-medium tracking-wide">
                    {article.category} <span className="text-slate-300 mx-1">·</span>{' '}
                    <span className="text-slate-500">{article.readTime}</span>
                  </div>

                  <h3
                    onClick={() => setReadingArticle(article)}
                    className="mt-2 font-serif text-xl font-semibold text-slate-900 leading-snug group-hover:text-emerald-800 transition-colors cursor-pointer"
                  >
                    {article.title}
                  </h3>

                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed line-clamp-3 flex-1">
                    {article.summary}
                  </p>

                  {/* Plus / Minus Counter Summary */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span className="text-emerald-700 font-medium">
                      +{article.pros.length} Kelebihan
                    </span>
                    <span className="text-slate-500">
                      {article.cons.length} Poin Minus/Catatan
                    </span>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setReadingArticle(article)}
                      className="text-xs font-semibold text-slate-900 hover:text-emerald-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-700" />
                    </button>

                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => openEditEditor(article)}
                        className="px-2.5 py-1.5 border border-emerald-300 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 text-[11px] font-semibold transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Expand / Collapse All 20 Articles */}
        {activeCategory === 'Semua' &&
          searchQuery.trim().length === 0 &&
          filteredArticles.length > 6 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="px-7 py-3 border border-slate-900 bg-white hover:bg-slate-900 hover:text-white text-slate-900 text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {showAll ? (
                  <>
                    <span>Tampilkan Lebih Ringkas</span>
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Tampilkan Semua {filteredArticles.length} Artikel Properti</span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
      </div>

      {/* ===================================================================== */}
      {/* MODAL 1: FULL ARTICLE READER                                          */}
      {/* ===================================================================== */}
      {readingArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setReadingArticle(null)}
        >
          <div
            className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover Photo */}
            <div className="relative h-56 sm:h-72 bg-slate-900">
              <img
                src={readingArticle.coverImage}
                alt={readingArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <button
                type="button"
                onClick={() => setReadingArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Tutup artikel"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-300">
                  {readingArticle.category} · {readingArticle.readTime} · {readingArticle.publishedDate}
                </div>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold leading-snug">
                  {readingArticle.title}
                </h2>
              </div>
            </div>

            {/* Reader Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Summary Lead */}
              <p className="text-base text-slate-700 font-medium leading-relaxed border-l-2 border-emerald-700 pl-4">
                {readingArticle.summary}
              </p>

              {/* Main Paragraphs */}
              <div className="space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {readingArticle.content
                  .split(/\n\s*\n/)
                  .filter((p) => p.trim().length > 0)
                  .map((paragraph, index) => (
                    <p key={index} className="whitespace-pre-line">
                      {paragraph.trim()}
                    </p>
                  ))}
              </div>

              {/* In-Article Google AdSense Slot */}
              <AdSenseSlot
                position="in-article"
                config={adsenseConfig}
                isOwner={isOwner}
                onOpenSettings={() => {
                  setReadingArticle(null);
                  onOpenAdSenseSettings();
                }}
              />

              {/* Structured Pros & Cons Comparison */}
              {(readingArticle.pros.length > 0 || readingArticle.cons.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-5 bg-emerald-50/70 border border-emerald-200">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold mb-3">
                      <ThumbsUp className="w-4 h-4" />
                      <span>Kelebihan / Poin Plus</span>
                    </div>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                      {readingArticle.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-700 font-bold mt-0.5">+</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-3">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>Kekurangan / Hal Diperhatikan</span>
                    </div>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                      {readingArticle.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-700 font-bold mt-0.5">−</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Reader Footer CTA */}
              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setReadingArticle(null);
                      onJumpToKpr();
                    }}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-emerald-400" />
                    <span>Simulasi KPR 6 Bank</span>
                  </button>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Konsultasi Unit</span>
                  </a>
                </div>

                {isOwner && (
                  <button
                    type="button"
                    onClick={() => openEditEditor(readingArticle)}
                    className="px-4 py-2.5 border border-emerald-700 text-emerald-800 hover:bg-emerald-50 text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Artikel Ini</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 2: OWNER-ONLY LIVE ARTICLE EDITOR                               */}
      {/* ===================================================================== */}
      {isOwner && editingDraft && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 my-auto overflow-hidden">
            {/* Editor Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900">
                  {editingDraft.isNew ? 'Tulis Artikel Properti Baru' : 'Edit Artikel Langsung'}
                </h3>
                <p className="text-[11px] font-mono text-emerald-700 mt-0.5">
                  Perubahan langsung tersimpan ke database untuk seluruh pengunjung · {OWNER_EMAIL}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingDraft(null)}
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                aria-label="Tutup editor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Editor Form */}
            <form
              onSubmit={handleSaveEditor}
              className="p-6 space-y-5 overflow-y-auto flex-1"
            >
              {editorError && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{editorError}</span>
                </div>
              )}

              {/* Title */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                  Judul Artikel
                </label>
                <input
                  type="text"
                  required
                  maxLength={220}
                  value={editingDraft.title}
                  onChange={(e) =>
                    setEditingDraft({ ...editingDraft, title: e.target.value })
                  }
                  placeholder="Contoh: Keuntungan Beli Rumah di Soreang Sebelum Harga Naik"
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-700"
                />
              </div>

              {/* Category + Read Time + Date + Order */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Kategori
                  </label>
                  <select
                    value={editingDraft.category}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        category: e.target.value as ArticleCategory,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-emerald-700"
                  >
                    {ARTICLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Waktu Baca
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={editingDraft.readTime}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, readTime: e.target.value })
                    }
                    placeholder="5 menit baca"
                    className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Tanggal / Bulan
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={editingDraft.publishedDate}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        publishedDate: e.target.value,
                      })
                    }
                    placeholder="Mei 2025"
                    className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              {/* Cover Image Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Foto Sampul Artikel
                  </label>
                  <select
                    value={editingDraft.coverImage}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, coverImage: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-emerald-700"
                  >
                    {ARTICLE_COVER_OPTIONS.map((opt) => (
                      <option key={opt.url} value={opt.url}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="h-16 border border-slate-200 overflow-hidden bg-slate-100">
                  <img
                    src={editingDraft.coverImage}
                    alt="Preview sampul"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                  Ringkasan Singkat (Tampil di Kartu Artikel)
                </label>
                <textarea
                  rows={2}
                  required
                  maxLength={600}
                  value={editingDraft.summary}
                  onChange={(e) =>
                    setEditingDraft({ ...editingDraft, summary: e.target.value })
                  }
                  placeholder="Ringkasan padat 1–2 kalimat mengenai poin utama artikel..."
                  className="w-full px-3.5 py-2 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-emerald-700"
                />
              </div>

              {/* Full Content */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold">
                    Isi Artikel Lengkap (Pisahkan paragraf dengan Enter 2x)
                  </label>
                  <span className="text-[11px] font-mono text-slate-400">
                    {editingDraft.content.length}/15000
                  </span>
                </div>
                <textarea
                  rows={8}
                  required
                  maxLength={15000}
                  value={editingDraft.content}
                  onChange={(e) =>
                    setEditingDraft({ ...editingDraft, content: e.target.value })
                  }
                  placeholder="Ketik isi lengkap artikel properti Anda di sini..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-emerald-700"
                />
              </div>

              {/* Pros & Cons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold mb-1">
                    Poin Plus / Kelebihan (1 poin per baris)
                  </label>
                  <textarea
                    rows={4}
                    value={editingDraft.prosText}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, prosText: e.target.value })
                    }
                    placeholder={'Nilai tanah naik tiap tahun\nLegalitas SHM aman'}
                    className="w-full px-3 py-2 border border-emerald-300 bg-emerald-50/30 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1">
                    Poin Minus / Catatan (1 poin per baris)
                  </label>
                  <textarea
                    rows={4}
                    value={editingDraft.consText}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, consText: e.target.value })
                    }
                    placeholder={'Perlu dana darurat terpisah\nPerhatikan masa bunga floating'}
                    className="w-full px-3 py-2 border border-slate-300 bg-slate-50/50 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              {/* Published Toggle & Order */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
                <label className="inline-flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingDraft.published}
                    onChange={(e) =>
                      setEditingDraft({ ...editingDraft, published: e.target.checked })
                    }
                    className="accent-emerald-700 w-4 h-4"
                  />
                  <span className="font-medium">
                    Publikasikan artikel (tampil untuk semua pengunjung)
                  </span>
                </label>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <label className="font-mono text-[11px] uppercase">Urutan #</label>
                  <input
                    type="number"
                    min={1}
                    max={9999}
                    value={editingDraft.orderIndex}
                    onChange={(e) =>
                      setEditingDraft({
                        ...editingDraft,
                        orderIndex: Number(e.target.value) || 1,
                      })
                    }
                    className="w-20 px-2.5 py-1 border border-slate-300 text-xs font-mono text-slate-900"
                  />
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                {/* Delete / Reset button */}
                <div>
                  {!editingDraft.isNew && editingDraft.fromFirestore && (
                    confirmDelete ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-red-700 font-medium">
                          {editingDraft.isCustom ? 'Yakin hapus artikel?' : 'Kembalikan versi awal?'}
                        </span>
                        <button
                          type="button"
                          onClick={handleDeleteArticle}
                          disabled={deletingArticle}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          {deletingArticle ? 'Memproses...' : 'Ya, Lanjutkan'}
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
                        <span>
                          {editingDraft.isCustom ? 'Hapus Artikel' : 'Reset ke Bawaan'}
                        </span>
                      </button>
                    )
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingDraft(null)}
                    className="px-4 py-2.5 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={savingArticle}
                    className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                  >
                    {savingArticle ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Simpan Artikel</span>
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
