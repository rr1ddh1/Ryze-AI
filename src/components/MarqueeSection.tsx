import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../content/siteData';

interface MarqueeRowProps {
  items: string[];
  direction: 'left' | 'right';
  baseSpeed: number;
  variant: 'primary' | 'secondary';
}

function MarqueeRow({ items, direction, baseSpeed, variant }: MarqueeRowProps) {
  const prefersReduced = useReducedMotion();
  const isHoveredRef = useRef(false);
  const currentSpeedRef = useRef(baseSpeed);
  const progress = useMotionValue(0);

  // Repeat items so each half is wide enough for ultra-wide monitors without gaps
  const halfItems = [...items, ...items, ...items, ...items];

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const clampedDelta = Math.min(delta, 64);
    const targetSpeed = isHoveredRef.current ? baseSpeed * 0.25 : baseSpeed;
    // Smoothly damp velocity so hovering decelerates gracefully with zero jump
    currentSpeedRef.current += (targetSpeed - currentSpeedRef.current) * 0.08;

    const step = (currentSpeedRef.current * clampedDelta) / 1000;
    let next = progress.get() + (direction === 'left' ? -step : step);
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    progress.set(next);
  });

  const x = useTransform(progress, (v) => `${v}%`);

  if (prefersReduced) {
    return (
      <div className="w-full overflow-x-auto px-4">
        <div className="flex items-center justify-center flex-wrap gap-x-6 gap-y-2 py-1">
          {items.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
              <span
                className={
                  variant === 'primary'
                    ? 'font-display font-bold text-white text-2xl sm:text-4xl lg:text-5xl tracking-tight'
                    : 'font-body font-semibold uppercase text-white/60 text-sm sm:text-lg tracking-[0.18em]'
                }
              >
                {item}
              </span>
              {idx < items.length - 1 && (
                <span
                  aria-hidden="true"
                  className={
                    variant === 'primary'
                      ? 'w-2.5 h-2.5 rounded-full bg-ruddy shrink-0'
                      : 'w-1.5 h-1.5 rounded-full bg-ruddy shrink-0'
                  }
                />
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-hidden"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex items-center shrink-0">
            {halfItems.map((item, idx) => (
              <span
                key={`${copy}-${item}-${idx}`}
                className="inline-flex items-center whitespace-nowrap shrink-0"
              >
                <span
                  className={
                    variant === 'primary'
                      ? 'font-display font-bold text-white text-2xl sm:text-4xl lg:text-[3.1rem] tracking-tight px-5 sm:px-7 leading-none'
                      : 'font-body font-semibold uppercase text-white/60 text-xs sm:text-base lg:text-lg tracking-[0.2em] px-5 sm:px-7 leading-none'
                  }
                >
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className={
                    variant === 'primary'
                      ? 'w-2.5 h-2.5 rounded-full bg-ruddy shrink-0'
                      : 'w-1.5 h-1.5 rounded-full bg-ruddy shrink-0'
                  }
                />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section
      aria-label="What we set up for schools"
      className="w-full overflow-x-clip bg-coffee-deep border-y border-white/10 py-6 sm:py-8 flex flex-col gap-4 sm:gap-5"
    >
      <MarqueeRow
        items={MARQUEE_ROW_1}
        direction="left"
        baseSpeed={2.2}
        variant="primary"
      />
      <MarqueeRow
        items={MARQUEE_ROW_2}
        direction="right"
        baseSpeed={1.6}
        variant="secondary"
      />
    </section>
  );
}
