import { ContactSection } from "@/components/home/ContactSection";
import { DesignAssistant } from "@/components/home/DesignAssistant";
import { DistributorPreview } from "@/components/home/DistributorPreview";
import { FeaturedShowcase } from "@/components/home/FeaturedShowcase";
import { HeroSection } from "@/components/home/HeroSection";
import { HistorySection } from "@/components/home/HistorySection";
import { InspirationSection } from "@/components/home/InspirationSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedShowcase />
      <HistorySection />
      <InspirationSection />
      <DesignAssistant />
      <DistributorPreview />
      <ContactSection />
    </main>
  );
}
