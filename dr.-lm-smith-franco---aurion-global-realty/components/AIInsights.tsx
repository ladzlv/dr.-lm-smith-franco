
import React, { useState } from 'react';
import { getMarketInsights } from '../services/geminiService';

const AIInsights: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsight = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setLoading(true);
    const result = await getMarketInsights(topic);
    setInsight(result);
    setLoading(false);
  };

  return (
    <section id="market-insights" className="py-24 relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-4">
        <div className="card-glass p-8 md:p-12 rounded-[2rem] border-amber-500/30">
          <div className="text-center mb-10">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-xs">AI Market Intelligence</span>
            <h2 className="serif text-3xl md:text-5xl font-bold mt-2 gold-gradient">Real-Time DFW Insights</h2>
            <p className="text-gray-400 mt-4">Ask about market trends, Land Trust benefits, or asset protection strategies.</p>
          </div>
          
          <form onSubmit={fetchInsight} className="flex flex-col md:flex-row gap-4 mb-8">
            <input 
              type="text" 
              placeholder="e.g., Benefits of a Land Trust in Southlake" 
              className="flex-1 bg-black/50 border border-gray-800 rounded-xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={loading}
              className="gold-bg text-black font-bold px-10 py-4 rounded-xl hover:brightness-110 disabled:opacity-50 transition duration-300"
            >
              {loading ? 'Consulting AI...' : 'Get Insight'}
            </button>
          </form>
          
          {insight && (
            <div className="bg-white/5 border-l-4 border-amber-500 p-6 rounded-r-xl animate-fadeIn">
              <h4 className="text-amber-500 font-bold text-sm uppercase mb-2">Dr. LM Smith-Franco's Digital Desk:</h4>
              <p className="text-gray-200 leading-relaxed text-lg italic">"{insight}"</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIInsights;
