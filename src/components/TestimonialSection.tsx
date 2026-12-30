import React, { useState, useEffect, useRef } from 'react';
import {
  RESIDENT_TESTIMONIALS,
  PHONE_DISPLAY,
  WA_LINK
} from '../data/residenceData';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  ShieldCheck,
  CheckCircle,
  Maximize2,
  X,
  MessageCircle,
  Home,
  Calendar
} from 'lucide-react';

interface TestimonialSectionProps {
  onOpenBooking?: () => void;
}

export const TestimonialSection: React.FC<TestimonialSectionProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const testimonials = RESIDENT_TESTIMONIALS;
  const current = testimonials[currentIndex];

  // Auto-play slider with pause on hover
  useEffect(() => {
    if (isPaused || lightboxImage !== null) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, lightboxImage, testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimoni" className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-emerald-700 mb-3 font-mono font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Suara & Pengalaman Nyata Penghuni</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-slate-900 tracking-tight leading-tight">
              Testimoni Penghuni The Big Trees Residence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Dengarkan langsung ulasan keluarga yang telah menempati unit rumah 2 lantai kami di Jl. Raya Soreang - Banjaran.
              Foto rumah dan interior asli dari unit yang telah diserahterimakan.
            </p>
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-500 tracking-wider mr-2 tabular-nums">
              <span className="text-emerald-700 font-bold">0{currentIndex + 1}</span> / 0{testimonials.length}
            </span>
            <button
              onClick={handlePrev}
              aria-label="Testimoni Sebelumnya"
              className="w-11 h-11 flex items-center justify-center bg-white border border-slate-200 hover:border-emerald-700 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 transition-all cursor-pointer shadow-xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Testimoni Berikutnya"
              className="w-11 h-11 flex items-center justify-center bg-white border border-slate-200 hover:border-emerald-700 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 transition-all cursor-pointer shadow-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Testimonial Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="bg-white border border-slate-200 relative overflow-hidden transition-all duration-300 shadow-sm"
        >
          {/* Subtle Top Accent Rule */}
          <div className="h-1 bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-700" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Rating & Verified Metadata */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 flex items-center gap-1 font-medium">
                    <CheckCircle className="w-3 h-3 text-emerald-700" />
                    <span>Penghuni Resmi Terverifikasi</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{current.moveInDate}</span>
                  </span>
                </div>

                {/* Highlight Title */}
                <h3 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight mb-5 leading-snug">
                  &ldquo;{current.highlight}&rdquo;
                </h3>

                {/* Full Testimonial Quote */}
                <div className="relative mb-7">
                  <Quote className="w-7 h-7 text-emerald-700/15 mb-2" />
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                    {current.quote}
                  </p>
                </div>

                {/* Clean Inline Metadata Highlights */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-slate-500 mb-8">
                  {current.tags.map((tag, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <span className="text-slate-300" aria-hidden="true">·</span>}
                      <span className="text-emerald-800 font-medium">{tag}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Resident Identity Footer */}
              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-emerald-700 text-white flex items-center justify-center font-serif text-lg font-semibold shadow-xs">
                    {current.avatarText}
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-serif text-lg leading-tight font-semibold">
                      {current.name}
                    </h4>
                    <p className="text-emerald-700 text-xs font-mono mt-0.5 flex items-center gap-1.5 font-medium">
                      <Home className="w-3.5 h-3.5" />
                      <span>{current.role}</span>
                    </p>
                  </div>
                </div>

                {/* WhatsApp Chat Inquiry Button */}
                <a
                  href={`${WA_LINK}&text=Halo%20The%20Big%20Trees%20Residence,%20saya%20tertarik%20dengan%20unit%20seperti%20pada%20testimoni%20${encodeURIComponent(current.name)}%20(${current.lotCode})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-700/35 hover:border-emerald-700 text-xs uppercase tracking-wider font-semibold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Tanya Unit Ini</span>
                </a>
              </div>
            </div>

            {/* Right Media Column: Real House Photos (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Photo 1: House Exterior / Facade */}
              <div
                onClick={() =>
                  setLightboxImage({
                    src: current.housePhoto,
                    caption: `Fasad Eksterior Unit ${current.lotCode} - The Big Trees Residence`
                  })
                }
                className="group relative h-48 sm:h-56 bg-slate-100 border border-slate-200 overflow-hidden cursor-pointer"
              >
                <img
                  src={current.housePhoto}
                  alt={`Fasad Eksterior ${current.lotCode}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-0.5 bg-white/95 text-emerald-800 border border-slate-200 font-semibold shadow-xs">
                    Foto Asli Unit Eksterior
                  </span>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-8 h-8 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-xs text-white font-mono flex items-center justify-between">
                  <span>Unit {current.lotCode} ({current.role.split('·')[1]?.trim() || 'Tipe 90'})</span>
                  <span className="text-emerald-200 text-[11px]">Klik Perbesar</span>
                </div>
              </div>

              {/* Photo 2: House Interior / Space */}
              <div
                onClick={() =>
                  setLightboxImage({
                    src: current.interiorPhoto,
                    caption: `Interior & Tata Ruang Unit ${current.lotCode} - The Big Trees Residence`
                  })
                }
                className="group relative h-48 sm:h-56 bg-slate-100 border border-slate-200 overflow-hidden cursor-pointer"
              >
                <img
                  src={current.interiorPhoto}
                  alt={`Interior ${current.lotCode}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-0.5 bg-white/95 text-emerald-800 border border-slate-200 font-semibold shadow-xs">
                    Foto Asli Interior & Ruang
                  </span>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-8 h-8 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-xs text-white font-mono flex items-center justify-between">
                  <span>Pencahayaan & Finishing Mewah</span>
                  <span className="text-emerald-200 text-[11px]">Klik Perbesar</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
          {testimonials.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(idx)}
              className={`p-3.5 text-left border transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'bg-emerald-50 border-emerald-700 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-mono font-semibold text-emerald-700">
                  {item.lotCode}
                </span>
                <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <div className="text-xs font-serif text-slate-900 truncate font-semibold">
                {item.name.split('·')[0]}
              </div>
              <div className="text-[11px] text-slate-500 truncate mt-0.5">
                {item.role.split('·')[1]?.trim() || 'Tipe 90'}
              </div>
            </button>
          ))}
        </div>

        {/* Resident Confidence Metrics Bar */}
        <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-serif text-slate-900 font-semibold tabular-nums">100%</div>
            <div className="text-xs text-slate-500 font-mono uppercase mt-1">Kepuasan Serah Terima</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-serif text-emerald-800 font-semibold tabular-nums">4.9 / 5.0</div>
            <div className="text-xs text-slate-500 font-mono uppercase mt-1">Ulasan Google & Konsumen</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-serif text-slate-900 font-semibold">SHM & PBG</div>
            <div className="text-xs text-slate-500 font-mono uppercase mt-1">Legalitas Lengkap Clear</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-serif text-emerald-800 font-semibold">Free DP</div>
            <div className="text-xs text-slate-500 font-mono uppercase mt-1">Subsidi Pengembang Resmi</div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] bg-white border border-slate-200 overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxImage(null)}
              aria-label="Tutup Pratinjau Foto"
              className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/95 hover:bg-slate-100 text-slate-800 flex items-center justify-center border border-slate-200 transition-colors cursor-pointer shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full max-h-[75vh] object-contain bg-slate-100"
            />

            <div className="p-4 sm:p-5 bg-white flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
              <div>
                <p className="text-sm font-serif font-semibold text-slate-900">{lightboxImage.caption}</p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Foto Resmi The Big Trees Residence · PT Baraya Cikal Abadi
                </p>
              </div>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs uppercase font-semibold font-mono tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Konsultasi Unit ({PHONE_DISPLAY})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
