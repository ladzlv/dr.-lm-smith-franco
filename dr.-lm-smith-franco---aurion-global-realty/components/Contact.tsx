
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="serif text-5xl font-bold mb-6 gold-gradient leading-tight">
            Elevate Your <br />Real Estate Strategy
          </h2>
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            Whether you are acquiring a luxury estate or seeking to protect your portfolio through advanced trust structures, 
            Dr. LM Smith-Franco provides the discretion and expertise you require.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 gold-bg flex items-center justify-center rounded-full text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-widest">Inquiries</p>
                <p className="text-lg font-bold">concierge@aurionglobalrealty.com</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 gold-bg flex items-center justify-center rounded-full text-black">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-widest">Office</p>
                <p className="text-lg font-bold">Dallas-Fort Worth Metroplex, TX</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card-glass p-10 rounded-3xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-gray-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 transition" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400">Email Address</label>
                <input type="email" className="w-full bg-white/5 border border-gray-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 transition" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400">Inquiry Type</label>
              <select className="w-full bg-white/5 border border-gray-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 transition text-white">
                <option value="luxury">Luxury Real Estate Purchase/Sale</option>
                <option value="trust">Land Trust Consultation</option>
                <option value="asset">Asset Protection Planning</option>
                <option value="commercial">Commercial Acquisition</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400">Confidential Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-gray-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 transition"></textarea>
            </div>
            
            <button className="w-full gold-bg text-black font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition duration-300">
              Request Private Consultation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
