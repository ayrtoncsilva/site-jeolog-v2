import Header from "./components/layout/Header"
import HeroCarousel from "./components/sections/HeroCarousel"
import ServicesGrid from "./components/sections/ServicesGrid"
import TrackingSection from "./components/sections/TrackingSection"
import UnitsSection from "./components/sections/UnitsSection"
import CareersSection from "./components/sections/CareersSection"
import ContactSection from "./components/sections/ContactSection"

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroCarousel />
        <ServicesGrid />
        <TrackingSection />
        <UnitsSection />
        <CareersSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
