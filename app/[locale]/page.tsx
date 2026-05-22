import Nav from "@/components/Nav";
import HeroSection from "@/components/HeroSection";
import BrandSection from "@/components/BrandSection";
import ScreensSection from "@/components/ScreensSection";
import FooterSection from "@/components/FooterSection";

export default function HomePage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--color-acai-dark)" }}>
      <Nav />
      <HeroSection />
      <BrandSection />
      <ScreensSection />
      <FooterSection />
    </main>
  );
}
