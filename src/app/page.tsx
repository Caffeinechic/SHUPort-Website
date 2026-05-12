import HeroSection from "../components/hero/HeroSection";
import AboutSection from "../components/about/AboutSection";
import ProcessSection from "../components/process/ProcessSection";
import PortfolioSection from "../components/portfolio/PortfolioSection";
import CTASection from "../components/footer/CTASection";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <PortfolioSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
