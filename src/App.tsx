import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutWindFarm } from './components/AboutWindFarm';
import { EnergyWidget } from './components/EnergyWidget';
import { Timeline } from './components/Timeline';
import { Shareholders } from './components/Shareholders';
import { Partners } from './components/Partners';
import { CommunityImpact } from './components/CommunityImpact';
import { Biodiversity } from './components/Biodiversity';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HeroSection />
        <AboutWindFarm />
        <EnergyWidget />
        <Timeline />
        <Shareholders />
        <Partners />
        <CommunityImpact />
        <Biodiversity />
      </main>
      <Footer />
    </div>
  );
}
