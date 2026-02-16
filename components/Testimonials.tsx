
import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    name: "ALEX RIVERA",
    role: "CEO, CHROMA ARCHITECTS",
    image: "https://picsum.photos/1200/1200?random=11",
    quote: "ScalePath redefined our enterprise valuation. We exited the billable-hour mindset and entered the asset-ownership era. It's the only way to play the game."
  },
  {
    name: "SARAH CHEN",
    role: "PRINCIPAL, PIXEL FLOW",
    image: "https://picsum.photos/1200/1200?random=22",
    quote: "The operational frameworks provided here are a total cheat code. I'm running a $5M agency with zero day-to-day production involvement."
  }
];

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-32 bg-transparent border-y border-white/5 relative" aria-labelledby="testimonials-heading">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          
          <div className="lg:col-span-7 flex flex-col justify-center">
             <h2 id="testimonials-heading" className="text-[#FF4D00] font-black tracking-[0.5em] text-[10px] uppercase mb-16">The Proof of Concept</h2>
             <div className="mb-24 relative">
               <span className="text-[20rem] font-black text-[#FF4D00]/10 leading-none absolute -top-32 -left-16 select-none italic">“</span>
               <p className="text-5xl md:text-7xl font-black leading-[1.05] text-white tracking-tighter uppercase relative z-10">
                {testimonials[active].quote}
               </p>
             </div>
             
             <div className="flex flex-col md:flex-row items-end justify-between gap-12 border-t border-white/10 pt-16">
               <div>
                  <h4 className="font-black text-4xl text-white uppercase tracking-tighter mb-2">{testimonials[active].name}</h4>
                  <p className="text-[#FF4D00] text-sm uppercase tracking-[0.4em] font-black">{testimonials[active].role}</p>
               </div>
               
               <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
                  {testimonials.map((_, i) => (
                    <button 
                      key={i}
                      onClick={() => setActive(i)}
                      className={`h-1 transition-all duration-700 rounded-full ${active === i ? 'w-24 bg-[#FF4D00]' : 'w-12 bg-white/10'}`}
                      role="tab"
                      aria-selected={active === i}
                      aria-label={`View testimonial ${i + 1}`}
                    />
                  ))}
               </div>
             </div>
          </div>

          <div className="lg:col-span-5 relative group">
             <div className="absolute -inset-10 bg-[#FF4D00] blur-[160px] opacity-10 group-hover:opacity-20 transition-opacity duration-1000" aria-hidden="true"></div>
             <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-white/10">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-1000" aria-hidden="true"></div>
                <img 
                  key={active}
                  src={testimonials[active].image} 
                  alt={`Portrait of ${testimonials[active].name}, ${testimonials[active].role}`}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" 
                />
             </div>
             {/* Architectural Details */}
             <div className="absolute -bottom-4 -right-4 w-32 h-32 border-b border-r border-[#FF4D00]/50" aria-hidden="true"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
