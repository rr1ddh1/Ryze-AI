import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import {
  AUDIT_CALL_TAKEAWAYS,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  SITE,
} from '../content/siteData';
import { BrandLogo, BrandMark, BrandWordmark } from './BrandLogo';
import { BookButton, FadeUp, WordReveal } from './MotionPrimitives';
import { QUICK_LINKS } from './Header';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function JourneyAndClosing() {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<string>(FAQ_ITEMS[0].id);
  const [placeFailed, setPlaceFailed] = useState(false);

  const stepsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScale = useSpring(stepsProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Section 7: How it works */}
      <section
        id="how-it-works"
        className="bg-apricot-soft text-coffee py-20 sm:py-24 lg:py-28 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 sm:mb-16">
            <WordReveal
              text="How you go live"
              className="font-display font-bold text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-coffee"
            />
            <FadeUp delay={0.1}>
              <p className="mt-4 text-base sm:text-lg text-triassic leading-relaxed">
                Three calm steps from your first call to a working WhatsApp reply flow.
              </p>
            </FadeUp>
          </div>

          <div ref={stepsRef} className="relative">
            {/* Desktop connecting highlight bar (thick fill, transform scaleX only) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-7 left-7 right-7 h-2 rounded-full bg-coffee/10 overflow-hidden"
            >
              <motion.div
                style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScale }}
                className="w-full h-full bg-ruddy origin-left will-change-transform"
              />
            </div>

            {/* Mobile connecting highlight bar (transform scaleY only) */}
            <div
              aria-hidden="true"
              className="md:hidden absolute top-7 bottom-7 left-[27px] w-2 rounded-full bg-coffee/10 overflow-hidden"
            >
              <motion.div
                style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScale }}
                className="w-full h-full bg-ruddy origin-top will-change-transform"
              />
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.55,
                    delay: prefersReduced ? 0 : idx * 0.1,
                    ease: EASE_OUT,
                  }}
                  className="relative flex md:flex-col items-start gap-5 md:gap-6"
                >
                  <div className="w-16 h-16 rounded-full bg-ruddy text-coffee font-display font-bold text-xl flex items-center justify-center shrink-0 border-4 border-apricot-soft tabular-nums z-10">
                    {step.number}
                  </div>
                  <div className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[0_10px_28px_rgba(44,21,13,0.06)] flex-1 w-full">
                    <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight tracking-[-0.02em] text-coffee mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-triassic">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Founder */}
      <section
        id="founder"
        className="bg-apricot text-coffee py-20 sm:py-24 lg:py-28 overflow-x-clip"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* 4:5 rounded highlight tile with background-free Ryze mark and simple Bookman Old Style Ryze. */}
            <FadeUp className="md:col-span-5 flex justify-center md:justify-start">
              <div className="w-full max-w-[300px] sm:max-w-[340px] aspect-[4/5] rounded-[24px] bg-ruddy flex flex-col items-center justify-center gap-5 p-8 sm:p-10 shadow-[0_16px_36px_rgba(44,21,13,0.1)]">
                <BrandMark
                  tone="onLight"
                  className="w-48 h-48 sm:w-56 sm:h-56"
                />
                <BrandWordmark variant="dark" className="text-[2.6rem] sm:text-[3rem]" />
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="md:col-span-7 flex flex-col items-start">
              <WordReveal
                text={SITE.founderName}
                className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] tracking-[-0.03em] text-coffee"
              />
              <p className="mt-2 font-display font-semibold text-base sm:text-lg text-triassic">
                Founder, <BrandWordmark variant="dark" className="text-[1.05em]" />
              </p>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-coffee/90 max-w-xl">
                We help private schools and preschools answer parent enquiries on WhatsApp at any hour, so your front desk starts the next day calm.
              </p>
              <div className="mt-8 w-full sm:w-auto">
                <BookButton label={SITE.founderCtaLabel} size="md" className="w-full sm:w-auto" />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Section 9: Free audit call (dark panel) */}
      <section
        id="audit-call"
        className="bg-apricot-soft py-16 sm:py-20 lg:py-24 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="rounded-[24px] bg-coffee text-white p-7 sm:p-12 lg:p-16 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-24 w-[380px] h-[380px] rounded-full bg-maroon/65 blur-[95px]"
              />
              <div className="relative">
                <WordReveal
                  text="Get your AI growth plan in a free 1:1 call"
                  className="font-display font-bold text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.06] tracking-[-0.03em] text-white max-w-3xl"
                />

                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                  {AUDIT_CALL_TAKEAWAYS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[20px] bg-coffee-light p-6 flex flex-col items-start border border-white/10"
                    >
                      <span className="w-9 h-9 rounded-full bg-ruddy text-coffee flex items-center justify-center mb-4 shrink-0">
                        <Check className="w-5 h-5" strokeWidth={2.5} />
                      </span>
                      <h3 className="font-display font-bold text-lg text-white leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-apricot/85">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-col items-start gap-3">
                  <BookButton size="lg" className="w-full sm:w-auto" />
                  <p className="text-sm text-apricot/75">
                    No pressure, no forms. Pick a time straight on our calendar.
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 10: Questions */}
      <section
        id="questions"
        className="bg-apricot text-coffee py-20 sm:py-24 lg:py-28 overflow-x-clip"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12">
            <WordReveal
              text="Questions you might have"
              className="font-display font-bold text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] tracking-[-0.03em] text-coffee"
            />
          </div>

          <div className="flex flex-col gap-3.5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-[24px] overflow-hidden shadow-[0_8px_22px_rgba(44,21,13,0.05)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                    className="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-coffee"
                  >
                    <span className="font-display font-bold text-lg sm:text-xl leading-snug text-coffee">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: prefersReduced ? 0 : 0.22 }}
                      className="w-9 h-9 rounded-full bg-apricot/70 text-coffee flex items-center justify-center shrink-0"
                    >
                      <ChevronDown className="w-5 h-5" strokeWidth={2.2} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: prefersReduced ? 0 : 0.22, ease: EASE_OUT }}
                        className="px-6 sm:px-7 pb-6 sm:pb-7"
                      >
                        <p className="text-[15px] sm:text-base leading-relaxed text-triassic">
                          {item.answer.includes(SITE.businessName) ? (
                            <>
                              {item.answer.split(SITE.businessName).map((part, idx, arr) => (
                                <span key={idx}>
                                  {part}
                                  {idx < arr.length - 1 && (
                                    <BrandWordmark
                                      variant="dark"
                                      className="text-[1.02em]"
                                      showPeriod={false}
                                    />
                                  )}
                                </span>
                              ))}
                            </>
                          ) : (
                            item.answer
                          )}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 11: Closing with place.jpg under dark colour layer + Footer */}
      <section className="relative bg-coffee text-white overflow-x-clip">
        <div className="relative min-h-[420px] sm:min-h-[480px] flex items-center">
          {!placeFailed ? (
            <img
              src="/place.jpg"
              alt="A calm sunlit private school courtyard with warm sandstone floors, brick pillars, and green trees"
              width={1200}
              height={800}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setPlaceFailed(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-coffee-deep via-maroon to-coffee" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-coffee-deep/95 via-coffee/80 to-coffee/70"
          />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
            <WordReveal
              text="Keep your school calm while night enquiries get answered."
              className="font-display font-bold text-[clamp(2rem,4.6vw,3.65rem)] leading-[1.06] tracking-[-0.03em] text-white"
            />
            <FadeUp delay={0.15} className="mt-8 w-full sm:w-auto">
              <BookButton size="lg" className="w-full sm:w-auto" />
            </FadeUp>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative bg-coffee-deep border-t border-white/10 pb-24 md:pb-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <BrandLogo variant="light" />
              <p className="text-sm text-apricot/80 font-medium">{SITE.whoWeHelp}</p>
            </div>
            <nav
              aria-label="Footer quick links"
              className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2.5 pt-5 border-t border-white/10 text-sm font-medium text-apricot/80"
            >
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-white transition-colors underline-offset-4 hover:underline whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </section>

      {/* Mobile sticky bottom booking bar (phone only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 py-2.5 bg-coffee/95 backdrop-blur-md border-t border-white/10">
        <BookButton size="sm" fullWidth className="py-3 text-[15px]" />
      </div>
    </>
  );
}
