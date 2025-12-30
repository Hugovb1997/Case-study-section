
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#002d24] text-white py-2 text-center text-[11px] font-medium border-b border-emerald-900/30 flex items-center justify-center gap-2">
        <span>Experience Revenue Engineering Risk-Free (Limited Spots)</span>
        <a href="#" className="underline text-emerald-400 font-bold hover:text-emerald-300 transition-colors">Launch A No-Cost Pilot Campaign →</a>
      </div>
      
      <nav className="sticky top-0 left-0 right-0 z-40 bg-[#030404]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-emerald-500 rounded-md flex items-center justify-center font-bold text-black text-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:scale-105 transition-transform">A</div>
            <span className="text-xl font-bold tracking-tight">Apex Demand</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Methodology</a>
            <div className="flex items-center gap-2">
              <a href="#" className="hover:text-white transition-colors">Playbooks</a>
              <span className="bg-[#002d24] text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-bold border border-emerald-400/20">NEW</span>
            </div>
            <a href="#" className="text-white">Case Studies</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hidden sm:block text-[13px] font-medium text-gray-400 hover:text-white transition-colors">Book Demo</a>
            <button className="bg-white text-black px-5 py-2.5 rounded-lg text-[13px] font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors group">
              Apply For Pilot
              <span className="w-4 h-4 bg-black rounded-full flex items-center justify-center text-[8px] text-white group-hover:translate-x-0.5 transition-transform">▶</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
