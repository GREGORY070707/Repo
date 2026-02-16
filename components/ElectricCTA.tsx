import React from 'react';

const ElectricCTA: React.FC = () => {
  return (
    <section className="py-32 px-8 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex items-center justify-center">
        {/* SVG Filter Definition */}
        <svg className="absolute" width="0" height="0">
          <defs>
            <filter id="turbulent-displace" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="1" />
              <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
                <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
              </feOffset>
              <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="1" />
              <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
                <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
              </feOffset>
              <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="2" />
              <feOffset in="noise1" dx="0" dy="0" result="offsetNoise3">
                <animate attributeName="dx" values="490; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
              </feOffset>
              <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="2" />
              <feOffset in="noise2" dx="0" dy="0" result="offsetNoise4">
                <animate attributeName="dx" values="0; -490" dur="6s" repeatCount="indefinite" calcMode="linear" />
              </feOffset>
              <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
              <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
              <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
              <feDisplacementMap in="SourceGraphic" in2="combinedNoise" scale="30" xChannelSelector="R" yChannelSelector="B" />
            </filter>
          </defs>
        </svg>

        {/* Card Container */}
        <div className="electric-card-wrapper">
          <div className="electric-inner">
            <div className="electric-border-outer">
              <div className="electric-main-card"></div>
            </div>
            <div className="electric-glow-1"></div>
            <div className="electric-glow-2"></div>
          </div>
          <div className="electric-overlay-1"></div>
          <div className="electric-overlay-2"></div>
          <div className="electric-bg-glow"></div>

          {/* Content */}
          <div className="electric-content">
            <div className="electric-content-top">
              <div className="electric-badge">
                ELITE TIER
              </div>
              <h3 className="electric-title">
                Premium <br />
                Partnership
              </h3>
            </div>
            
            <hr className="electric-divider" />
            
            <div className="electric-content-bottom">
              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <span className="text-[#FF4D00] text-2xl" aria-hidden="true">→</span>
                  <p className="text-white/80 text-lg">$20,000 per project</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[#FF4D00] text-2xl" aria-hidden="true">→</span>
                  <p className="text-white/80 text-lg">Guaranteed delivery within 2 weeks</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[#FF4D00] text-2xl" aria-hidden="true">→</span>
                  <p className="text-white/80 text-lg">Maximum 5 clients per month</p>
                </div>
              </div>
              
              <button 
                className="w-full py-6 bg-[#FF4D00] text-white font-black uppercase tracking-[0.3em] text-sm rounded-sm hover:bg-white hover:text-[#FF4D00] transition-all duration-200 shadow-2xl shadow-orange-600/20 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                aria-label="Apply for premium partnership"
              >
                APPLY NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .electric-card-wrapper {
          padding: 2px;
          border-radius: 24px;
          position: relative;
          background: linear-gradient(-30deg, rgba(255, 77, 0, 0.4), transparent, rgba(255, 77, 0, 0.4)),
                      linear-gradient(to bottom, #0D0D0D, #0D0D0D);
        }

        .electric-inner {
          position: relative;
        }

        .electric-border-outer {
          border: 2px solid rgba(255, 77, 0, 0.5);
          border-radius: 24px;
          padding-right: 4px;
          padding-bottom: 4px;
        }

        .electric-main-card {
          width: 450px;
          height: 600px;
          border-radius: 24px;
          border: 2px solid #FF4D00;
          margin-top: -4px;
          margin-left: -4px;
          filter: url(#turbulent-displace);
        }

        .electric-glow-1 {
          border: 2px solid rgba(255, 77, 0, 0.6);
          border-radius: 24px;
          width: 100%;
          height: 100%;
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          filter: blur(1px);
          pointer-events: none;
        }

        .electric-glow-2 {
          border: 2px solid #FF4D00;
          border-radius: 24px;
          width: 100%;
          height: 100%;
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          filter: blur(4px);
          pointer-events: none;
        }

        .electric-overlay-1 {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 24px;
          opacity: 1;
          mix-blend-mode: overlay;
          transform: scale(1.1);
          filter: blur(16px);
          background: linear-gradient(-30deg, white, transparent 30%, transparent 70%, white);
          pointer-events: none;
        }

        .electric-overlay-2 {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 24px;
          opacity: 0.5;
          mix-blend-mode: overlay;
          transform: scale(1.1);
          filter: blur(16px);
          background: linear-gradient(-30deg, white, transparent 30%, transparent 70%, white);
          pointer-events: none;
        }

        .electric-bg-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 24px;
          filter: blur(32px);
          transform: scale(1.1);
          opacity: 0.3;
          z-index: -1;
          background: linear-gradient(-30deg, #FF4D00, transparent, #FF4D00);
        }

        .electric-content {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .electric-content-top {
          display: flex;
          flex-direction: column;
          padding: 48px;
          padding-bottom: 16px;
          height: 100%;
        }

        .electric-content-bottom {
          display: flex;
          flex-direction: column;
          padding: 48px;
          padding-top: 16px;
        }

        .electric-badge {
          background: radial-gradient(47.2% 50% at 50.39% 88.37%, rgba(255, 77, 0, 0.12) 0%, rgba(255, 77, 0, 0) 100%),
                      rgba(255, 77, 0, 0.04);
          position: relative;
          transition: background 0.3s ease;
          border-radius: 14px;
          width: fit-content;
          height: fit-content;
          padding: 8px 16px;
          text-transform: uppercase;
          font-weight: bold;
          font-size: 14px;
          color: rgba(255, 77, 0, 0.9);
        }

        .electric-badge::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 1px;
          background: linear-gradient(150deg, rgba(255, 77, 0, 0.48) 16.73%, rgba(255, 77, 0, 0.08) 30.2%, rgba(255, 77, 0, 0.08) 68.2%, rgba(255, 77, 0, 0.6) 81.89%);
          border-radius: inherit;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .electric-title {
          font-size: 48px;
          font-weight: 900;
          margin-top: auto;
          color: white;
          text-transform: uppercase;
          tracking-tighter;
          line-height: 0.95;
        }

        .electric-divider {
          margin-top: auto;
          border: none;
          height: 1px;
          background-color: currentColor;
          opacity: 0.1;
          -webkit-mask-image: linear-gradient(to right, transparent, white, transparent);
          mask-image: linear-gradient(to right, transparent, white, transparent);
        }

        @media (max-width: 640px) {
          .electric-main-card {
            width: 350px;
            height: 550px;
          }
          
          .electric-content-top,
          .electric-content-bottom {
            padding: 32px;
          }
          
          .electric-title {
            font-size: 36px;
          }
        }
      `}</style>
    </section>
  );
};

export default ElectricCTA;
