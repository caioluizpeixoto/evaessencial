
import { HeroSection } from "@/components/hero-section";
import { ContentGallery } from "@/components/content-gallery";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground font-body">
      <main className="flex-grow">
        <HeroSection />
        <ContentGallery />
      </main>
    </div>
  );
}
