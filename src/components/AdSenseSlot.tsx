import React, { useEffect, useRef } from 'react';
import { DollarSign, Settings2 } from 'lucide-react';
import {
  AdSenseConfig,
  ADSENSE_PUBLISHER_REGEX,
  ADSENSE_SLOT_REGEX,
} from '../services/adsenseService';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export type AdSlotPosition = 'top' | 'in-article' | 'bottom';

interface AdSenseSlotProps {
  position: AdSlotPosition;
  config: AdSenseConfig;
  isOwner: boolean;
  onOpenSettings?: () => void;
}

const POSITION_META: Record<
  AdSlotPosition,
  { label: string; dimensions: string; format: string }
> = {
  top: {
    label: 'Slot Iklan AdSense — Banner Atas (Leaderboard)',
    dimensions: 'Responsive Leaderboard (728×90 / 970×90)',
    format: 'horizontal',
  },
  'in-article': {
    label: 'Slot Iklan AdSense — Dalam Artikel (In-Article)',
    dimensions: 'Fluid In-Article Responsive',
    format: 'fluid',
  },
  bottom: {
    label: 'Slot Iklan AdSense — Banner Bawah (Footer)',
    dimensions: 'Responsive Display Banner',
    format: 'auto',
  },
};

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  position,
  config,
  isOwner,
  onOpenSettings,
}) => {
  const pushedRef = useRef(false);

  const slotId =
    position === 'top'
      ? config.slotTopBanner.trim()
      : position === 'in-article'
      ? config.slotInArticle.trim()
      : config.slotBottomBanner.trim();

  const publisherId = config.publisherId.trim();
  const isLiveReady =
    config.enabled &&
    ADSENSE_PUBLISHER_REGEX.test(publisherId) &&
    ADSENSE_SLOT_REGEX.test(slotId);

  useEffect(() => {
    if (!isLiveReady || pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // AdSense script might still be loading or blocked by browser extension
    }
  }, [isLiveReady, publisherId, slotId]);

  // Reset push guard if publisher or slot ID changes
  useEffect(() => {
    pushedRef.current = false;
  }, [publisherId, slotId]);

  if (isLiveReady) {
    return (
      <div
        className={`w-full ${
          position === 'in-article' ? 'my-6 py-4 border-y border-slate-200 bg-slate-50/60' : 'py-5 bg-slate-50/70 border-y border-slate-200/80'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mb-2">
            Advertisement
          </div>
          <ins
            className="adsbygoogle block mx-auto"
            style={{ display: 'block', textAlign: 'center' }}
            data-ad-client={publisherId}
            data-ad-slot={slotId}
            data-ad-format={POSITION_META[position].format}
            data-full-width-responsive="true"
            {...(position === 'in-article' ? { 'data-ad-layout': 'in-article' } : {})}
          />
        </div>
      </div>
    );
  }

  // Discreet preview slot visible ONLY to the verified owner account
  if (isOwner && config.showPreviewPlaceholders) {
    const meta = POSITION_META[position];
    return (
      <div
        className={`w-full ${
          position === 'in-article' ? 'my-6' : 'py-4 bg-slate-50 border-y border-slate-200'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="border border-dashed border-emerald-400/80 bg-emerald-50/50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-900 flex items-center gap-2">
                  <span>{meta.label}</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-800 bg-emerald-100 px-1.5 py-0.5">
                    Khusus Pemilik
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  {meta.dimensions} · {config.enabled ? 'Masukkan Slot ID untuk menayangkan iklan aktif.' : 'Status nonaktif (pengunjung tidak melihat kotak ini).'}
                </p>
              </div>
            </div>
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="px-3.5 py-2 bg-white hover:bg-emerald-700 hover:text-white text-emerald-800 border border-emerald-300 text-[11px] font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Atur AdSense</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
};
