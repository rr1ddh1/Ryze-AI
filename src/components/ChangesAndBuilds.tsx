import { motion, useReducedMotion } from 'motion/react';
import { CalendarCheck2, ClipboardList, MessageCircle, Wallet } from 'lucide-react';
import { SAMPLE_BUILDS, WHAT_CHANGES_ITEMS } from '../content/siteData';
import { FadeUp, ParallaxPhoto, WordReveal } from './MotionPrimitives';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function ChangeIcon({ type }: { type: 'wallet' | 'calendar' | 'clipboard' }) {
  const iconProps = { className: 'w-7 h-7 text-coffee', strokeWidth: 2 };
  if (type === 'wallet') return <Wallet {...iconProps} />;
  if (type === 'calendar') return <CalendarCheck2 {...iconProps} />;
  return <ClipboardList {...iconProps} />;
}

export function ChangesAndBuilds() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Section 4: What changes for you */}
      <section
        id="what-changes"
        className="bg-apricot text-coffee py-20 sm:py-24 lg:py-28 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <WordReveal
              text="What changes for your school"
              className="font-display font-bold text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-coffee"
            />
            <FadeUp delay={0.1}>
              <p className="mt-4 text-base sm:text-lg text-triassic leading-relaxed">
                You keep your own admissions rules and voice. We make sure parents hear them at night, not the next afternoon.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {WHAT_CHANGES_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.55,
                  delay: prefersReduced ? 0 : idx * 0.08,
                  ease: EASE_OUT,
                }}
                className="bg-white rounded-[24px] p-7 sm:p-8 flex flex-col items-start shadow-[0_12px_32px_rgba(44,21,13,0.06)] h-full"
              >
                <div className="w-14 h-14 rounded-2xl bg-ruddy flex items-center justify-center mb-6 shrink-0">
                  <ChangeIcon type={item.icon} />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl leading-[1.18] tracking-[-0.02em] text-coffee mb-3">
                  {item.heading}
                </h3>
                <p className="text-[15px] sm:text-base leading-relaxed text-triassic">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Sample builds */}
      <section
        id="sample-builds"
        className="bg-apricot-soft text-coffee py-20 sm:py-24 lg:py-28 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 sm:mb-16">
            <WordReveal
              text="See what we set up for you"
              className="font-display font-bold text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-coffee"
            />
            <FadeUp delay={0.1}>
              <p className="mt-4 text-base sm:text-lg text-triassic leading-relaxed">
                Three sample builds from The Night Enquiry Fix, designed around the exact questions parents ask schools and preschools after hours.
              </p>
            </FadeUp>
          </div>

          <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
            {SAMPLE_BUILDS.map((build, idx) => {
              const photoOnRight = idx % 2 === 1;
              return (
                <div
                  key={build.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  {/* Photo column with overlapping coded chat bubble */}
                  <div
                    className={`lg:col-span-7 pb-6 sm:pb-8 ${
                      photoOnRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ParallaxPhoto src={build.image} alt={build.imageAlt} priority={idx === 0}>
                      <motion.div
                        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: prefersReduced ? 0 : 0.6, delay: 0.2, ease: EASE_OUT }}
                        className={`absolute -bottom-5 sm:-bottom-6 max-w-[290px] sm:max-w-[320px] rounded-[20px] bg-coffee text-white p-4 shadow-xl border border-white/10 ${
                          photoOnRight
                            ? 'left-3 right-3 sm:right-auto sm:left-6'
                            : 'left-3 right-3 sm:left-auto sm:right-6'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span className="w-7 h-7 rounded-xl bg-ruddy flex items-center justify-center shrink-0">
                            <MessageCircle className="w-4 h-4 text-coffee" strokeWidth={2.3} />
                          </span>
                          <span className="font-display font-bold text-sm leading-tight text-white">
                            {build.overlaySender}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] leading-snug text-apricot/90">
                          {build.overlayText}
                        </p>
                      </motion.div>
                    </ParallaxPhoto>
                  </div>

                  {/* Copy column */}
                  <FadeUp
                    delay={0.1}
                    className={`lg:col-span-5 flex flex-col items-start ${
                      photoOnRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="inline-flex items-center rounded-full bg-ruddy text-coffee px-3.5 py-1 text-xs font-semibold tracking-tight mb-4">
                      Sample build
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.1] tracking-[-0.025em] text-coffee mb-6">
                      {build.title}
                    </h3>

                    <div className="flex flex-col gap-5 w-full">
                      <div className="bg-white rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(44,21,13,0.05)]">
                        <h4 className="font-display font-bold text-sm text-coffee mb-1.5">
                          What you get
                        </h4>
                        <p className="text-[15px] leading-relaxed text-triassic">
                          {build.whatYouGet}
                        </p>
                      </div>

                      <div className="bg-white rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(44,21,13,0.05)]">
                        <h4 className="font-display font-bold text-sm text-coffee mb-1.5">
                          What changes for you
                        </h4>
                        <p className="text-[15px] leading-relaxed text-triassic">
                          {build.whatChanges}
                        </p>
                      </div>
                    </div>
                  </FadeUp>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
