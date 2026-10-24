import FeaturedChefs from "@/components/sections/Chefs/FeaturedChefs"
import HeroSection from "@/components/sections/Hero"
import HowItWorks from "@/components/sections/HowItWorks"
import OurStory from "@/components/sections/OurStory"
import WaitListCTA from "@/components/sections/WaitList/WaitListCTA"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedChefs />
      <HowItWorks />
      <OurStory />
      <WaitListCTA />
    </>
  )
}
