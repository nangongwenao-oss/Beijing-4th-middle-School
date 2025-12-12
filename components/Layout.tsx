import React from 'react';
import { Screen } from '../types';
import { COLORS } from '../constants';

interface LayoutProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentScreen, onNavigate, children }) => {
  
  const NavButton = ({ screen, icon, label }: { screen: Screen; icon: React.ReactNode; label: string }) => {
    const isActive = currentScreen === screen;
    return (
      <button
        onClick={() => onNavigate(screen)}
        className={`flex flex-col items-center justify-center w-full py-3 transition-all duration-300 ${
          isActive ? 'text-[#D4AF37] scale-105' : 'text-gray-400 hover:text-[#A5F3FC]'
        }`}
      >
        <div className={`mb-1 ${isActive ? 'drop-shadow-[0_0_5px_rgba(212,175,55,0.8)]' : ''}`}>
          {icon}
        </div>
        <span className="text-[10px] font-medium tracking-wider uppercase">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#1A1A2E] text-white overflow-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-20%] w-[500px] h-[500px] rounded-full bg-[#A5F3FC] opacity-[0.03] blur-[80px]"></div>
        <div className="absolute bottom-[-10%] left-[-20%] w-[400px] h-[400px] rounded-full bg-[#D4AF37] opacity-[0.05] blur-[100px]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
      </div>

      {/* Content Area */}
      <main className="flex-1 overflow-hidden relative z-10 flex flex-col">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="h-[80px] w-full glass-panel z-50 flex justify-between items-center px-2 pb-2 backdrop-blur-xl border-t border-[#D4AF37]/30 shrink-0">
         <NavButton 
          screen={Screen.TIMELINE} 
          label="校史溯源"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          } 
        />
        <NavButton 
          screen={Screen.AI_GUIDE} 
          label="元承久AI"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 1.9.6 3.7 1.7 5.2L2 22l6.8-3.7C10.3 19.4 11.1 20 12 20a8 8 0 0 0 8-8 8 8 0 0 0-8-8z"/><path d="M12 16v-6"/><path d="M12 8h.01"/></svg>
          } 
        />
        <NavButton 
          screen={Screen.ALUMNI} 
          label="校友名录"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          } 
        />
        <NavButton 
          screen={Screen.SPIRIT} 
          label="精神传承"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          } 
        />
      </nav>
    </div>
  );
};

export default Layout;
