import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  FileText,
  CheckCircle2,
  Trees,
  MessageCircle,
  Compass,
  Calculator,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { PARTNER_BANKS, PHONE_DISPLAY, WA_LINK } from '../data/residenceData';
import { BankLogo } from './BankLogo';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onOpenBooking: () => void;
  onOpenPdfViewer: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onOpenPdfViewer,
}) => {
  const heroPhotos = [
    {
      src: '/assets/real/boulevard_twilight.jpg',
      index: '01',
      label: 'Boulevard ROW 8M',
      caption: 'Boulevard Cor Beton ROW 8M Berlatar Panorama Pegunungan Soreang'
    },
    {
      src: '/assets/real/gate_entrance.jpg',
      index: '02',
      label: 'Gerbang Utama',
      caption: 'Gerbang Ikonik Big Trees Residence dengan One Gate System 24 Jam'
    },
    {
      src: '/assets/real/facade_front_night.jpg',
      index: '03',
      label: 'Fasad 2 Lantai',
      caption: 'Fasad Modern Tropical 2 Lantai Siap Huni dengan Double Carport'
    },
    {
      src: '/assets/real/living_room_tv.jpg',
      index: '04',
      label: 'Interior Mewah',
      caption: 'Interior Living Room Elegan dengan High Ceiling & Pencahayaan Alami'
    }
  ];

  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % heroPhotos.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, heroPhotos.length]);

  const activeHeroPhoto = heroPhotos[activeHeroIndex];

  const handlePrev = () => {
    setActiveHeroIndex((prev) => (prev - 1 + heroPhotos.length) % heroPhotos.length);
  };

  const handleNext = () => {
    setActiveHeroIndex((prev) => (prev + 1) % heroPhotos.length);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white pt-[68px]">
      {/* 1. PHOTO-FIRST FULL-WIDTH ARCHITECTURAL BANNER (Podomoro / Summarecon Style) */}
      <div
        className="relative w-full h-[68vh] min-h-[480px] lg:h-[78vh] max-h-[820px] overflow-hidden bg-slate-900 select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {heroPhotos.map((photo, idx) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.caption}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
              idx === activeHeroIndex ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}

        {/* Measured Editorial Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent pointer-events-none" />

        {/* Subtle Top-Left Estate Location Marker */}
        <div className="absolute top-6 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-xs text-white/95 bg-slate-950/45 backdrop-blur-md px-3.5 py-1.5 rounded-md border border-white/15">
              <Trees className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span className="font-medium tracking-wide">Foto Asli Kawasan</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-white/85">Jl. Raya Soreang - Banjaran, Bandung</span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto kawasan sebelumnya"
                className="w-10 h-10 rounded-full bg-slate-950/45 hover:bg-slate-950/75 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto kawasan berikutnya"
                className="w-10 h-10 rounded-full bg-slate-950/45 hover:bg-slate-950/75 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Headline & Photo Switcher Overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-10 pb-7 sm:pb-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-200 font-medium tracking-wide mb-3">
                  <span>PT. Baraya Cikal Abadi</span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span>Hunian 2 Lantai Modern Tropical</span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span className="text-amber-200 font-semibold">Promo Free DP</span>
                </div>

                <h1
                  className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-white font-semibold tracking-tight drop-shadow-sm"
                  style={{ textWrap: 'balance' }}
                >
                  The Big Trees Residence
                </h1>
                <p className="text-white/90 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
                  {activeHeroPhoto.caption}
                </p>
              </div>

              {/* Clean Podomoro/Summarecon Style Slide Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:w-[460px] shrink-0">
                {heroPhotos.map((photo, idx) => {
                  const isActive = idx === activeHeroIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActiveHeroIndex(idx)}
                      className={`group text-left px-3 py-2.5 rounded-md backdrop-blur-md border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white text-slate-900 border-white shadow-md'
                          : 'bg-slate-950/50 text-white/85 border-white/15 hover:bg-slate-950/70'
                      }`}
                    >
                      <div
                        className={`text-[10px] font-mono font-semibold tabular-nums ${
                          isActive ? 'text-emerald-700' : 'text-emerald-300'
                        }`}
                      >
                        {photo.index}
                      </div>
                      <div className="text-[11px] font-semibold truncate mt-0.5">
                        {photo.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CRISP WHITE EXECUTIVE OVERVIEW & ACTION BAND BELOW THE HERO PHOTO */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Value Proposition & Key Benefits */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                Hunian eksklusif 2 lantai di tepi{' '}
                <strong className="text-slate-900 font-semibold">Jl. Raya Soreang - Banjaran</strong>, hanya{' '}
                <strong className="text-slate-900 font-semibold">8 menit ke Gerbang Tol Soroja</strong>.
                Menghadirkan udara sejuk pegunungan Bandung Selatan, program{' '}
                <strong className="text-emerald-800 font-semibold">Free DP Unit</strong>, dan pembiayaan KPR dari 6 bank rekanan resmi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Free DP Unit s.d Rp 255 Juta</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>KPR 6 Bank Rekanan &amp; Bunga Fleksibel</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Booking Fee Rp 5 Jt (100% Refundable)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>SHM &amp; PBG Ready · One Gate 24 Jam</span>
                </div>
              </div>
            </div>

            {/* Primary CTA & Quick Links */}
            <div className="lg:col-span-5 flex flex-col lg:items-end justify-center gap-4">
              <div className="flex flex-wrap items-center gap-3 w-full lg:justify-end">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs tracking-wide transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 rounded-md whitespace-nowrap flex-1 sm:flex-none"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat WhatsApp · {PHONE_DISPLAY}</span>
                </a>

                <button
                  type="button"
                  onClick={() => scrollToSection('simulasi-kpr')}
                  className="px-5 py-3.5 border border-slate-300 hover:border-emerald-700 text-slate-800 hover:text-emerald-800 hover:bg-emerald-50/50 font-semibold text-xs tracking-wide transition-colors cursor-pointer rounded-md flex items-center justify-center gap-2 whitespace-nowrap bg-white flex-1 sm:flex-none"
                >
                  <Calculator className="w-4 h-4 text-emerald-700" />
                  <span>Simulasi Angsuran</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center lg:justify-end gap-x-4 gap-y-2 text-xs font-medium text-slate-600">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-1 hover:text-emerald-800 transition-colors cursor-pointer"
                >
                  <span>Booking Kavling Rp 5 Jt</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-700" />
                </button>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('denah-dan-interior')}
                  className="inline-flex items-center gap-1 hover:text-emerald-800 transition-colors cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-amber-700" />
                  <span>Denah &amp; 3D</span>
                </button>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={onOpenPdfViewer}
                  className="inline-flex items-center gap-1 hover:text-emerald-800 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Site Plan DPUPR</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3. OFFICIAL PROPERTY METRIC STRIP & 6 PARTNER BANKS RIBBON */}
          <div className="mt-9 pt-7 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div>
              <div className="text-2xl sm:text-3xl font-serif text-slate-900 font-semibold tabular-nums mb-0.5">
                6 Bank <span className="text-xs font-sans text-emerald-700 font-semibold">Resmi</span>
              </div>
              <div className="text-xs text-slate-500 font-medium">
                KPR BTN, BSN, Bank DKI, BRI, Mandiri, BNI
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-serif text-emerald-700 font-semibold tabular-nums mb-0.5">
                Free DP
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Subsidi Uang Muka s.d Rp 255 Juta
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-serif text-slate-900 font-semibold tabular-nums mb-0.5">
                Rp 1,45 – 1,73 <span className="text-xs font-sans text-slate-500 font-medium">Miliar</span>
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Harga Unit 2 Lantai (LB 90 m²)
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-serif text-slate-900 font-semibold tabular-nums mb-0.5">
                {PHONE_DISPLAY}
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Hotline WhatsApp &amp; Telepon Resmi
              </div>
            </div>
          </div>

          <div className="mt-7 pt-6 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 font-semibold">
                Kerja Sama Perbankan KPR Resmi
              </span>
              <span className="text-[11px] text-slate-400">
                Klik logo bank untuk langsung menghitung simulasi angsuran
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {PARTNER_BANKS.map((bank) => (
                <button
                  key={bank.id}
                  type="button"
                  onClick={() => scrollToSection('simulasi-kpr')}
                  title={`Simulasi KPR ${bank.fullName}`}
                  className="group bg-white border border-slate-200 hover:border-emerald-700/60 hover:shadow-sm px-3 py-3 rounded-md flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
                >
                  <BankLogo bankId={bank.id} size="sm" className="max-w-[118px] transition-transform duration-200 group-hover:scale-105" />
                  <span className="text-[10px] font-mono text-slate-400 group-hover:text-emerald-700 transition-colors">
                    {bank.scheme === 'Syariah' ? 'KPR Syariah' : 'KPR Resmi'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
