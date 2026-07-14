import AboutSection from './components/AboutSection'
import CocktailSection from './components/CocktailSection'
import ContactSection from './components/ContactSection'
import DishesSection from './components/DishesSection'
import EventsSection from './components/EventsSection'
import FeaturesSection from './components/FeaturesSection'
import Footer from './components/Footer'
import GallerySection from './components/GallerySection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ReservationSection from './components/ReservationSection'
import Reveal from './components/Reveal'
import ReviewsSection from './components/ReviewsSection'
import ServicesSection from './components/ServicesSection'
import VoucherSection from './components/VoucherSection'

function App() {
  return (
    <div className="bg-brand-cream text-brand-ink">
      <Navbar />
      <main>
        <HeroSection />
        <Reveal>
          <AboutSection />
        </Reveal>
        <Reveal>
          <FeaturesSection />
        </Reveal>
        <Reveal>
          <DishesSection />
        </Reveal>
        <Reveal>
          <CocktailSection />
        </Reveal>
        <Reveal>
          <VoucherSection />
        </Reveal>
        <Reveal>
          <EventsSection />
        </Reveal>
        <Reveal>
          <GallerySection />
        </Reveal>
        <Reveal>
          <ReviewsSection />
        </Reveal>
        <Reveal>
          <ServicesSection />
        </Reveal>
        <Reveal>
          <ReservationSection />
        </Reveal>
        <Reveal>
          <ContactSection />
        </Reveal>
      </main>
      <Footer />
    </div>
  )
}

export default App
