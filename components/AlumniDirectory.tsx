import React, { useState } from 'react';
import { MOCK_ALUMNI } from '../constants';

const AlumniDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAlumni = MOCK_ALUMNI.filter(alumni => 
    alumni.name.includes(searchTerm) || 
    alumni.industry.includes(searchTerm) || 
    alumni.graduationYear.toString().includes(searchTerm)
  );

  return (
    <div className="flex flex-col h-full bg-[#1A1A2E]">
       <div className="p-6 pb-2 shrink-0">
        <h1 className="text-2xl font-serif text-[#D4AF37] gold-glow mb-4">校友名录</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <input 
            type="text" 
            placeholder="搜索姓名、届别或行业..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-[#D4AF37]/30 rounded-lg py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#D4AF37] focus:bg-white/10 transition-colors"
          />
          <svg className="absolute left-3 top-3.5 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {filteredAlumni.map(alumni => (
          <div key={alumni.id} className="glass-panel p-4 rounded-lg flex flex-col gap-2 group hover:bg-white/10 transition-colors">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h3 className="text-lg font-bold text-white">{alumni.name}</h3>
              <span className="text-[#D4AF37] font-mono text-xs border border-[#D4AF37]/30 px-2 py-0.5 rounded">{alumni.graduationYear}届</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div>
                <span className="text-gray-500 text-[10px] uppercase block">行业 Field</span>
                <span className="text-[#A5F3FC] text-xs">{alumni.industry}</span>
              </div>
              <div>
                 <span className="text-gray-500 text-[10px] uppercase block">贡献 Contribution</span>
                 <span className="text-gray-300 text-xs truncate">{alumni.achievement}</span>
              </div>
            </div>
          </div>
        ))}
        {filteredAlumni.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            <p>未找到相关校友档案</p>
          </div>
        )}
      </div>

      {/* Floating AI Match Button */}
      <div className="absolute bottom-24 right-6 left-6">
        <button className="w-full glass-panel bg-[#1A1A2E]/80 backdrop-blur-xl border-[#A5F3FC]/50 text-[#A5F3FC] py-3 rounded-xl flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(165,243,252,0.2)] hover:shadow-[0_0_25px_rgba(165,243,252,0.4)] transition-shadow">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
          <span className="text-sm font-bold tracking-wide">AI 智慧匹配：寻找同行业校友</span>
        </button>
      </div>
    </div>
  );
};

export default AlumniDirectory;
