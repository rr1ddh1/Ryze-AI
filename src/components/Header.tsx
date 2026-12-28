import { BrandLogo } from './BrandLogo';
import { BookButton } from './MotionPrimitives';
import { SITE } from '../content/siteData';

export const QUICK_LINKS = [
  { href: '#founder', label: 'About' },
  { href: '#what-changes', label: 'What changes?' },
  { href: '#sample-builds', label: 'Sample builds' },
  { href: '#proof', label: 'Loss calculator' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#questions', label: 'Questions' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-coffee/95 backdrop-blur-md border-b border-white/10">
      {/* Main row: Logo + Ryze., Quick Links (visible inline on desktop), Free audit call */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
        <a
          href="#top"
          aria-label={SITE.businessName}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruddy rounded-xl whitespace-nowrap shrink-0"
        >
          <BrandLogo variant="light" />
        </a>

        <nav
          aria-label="Quick links"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-apricot/85 min-w-0"
        >
          {QUICK_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-white transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruddy rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <BookButton label={SITE.topBarCtaLabel} size="sm" showArrow={false} />
        </div>
      </div>

      {/* Same header on smaller screens: quick links always visible without a menu button */}
      <nav
        aria-label="Quick links"
        className="lg:hidden border-t border-white/10 overflow-x-auto no-scrollbar"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center sm:justify-center gap-5 text-[13px] font-medium text-apricot/90 w-max min-w-full">
          {QUICK_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-white transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruddy rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
