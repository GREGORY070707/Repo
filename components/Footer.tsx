
import React from 'react';

const FooterLink: React.FC<{ children: string; href?: string }> = ({ children, href = "#" }) => (
  <a 
    href={href} 
    className="bracket-link text-xs font-black uppercase tracking-[0.4em] text-gray-600 hover:text-[#FF4D00] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-2 rounded"
  >
    <span className="bracket bracket-left" aria-hidden="true">(</span>
    <span>{children}</span>
    <span className="bracket bracket-right" aria-hidden="true">)</span>
  </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-60 pb-20 px-10 border-t border-white/5" role="contentinfo">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-40 mb-48">
          <div>
             <a href="/" className="flex items-center gap-5 mb-14 focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-4 rounded" aria-label="ScalePath home">
                <div className="w-14 h-14 bg-[#FF4D00] rounded-sm flex items-center justify-center" aria-hidden="true">
                    <span className="text-white font-black text-3xl italic">S</span>
                </div>
                <span className="text-5xl font-black tracking-tighter text-white uppercase">ScalePath</span>
             </a>
             <p className="text-4xl font-light text-gray-500 max-w-xl leading-snug tracking-tighter">
               The premier blueprint for the outlier agency. High-margin systems for world-class founders.
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <nav className="flex flex-col gap-10" aria-label="Protocol navigation">
              <h2 className="text-[#FF4D00] text-xs font-black tracking-widest uppercase">The Protocol</h2>
              <FooterLink>The Accelerator</FooterLink>
              <FooterLink>Retainer Engine</FooterLink>
              <FooterLink>Dealflow Repo</FooterLink>
            </nav>
            <nav className="flex flex-col gap-10" aria-label="Connect navigation">
              <h2 className="text-[#FF4D00] text-xs font-black tracking-widest uppercase">Connect</h2>
              <FooterLink>Apply To Join</FooterLink>
              <FooterLink>Media Kit</FooterLink>
              <FooterLink>Outlier Labs</FooterLink>
            </nav>
          </div>
        </div>
        
        <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-12">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-700">© 2025 SCALEPATH GROUP HOLDINGS. ALL RIGHTS RESERVED.</p>
          <nav className="flex gap-16" aria-label="Legal navigation">
            <a 
              href="#privacy" 
              className="bracket-link text-[10px] font-black uppercase tracking-widest text-gray-700 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-2 rounded"
            >
                <span className="bracket bracket-left" aria-hidden="true">(</span>Privacy Protocol<span className="bracket bracket-right" aria-hidden="true">)</span>
            </a>
            <a 
              href="#legal" 
              className="bracket-link text-[10px] font-black uppercase tracking-widest text-gray-700 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-2 rounded"
            >
                <span className="bracket bracket-left" aria-hidden="true">(</span>Legal Framework<span className="bracket bracket-right" aria-hidden="true">)</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
