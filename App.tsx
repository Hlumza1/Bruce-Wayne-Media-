
import React from 'react';
import Navbar from './components/Navbar';
import StrategyAI from './components/StrategyAI';
import Chatbot from './components/Chatbot';
import BusinessStats from './components/BusinessStats';
import { SERVICES } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative pt-52 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-white/[0.02] blur-[150px] rounded-full -z-10"></div>
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-10">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">South Africa's Premier Digital Partner</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-outfit font-extrabold mb-10 tracking-tighter leading-[0.95] uppercase">
            Superior <span className="text-gray-500">Digital</span> <br className="hidden md:block"/> Performance.
          </h1>
          <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-light">
            Bruce Wayne Media provides elite Google Ads management and bespoke web development for brands in South Africa that demand category leadership.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="#ai-planner" className="px-12 py-5 bg-white text-black font-black rounded hover:bg-gray-200 transition-all uppercase tracking-widest text-sm">
              Initialize Strategy
            </a>
            <a href="https://wa.me/27694706573" target="_blank" rel="noopener noreferrer" className="px-12 py-5 glass text-white font-bold rounded hover:bg-white/10 transition-all border border-white/10 uppercase tracking-widest text-sm flex items-center justify-center gap-3">
              <i className="fa-brands fa-whatsapp text-lg"></i>
              WhatsApp Inquiry
            </a>
          </div>
          
          <div className="mt-32 flex justify-center space-x-12 opacity-30 grayscale invert">
             <span className="font-outfit font-black text-2xl tracking-[0.5em]">GOOGLE PARTNER</span>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section id="services" className="py-32 relative bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b border-white/5 pb-12">
            <div className="max-w-xl">
              <span className="text-gray-500 font-bold tracking-[0.3em] text-[10px] uppercase mb-4 block">Core Competencies</span>
              <h2 className="text-4xl md:text-6xl font-outfit font-bold uppercase tracking-tight">Systematic <span className="text-gray-600">Growth</span></h2>
            </div>
            <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
              We focus on two things: bringing people to your business and making them stay. Tailored for the SA market.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            {SERVICES.map((service) => (
              <div key={service.id} className="glass p-12 rounded-lg border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
                <div className={`w-14 h-14 rounded bg-white text-black flex items-center justify-center mb-10 group-hover:scale-105 transition-transform`}>
                  <i className={`fa-solid ${service.icon} text-2xl`}></i>
                </div>
                <h3 className="text-3xl font-outfit font-bold mb-6 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                  {service.description}
                </p>
                <div className="mt-10 pt-10 border-t border-white/5">
                    <a href="#contact" className="text-xs font-bold uppercase tracking-[0.2em] text-white hover:text-gray-400 transition-colors flex items-center">
                        Request Protocol <i className="fa-solid fa-arrow-right ml-3 text-[10px]"></i>
                    </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intelligence & Stats Section */}
      <BusinessStats />

      {/* AI Strategy Architect */}
      <StrategyAI />

      {/* Contact CTA */}
      <section id="contact" className="py-32 px-6 bg-black relative">
        <div className="container mx-auto">
          <div className="border border-white/10 rounded-2xl p-12 md:p-24 text-center relative overflow-hidden bg-[#050505]">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/[0.01] blur-[100px] rounded-full"></div>
            <span className="text-gray-500 font-bold tracking-[0.4em] text-[10px] uppercase mb-6 block">Confidential Inquiry | SA Nationwide</span>
            <h2 className="text-4xl md:text-7xl font-outfit font-extrabold mb-10 tracking-tighter uppercase">Start the <span className="text-gray-600">Protocol.</span></h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light">
              Connect directly with Bruce Wayne Media for a technical assessment of your digital infrastructure in the South African landscape.
            </p>
            
            <div className="flex flex-col items-center gap-12">
              <div className="flex flex-col sm:flex-row justify-center items-center gap-10">
                 <a href="mailto:ahlumilesotyato@gmail.com" className="px-16 py-6 bg-white text-black font-black rounded hover:bg-gray-200 transition-all uppercase tracking-widest text-sm shadow-2xl">
                   Email Strategy
                 </a>
                 <div className="flex flex-col gap-6 text-left">
                    <a href="tel:0694706573" className="flex items-center space-x-4 text-white group">
                      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <i className="fa-solid fa-phone"></i>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Local Direct Line</p>
                        <p className="font-bold text-xl">069 470 6573</p>
                      </div>
                    </a>
                    <a href="https://wa.me/27694706573" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 text-white group">
                      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#25D366] group-hover:border-[#25D366] group-hover:text-white transition-all">
                        <i className="fa-brands fa-whatsapp text-lg"></i>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">WhatsApp Business</p>
                        <p className="font-bold text-xl">+27 69 470 6573</p>
                      </div>
                    </a>
                 </div>
              </div>

              <div className="pt-16 border-t border-white/5 w-full flex flex-col md:flex-row justify-center gap-12 items-center text-gray-600">
                  <div className="flex items-center space-x-2">
                      <i className="fa-solid fa-envelope text-xs"></i>
                      <span className="text-sm font-medium">ahlumilesotyato@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-2">
                      <i className="fa-solid fa-location-dot text-xs"></i>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Proudly South African</span>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-black rounded-sm">B</div>
              <span className="font-outfit font-extrabold text-xl tracking-widest uppercase">Bruce Wayne <span className="text-gray-600">Media</span></span>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-4">
              <div className="flex space-x-6">
                <a href="https://www.facebook.com/profile.php?id=61584680157109" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <i className="fa-brands fa-facebook text-xl"></i>
                </a>
                <a href="https://www.instagram.com/bruce.wayne.media?igsh=cXVhZGF5dGl0NTR3" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <i className="fa-brands fa-instagram text-xl"></i>
                </a>
                <a href="https://wa.me/27694706573" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#25D366] transition-colors">
                  <i className="fa-brands fa-whatsapp text-xl"></i>
                </a>
              </div>
              <p className="text-gray-700 text-[10px] font-bold uppercase tracking-[0.2em]">© 2024 Bruce Wayne Media | South Africa</p>
              <p className="text-gray-800 text-[8px] mt-1 tracking-widest uppercase text-center md:text-right">Digital Dominion via Intelligence</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent AI Assistant */}
      <Chatbot />
    </div>
  );
};

export default App;
