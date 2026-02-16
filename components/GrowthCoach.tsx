
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const GrowthCoach: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const getAdvice = async () => {
    if (!input) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Diagnostic required for agency owner. Challenge: "${input}". Provide a 3-step surgical action plan. Focus on high-ticket systems.`,
        config: {
          systemInstruction: "You are the 'ScalePath Oracle'. Use elite terminology: 'LTV Optimization', 'EBITDA expansion', 'Operational Friction'. Be brutally efficient."
        }
      });
      setResponse(result.text || 'Diagnostic failed.');
    } catch (err) {
      setResponse("System offline. Please reconnect.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="coach" className="flex flex-col lg:flex-row items-stretch gap-24">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-[#FF4D00] font-black tracking-[0.5em] text-xs uppercase mb-8">Scale Diagnostics</h2>
        <h3 className="text-6xl font-black text-white mb-12 uppercase tracking-tighter leading-none">Consult The <br /><span className="text-stroke">Machine.</span></h3>
        <p className="text-gray-500 text-2xl font-light mb-16 leading-tight italic">
          "The first step to expansion is isolating the friction. Input your current bottleneck."
        </p>
        
        <div className="space-y-8">
          <label htmlFor="diagnostic-input" className="sr-only">Enter your business challenge or bottleneck</label>
          <textarea
            id="diagnostic-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="SYSTEM INPUT: [REVENUE STAGNATION / RETENTION / DEALFLOW]"
            className="w-full h-40 p-10 bg-white/[0.03] border border-white/10 rounded-2xl focus:border-[#FF4D00] focus:outline-none focus:ring-2 focus:ring-[#FF4D00] transition-all duration-200 text-white placeholder:text-gray-700 text-xs font-black uppercase tracking-[0.3em]"
            aria-describedby="diagnostic-description"
          />
          <p id="diagnostic-description" className="sr-only">Enter your current business challenge to receive a strategic action plan</p>
          <button 
            onClick={getAdvice}
            disabled={loading}
            className="w-full py-8 bg-[#FF4D00] text-white font-black uppercase tracking-[0.4em] text-sm rounded-sm hover:bg-white hover:text-[#FF4D00] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-2xl shadow-orange-600/20 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            aria-label={loading ? 'Processing your diagnostic request' : 'Submit diagnostic request'}
          >
            {loading ? 'CALCULATING VECTORS...' : 'INITIATE DIAGNOSTIC'}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[550px] flex items-center justify-center bg-black/80 rounded-[3rem] p-16 border border-white/5 relative overflow-hidden" role="region" aria-live="polite" aria-label="Diagnostic results">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#FF4D00] to-transparent animate-pulse" aria-hidden="true"></div>
        {loading ? (
          <div className="flex flex-col items-center gap-8">
            <div className="w-16 h-16 border-2 border-[#FF4D00] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[#FF4D00] font-black uppercase tracking-[0.5em] text-xs">Processing Intelligence</p>
          </div>
        ) : response ? (
          <div className="text-left w-full text-gray-300 font-light leading-relaxed prose-invert">
             <div className="whitespace-pre-wrap text-xl border-l-2 border-[#FF4D00] pl-10 py-4">
                {response.split('\n').map((line, i) => (
                    <span key={i} className={line.includes('**') ? 'text-[#FF4D00] font-black' : ''}>
                        {line}<br />
                    </span>
                ))}
             </div>
          </div>
        ) : (
          <div className="text-center opacity-10">
            <div className="text-[12rem] mb-12 font-black text-white tracking-tighter leading-none italic">IDLE</div>
            <p className="text-gray-500 uppercase font-black tracking-[0.8em] text-[10px]">Awaiting Data Injection</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GrowthCoach;
