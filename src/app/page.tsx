import Image from "next/image";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import StakeholdersSection from "@/components/landing/StakeholdersSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

/**
 * Home page component - Landing page for KidCrafter
 * @returns {JSX.Element} Landing page with hero, features, stakeholders sections
 */
export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <StakeholdersSection />
      <CTASection />
      <Footer />
    </main>
  );
}