import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"
import Products from "@/components/sections/Products"
import Capabilities from "@/components/sections/Capabilities"
import WhyOmfys from "@/components/sections/WhyOmfys"
import AboutOmfys from "@/components/sections/About"
import WhoWeServe from "@/components/sections/WhoWeServe"
import CTA from "@/components/sections/CTA"
import ContactSection from "@/components/sections/ContactSection"

export default function Home() {
  return (
    <main>
      <Hero />
      {/* <Stats /> */}
      <Products />
      <Capabilities />
      <WhyOmfys />
      <AboutOmfys />
      <WhoWeServe />
      <CTA />
      <ContactSection />
    </main>
  )
}