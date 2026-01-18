
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="serif text-2xl font-bold mb-4">DR. LM SMITH-FRANCO</h3>
            <p className="text-gray-500 max-w-sm mb-6">
              Owner of AUMF Aurion Global Realty & Land Trust Alliance. 
              Providing elite real estate and trust services across the Dallas-Fort Worth Metroplex. 
              Wealth protection through strategic realty.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition">Facebook</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-amber-500">Quick Links</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#services" className="hover:text-white transition">Services</a></li>
              <li><a href="#market-insights" className="hover:text-white transition">Market Insights</a></li>
              <li><a href="#reviews" className="hover:text-white transition">Reviews</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-amber-500">Legal</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Texas Real Estate Commission</a></li>
              <li><a href="#" className="hover:text-white transition">Information About Brokerage Services</a></li>
              <li><a href="#" className="hover:text-white transition">Consumer Protection Notice</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 space-y-4 md:space-y-0 uppercase tracking-widest">
          <p>© 2024 Dr. LM Smith-Franco. All Rights Reserved. AUMF Aurion Global Realty & Land Trust Alliance.</p>
          <p>Equal Housing Opportunity. Professional Real Estate Brokerage.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
