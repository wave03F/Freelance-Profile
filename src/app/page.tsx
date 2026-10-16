import { LanguageProvider } from "@/components/language-provider";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteHero } from "@/components/site-hero";
import { ScrollProgress, GrainOverlay } from "@/components/interactions";
import {
  ContactSection,
  ProcessSection,
  ServicesSection,
  SiteFooter,
  ValueSection,
  WorkSection,
} from "@/components/site-sections";

export default function Home() {
  return (
    <LanguageProvider>
      <GrainOverlay />
      <ScrollProgress />
      <SiteNavbar />

      <main id="top" className="bg-[#ebebea]">
        <SiteHero />
        <ServicesSection />
        <ValueSection />
        <ProcessSection />
        <WorkSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </LanguageProvider>
  );
}
