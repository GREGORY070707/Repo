
import React from 'react';

const DropdownItem: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <a 
    href="#" 
    className="block p-4 hover:bg-white/[0.03] rounded-xl transition-colors duration-200 group/item focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-2"
    aria-label={`${title}: ${desc}`}
  >
    <div className="flex items-center justify-between mb-1">
      <span className="text-[10px] font-black uppercase tracking-widest text-white group-hover/item:text-[#FF4D00] transition-colors duration-200">{title}</span>
      <span className="text-[10px] text-[#FF4D00] opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" aria-hidden="true">→</span>
    </div>
    <p className="text-[10px] text-gray-500 font-medium leading-tight uppercase tracking-wider">{desc}</p>
  </a>
);

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] h-20 flex items-center px-10">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[110] focus:bg-[#FF4D00] focus:text-white focus:px-4 focus:py-2 focus:rounded">
        Skip to main content
      </a>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-3xl border-b border-white/5"></div>
      
      <nav className="relative z-10 max-w-[1440px] mx-auto w-full flex items-center justify-between" aria-label="Main navigation">
        <div className="flex items-center gap-6">
          <a href="/" className="flex items-center gap-3 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded" aria-label="ScalePath home">
            <div className="w-10 h-10 bg-[#FF4D00] rounded-sm flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
              <span className="text-white font-black text-2xl italic tracking-tighter">S</span>
            </div>
            <span className="text-3xl font-black tracking-tighter text-white uppercase">ScalePath</span>
          </a>
          
          <div className="hidden xl:flex items-center px-5 py-2 bg-white/5 rounded-full border border-white/10 gap-3" role="status" aria-live="polite">
            <div className="w-1.5 h-1.5 bg-[#FF4D00] rounded-full animate-pulse" aria-hidden="true"></div>
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white">Q1 BATCH: 3 SLOTS LEFT</span>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-12">
          <div className="relative group h-20 flex items-center">
             <button 
               className="bracket-link text-[11px] text-gray-400 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded"
               aria-expanded="false"
               aria-haspopup="true"
               aria-label="Frameworks menu"
             >
               <span className="bracket bracket-left" aria-hidden="true">(</span>Frameworks<span className="bracket bracket-right" aria-hidden="true">)</span>
             </button>
             <div className="menu-drop absolute top-full left-1/2 -translate-x-1/2 w-72 p-2 glass-dark rounded-2xl shadow-2xl" role="menu">
                <DropdownItem title="Proprietary OS" desc="The core architecture for agency scaling." />
                <DropdownItem title="High-Ticket Dealflow" desc="Automated systems for enterprise client acquisition." />
                <DropdownItem title="Delivery Protocol" desc="Removing the founder from the production cycle." />
             </div>
          </div>

          <div className="relative group h-20 flex items-center">
             <button 
               className="bracket-link text-[11px] text-gray-400 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded"
               aria-expanded="false"
               aria-haspopup="true"
               aria-label="Intelligence menu"
             >
               <span className="bracket bracket-left" aria-hidden="true">(</span>Intelligence<span className="bracket bracket-right" aria-hidden="true">)</span>
             </button>
             <div className="menu-drop absolute top-full left-1/2 -translate-x-1/2 w-72 p-2 glass-dark rounded-2xl shadow-2xl" role="menu">
                <DropdownItem title="The Outlier Report" desc="Quarterly insights on agency valuation." />
                <DropdownItem title="Founder Thesis" desc="Strategic papers for elite operators." />
             </div>
          </div>

          <a href="#testimonials" className="bracket-link text-[11px] text-gray-400 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded">
            <span className="bracket bracket-left" aria-hidden="true">(</span>Success<span className="bracket bracket-right" aria-hidden="true">)</span>
          </a>

          <a href="#start" className="bg-[#FF4D00] text-white px-10 py-3 rounded-sm text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-[#FF4D00] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2">
            Secure Access
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
