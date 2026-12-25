import AboutSection from "@/components/landing/About/AboutSection"
import CTASection from "@/components/landing/CTA/CTASection"
import FeaturesSection from "@/components/landing/Features/FeaturesSection"
import HeroSection from "@/components/landing/Hero/HeroSection"
import HowItWorksSection from "@/components/landing/HowItWorks/HowItWorksSection"
import Footer from "@/components/layout/Footer"
import Navbar from "@/components/layout/Navbar"

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <Navbar />

      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  )
}
