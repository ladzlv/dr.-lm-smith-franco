
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import AIInsights from './components/AIInsights';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-luxury-black text-white selection:bg-amber-500 selection:text-black">
      <Header />
      <main>
        <Hero />
        
        {/* Value Statement Section */}
        <section className="py-20 px-4 max-w-7xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="serif text-4xl md:text-5xl font-bold gold-gradient mb-6">
              Wealth Preservation & Strategic Real Estate
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Dr. LM Smith-Franco leads <span className="text-amber-500 font-semibold">AUMF Aurion Global Realty</span> and the <span className="text-amber-500 font-semibold">Land Trust Alliance</span>, bridging the gap between high-value property acquisition and ironclad asset protection in the Dallas-Fort Worth Metroplex.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="card-glass p-8 rounded-2xl transform transition hover:scale-105">
              <div className="text-amber-500 text-4xl mb-4 font-bold">DFW</div>
              <h3 className="serif text-2xl font-semibold mb-2">Market Mastery</h3>
              <p className="text-gray-400">Hyper-local expertise across Dallas, Fort Worth, and the northern suburbs.</p>
            </div>
            <div className="card-glass p-8 rounded-2xl transform transition hover:scale-105">
              <div className="text-amber-500 text-4xl mb-4 font-bold">AUMF</div>
              <h3 className="serif text-2xl font-semibold mb-2">Global Reach</h3>
              <h3 className="text-sm text-amber-600 uppercase tracking-widest mb-2 font-bold">Aurion Global Realty</h3>
              <p className="text-gray-400">Connecting elite buyers and sellers with international standard brokerage.</p>
            </div>
            <div className="card-glass p-8 rounded-2xl transform transition hover:scale-105">
              <div className="text-amber-500 text-4xl mb-4 font-bold">LTA</div>
              <h3 className="serif text-2xl font-semibold mb-2">Land Trust Alliance</h3>
              <p className="text-gray-400">Specialized privacy-focused trusts to shield your most valuable real estate assets.</p>
            </div>
          </div>
        </section>

        <AIInsights />
        <Services />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
