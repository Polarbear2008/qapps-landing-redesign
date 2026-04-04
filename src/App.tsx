import Navbar from './components/Navbar'
import Hero from './components/Hero'
import UniversityMarquee from './components/UniversityMarquee'
import HowItWorks from './components/HowItWorks'
import FeatureSection from './components/FeatureSection'
import WhyKazakhstan from './components/WhyKazakhstan'
import StatsBar from './components/StatsBar'
import GalleryMarquee from './components/GalleryMarquee'
import UniversitySearch from './components/UniversitySearch'
import FAQ from './components/FAQ'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <UniversityMarquee />
        <HowItWorks />
        <FeatureSection />
        <WhyKazakhstan />
        <StatsBar />
        <GalleryMarquee />
        <UniversitySearch />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
