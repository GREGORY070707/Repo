
import React from 'react';

const FeatureCard: React.FC<{ title: string; subtitle: string; description: string; count: string }> = ({ title, subtitle, description, count }) => (
  <article className="group relative p-16 bg-transparent border-l border-white/5 hover:bg-white/[0.01] transition-all duration-1000" role="listitem">
    <div className="flex items-center gap-4 mb-16">
      <div className="text-[10px] font-black text-[#FF4D00] tracking-[0.4em] uppercase" aria-label={`Protocol ${count}`}>Protocol {count}</div>
      <div className="flex-1 h-[1px] bg-white/5" aria-hidden="true"></div>
    </div>
    
    <div className="mb-10">
      <span className="text-[11px] font-bold text-gray-600 uppercase tracking-widest block mb-2">{subtitle}</span>
      <h3 className="text-5xl font-black text-white uppercase tracking-tighter leading-[0.9] group-hover:text-[#FF4D00] transition-colors duration-700">{title}</h3>
    </div>
    
    <p className="text-gray-500 text-lg font-light leading-relaxed max-w-xs mb-12">{description}</p>
    
    <div className="h-20 flex items-end">
       <div className="w-full h-1 bg-white/5 relative overflow-hidden" aria-hidden="true">
          <div className="absolute top-0 left-0 h-full w-0 bg-[#FF4D00] group-hover:w-full transition-all duration-1000 ease-out"></div>
       </div>
    </div>
  </article>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 px-8 bg-[#050505]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-40 gap-16">
          <div className="max-w-4xl">
            <h2 className="text-[#FF4D00] font-black tracking-[0.6em] text-xs uppercase mb-8">The Methodology</h2>
            <h3 className="text-7xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter uppercase" id="features-heading">
                High-Ticket <br /> 
                <span className="text-stroke">Engineering.</span>
            </h3>
          </div>
          <div className="max-w-md border-l border-[#FF4D00]/30 pl-8 pb-4">
            <p className="text-gray-400 text-xl font-light leading-relaxed">
              Standard agencies sell deliverables. Elite agencies sell assets. We provide the blueprint to rewire your business model for outsized profit.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 border-r border-white/5 border-b border-white/5" role="list" aria-labelledby="features-heading">
          <FeatureCard 
            count="01"
            subtitle="Value Capture"
            title="Equity & Retainers"
            description="Re-engineer pricing protocols to capture maximum value from enterprise contracts and high-growth startups."
          />
          <FeatureCard 
            count="02"
            subtitle="Operational Flow"
            title="The Ghost System"
            description="Install our self-healing delivery frameworks that allow you to exit production without dropping quality."
          />
          <FeatureCard 
            count="03"
            subtitle="Scale Velocity"
            title="Network Leverage"
            description="Access exclusive dealflow and strategic partnerships within our inner circle of $10M+ agency founders."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
