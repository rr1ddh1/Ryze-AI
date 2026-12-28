import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCheck } from 'lucide-react';
import { CHAT_SCENARIOS, SITE } from '../content/siteData';
import { BookButton, WordReveal } from './MotionPrimitives';
import { BrandMark } from './BrandLogo';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(prefersReduced ? 4 : 0);
  const [isTyping, setIsTyping] = useState(false);

  const scenario = CHAT_SCENARIOS[activeIndex];

  // Sequence messages inside the active WhatsApp conversation
  useEffect(() => {
    if (prefersReduced) {
      setVisibleCount(scenario.messages.length);
      setIsTyping(false);
      return;
    }

    setVisibleCount(1);
    setIsTyping(true);

    const timers: number[] = [];

    // Show message 2 (school reply)
    timers.push(
      window.setTimeout(() => {
        setIsTyping(false);
        setVisibleCount(2);
      }, 950)
    );

    // Show message 3 (parent follow-up)
    timers.push(
      window.setTimeout(() => {
        setVisibleCount(3);
        setIsTyping(true);
      }, 2150)
    );

    // Show message 4 (school reply)
    timers.push(
      window.setTimeout(() => {
        setIsTyping(false);
        setVisibleCount(4);
      }, 3150)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [activeIndex, prefersReduced, scenario.messages.length]);

  // Auto-advance tabs until user taps one
  useEffect(() => {
    if (prefersReduced || userInteracted) return;

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CHAT_SCENARIOS.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [prefersReduced, userInteracted]);

  const handleSelectTab = (index: number) => {
    setUserInteracted(true);
    setActiveIndex(index);
  };

  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-coffee text-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle drifting highlight glow behind hero (compositor transform + opacity only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ['-8%', '10%', '-4%', '-8%'],
                  y: ['-6%', '8%', '-2%', '-6%'],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-32 right-[-12%] w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] rounded-full bg-ruddy/20 blur-[110px]"
        />
        <div className="absolute -bottom-24 left-[-10%] w-[360px] h-[360px] rounded-full bg-maroon/45 blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Straight-talking hero copy */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.span
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.5, ease: EASE_OUT }}
              className="inline-flex items-center rounded-full bg-ruddy text-coffee px-4 py-1.5 text-sm font-semibold tracking-tight mb-6"
            >
              For {SITE.whoWeHelp}
            </motion.span>

            <WordReveal
              as="h1"
              immediate
              text="You lose parent enquiries while your school sleeps."
              className="font-display font-bold text-[clamp(2.35rem,5vw,4.15rem)] leading-[1.03] tracking-[-0.03em] text-white max-w-xl"
            />

            <motion.p
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.55,
                delay: prefersReduced ? 0 : 0.25,
                ease: EASE_OUT,
              }}
              className="mt-5 text-base sm:text-lg leading-relaxed text-apricot/90 max-w-xl"
            >
              We set up The Night Enquiry Fix on your WhatsApp so parents get your fees, age limits, and admission steps at any hour, and your front desk starts the morning calm.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.55,
                delay: prefersReduced ? 0 : 0.35,
                ease: EASE_OUT,
              }}
              className="mt-8 flex flex-col items-start gap-3 w-full sm:w-auto"
            >
              <BookButton size="lg" className="w-full sm:w-auto" />
              <p className="text-sm text-apricot/75 leading-snug max-w-md">
                {SITE.heroCaption}
              </p>
            </motion.div>
          </div>

          {/* Right column: Interactive WhatsApp Example Phone */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.7,
              delay: prefersReduced ? 0 : 0.2,
              ease: EASE_OUT,
            }}
            className="lg:col-span-5 flex flex-col items-center w-full"
          >
            {/* Interactive tab selector */}
            <div
              role="tablist"
              aria-label="Example WhatsApp conversations"
              className="flex flex-wrap justify-center gap-2 mb-4 w-full max-w-[360px]"
            >
              {CHAT_SCENARIOS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectTab(idx)}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruddy ${
                      isActive
                        ? 'bg-ruddy text-coffee'
                        : 'bg-coffee-light text-apricot/85 hover:text-white'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Phone frame */}
            <div className="w-full max-w-[356px] rounded-[34px] bg-coffee-deep p-2.5 shadow-2xl border border-white/12">
              <div className="rounded-[26px] overflow-hidden bg-apricot-soft text-coffee flex flex-col h-[428px] sm:h-[444px]">
                {/* WhatsApp-style header */}
                <div className="bg-coffee-light text-white px-4 py-3.5 flex items-center gap-3 shrink-0 border-b border-white/10">
                  <BrandMark
                    tone="onDark"
                    className="w-10 h-10"
                  />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm leading-tight truncate">
                      {scenario.headerName}
                    </p>
                    <p className="text-xs text-apricot/80 leading-tight mt-0.5">
                      {scenario.headerStatus}
                    </p>
                  </div>
                </div>

                {/* Messages canvas */}
                <div className="flex-1 p-3.5 sm:p-4 flex flex-col gap-2.5 overflow-y-auto bg-gradient-to-b from-apricot/45 to-apricot-soft">
                  <div className="self-center px-3 py-1 rounded-full bg-white/80 text-triassic text-[11px] font-medium mb-1">
                    Late evening
                  </div>

                  <AnimatePresence mode="popLayout" initial={false}>
                    {scenario.messages.slice(0, visibleCount).map((msg) => {
                      const isParent = msg.sender === 'parent';
                      return (
                        <motion.div
                          key={`${scenario.id}-${msg.id}`}
                          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug shadow-sm ${
                            isParent
                              ? 'self-start bg-white text-coffee rounded-tl-md'
                              : 'self-end bg-ruddy text-coffee rounded-tr-md'
                          }`}
                        >
                          <p className={isParent ? 'font-normal' : 'font-medium'}>{msg.text}</p>
                          <div
                            className={`mt-1 flex items-center gap-1 text-[10px] ${
                              isParent ? 'text-triassic justify-end' : 'text-coffee/75 justify-end'
                            }`}
                          >
                            <span>{msg.time}</span>
                            {!isParent && <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />}
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {/* Typing indicator */}
                  {isTyping && !prefersReduced && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="self-end bg-ruddy/85 text-coffee rounded-2xl rounded-tr-md px-3.5 py-2.5 inline-flex items-center gap-1.5"
                      aria-label="Typing reply"
                    >
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: dot * 0.16,
                          }}
                          className="w-1.5 h-1.5 rounded-full bg-coffee"
                        />
                      ))}
                    </motion.div>
                  )}
                </div>

                {/* Decorative non-interactive chat input bar (pure visual illustration, no form) */}
                <div className="px-3.5 py-2.5 bg-white border-t border-coffee/10 shrink-0">
                  <div className="rounded-full bg-apricot/45 px-3.5 py-2 text-xs text-triassic flex items-center justify-between">
                    <span>WhatsApp message</span>
                    <span className="font-semibold text-coffee">Night reply</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs font-medium text-apricot/75 tracking-wide">
              Example chat
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
