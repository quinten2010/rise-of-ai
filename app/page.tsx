import BentoGrid from "@/components/bento-grid";
import FloatingNav from "@/components/floating-nav";
import HeroSection from "@/components/hero-section";
import ReadingProgress from "@/components/reading-progress";
import SettingsPanel from "@/components/settings-panel";

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 pb-12 pt-6 md:px-8">
      <ReadingProgress />
      <FloatingNav />
      <SettingsPanel />
      <div className="mx-auto mt-20 w-full max-w-6xl space-y-5">
        <HeroSection />
        <BentoGrid />
      </div>
    </main>
  );
}
