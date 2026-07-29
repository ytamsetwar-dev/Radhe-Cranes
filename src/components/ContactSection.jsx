import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Clock, ShieldCheck, Copy, Check } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    equipmentNeeded: '50T - 75T Telescopic Hydraulic Crane',
    location: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedNum, setCopiedNum] = useState(null);

  const copyToClipboard = (number, key) => {
    navigator.clipboard.writeText(number);
    setCopiedNum(key);
    setTimeout(() => setCopiedNum(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 7000);
  };

  const handleDirectWhatsApp = () => {
    const text = `Hi Radhe Cranes Nagpur, I am submitting an inquiry via your website:
- Name: ${formData.name || 'Client'}
- Phone: ${formData.phone || 'Not specified'}
- Equipment Needed: ${formData.equipmentNeeded}
- Site Location: ${formData.location || 'Nagpur / MIDC'}
- Details: ${formData.message || 'Looking for crane rental and heavy erection service rates.'}`;

    window.open(`https://wa.me/919619444055?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#0D0E11] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#FFB800]/40 text-xs font-bold text-[#FFB800] uppercase tracking-wider">
            <Phone className="w-4 h-4" />
            <span>24/7 Nagpur Dispatch Hotlines</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase font-['Teko'] tracking-tight">
            CONTACT <span className="text-[#FFB800]">RADHE CRANES NAGPUR</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Need an immediate crane rental or heavy structural erection quote in Nagpur, MIDC Butibori, Hingna, or anywhere in Maharashtra? Connect directly with our dispatch managers below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & 3 Mobile Phone Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#1A1D24] p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-6 glass-panel shadow-2xl">
              
              <div className="space-y-1 border-b border-gray-800 pb-4">
                <span className="text-xs font-bold text-[#FFB800] uppercase tracking-wider">
                  Radhe Cranes Dispatch Headquarters
                </span>
                <h3 className="text-3xl font-extrabold text-white uppercase font-['Teko']">
                  DIRECT CONTACT NUMBERS
                </h3>
              </div>

              {/* 3 Mobile Number Cards */}
              <div className="space-y-3">
                
                {/* Number 1 */}
                <div className="p-4 rounded-xl bg-[#121418] border border-gray-800/80 hover:border-[#FFB800]/60 transition-colors flex items-center justify-between group">
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      Dispatch Hotline 1:
                    </div>
                    <a
                      href="tel:+91932110139"
                      className="flex items-center gap-2 text-xl font-extrabold text-[#FFB800] hover:underline mt-0.5"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      <span>+91 93211 0139</span>
                    </a>
                  </div>
                  <button
                    onClick={() => copyToClipboard('932110139', 'num1')}
                    className="p-2 rounded-lg bg-[#1A1D24] text-gray-400 hover:text-white border border-gray-800 text-xs flex items-center gap-1"
                    title="Copy number"
                  >
                    {copiedNum === 'num1' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Number 2 */}
                <div className="p-4 rounded-xl bg-[#121418] border border-[#FFB800]/40 hover:border-[#FFB800] transition-colors flex items-center justify-between group bg-amber-950/10">
                  <div>
                    <div className="text-[10px] font-bold text-[#FFB800] uppercase tracking-wider flex items-center gap-1">
                      <span>Dispatch Hotline 2 (Primary WhatsApp):</span>
                    </div>
                    <a
                      href="tel:+919619444055"
                      className="flex items-center gap-2 text-xl font-extrabold text-white hover:text-[#FFB800] transition-colors mt-0.5"
                    >
                      <Phone className="w-4 h-4 fill-current text-[#FFB800]" />
                      <span>+91 96194 44055</span>
                    </a>
                  </div>
                  <button
                    onClick={() => copyToClipboard('9619444055', 'num2')}
                    className="p-2 rounded-lg bg-[#1A1D24] text-gray-400 hover:text-white border border-gray-800 text-xs flex items-center gap-1"
                    title="Copy number"
                  >
                    {copiedNum === 'num2' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Number 3 */}
                <div className="p-4 rounded-xl bg-[#121418] border border-gray-800/80 hover:border-[#FFB800]/60 transition-colors flex items-center justify-between group">
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      Dispatch Hotline 3:
                    </div>
                    <a
                      href="tel:+919920086069"
                      className="flex items-center gap-2 text-xl font-extrabold text-gray-200 hover:text-[#FFB800] transition-colors mt-0.5"
                    >
                      <Phone className="w-4 h-4 text-[#FFB800]" />
                      <span>+91 99200 86069</span>
                    </a>
                  </div>
                  <button
                    onClick={() => copyToClipboard('9920086069', 'num3')}
                    className="p-2 rounded-lg bg-[#1A1D24] text-gray-400 hover:text-white border border-gray-800 text-xs flex items-center gap-1"
                    title="Copy number"
                  >
                    {copiedNum === 'num3' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Card */}
                <div className="p-4 rounded-xl bg-[#121418] border border-gray-800 space-y-1">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#FFB800]" />
                    <span>Nagpur Central Yard & Offices:</span>
                  </div>
                  <p className="text-xs font-semibold text-gray-200">
                    Radhe Cranes Yard, MIDC Butibori & Hingna Industrial Estate, Nagpur, Maharashtra - 440016.
                  </p>
                </div>

              </div>

              {/* Service Guarantee Note */}
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/40 text-xs text-gray-300 flex items-center gap-3">
                <Clock className="w-6 h-6 text-[#FFB800] shrink-0" />
                <span>
                  <strong>Rapid Nagpur Dispatch:</strong> Crane deployment team reaches MIDC Butibori & Hingna within 1 hour of booking.
                </span>
              </div>

              {/* Quick WhatsApp Action Button */}
              <a
                href="https://wa.me/919619444055?text=Hi%20Radhe%20Cranes%20Nagpur,%20I%20need%20a%20crane%20rental%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-950/50"
              >
                <MessageSquare className="w-5 h-5" />
                <span>CHAT ON WHATSAPP (+91 96194 44055)</span>
              </a>

            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#1A1D24] p-6 sm:p-8 rounded-2xl border border-gray-800 shadow-2xl relative overflow-hidden">
            
            <div className="hazard-stripe h-2 rounded-full w-full mb-6"></div>

            <div className="space-y-1 mb-6">
              <span className="text-xs font-bold text-[#FFB800] uppercase tracking-wider">
                Radhe Cranes Rental & Erection Booking
              </span>
              <h3 className="text-3xl font-extrabold text-white uppercase font-['Teko']">
                SEND AN INQUIRY FOR NAGPUR SITE
              </h3>
            </div>

            {submitted ? (
              <div className="p-8 bg-[#121418] border border-emerald-500/50 rounded-xl text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-black text-white font-['Teko'] uppercase">
                  INQUIRY RECEIVED BY RADHE CRANES!
                </h4>
                <p className="text-xs text-gray-300 max-w-md mx-auto">
                  Thank you! Our Nagpur dispatch team is reviewing your requirements and will call you back at <strong className="text-[#FFB800]">{formData.phone || 'your phone number'}</strong> immediately.
                </p>
                <button
                  onClick={handleDirectWhatsApp}
                  className="inline-flex items-center gap-2 bg-[#FFB800] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase shadow-md"
                >
                  Send Details to WhatsApp Now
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
                      placeholder="e.g. Ramesh Patel"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase">
                      Contact Mobile Number *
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
                      Equipment / Capacity Required *
                    </label>
                    <select
                      value={formData.equipmentNeeded}
                      onChange={(e) => setFormData({ ...formData, equipmentNeeded: e.target.value })}
                      className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors font-medium"
                    >
                      <option value="25T Farana / Hydra Crane">25T Farana / Hydra Crane</option>
                      <option value="50T - 75T Telescopic Hydraulic Crane">50T - 75T Telescopic Hydraulic Crane</option>
                      <option value="100T Hydraulic All-Terrain Crane">100T Hydraulic All-Terrain Crane</option>
                      <option value="150T Heavy Duty Crawler Crane">150T Heavy Duty Crawler Crane</option>
                      <option value="250T - 500T Heavy Crane">250T to 500T Heavy Crane</option>
                      <option value="Structural Steel Erection Service">Structural Steel Erection Service</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase">
                      Site Location in Nagpur / Region *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. MIDC Butibori, Nagpur"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#121418] text-white border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FFB800] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-300 uppercase">
                    Job Description / Load Weight & Dates
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Provide details such as load weight, boom reach needed, site conditions, start date..."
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
                    <span>QUICK WHATSAPP</span>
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
