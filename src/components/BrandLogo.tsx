import { SITE } from '../content/siteData';

export const RYZE_MARK_SRC =
  '/assets/aistudio/Gemini_Generated_Image_80e5f19b70fb7a2a_49d07acd.png';

interface BrandMarkProps {
  className?: string;
  tone?: 'onDark' | 'onLight';
}

/**
 * Metallic plum & rose winged R + orbit + star mark from the user's supplied artwork.
 * Transparent background with subtle optical lift so it reads crisply on dark or light surfaces.
 */
export function BrandMark({
  className = 'w-12 h-12',
  tone = 'onDark',
}: BrandMarkProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center bg-transparent shrink-0 ${className}`}
    >
      <img
        src={RYZE_MARK_SRC}
        alt={`${SITE.businessName} mark`}
        className={`w-full h-full object-contain pointer-events-none select-none ${
          tone === 'onDark'
            ? 'brightness-125 contrast-105 drop-shadow-[0_0_10px_rgba(237,212,192,0.45)]'
            : 'drop-shadow-[0_6px_14px_rgba(44,21,13,0.18)]'
        }`}
        draggable={false}
      />
    </span>
  );
}

interface BrandWordmarkProps {
  variant?: 'light' | 'dark';
  className?: string;
  showPeriod?: boolean;
}

/**
 * Simple "Ryze." wordmark set in Bookman Old Style.
 */
export function BrandWordmark({
  variant = 'light',
  className = 'text-[1.45rem]',
  showPeriod = true,
}: BrandWordmarkProps) {
  return (
    <span
      className={`font-bookman font-bold tracking-[-0.015em] leading-none whitespace-nowrap ${
        variant === 'light' ? 'text-white' : 'text-coffee'
      } ${className}`}
    >
      {SITE.businessName}
      {showPeriod ? '.' : ''}
    </span>
  );
}

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Combined lockup: background-free Ryze mark scaled larger than "Ryze." in Bookman Old Style.
 */
export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <BrandMark
        tone={variant === 'light' ? 'onDark' : 'onLight'}
        className="w-12 h-12 sm:w-[54px] sm:h-[54px]"
      />
      <BrandWordmark variant={variant} className="text-[1.45rem] sm:text-[1.55rem]" />
    </span>
  );
}
