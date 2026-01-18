
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=2000" 
          alt="Dallas Skyline Luxury Real Estate" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="inline-block mb-4 px-3 py-1 border border-amber-600 text-amber-500 text-xs font-bold uppercase tracking-[0.3em] rounded-full">
          DFW Luxury & Asset Protection
        </div>
        <h1 className="serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          Legacy, Privacy, <br />
          <span className="gold-gradient">Expertise.</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
          The premier authority on Land Trusts and high-stakes real estate in the Dallas-Fort Worth Metroplex. 
          Protecting your family's future through sophisticated realty solutions.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contact" className="w-full sm:w-auto gold-bg text-black px-8 py-4 rounded-xl font-bold text-lg hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition duration-300">
            Secure Your Assets
          </a>
          <a href="#services" className="w-full sm:w-auto border border-gray-600 hover:border-amber-500 px-8 py-4 rounded-xl font-bold text-lg transition duration-300">
            View Brokerage Services
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
