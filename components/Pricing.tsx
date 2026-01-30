
import React, { useState, useEffect, useRef } from 'react';
import { Translation } from '../types';

interface PricingProps {
  t: Translation['pricing'];
}

const Pricing: React.FC<PricingProps> = ({ t }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" className="py-32 bg-black" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {t.headlineParts[0]} <span className="text-primary italic font-serif">{t.headlineParts[1]}</span>
          </h2>
          <p className={`text-accent text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>{t.subheadline}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto mb-20 items-stretch">
          {t.packages.map((pkg, i) => (
            <div 
              key={i} 
              className={`group relative p-12 rounded-[2.5rem] border transition-all duration-500 flex flex-col ${pkg.highlighted 
                ? 'bg-gradient-to-b from-white/[0.08] to-white/[0.02] border-primary shadow-[0_30px_80px_rgba(255,0,69,0.3)] md:scale-110 z-10' 
                : 'bg-white/[0.03] border-white/10 hover:border-primary/50 hover:-translate-y-4 hover:shadow-[0_40px_100px_rgba(0,0,0,0.6)]'}
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}
              `}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {pkg.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[0.65rem] font-black px-6 py-2 rounded-full uppercase tracking-[0.2em] shadow-[0_8px_32px_rgba(255,0,69,0.5)] animate-[badgePulse_2s_ease-in-out_infinite]">
                  {pkg.badge}
                </div>
              )}
              <div className="mb-10 flex-grow">
                <span className="text-accent text-[0.65rem] font-black uppercase tracking-[0.25em] block mb-6">{pkg.badge}</span>
                <h3 className="text-3xl font-black mb-8 group-hover:text-primary transition-colors">{pkg.name}</h3>
                
                <div className="space-y-4 mb-8">
                   <div>
                    <div className="text-secondary text-[0.6rem] font-black uppercase tracking-widest mb-1">Setup Investment</div>
                    <div className="text-white font-black text-2xl">{pkg.setup} <span className="text-xs font-normal opacity-40">one-time</span></div>
                  </div>
                  <div>
                    <div className="text-secondary text-[0.6rem] font-black uppercase tracking-widest mb-1">Monthly Management</div>
                    <div className="text-primary font-black text-4xl">{pkg.monthly}</div>
                  </div>
                </div>

                <div className="h-px bg-white/10 w-full mb-8"></div>
                
                <div className="space-y-4 mb-10">
                  <div className="text-white/40 text-[0.6rem] font-black uppercase tracking-[0.2em]">What's included:</div>
                  <ul className="space-y-3">
                    {pkg.includes.map((item, idx) => (
                      <li key={idx} className="flex items-start text-accent text-sm leading-snug">
                        <span className="text-primary mr-3 font-bold">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <div className="text-secondary text-[0.6rem] font-black uppercase tracking-widest mb-2">Recommended ad budget:</div>
                  <div className="text-white font-bold text-sm italic">{pkg.budget}</div>
                </div>
              </div>
              
              <button className={`relative overflow-hidden w-full py-5 rounded-xl font-black text-lg transition-all active:scale-95 group/btn ${pkg.highlighted 
                ? 'bg-primary text-white shadow-[0_15px_40px_rgba(255,0,69,0.4)] hover:shadow-[0_20px_60px_rgba(255,0,69,0.6)]' 
                : 'bg-white/10 text-white hover:bg-white/20 border-2 border-transparent hover:border-primary/50'}`}>
                <span className="relative z-10">{pkg.cta}</span>
                {pkg.highlighted && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-white/20 rounded-full group-hover/btn:w-[500px] group-hover/btn:h-[500px] transition-all duration-700 pointer-events-none"></div>}
              </button>
            </div>
          ))}
        </div>

        {/* Custom Plan Section */}
        <div className={`max-w-4xl mx-auto mb-20 p-12 bg-white/[0.03] border border-white/10 rounded-[2.5rem] transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h3 className="text-2xl font-black mb-4 text-white uppercase tracking-tight">{t.customPlan.title}</h3>
              <p className="text-accent text-lg mb-8 leading-relaxed">
                {t.customPlan.description}
              </p>
              <div className="space-y-4">
                <div className="text-secondary text-xs font-black uppercase tracking-widest">{t.customPlan.idealForTitle}</div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {t.customPlan.idealFor.map((item, idx) => (
                    <li key={idx} className="flex items-center text-sm font-bold text-white/80">
                      <span className="w-2 h-2 rounded-full bg-primary mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="w-full md:w-auto">
              <a href="#contact" className="inline-block bg-white text-black px-10 py-5 rounded-xl font-black text-lg hover:scale-105 transition-all shadow-xl whitespace-nowrap">
                {t.customPlan.cta}
              </a>
            </div>
          </div>
        </div>

        <div className={`text-center max-w-2xl mx-auto space-y-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-secondary text-sm font-bold tracking-wide italic">{t.note}</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
