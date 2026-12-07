import {
  AdsterraNativeBanner,
  AdsterraSmartlinkCard,
  GlobalAdScripts,
  HeroBottomAdStrip,
  MidPageBanner468x60,
  SideRailAds,
} from './components/AdSlots';
import { AudienceSection } from './components/AudienceSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ImpactSection } from './components/ImpactSection';
import { OverviewSection } from './components/OverviewSection';
import { PlansSection } from './components/PlansSection';
import { PlayStoreGuideSection } from './components/PlayStoreGuideSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0C18] text-[#F5F6FC]">
      {/* Accessible skip-to-content link */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#625CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      {/* Scripts globais Adsterra (SocialBar_1 e Popunder_1) */}
      <GlobalAdScripts />

      {/* Banners laterais fixos (apenas telas largas >= 1660px) */}
      <SideRailAds />

      <Header />

      <main id="conteudo-principal">
        <HeroSection />
        <HeroBottomAdStrip />
        <OverviewSection />
        <MidPageBanner468x60 />
        <FeaturesSection />
        <AdsterraNativeBanner />
        <AudienceSection />
        <HowItWorksSection />
        <PlayStoreGuideSection />
        <PlansSection />
        <AdsterraSmartlinkCard />
        <ImpactSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
