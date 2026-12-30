import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Trees, Phone, MessageCircle } from 'lucide-react';
import { PHONE_NUMBER, PHONE_DISPLAY, WA_LINK } from '../data/residenceData';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenPdfViewer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenPdfViewer }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Koleksi Unit', href: '#koleksi-unit' },
    { label: 'Denah & 3D', href: '#denah-dan-interior' },
    { label: 'Site Plan', href: '#site-plan' },
    { label: 'Angsuran KPR', href: '#simulasi-kpr' },
    { label: 'Artikel', href: '#artikel-properti' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 py-3.5 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)]'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#"
            className="text-base sm:text-lg font-serif font-semibold tracking-[0.14em] uppercase text-slate-900 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Trees className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>The Big Trees Residence</span>
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] tracking-wide text-slate-600 font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1.5px] after:bg-emerald-700 after:transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-4 py-2 text-xs font-semibold tracking-wide text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 rounded-md group"
            >
              <span>Booking Rp 5 Jt</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-slate-800 hover:text-emerald-700 p-2 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white/98 backdrop-blur-xl lg:hidden flex flex-col pt-24 px-8 pb-10 overflow-y-auto">
          <div className="flex flex-col gap-3 my-auto">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xl font-serif font-medium tracking-wide text-slate-900 hover:text-emerald-700 transition-colors py-2.5 border-b border-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 mt-6 pt-6 border-t border-slate-200">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 text-xs tracking-wide font-semibold text-white bg-emerald-700 hover:bg-emerald-800 text-center rounded-md cursor-pointer"
            >
              Booking Unit (Rp 5 Juta)
            </button>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 text-xs tracking-wide font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 text-center flex items-center justify-center gap-2 rounded-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: {PHONE_DISPLAY}</span>
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="w-full py-2.5 text-xs tracking-wide text-slate-700 border border-slate-200 text-center flex items-center justify-center gap-1.5 rounded-md"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              <span>Telepon: {PHONE_DISPLAY}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPdfViewer();
              }}
              className="w-full py-2.5 text-xs tracking-wide text-slate-700 border border-slate-200 hover:border-emerald-700 hover:text-emerald-700 text-center rounded-md cursor-pointer"
            >
              Lihat Site Plan DPUPR
            </button>
          </div>
        </div>
      )}
    </>
  );
};
