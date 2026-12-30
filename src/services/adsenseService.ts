export interface AdSenseConfig {
  enabled: boolean;
  publisherId: string;
  slotTopBanner: string;
  slotInArticle: string;
  slotBottomBanner: string;
  autoAdsEnabled: boolean;
  showPreviewPlaceholders: boolean;
}

export const DEFAULT_ADSENSE_CONFIG: AdSenseConfig = {
  enabled: false,
  publisherId: '',
  slotTopBanner: '',
  slotInArticle: '',
  slotBottomBanner: '',
  autoAdsEnabled: false,
  showPreviewPlaceholders: true,
};

export const ADSENSE_PUBLISHER_REGEX = /^ca-pub-[0-9]{16}$/;
export const ADSENSE_SLOT_REGEX = /^[0-9]{6,20}$/;

export function isValidPublisherId(value: string): boolean {
  const trimmed = value.trim();
  return trimmed === '' || ADSENSE_PUBLISHER_REGEX.test(trimmed);
}

export function isValidSlotId(value: string): boolean {
  const trimmed = value.trim();
  return trimmed === '' || ADSENSE_SLOT_REGEX.test(trimmed);
}

export function buildAdsTxtLine(publisherId: string): string {
  const clean = publisherId.trim();
  if (!ADSENSE_PUBLISHER_REGEX.test(clean)) {
    return 'google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0';
  }
  const pubOnly = clean.replace(/^ca-/, '');
  return `google.com, ${pubOnly}, DIRECT, f08c47fec0942fa0`;
}

/**
 * Safely injects the official Google AdSense meta tag & script into document.head
 * only when monetization is enabled and publisherId passes strict validation.
 */
export function syncAdSenseScript(config: AdSenseConfig): void {
  if (typeof document === 'undefined') return;

  const existingMeta = document.querySelector<HTMLMetaElement>('meta[name="google-adsense-account"]');
  const existingScript = document.querySelector<HTMLScriptElement>('script[data-adsense-loader="true"]');

  if (!config.enabled || !ADSENSE_PUBLISHER_REGEX.test(config.publisherId.trim())) {
    if (existingMeta) existingMeta.remove();
    if (existingScript) existingScript.remove();
    return;
  }

  const pubId = config.publisherId.trim();

  if (existingMeta) {
    existingMeta.setAttribute('content', pubId);
  } else {
    const meta = document.createElement('meta');
    meta.name = 'google-adsense-account';
    meta.content = pubId;
    document.head.appendChild(meta);
  }

  const expectedSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(pubId)}`;
  if (existingScript) {
    if (existingScript.src !== expectedSrc) {
      existingScript.remove();
    } else {
      return;
    }
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = expectedSrc;
  script.crossOrigin = 'anonymous';
  script.setAttribute('data-adsense-loader', 'true');
  document.head.appendChild(script);
}
