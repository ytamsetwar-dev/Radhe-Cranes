import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Clock, ShieldCheck } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    equipmentNeeded: 'Telescopic Hydraulic Crane (50T - 100T)',
    location: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const handleDirectWhatsApp = () => {
    const text = `Hi Heavy Erection Works, I am submitting an inquiry via your website:
- Name: ${formData.name || 'Not provided'}
- Phone: ${formData.phone || 'Not provided'}
- Equipment Needed: ${formData.equipmentNeeded}
- Site Location: ${formData.location || 'Secunderabad / Hyderabad'}
- Message: ${formData.message || 'I would like a quote for crane rental and erection services.'}`;

    window.open(`https://wa.me/919866273352?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#0D0E11] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-semibold text-[#FFB800] uppercase tracking-wider">
            <Phone className="w-4 h-4" />
            <span>Instant Response Hotline</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            CONTACT & <span className="text-[#FFB800]">GET INSTANT QUOTE</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Need a crane rental or erection quote for your site in Secunderabad, Hyderabad, or surrounding industrial zones? Reach out to our engineering team immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#1A1D24] p-8 rounded-2xl border border-gray-800 space-y-6 glass-panel">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#FFB800] uppercase tracking-wider">
                  Heavy Erection Works Headquarters
                </span>
                <h3 className="text-3xl font-extrabold text-white uppercase font-['Teko']">
                  DIRECT CONTACT INFO
                </h3>
              </div>

              {/* Phone Numbers */}
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-[#121418] border border-gray-800/80 hover:border-[#FFB800]/50 transition-colors">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Primary Dispatch Hotline (24/7):
                  </div>
                  <a
                    href="tel:+919866273352"
                    className="flex items-center gap-2 text-xl font-extrabold text-[#FFB800] hover:underline mt-1"
                  >
                    <Phone className="w-5 h-5 fill-current" />
                    <span>+91 9866273352</span>
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-[#121418] border border-gray-800/80 hover:border-[#FFB800]/50 transition-colors">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Secondary Support Number:
                  </div>
                  <a
                    href="tel:+919948990020"
                    className="flex items-center gap-2 text-xl font-extrabold text-white hover:text-[#FFB800] transition-colors mt-1"
                  >
                    <Phone className="w-5 h-5 fill-current text-[#FFB800]" />
                    <span>+91 9948990020</span>
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-[#121418] border border-gray-800/80">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#FFB800]" />
                    <span>Primary Service Region:</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-200 mt-1">
                    Secunderabad, Hyderabad, Cherlapally, Pashamylaram, Patancheru, ORR Corridor & Telangana.
                  </p>
                </div>
              </div>

              {/* Service Guarantee Note */}
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/40 text-xs text-gray-300 flex items-center gap-3">
                <Clock className="w-6 h-6 text-[#FFB800] shrink-0" />
                <span>
                  <strong>Rapid 24/7 Mobilization:</strong> Emergency crane deployment available within 2 hours of booking confirmation.
                </span>
              </div>

              {/* Quick WhatsApp Action Button */}
              <a
                href="https://wa.me/919866273352?text=Hi%20Heavy%20Erection%20Works,%20I%20am%20looking%20for%20a%20crane%20rental%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl text-sm uppercase tracking-wider transition-all shadow-lg shadow-emerald-950/50"
              >
                <MessageSquare className="w-5 h-5" />
                <span>CHAT ON WHATSAPP (+91 9866273352)</span>
              </a>
            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#1A1D24] p-6 sm:p-8 rounded-2xl border border-gray-800 shadow-2xl relative overflow-hidden">
            
            <div className="hazard-stripe h-2 rounded-full w-full mb-6"></div>

            <div className="space-y-1 mb-6">
              <span className="text-xs font-bold text-[#FFB800] uppercase tracking-wider">
                Rental & Erection Booking Form
              </span>
              <h3 className="text-3xl font-extrabold text-white uppercase font-['Teko']">
                SEND AN INQUIRY
              </h3>
            </div>

            {submitted ? (
              <div className="p-8 bg-[#121418] border border-emerald-500/50 rounded-xl text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-black text-white font-['Teko'] uppercase">
                  INQUIRY RECEIVED SUCCESSFULLY!
                </h4>
                <p className="text-xs text-gray-300 max-w-md mx-auto">
                  Thank you! Our dispatch team is reviewing your requirements and will call you at <strong className="text-[#FFB800]">{formData.phone || 'your phone number'}</strong> shortly.
                </p>
                <button
                  onClick={handleDirectWhatsApp}
                  className="inline-flex items-center gap-2 bg-[#FFB800] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase"
                >
                  Also Send to WhatsApp Now
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase">
                      Equipment / Capacity Needed *
                    </label>
                    <select
                      value={formData.equipmentNeeded}
                      onChange={(e) => setFormData({ ...formData, equipmentNeeded: e.target.value })}
                      className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors"
                    >
                      <option value="20T - 30T Hydraulic Mobile Crane">20T - 30T Hydraulic Mobile Crane</option>
                      <option value="50T - 75T Telescopic Crane">50T - 75T Telescopic Crane</option>
                      <option value="100T Hydraulic All-Terrain Crane">100T Hydraulic All-Terrain Crane</option>
                      <option value="150T Heavy Duty Crawler Crane">150T Heavy Duty Crawler Crane</option>
                      <option value="250T Heavy Duty All-Terrain Crane">250T+ Super Heavy Crane</option>
                      <option value="Heavy Rigging Tackle Package">Heavy Rigging & Lifting Tackle</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase">
                      Project Site Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cherlapally, Secunderabad"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-300 uppercase">
                    Project Details / Load Weight / Dates
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Describe load weight, boom reach needed, site conditions, or start date..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl p-4 text-sm focus:outline-none focus:border-[#FFB800] transition-colors"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-[#FFB800] hover:bg-[#E5A600] text-black font-extrabold py-4 rounded-xl text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#FFB800]/20 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>SUBMIT FORM INQUIRY</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="bg-[#121418] hover:bg-[#252A36] text-emerald-400 border border-emerald-600/50 hover:border-emerald-500 font-bold px-6 py-4 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>SEND VIA WHATSAPP</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
