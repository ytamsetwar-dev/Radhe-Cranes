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
import CraneHookScrollAnimation from './components/CraneHookScrollAnimation';

export default function App() {
  return (
    <div className="min-h-screen bg-[#121418] text-gray-100 flex flex-col font-sans selection:bg-[#FFB800] selection:text-black overflow-x-hidden relative">
      {/* Interactive Background Scroll Crane Hook Animation */}
      <CraneHookScrollAnimation />

      {/* Header & Navigation */}
      <Navbar />

      {/* Main Page Sections */}
      <main className="flex-grow relative z-10">
        <Hero />
        <FleetSection />
        <EstimatorCalculator />
        <ServicesSection />
        <ProjectsGallery />
        <SafetySection />
        <ContactSection />
      </main>

      {/* Footer & Floating Communication Widgets */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
