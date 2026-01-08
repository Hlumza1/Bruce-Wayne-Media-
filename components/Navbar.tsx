
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass border-b' : 'py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-white text-black rounded flex items-center justify-center font-bold">
            B
          </div>
          <span className="font-outfit font-extrabold text-xl tracking-widest uppercase">Bruce Wayne <span className="text-gray-500">Media</span></span>
        </div>
        
        <div className="hidden md:flex space-x-10 items-center">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a 
            href="mailto:ahlumilesotyato@gmail.com" 
            className="px-6 py-2 border border-white/20 text-white font-bold rounded hover:bg-white hover:text-black transition-all text-xs uppercase tracking-widest"
          >
            Direct Inquiry
          </a>
        </div>

        <button className="md:hidden text-gray-400">
          <i className="fa-solid fa-bars-staggered text-xl"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
