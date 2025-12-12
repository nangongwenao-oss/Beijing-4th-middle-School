import React from 'react';
import { MOCK_HISTORY } from '../constants';

const HistoryTimeline: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#1A1A2E] overflow-hidden">
      <div className="p-6 border-b border-[#D4AF37]/20 pb-4">
        <h1 className="text-2xl font-serif text-[#D4AF37] gold-glow">校史溯源</h1>
        <p className="text-xs text-[#A5F3FC]/60 mt-1 uppercase tracking-widest">Historical Timeline Archive</p>
      </div>

      <div className="flex-1 overflow-y-auto relative p-6">
        {/* Vertical Line */}
        <div className="absolute left-10 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent"></div>

        <div className="space-y-12 pb-12">
          {MOCK_HISTORY.map((event, index) => (
            <div key={index} className="relative pl-12 group">
              {/* Timeline Node */}
              <div className="absolute left-[9px] top-1 w-4 h-4 rounded-full bg-[#1A1A2E] border-2 border-[#D4AF37] shadow-[0_0_10px_#D4AF37] z-10 group-hover:scale-125 transition-transform">
                 <div className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-20 animate-ping"></div>
              </div>

              {/* Connecting Line (Decoration) */}
              <div className="absolute left-[16px] top-3 w-8 h-[1px] bg-[#A5F3FC]/50"></div>

              {/* Content Card */}
              <div className="glass-panel p-4 rounded-lg border-l-2 border-l-[#A5F3FC] hover:border-l-[#D4AF37] transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-2xl font-bold text-[#D4AF37] font-serif">{event.year}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded border border-[#A5F3FC]/30 text-[#A5F3FC]/80 uppercase">{event.category}</span>
                </div>
                <h3 className="text-lg text-white font-medium mb-2">{event.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-3 text-justify">{event.description}</p>
                
                {event.image && (
                  <div className="relative w-full h-32 rounded overflow-hidden mt-2 border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 transition-colors">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] to-transparent opacity-60"></div>
                  </div>
                )}
                
                <div className="mt-3 flex gap-2">
                   <button className="text-[10px] text-[#A5F3FC] flex items-center gap-1 hover:text-white transition">
                     <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                     添加我的批注
                   </button>
                   <button className="text-[10px] text-[#D4AF37] ml-auto">查看详细档案 &rarr;</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoryTimeline;
