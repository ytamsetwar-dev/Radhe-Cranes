import React, { useState } from 'react';
import { Camera, MapPin, Calendar, Maximize2, X, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ProjectsGallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeLightbox, setActiveLightbox] = useState(null);

  const filterTabs = [
    { id: 'all', name: 'All Erection Works' },
    { id: 'steel', name: 'Industrial Steel Erection' },
    { id: 'refinery', name: 'Refinery & Power Plants' },
    { id: 'infra', name: 'Metro & Infrastructure' },
  ];

  const projectsData = [
    {
      id: 1,
      title: 'Heavy Structural Steel Factory Frame Erection',
      category: 'steel',
      location: 'Cherlapally Industrial Park, Secunderabad',
      date: 'Recent Project',
      craneUsed: '100T Hydraulic Mobile Crane',
      tonnage: '45 Ton Truss Lifts',
      image: '/images/project_erection.png',
      description: 'Complete high-precision structural steel assembly for a 120,000 sq.ft manufacturing facility with zero downtime.',
    },
    {
      id: 2,
      title: 'Chemical Plant Column Vessel Placement',
      category: 'refinery',
      location: 'Pashamylaram Industrial Area, Hyderabad',
      date: 'Recent Project',
      craneUsed: '250T All-Terrain Hydraulic Crane',
      tonnage: '85 Ton Vertical Vessel Lift',
      image: '/images/hero_crane.png',
      description: 'High-risk tandem verticalization and anchor bolting of a 42-meter chemical distillation column.',
    },
    {
      id: 3,
      title: 'Wind Turbine Assembly & Nacelle Hoisting',
      category: 'refinery',
      location: 'Medak Industrial Hub, Telangana',
      date: 'Recent Project',
      craneUsed: '150T Heavy Crawler Crane',
      tonnage: '65 Ton Rotor & Generator',
      image: '/images/crane_crawler.png',
      description: 'Precision hoisting of wind power generator nacelles in high-wind conditions with specialized anemometer monitoring.',
    },
    {
      id: 4,
      title: 'Highway Flyover Precast Concrete Girder Launching',
      category: 'infra',
      location: 'Outer Ring Road (ORR) Expansion, Hyderabad',
      date: 'Recent Project',
      craneUsed: 'Dual 100T Hydraulic Cranes',
      tonnage: '70 Ton Precast Beams',
      image: '/images/crane_hydraulic.png',
      description: 'Nighttime tandem launching of heavy concrete girders across active 6-lane highway with full traffic management.',
    },
    {
      id: 5,
      title: 'Industrial Cement Plant Boiler & Silo Erection',
      category: 'refinery',
      location: 'Nalgonda Industrial Belt, Telangana',
      date: 'Recent Project',
      craneUsed: '250T Heavy All-Terrain Crane',
      tonnage: '110 Ton Heavy Silo Lifts',
      image: '/images/project_erection.png',
      description: 'Heavy structural erection of raw material storage silos and high-temperature boiler steel framework.',
    },
    {
      id: 6,
      title: 'Metro Elevated Track Steel Girder Positioning',
      category: 'infra',
      location: 'Secunderabad Railway Station Junction',
      date: 'Recent Project',
      craneUsed: '75T & 100T Hydraulic Mobile Cranes',
      tonnage: '38 Ton Curved Steel Beams',
      image: '/images/hero_crane.png',
      description: 'Precision night shift positioning of railway over-bridge steel girders in high-density urban corridor.',
    },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-[#0D0E11] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-semibold text-[#FFB800] uppercase tracking-wider">
            <Camera className="w-4 h-4" />
            <span>Proven Field Track Record</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            RECENT WORK & <span className="text-[#FFB800]">PROJECT GALLERY</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Take a visual tour of our completed heavy lifting and structural erection projects across industrial plants, infrastructure sites, and factories.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                activeFilter === tab.id
                  ? 'bg-[#FFB800] text-black shadow-lg shadow-[#FFB800]/20 scale-105'
                  : 'bg-[#1A1D24] text-gray-300 hover:text-white border border-gray-800'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Project Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveLightbox(project)}
              className="bg-[#1A1D24] rounded-2xl border border-gray-800/80 hover:border-[#FFB800]/60 transition-all duration-300 overflow-hidden group cursor-pointer yellow-glow-hover"
            >
              <div className="relative h-64 overflow-hidden bg-gray-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] via-[#1A1D24]/20 to-transparent"></div>
                
                {/* Maximize Icon overlay */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-full text-[#FFB800] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-5 h-5" />
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-bold text-[#FFB800] bg-black/70 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {project.craneUsed}
                  </span>
                  <h3 className="text-xl font-extrabold text-white uppercase font-['Teko'] leading-snug mt-1 group-hover:text-[#FFB800] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeLightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
            <div className="bg-[#1A1D24] border border-gray-800 rounded-2xl max-w-3xl w-full overflow-hidden relative shadow-2xl">
              
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 z-10 text-gray-300 hover:text-white bg-black/70 p-2.5 rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-72 sm:h-96">
                <img
                  src={activeLightbox.image}
                  alt={activeLightbox.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] via-transparent to-transparent"></div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#FFB800] uppercase tracking-wider">
                    Project Case Study
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase font-['Teko']">
                    {activeLightbox.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {activeLightbox.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-[#121418] p-3 rounded-lg border border-gray-800">
                    <span className="text-gray-500 block text-[10px] uppercase">Location:</span>
                    <span className="text-white font-semibold">{activeLightbox.location}</span>
                  </div>
                  <div className="bg-[#121418] p-3 rounded-lg border border-gray-800">
                    <span className="text-gray-500 block text-[10px] uppercase">Crane Deployed:</span>
                    <span className="text-[#FFB800] font-bold">{activeLightbox.craneUsed}</span>
                  </div>
                  <div className="bg-[#121418] p-3 rounded-lg border border-gray-800 col-span-2 sm:col-span-1">
                    <span className="text-gray-500 block text-[10px] uppercase">Single Lift Tonnage:</span>
                    <span className="text-white font-bold">{activeLightbox.tonnage}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800 flex justify-end">
                  <a
                    href="https://wa.me/919866273352?text=Hi%20Heavy%20Erection%20Works,%20I%20saw%20your%20project%20gallery%20and%20want%20a%20quote."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
                  >
                    <span>Request Similar Project Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
