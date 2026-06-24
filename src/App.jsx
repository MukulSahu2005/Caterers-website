import React from 'react'
import Navbar from './Components/Navbar'


//HOOK 
import { useScrollReveal } from  "./hooks/useScrollReveal";
import Hero from './Components/Hero';
import About from './Components/About';
import Services from './Components/Services';
import MenuHighlights from './Components/MenuHighlights';
import Gallery from './Components/Gallery';
import Testimonials from './Components/Testimonials';
import WhyChooseUs from './Components/WhyChooseUs';
import CTASection from './Components/CTASection';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import FloatingButtons from './Components/FloatingButtons';
const App = () => {
  useScrollReveal();
  return (
    <div className='bg-royal-deeper'>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <MenuHighlights />
        <Gallery />
        <Testimonials />
        <WhyChooseUs />
        <CTASection />
        <Contact />
        <Footer />
        <FloatingButtons />
      </main>  
    </div>
  )
}

export default App