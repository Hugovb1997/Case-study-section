
import React from 'react';
import Navbar from './components/Navbar';
import CaseStudySection from './components/CaseStudySection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="relative">
        {/* Floating Testimonial Bubble */}
        <div className="hidden lg:block fixed bottom-12 left-12 z-40 max-w-[340px] bg-[#0c1212]/90 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl">
           <button className="absolute top-3 right-3 text-gray-500 hover:text-white">✕</button>
           <div className="flex text-yellow-500 gap-1 mb-3">
             {[...Array(5)].map((_, i) => <span key={i} className="text-lg">★</span>)}
           </div>
           <p className="text-sm text-gray-300 leading-relaxed italic mb-4">
             "Apex Demand revolutionized our lead flow. We stopped relying on referrals and built a predictable engine."
           </p>
           <div className="flex items-center gap-3">
             <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop" className="w-10 h-10 rounded-full object-cover" alt="" />
             <div>
               <p className="text-white text-xs font-bold">Sarah Jenkins</p>
               <p className="text-gray-500 text-[10px] font-medium">VP Sales @ TechFlow</p>
             </div>
             <div className="ml-auto w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[8px] text-black">✓</div>
           </div>
        </div>

        {/* Hero Section */}
        <div className="pt-24 pb-32 px-6 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[11px] font-bold text-emerald-400 mb-12">
              <span className="bg-emerald-500 text-black px-1.5 py-0.5 rounded text-[9px] mr-1">Rated 5/5 ★</span>
              Meet The World's Best Outbound Engineering Firm
            </div>

            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-[1]">
              We engineer systems <br />
              <span className="serif-italic text-emerald-400 glow-green font-normal">
                that guarantee pipeline
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
              We're a team of GTM engineers helping B2B agencies turn buying intent 
              into booked meetings with automated sales workflows.
            </p>

            <div className="flex flex-col items-center gap-6">
              <button className="btn-green text-white px-8 py-4 rounded-xl text-lg font-bold flex items-center gap-3">
                Apply For Your No-Cost Pilot Campaign
                <span className="text-xl">→</span>
              </button>
              
              <div className="flex items-center gap-3 bg-white/5 border border-white/5 px-4 py-2 rounded-lg text-[12px]">
                <span className="bg-[#002d24] text-emerald-400 px-1.5 py-0.5 rounded font-black text-[9px]">NEW</span>
                <span className="text-gray-400">
                  <strong className="text-white">Free Trial Offer:</strong> We'll launch a no-obligation pilot to prove results first.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Video Preview Section style from reference */}
        <div className="max-w-6xl mx-auto px-6 mb-32 relative group cursor-pointer">
           <div className="absolute -inset-1 bg-emerald-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
           <div className="relative bg-zinc-900 aspect-video rounded-3xl overflow-hidden border border-white/10">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover opacity-60" alt="" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <span className="text-black text-2xl ml-1">▶</span>
                 </div>
              </div>
              <div className="absolute bottom-10 left-10 flex items-center gap-4">
                 <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=100&h=100&auto=format&fit=crop" className="w-12 h-12 rounded-full border-2 border-emerald-500" alt="" />
                 <div>
                    <h4 className="text-white font-bold">$2M Cold Outbound Masterclass</h4>
                    <p className="text-gray-400 text-xs">with Alex Hormozi & David Chen</p>
                 </div>
              </div>
              <div className="absolute top-10 right-10">
                 <div className="bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Live Demo</span>
                 </div>
              </div>
           </div>
        </div>

        <CaseStudySection />

        <footer className="py-32 border-t border-white/5 relative overflow-hidden bg-[#020303]">
          <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-black text-xl">A</div>
                <span className="text-2xl font-bold tracking-tight">Apex Demand</span>
              </div>
              <p className="text-gray-500 leading-relaxed max-w-sm">
                Engineering high-performance outbound pipelines for B2B teams. No fluff, just technical infrastructure that books meetings.
              </p>
            </div>
            
            <div className="space-y-6">
              <h5 className="text-white font-bold uppercase text-[10px] tracking-widest">Platform</h5>
              <div className="flex flex-col gap-4 text-sm text-gray-500">
                <a href="#" className="hover:text-emerald-400">Methodology</a>
                <a href="#" className="hover:text-emerald-400">Case Library</a>
                <a href="#" className="hover:text-emerald-400">Pilot Program</a>
              </div>
            </div>

            <div className="space-y-6">
              <h5 className="text-white font-bold uppercase text-[10px] tracking-widest">Connect</h5>
              <div className="flex flex-col gap-4 text-sm text-gray-500">
                <a href="#" className="hover:text-emerald-400">Twitter</a>
                <a href="#" className="hover:text-emerald-400">LinkedIn</a>
                <a href="#" className="hover:text-emerald-400">Email Us</a>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-gray-600 font-medium tracking-widest uppercase">
            <span>© 2024 Apex Demand Solutions</span>
            <div className="flex gap-10">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Security</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
