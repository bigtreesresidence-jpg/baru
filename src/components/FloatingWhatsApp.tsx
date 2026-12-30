import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PHONE_DISPLAY, WA_LINK } from '../data/residenceData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside
      aria-label="Kontak WhatsApp Cepat"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2"
    >
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-3 rounded-full shadow-lg shadow-emerald-950/20 transition-all duration-300 hover:scale-[1.03] cursor-pointer border border-emerald-600/40"
        aria-label="Hubungi WhatsApp Marketing"
      >
        <MessageCircle className="w-5 h-5 fill-current text-white shrink-0" />
        <div className="hidden sm:flex flex-col text-left leading-tight pr-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-100 font-semibold">
            Chat WhatsApp
          </span>
          <span className="text-xs font-mono font-bold text-white tabular-nums">{PHONE_DISPLAY}</span>
        </div>
      </a>
    </aside>
  );
};
