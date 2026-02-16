
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 120,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        stagger: 0.2
      });
      
      gsap.to(".hero-glow", {
        opacity: 0.1,
        duration: 4,
        ease: "power3.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-40 overflow-hidden" id="main-content">
      {/* Refined Static Atmosphere */}
      <div className="hero-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] bg-[#FF4D00] rounded-full blur-[250px] opacity-0 pointer-events-none" aria-hidden="true"></div>
      
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 text-center">
        <div className="hero-line mb-12 inline-block">
            <h2 className="text-[#FF4D00] font-black tracking-[0.8em] text-[10px] uppercase border-y border-white/10 py-3">
                SYSTEMS ARCHITECTURE FOR THE ELITE 1%
            </h2>
        </div>
        
        <div className="hero-line mb-16">
            <h1 className="display-elite text-white select-none">
                Build The <span className="text-[#FF4D00]">Agency</span> <br />
                You Wish <span className="text-stroke">You Had</span>
            </h1>
        </div>
        
        <div className="hero-line max-w-4xl mx-auto mb-24">
            <p className="text-xl md:text-5xl font-light text-gray-500 leading-[1.1] tracking-tighter italic">
                “We rewire creators to become <span className="text-[#FF4D00] font-black not-italic">Sovereign Asset Owners</span>. <br className="hidden md:block" /> 
                The grind is a choice. We choose systems.”
            </p>
        </div>
        
        <div className="hero-line mb-40">
          <a 
            href="#join" 
            className="bracket-link text-4xl md:text-5xl tracking-tighter text-[#FF4D00] group focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded inline-block"
            aria-label="Initiate Protocol - Get started with ScalePath"
          >
            <span className="bracket bracket-left" aria-hidden="true">(</span>
            <span className="group-hover:text-white transition-colors duration-200 uppercase">Initiate Protocol</span>
            <span className="bracket bracket-right" aria-hidden="true">(</span>
          </a>
        </div>

        {/* Dynamic Social Proof Marquee */}
        <div className="hero-line w-full overflow-hidden border-t border-white/5 pt-16 group" aria-label="Partner agencies">
          <div className="flex whitespace-nowrap gap-20 animate-[marquee_40s_linear_infinite] group-hover:opacity-100 transition-opacity" aria-hidden="true">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-24 items-center">
                <span className="font-black text-3xl tracking-tighter text-white/40">PIXEL PERFECT</span>
                <span className="font-black text-3xl tracking-tighter text-white/40">FORGE CREATIVE</span>
                <span className="font-black text-3xl tracking-tighter text-white/40">LUMINA STUDIO</span>
                <span className="font-black text-3xl tracking-tighter text-[#FF4D00]">DESIGN CO.</span>
                <span className="font-black text-3xl tracking-tighter text-white/40">ALPHA OPS</span>
                <span className="font-black text-3xl tracking-tighter text-white/40">VOID VENTURES</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
