
import React from 'react';

const StickyCTA: React.FC = () => {
  return (
    <div className="fixed bottom-10 right-10 z-[100] group" role="complementary" aria-label="Quick action">
      <div className="bg-[#0D0D0D] border border-white/10 p-1 rounded-sm shadow-2xl glass-dark">
        <div className="flex items-center gap-6 pr-1">
           <div className="px-8 py-5 border-r border-white/5 flex flex-col items-center" aria-label="Available slots">
              <span className="text-[9px] font-black text-[#FF4D00] uppercase tracking-widest mb-1 italic">SLOTS</span>
              <span className="text-2xl font-black text-white leading-none">03</span>
           </div>
           <button 
             className="bg-[#FF4D00] hover:bg-white text-white hover:text-[#FF4D00] px-10 py-5 text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-200 transform active:scale-95 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 rounded-sm"
             aria-label="Reserve your audit slot"
           >
             RESERVE AUDIT
           </button>
        </div>
      </div>
      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 pointer-events-none whitespace-nowrap" role="tooltip" aria-hidden="true">
        <div className="bg-white text-[#FF4D00] px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm shadow-2xl">
          URGENT: BATCH CLOSING IN 24H
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;
