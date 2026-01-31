import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import BackgroundCanvas from './components/BackgroundCanvas';
import VoiceAgent from './components/VoiceAgent';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      <BackgroundCanvas />
      
      {loading ? (
        <Loader />
      ) : (
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <Features />
            <Projects />
            <Timeline />
            <Pricing />
            <Contact />
          </main>
          <Footer />
          <VoiceAgent />
        </div>
      )}
    </>
  );
}