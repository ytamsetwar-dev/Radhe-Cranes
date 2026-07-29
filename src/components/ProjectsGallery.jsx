import React, { useState } from 'react';
import { Camera, MapPin, Calendar, Maximize2, X, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ProjectsGallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeLightbox, setActiveLightbox] = useState(null);

  const filterTabs = [
    { id: 'all', name: 'All Erection Works' },
    { id: 'steel', name: 'Industrial Steel Erection' },
    { id: 'refinery', name: 'Refinery & Power Plants' },
    { id: 'infra', name: 'Metro & Highway Infrastructure' },
  ];

  const projectsData = [
    {
      id: 1,
      title: 'Heavy Structural Steel Factory Frame Erection',
      category: 'steel',
      location: 'MIDC Butibori Industrial Zone, Nagpur',
      date: 'Completed Project',
      craneUsed: '100T Hydraulic Mobile Crane',
      tonnage: '45 Ton Truss Lifts',
      image: '/images/project_erection.png',
      description: 'Complete high-precision structural steel assembly for a 150,000 sq.ft manufacturing plant facility with zero site incidents.',
    },
    {
      id: 2,
      title: 'Chemical Plant Column Vessel Placement',
      category: 'refinery',
      location: 'Hingna Industrial Belt, Nagpur',
      date: 'Completed Project',
      craneUsed: '250T All-Terrain Hydraulic Crane',
      tonnage: '85 Ton Vertical Vessel Lift',
      image: '/images/hero_crane.png',
      description: 'High-risk tandem verticalization and precision anchor bolting of a 42-meter chemical distillation column.',
    },
    {
      id: 3,
      title: 'Cement Plant Heavy Kiln & Boiler Assembly',
      category: 'refinery',
      location: 'Chandrapur Road Corridor, Nagpur Region',
      date: 'Completed Project',
      craneUsed: '500T Heavy Crawler Crane',
      tonnage: '180 Ton Shell Section Lift',
      image: '/images/crane_crawler.png',
      description: 'Super-heavy lifting of rotary kiln shell sections and boiler components with precision laser alignment.',
    },
    {
      id: 4,
      title: 'Nagpur Highway Flyover Concrete Girder Launching',
      category: 'infra',
      location: 'Wardha Road Flyover Corridor, Nagpur',
      date: 'Completed Project',
      craneUsed: 'Dual 100T Hydraulic Cranes',
      tonnage: '70 Ton Precast Beams',
      image: '/images/crane_hydraulic.png',
      description: 'Nighttime tandem launching of heavy precast concrete girders over active arterial road with traffic safety teams.',
    },
    {
      id: 5,
      title: 'Heavy Power Transformer & Substation Installation',
      category: 'refinery',
      location: 'Koradi Thermal Power Substation, Nagpur',
      date: 'Completed Project',
      craneUsed: '150T Crawler Crane + Heavy Hydraulic Jacks',
      tonnage: '110 Ton Transformer Unit',
      image: '/images/project_erection.png',
      description: 'Low-clearance offloading, skidding, and foundation positioning of extra-heavy electrical grid transformers.',
    },
    {
      id: 6,
      title: 'Steel Pipe Rack & Boiler House Structure Erection',
      category: 'steel',
      location: 'Kalmeshwar MIDC Hub, Nagpur',
      date: 'Completed Project',
      craneUsed: '50T Hydraulic Crane + 25T Farana',
      tonnage: '25 Ton Overhead Sections',
      image: '/images/hero_crane.png',
      description: 'Fast-track erection of elevated industrial pipe bridges and boiler house steel framing.',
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-bold text-[#FFB800] uppercase tracking-wider">
            <Camera className="w-4 h-4" />
            <span>Radhe Cranes Track Record</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            FEATURED <span className="text-[#FFB800]">NAGPUR ERECTION PROJECTS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Explore recent heavy lifting and structural steel erection milestones completed by Radhe Cranes across Nagpur, MIDC Butibori, Hingna, and Maharashtra.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeFilter === tab.id
                  ? 'bg-[#FFB800] text-black shadow-lg shadow-[#FFB800]/25 scale-105'
                  : 'bg-[#1A1D24] text-gray-300 hover:text-white border border-gray-800 hover:border-gray-700'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#1A1D24] rounded-2xl border border-gray-800/80 overflow-hidden hover:border-[#FFB800]/60 transition-all duration-300 flex flex-col group hover:-translate-y-1.5 shadow-xl"
            >
              {/* Image Container */}
              <div className="relative h-60 overflow-hidden bg-[#0A0B0E]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] via-transparent to-transparent"></div>
                
                {/* Location Badge */}
                <div className="absolute top-4 left-4 bg-[#0D0E11]/90 backdrop-blur-md text-gray-200 text-[11px] font-semibold px-3 py-1 rounded-lg border border-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FFB800]" />
                  <span>{project.location}</span>
                </div>

                {/* Lightbox Trigger */}
                <button
                  onClick={() => setActiveLightbox(project)}
                  className="absolute bottom-4 right-4 bg-[#FFB800] text-black p-2.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:scale-110"
                  title="Expand Project Details"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white uppercase font-['Teko'] group-hover:text-[#FFB800] transition-colors leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Specs Box */}
                <div className="bg-[#121418] p-3 rounded-xl border border-gray-800 space-y-1.5 text-xs text-gray-300">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">Crane Deployed:</span>
                    <span className="font-bold text-white">{project.craneUsed}</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">Peak Load Capacity:</span>
                    <span className="font-bold text-[#FFB800]">{project.tonnage}</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeLightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
            <div className="bg-[#1A1D24] border border-[#FFB800]/50 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl yellow-glow">
              
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-[#121418] p-2 rounded-full border border-gray-800"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-xs font-bold text-[#FFB800] uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Radhe Cranes Case Study</span>
                </span>
                <h3 className="text-3xl font-extrabold text-white uppercase font-['Teko']">
                  {activeLightbox.title}
                </h3>
              </div>

              <div className="space-y-2 text-xs text-gray-300">
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4 text-[#FFB800]" />
                  <span>{activeLightbox.location}</span>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed bg-[#121418] p-4 rounded-xl border border-gray-800">
                {activeLightbox.description}
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs bg-[#121418] p-4 rounded-xl border border-gray-800">
                <div>
                  <span className="text-gray-500 block text-[10px] uppercase">Crane Deployed</span>
                  <span className="text-sm font-bold text-white">{activeLightbox.craneUsed}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px] uppercase">Tonnage Handled</span>
                  <span className="text-sm font-bold text-[#FFB800]">{activeLightbox.tonnage}</span>
                </div>
              </div>

              <a
                href="#contact"
                onClick={() => setActiveLightbox(null)}
                className="w-full bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Request Similar Project Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
