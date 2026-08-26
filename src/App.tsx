import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import CleaningTypes from './components/CleaningTypes'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import WhyUs, { CtaBanner } from './components/WhyUs'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { contactInfo } from './data/contact'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CleaningTypes />
        <Process />
        <Gallery />
        <Testimonials />
        <WhyUs />
        <CtaBanner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />

      <a
        href={contactInfo.phoneHref}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-gray-900 shadow-xl shadow-gold/30 transition hover:scale-110 hover:bg-gold-light lg:hidden"
        aria-label="Call us"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>
    </>
  )
}

export default App
