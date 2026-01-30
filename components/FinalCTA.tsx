
import React from 'react';
import { Translation } from '../types';

interface FinalCTAProps {
  t: Translation['finalCta'];
}

const FinalCTA: React.FC<FinalCTAProps> = ({ t }) => {
  return (
    <section id="contact" className="py-40 relative overflow-hidden animate-[gradientMove_15s_ease_infinite]" style={{
      background: 'linear-gradient(135deg, #ff0045 0%, #ff1a5a 25%, #ff0045 50%, #ff1a5a 75%, #ff0045 100%)',
      backgroundSize: '400% 400%'
    }}>
      {/* Wave Overlay Pattern */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none animate-[wave_20s_linear_infinite]" style={{
        backgroundImage: 'radial-gradient(circle, white 10%, transparent 10%)',
        backgroundSize: '60px 60px'
      }}></div>

      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <h2 className="text-5xl md:text-7xl font-black text-white mb-10 leading-tight">
          {t.headlineParts[0]} <span className="italic font-serif">{t.headlineParts[1]}</span>{t.headlineParts[2]}
        </h2>
        <p className="text-white/90 text-xl md:text-2xl mb-16 max-w-2xl mx-auto font-medium">
          {t.subheadline}
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-20">
          <a href="mailto:Area23digital@gmail.com?subject=Strategy%20Call&body=Hi%20Area%2023%20Digital%2C%20I%20would%20like%20to%20schedule%20a%20strategy%20call.%20Here%20is%20a%20little%20bit%20about%20my%20business%3A%20" className="relative group overflow-hidden bg-white text-primary px-12 py-7 rounded-2xl font-black text-xl hover:scale-110 transition-all shadow-2xl active:scale-95 inline-block">
            <span className="relative z-10">{t.primary}</span>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-primary rounded-full group-hover:w-[600px] group-hover:h-[600px] transition-all duration-700"></div>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white transition-colors duration-700 group-hover:text-white"></span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-white/90 text-sm font-black uppercase tracking-[0.15em]">
          {t.trust.map((item, i) => (
            <div key={i} className="flex items-center group">
              <span className="mr-3 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] group-hover:scale-125 transition-transform">✓</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
