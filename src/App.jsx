import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FleetSection from './components/FleetSection';
import EstimatorCalculator from './components/EstimatorCalculator';
import ServicesSection from './components/ServicesSection';
import ProjectsGallery from './components/ProjectsGallery';
import SafetySection from './components/SafetySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#121418] text-gray-100 flex flex-col font-sans selection:bg-[#FFB800] selection:text-black">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <FleetSection />
        <EstimatorCalculator />
        <ServicesSection />
        <ProjectsGallery />
        <SafetySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
