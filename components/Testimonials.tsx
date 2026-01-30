
import React, { useState, useEffect, useRef } from 'react';
import { Translation } from '../types';

interface TestimonialsProps {
  t: Translation['testimonials'];
}

const Testimonials: React.FC<TestimonialsProps> = ({ t }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Industry tags mapping to give more depth to testimonials
  const industryTags = ['E-COMMERCE', 'AUTOMOTIVE', 'SaaS', 'SERVICES'];

  return (
    <section className="py-40 bg-black relative overflow-hidden" ref={sectionRef}>
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className={`text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-primary italic font-serif pr-4">{t.headlineParts[0]}</span> 
            {t.headlineParts[1]}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {t.items.map((item, i) => (
            <div 
              key={i} 
              className={`group relative p-10 md:p-12 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] transition-all duration-700 hover:border-primary/40 hover:-translate-y-3 hover:shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex flex-col
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}
                ${i % 2 !== 0 ? 'md:mt-12' : ''} 
              `}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Card Inner Glow border effect */}
              <div className="absolute inset-0 rounded-[2.5rem] p-[1px] bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

              {/* Industry Tag & Score */}
              <div className="flex justify-between items-center mb-10 relative z-10">
                <span className="text-[0.6rem] font-black tracking-[0.25em] text-primary bg-primary/10 px-4 py-1.5 rounded-full uppercase">
                  {industryTags[i]}
                </span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, star) => (
                    <div key={star} className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,0,69,0.8)]"></div>
                  ))}
                </div>
              </div>

              {/* Quote Mark */}
              <div className="absolute -top-6 -left-4 w-12 h-12 bg-black border border-white/10 rounded-2xl flex items-center justify-center text-primary text-4xl leading-none font-serif opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-2xl">
                “
              </div>

              <p className="relative z-10 text-xl md:text-2xl text-white/90 mb-12 leading-relaxed italic font-medium font-serif flex-grow">
                {item.quote}
              </p>
              
              <div className="relative z-10 flex items-center pt-10 border-t border-white/5 mt-auto">
                <div className="relative w-16 h-16 mr-6 flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                  {/* Photo border glow */}
                  <div className="absolute -inset-1 rounded-full bg-primary/20 animate-pulse"></div>
                  <div className="absolute inset-0 rounded-full bg-black z-0 border-2 border-white/10 overflow-hidden">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.name.replace(' ', '')}&backgroundColor=000000`} 
                      alt={item.name} 
                      className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                    />
                  </div>
                </div>
                <div>
                  <h4 className="font-black text-lg text-white group-hover:text-primary transition-colors tracking-tight">{item.name}</h4>
                  <p className="text-accent text-[0.65rem] font-bold uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">{item.position}</p>
                </div>

                {/* Verified Badge */}
                <div className="ml-auto opacity-30 group-hover:opacity-100 transition-opacity">
                    <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                </div>
              </div>

              {/* Dynamic Mouse-follow like Hover Light */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2.5rem] pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Call to action below testimonials */}
        <div className={`mt-24 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-secondary text-sm font-black uppercase tracking-[0.3em] mb-4">Are you ready for your own success story?</p>
            <div className="h-0.5 w-12 bg-primary mx-auto"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
