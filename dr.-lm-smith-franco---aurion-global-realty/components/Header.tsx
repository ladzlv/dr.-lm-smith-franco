
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-luxury-black/90 backdrop-blur-md py-3 border-b border-amber-900/30' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="serif text-xl md:text-2xl font-bold tracking-tight text-white">
            DR. LM SMITH-<span className="text-amber-500">FRANCO</span>
          </span>
          <span className="text-[10px] tracking-[0.2em] text-amber-600 uppercase font-semibold">Aurion Global Realty</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide uppercase">
          <a href="#" className="hover:text-amber-500 transition">About</a>
          <a href="#services" className="hover:text-amber-500 transition">Services</a>
          <a href="#market-insights" className="hover:text-amber-500 transition">Insights</a>
          <a href="#reviews" className="hover:text-amber-500 transition">Reviews</a>
          <a href="#contact" className="gold-bg text-black px-5 py-2 rounded-full font-bold hover:brightness-110 transition">Consultation</a>
        </nav>
        
        <button className="md:hidden text-amber-500">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
