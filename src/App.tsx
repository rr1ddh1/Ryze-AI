import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ChangesAndBuilds } from './components/ChangesAndBuilds';
import { ProofCalculator } from './components/ProofCalculator';
import { JourneyAndClosing } from './components/JourneyAndClosing';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-apricot text-coffee overflow-x-clip">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <MarqueeSection />
          <ChangesAndBuilds />
          <ProofCalculator />
          <JourneyAndClosing />
        </main>
      </div>
    </MotionConfig>
  );
}
