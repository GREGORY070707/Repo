// EXAMPLE: How to integrate the Animated Shader Hero into your App.tsx

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AnimatedHero from './components/ui/animated-shader-hero'; // NEW: Import animated hero
// import Hero from './components/Hero'; // OLD: Comment out or remove old hero
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import GrowthCoach from './components/GrowthCoach';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

const App: React.FC = () => {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowSticky(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-[#FF4D00] selection:text-white">
      <Header />
      <main>
        {/* NEW: Replace old Hero with Animated Shader Hero */}
        <AnimatedHero
          trustBadge={{
            text: "Q1 BATCH: 3 SLOTS LEFT",
            icons: ["✨"]
          }}
          headline={{
            line1: "Build The Agency",
            line2: "You Wish You Had"
          }}
          subtitle="We rewire creators to become Sovereign Asset Owners. The grind is a choice. We choose systems."
          buttons={{
            primary: {
              text: "Initiate Protocol",
              onClick: () => {
                // Smooth scroll to join section
                document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
              }
            },
            secondary: {
              text: "View Success Stories",
              onClick: () => {
                // Smooth scroll to testimonials
                document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' });
              }
            }
          }}
        />
        
        {/* Streamlined Section: High-Impact Logic */}
        <section className="py-60 px-8 max-w-[1440px] mx-auto border-t border-white/5 relative" aria-labelledby="architecture-heading">
          <div className="absolute top-0 left-10 w-[1px] h-full bg-gradient-to-b from-[#FF4D00]/20 via-transparent to-transparent" aria-hidden="true"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="max-w-xl">
              <h2 id="architecture-heading" className="text-[#FF4D00] font-black tracking-[0.6em] text-xs uppercase mb-10">THE ARCHITECTURE</h2>
              <h3 className="text-5xl md:text-7xl font-black text-white leading-[0.95] tracking-tighter uppercase mb-12">
                 We build the <span className="text-stroke">infrastructure</span> <br /> 
                 for the next <span className="text-[#FF4D00]">1% of agencies.</span>
              </h3>
              <p className="text-gray-500 text-2xl font-light italic leading-relaxed">
                "Stop trading minutes for pennies. We install the systems that turn your creative talent into a sovereign asset class."
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              {[
                { val: "3.2x", label: "AVG EBITDA" },
                { val: "$12M", label: "ASSET VALUE" },
                { val: "14", label: "ELITE MEMBERS" },
                { val: "0.2s", label: "EXEC LATENCY" }
              ].map((stat, i) => (
                <div key={i} className="p-10 border border-white/5 bg-white/[0.02] rounded-2xl group hover:border-[#FF4D00]/30 transition-colors duration-200 cursor-pointer">
                  <span className="block text-4xl font-black text-white mb-2 group-hover:text-[#FF4D00] transition-colors duration-200">{stat.val}</span>
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Features />

        <section className="py-60 px-8 max-w-[1440px] mx-auto">
          <div className="bg-[#0D0D0D] rounded-[4rem] p-12 md:p-32 border border-white/5 overflow-hidden relative shadow-2xl glass-dark">
             <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#FF4D00] rounded-full -translate-y-1/2 translate-x-1/2 blur-[250px] opacity-[0.03]"></div>
             <GrowthCoach />
          </div>
        </section>

        <Testimonials />

        <section id="join" className="py-80 px-8 text-center relative overflow-hidden" aria-labelledby="final-cta-heading">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50vw] h-[50vw] bg-[#FF4D00] rounded-full blur-[300px] opacity-[0.05] pointer-events-none" aria-hidden="true"></div>
            <div className="max-w-6xl mx-auto relative z-10">
                <h2 id="final-cta-heading" className="mb-14 text-[#FF4D00] font-black tracking-[1.2em] text-[10px] uppercase">FINAL INVITATION</h2>
                <h3 className="display-elite text-white mb-24">
                    OWN THE <span className="text-stroke">FUTURE.</span> <br /> 
                    LEAVE THE <span className="text-[#FF4D00]">GRIND.</span>
                </h3>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-16">
                    <button 
                      className="px-20 py-10 bg-[#FF4D00] text-white font-black text-2xl uppercase tracking-tighter hover:bg-white hover:text-[#FF4D00] transition-all duration-300 shadow-2xl shadow-orange-600/40 group focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 rounded-sm"
                      aria-label="Apply for access to ScalePath"
                    >
                      <span className="flex items-center gap-4">
                        APPLY FOR ACCESS
                        <span className="text-xl group-hover:translate-x-2 transition-transform duration-200" aria-hidden="true">→</span>
                      </span>
                    </button>
                    <a 
                      href="#success" 
                      className="bracket-link text-2xl text-white group focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded"
                      aria-label="View the elite blueprints"
                    >
                        <span className="bracket bracket-left" aria-hidden="true">(</span>THE ELITE BLUEPRINTS<span className="bracket bracket-right" aria-hidden="true">)</span>
                    </a>
                </div>
            </div>
        </section>
      </main>
      <Footer />
      {showSticky && <StickyCTA />}
    </div>
  );
};

export default App;
