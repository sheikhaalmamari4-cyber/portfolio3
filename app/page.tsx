import Nav from "@/components/Nav";
import ForestHero from "@/components/ForestHero";
import AboutSection from "@/components/AboutSection";
import SkillsMatrix from "@/components/SkillsMatrix";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import CertificationsShowcase from "@/components/CertificationsShowcase";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1 bg-forest-950">
        <ForestHero />
        <AboutSection />
        <SkillsMatrix />
        <ExperienceTimeline />
        <CertificationsShowcase />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
