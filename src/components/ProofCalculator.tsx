import { useState } from 'react';
import { CALCULATOR_DEFAULTS } from '../content/siteData';
import { BookButton, CountUpCurrency, FadeUp, WordReveal } from './MotionPrimitives';

const formatInr = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export function ProofCalculator() {
  const [enquiries, setEnquiries] = useState(CALCULATOR_DEFAULTS.enquiries);
  const [missedPercent, setMissedPercent] = useState(CALCULATOR_DEFAULTS.missedPercent);
  const [avgMonthlyFee, setAvgMonthlyFee] = useState(CALCULATOR_DEFAULTS.avgMonthlyFee);

  const missedCount = Math.round((enquiries * missedPercent) / 100);
  const monthlyLoss = missedCount * avgMonthlyFee;
  const yearlyLoss = monthlyLoss * 12;

  return (
    <section
      id="proof"
      className="bg-apricot text-coffee py-20 sm:py-24 lg:py-28 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <WordReveal
            text="What missed enquiries cost you"
            className="font-display font-bold text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-coffee"
          />
          <FadeUp delay={0.1}>
            <p className="mt-4 text-base sm:text-lg text-triassic leading-relaxed">
              Move the sliders to match your school. See what unanswered after-hours enquiries could mean in rupees.
            </p>
          </FadeUp>
        </div>

        <FadeUp delay={0.12}>
          <div className="rounded-[24px] bg-white shadow-[0_16px_40px_rgba(44,21,13,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Sliders column */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-center">
              <p className="font-display font-bold text-sm text-coffee mb-7">
                Your numbers
              </p>

              <div className="flex flex-col gap-7">
                {/* Enquiries per month */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-enquiries"
                      className="text-sm sm:text-base font-medium text-coffee"
                    >
                      Parent enquiries a month
                    </label>
                    <span className="font-display font-bold text-lg sm:text-xl text-coffee tabular-nums shrink-0">
                      {enquiries}
                    </span>
                  </div>
                  <input
                    id="calc-enquiries"
                    type="range"
                    min={20}
                    max={400}
                    step={10}
                    value={enquiries}
                    onChange={(e) => setEnquiries(Number(e.target.value))}
                    className="brand-slider"
                  />
                  <div className="flex justify-between text-xs text-triassic mt-1.5 tabular-nums">
                    <span>20</span>
                    <span>400</span>
                  </div>
                </div>

                {/* Missed share */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-missed"
                      className="text-sm sm:text-base font-medium text-coffee"
                    >
                      Share you miss after hours
                    </label>
                    <span className="font-display font-bold text-lg sm:text-xl text-coffee tabular-nums shrink-0">
                      {missedPercent}%
                    </span>
                  </div>
                  <input
                    id="calc-missed"
                    type="range"
                    min={5}
                    max={60}
                    step={5}
                    value={missedPercent}
                    onChange={(e) => setMissedPercent(Number(e.target.value))}
                    className="brand-slider"
                  />
                  <div className="flex justify-between text-xs text-triassic mt-1.5 tabular-nums">
                    <span>5%</span>
                    <span>60%</span>
                  </div>
                </div>

                {/* Average monthly fee */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-fee"
                      className="text-sm sm:text-base font-medium text-coffee"
                    >
                      Average monthly fee per student
                    </label>
                    <span className="font-display font-bold text-lg sm:text-xl text-coffee tabular-nums shrink-0">
                      {formatInr(avgMonthlyFee)}
                    </span>
                  </div>
                  <input
                    id="calc-fee"
                    type="range"
                    min={2000}
                    max={30000}
                    step={500}
                    value={avgMonthlyFee}
                    onChange={(e) => setAvgMonthlyFee(Number(e.target.value))}
                    className="brand-slider"
                  />
                  <div className="flex justify-between text-xs text-triassic mt-1.5 tabular-nums">
                    <span>{formatInr(2000)}</span>
                    <span>{formatInr(30000)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results column */}
            <div className="lg:col-span-5 bg-coffee text-white p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-7">
                <div>
                  <p className="text-sm font-medium text-apricot/80 mb-1">
                    Estimated fee revenue lost a month
                  </p>
                  <div className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.4rem)] leading-none tracking-[-0.03em] text-white break-words">
                    <CountUpCurrency value={monthlyLoss} />
                  </div>
                  <p className="mt-2 text-xs text-apricot/75 tabular-nums">
                    {missedCount} missed enquiries a month at {formatInr(avgMonthlyFee)} each
                  </p>
                </div>

                <div className="pt-6 border-t border-white/15">
                  <p className="text-sm font-medium text-apricot/80 mb-1">
                    Estimated fee revenue lost a year
                  </p>
                  <div className="font-display font-bold text-[clamp(2rem,4vw,2.9rem)] leading-none tracking-[-0.03em] text-white break-words">
                    <CountUpCurrency value={yearlyLoss} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4">
                <p className="text-sm leading-relaxed text-apricot/85">
                  Your estimate. We go through it on the free audit call.
                </p>
                <BookButton size="md" className="w-full" />
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
