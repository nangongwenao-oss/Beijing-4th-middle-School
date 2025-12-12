import React from 'react';
import { SPIRIT_QUOTES } from '../constants';

const SpiritHeritage: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#1A1A2E] overflow-y-auto">
      {/* Hero Section */}
      <div className="relative h-64 shrink-0 overflow-hidden">
        <img src="https://picsum.photos/seed/school/800/400?grayscale" alt="Old School" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-[#1A1A2E]/50 to-transparent"></div>
        <div className="absolute bottom-6 left-6 right-6">
           <h1 className="text-3xl font-serif text-[#D4AF37] gold-glow mb-2">精神传承</h1>
           <p className="text-sm text-gray-300">王贵元教育思想核心内涵</p>
        </div>
      </div>

      <div className="p-6 space-y-8 pb-10">
        
        {/* Core Concepts */}
        <section>
          <div className="grid grid-cols-2 gap-4">
             <div className="glass-panel p-6 rounded-xl border-[#D4AF37] flex flex-col items-center justify-center text-center aspect-square group hover:bg-[#D4AF37]/10 transition-colors">
                <div className="mb-2 text-[#D4AF37] group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-1">独立人格</h3>
                <p className="text-[10px] text-gray-400">Independent Personality</p>
             </div>
             <div className="glass-panel p-6 rounded-xl border-[#A5F3FC] flex flex-col items-center justify-center text-center aspect-square group hover:bg-[#A5F3FC]/10 transition-colors">
                <div className="mb-2 text-[#A5F3FC] group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-1">科学精神</h3>
                <p className="text-[10px] text-gray-400">Scientific Spirit</p>
             </div>
          </div>
        </section>

        {/* Quotes Carousel (Vertical Stack) */}
        <section>
          <h2 className="text-[#A5F3FC] text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-8 h-[1px] bg-[#A5F3FC]"></span>
            先生语录
          </h2>
          <div className="space-y-3">
            {SPIRIT_QUOTES.map((quote, idx) => (
              <div key={idx} className="glass-panel p-4 rounded-lg border-l-4 border-l-[#D4AF37] relative overflow-hidden">
                <div className="absolute top-0 right-2 text-6xl font-serif text-[#D4AF37] opacity-10">”</div>
                <p className="text-lg font-serif italic text-gray-200 relative z-10">{quote}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interaction Area */}
        <section className="pt-4 border-t border-white/10">
           <h3 className="text-white font-bold mb-2">我的思考</h3>
           <textarea 
             className="w-full h-24 bg-black/30 border border-gray-700 rounded-lg p-3 text-sm text-gray-300 focus:border-[#D4AF37] focus:outline-none"
             placeholder="如何在现代生活中传承王贵元精神？在此写下你的感悟..."
           ></textarea>
           <button className="mt-2 bg-[#D4AF37] text-[#1A1A2E] px-6 py-2 rounded text-sm font-bold hover:bg-white transition-colors">
             提交分享
           </button>
        </section>

      </div>
    </div>
  );
};

export default SpiritHeritage;
