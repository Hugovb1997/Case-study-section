
import React, { useState } from 'react';
import { CASE_STUDIES } from '../constants';

const CaseStudySection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(CASE_STUDIES[0].id);
  const activeStudy = CASE_STUDIES.find(s => s.id === activeId) || CASE_STUDIES[0];

  return (
    <section className="relative py-32 px-4 md:px-6 overflow-hidden">
      {/* Defined Background Area for the Section */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#051210] to-[#030404] border-y border-emerald-900/20"></div>
      
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Visual Indicator of "Our Past Work" Pill */}
        <div className="flex justify-center mb-20">
          <div className="px-6 py-2 border border-emerald-500/30 text-emerald-400 rounded-lg font-bold text-[11px] uppercase tracking-widest bg-emerald-500/10 backdrop-blur-sm">
            Case Studies & Proof
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Side: Text Story & Navigation */}
          <div className="lg:col-span-5 space-y-12">
            {/* Tabbed Navigation with Clear Selection */}
            <div className="flex items-center gap-3 border-b border-white/5 pb-8 overflow-x-auto scrollbar-hide">
              {CASE_STUDIES.map((study) => (
                <button
                  key={study.id}
                  onClick={() => setActiveId(study.id)}
                  className={`flex-shrink-0 flex items-center gap-3 px-5 py-2.5 rounded-xl transition-all duration-300 border ${
                    activeId === study.id 
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-white shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 transition-all ${activeId === study.id ? '' : 'grayscale opacity-50'}`}>
                    <img src={study.logo} alt="" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-wider">{study.clientName}</span>
                </button>
              ))}
            </div>

            <div className="space-y-6">
              <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
                {activeStudy.title}
              </h3>
              
              <div className="grid grid-cols-1 gap-10 pt-4">
                <div className="relative pl-8">
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10"></div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">The Challenge</p>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">
                    {activeStudy.before}
                  </p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]"></div>
                  <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-3">The Solution</p>
                  <p className="text-white text-md font-semibold leading-relaxed">
                    {activeStudy.after}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Proof Footer for Left Column */}
            <div className="flex items-center gap-5 pt-10 border-t border-white/5">
              <img src={activeStudy.founder.image} alt="" className="w-14 h-14 rounded-full object-cover ring-4 ring-emerald-500/10" />
              <div>
                <p className="text-white font-bold tracking-tight">{activeStudy.founder.name}</p>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-1">{activeStudy.founder.role}</p>
              </div>
              <div className="ml-auto w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-emerald-500 hover:border-emerald-500 transition-all cursor-pointer group">
                <span className="text-xl group-hover:scale-110 transition-transform">+</span>
              </div>
            </div>
          </div>

          {/* Right Side: Visual Card & Stats Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#0a1a17] border border-emerald-900/30 rounded-[2.5rem] overflow-hidden relative shadow-[0_30px_60px_rgba(0,0,0,0.6)] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#051210] via-transparent to-transparent"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 p-10 md:p-14 relative z-10 flex flex-col justify-center">
                  <span className="bg-[#002d24] text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1.5 rounded-md mb-8 inline-block border border-emerald-400/20 w-fit">
                    REVENUE REPORT
                  </span>
                  
                  <div className="mb-6 flex items-end gap-3">
                    <h2 className="text-8xl md:text-9xl font-black text-white glow-green leading-none tracking-tighter italic">
                      {activeStudy.heroMetric}
                    </h2>
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(0,168,120,0.5)] cursor-pointer hover:scale-110 transition-transform mb-2">
                       <span className="text-black text-[12px]">▶</span>
                    </div>
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-3 tracking-tight">
                    {activeStudy.heroMetricLabel}
                  </h4>
                  <p className="text-gray-400 text-sm serif-italic leading-relaxed">
                    {activeStudy.heroDescription}
                  </p>

                  <div className="mt-12 h-[1px] w-full bg-white/5 relative">
                    <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-emerald-500 shadow-[0_0_15px_rgba(0,168,120,0.5)]"></div>
                  </div>
                </div>

                <div className="md:col-span-5 relative min-h-[400px]">
                  <img 
                    src={activeStudy.founder.image} 
                    alt="" 
                    className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 contrast-125 opacity-40 group-hover:opacity-60 transition-opacity duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#0a1a17]"></div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-64 h-64 border border-emerald-500/5 rounded-full flex items-center justify-center">
                      <div className="w-48 h-48 border border-emerald-500/10 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row Stats Cards */}
            <div className="grid grid-cols-3 gap-6">
              {activeStudy.metrics.map((metric, idx) => (
                <div key={idx} className="bg-[#0a1a17] border border-emerald-900/30 rounded-2xl p-7 hover:border-emerald-500/30 transition-all group cursor-default">
                  <p className="text-3xl font-black text-white group-hover:text-emerald-400 transition-colors mb-4">{metric.value}</p>
                  <div className="h-[2px] w-8 bg-emerald-900/40 mb-4 group-hover:w-full group-hover:bg-emerald-500 transition-all duration-500"></div>
                  <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-500">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudySection;
