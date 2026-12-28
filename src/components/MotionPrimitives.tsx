import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../content/siteData';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface WordRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  immediate?: boolean;
}

export function WordReveal({
  text,
  className = '',
  as = 'h2',
  delay = 0,
  immediate = false,
}: WordRevealProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const words = text.split(' ');
  const Tag = as;

  const shouldShow = prefersReduced || immediate || inView;

  return (
    <Tag ref={ref} className={`${className} [text-wrap:balance]`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-top pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            animate={
              shouldShow
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 26 }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.65,
              delay: prefersReduced ? 0 : delay + index * 0.045,
              ease: EASE_OUT,
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function FadeUp({ children, className = '', delay = 0, y = 24 }: FadeUpProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  priority?: boolean;
}

export function ParallaxPhoto({
  src,
  alt,
  className = '',
  children,
  priority = false,
}: ParallaxPhotoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <motion.div
        className="relative overflow-hidden rounded-[24px] bg-coffee aspect-[3/2] w-full"
        initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReduced ? 0 : 0.75, ease: EASE_OUT }}
      >
        {!failed ? (
          <motion.img
            src={src}
            alt={alt}
            width={1200}
            height={800}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            style={prefersReduced ? undefined : { y: yOffset, scale: 1.12 }}
            className="w-full h-full object-cover will-change-transform"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-coffee via-maroon to-triassic flex items-center justify-center p-6 text-center">
            <span className="font-display text-apricot text-lg">{alt}</span>
          </div>
        )}
        {/* Soft wipe veil animates transform/opacity only (zero layout shift) */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
            className="absolute inset-0 bg-coffee origin-right pointer-events-none"
          />
        )}
      </motion.div>
      {children}
    </div>
  );
}

interface BookButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showArrow?: boolean;
  fullWidth?: boolean;
}

export function BookButton({
  label = SITE.ctaLabel,
  size = 'md',
  className = '',
  showArrow = true,
  fullWidth = false,
}: BookButtonProps) {
  const prefersReduced = useReducedMotion();

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-7 py-3.5 text-base',
    lg: 'px-8 py-4 text-base sm:text-lg',
  }[size];

  return (
    <motion.a
      href={SITE.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={prefersReduced ? undefined : { y: -2, scale: 1.015 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.16, ease: EASE_OUT }}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-ruddy hover:bg-ruddy-deep text-coffee font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${sizeStyles} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      {showArrow && <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.4} />}
    </motion.a>
  );
}

interface CountUpCurrencyProps {
  value: number;
  className?: string;
}

export function CountUpCurrency({ value, className = '' }: CountUpCurrencyProps) {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const currentRef = useRef(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const hasMountedInView = useRef(false);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      currentRef.current = value;
      return;
    }

    let start = currentRef.current;
    if (!hasMountedInView.current && inView) {
      start = 0;
      hasMountedInView.current = true;
    } else if (!inView) {
      return;
    }

    const diff = value - start;
    if (diff === 0) return;

    const duration = hasMountedInView.current ? 420 : 650;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(start + diff * eased);
      setDisplayValue(next);
      currentRef.current = next;
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, inView, prefersReduced]);

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(displayValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
    </span>
  );
}
