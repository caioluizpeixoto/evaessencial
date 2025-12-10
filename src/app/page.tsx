import { WelcomeModal } from "@/components/welcome-modal";
import { HeroSection } from "@/components/hero-section";
import { ContentGallery } from "@/components/content-gallery";
import { PaywallSection } from "@/components/paywall-section";
import { PremiumDetails } from "@/components/premium-details";
import { AppFooter } from "@/components/app-footer";
import { ScrollFadeIn } from "@/components/scroll-fade-in";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground font-body">
      <WelcomeModal />
      <main className="flex-grow">
        <HeroSection />

        <ScrollFadeIn>
          <ContentGallery />
        </ScrollFadeIn>
        
        <ScrollFadeIn>
          <PaywallSection />
        </ScrollFadeIn>

        <ScrollFadeIn>
          <PremiumDetails />
        </ScrollFadeIn>

      </main>
      <AppFooter />
    </div>
  );
}
