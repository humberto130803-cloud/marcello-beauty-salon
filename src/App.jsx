import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Location from './components/Location'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Reviews />
        <Gallery />
        <CTA />
        <FAQ />
        <Location />
      </main>
      <Footer />
    </>
  )
}
