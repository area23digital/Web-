
import React, { useState, useEffect, useRef } from 'react';
import { Translation } from '../types';

interface ProblemProps {
  t: Translation['problem'];
}

const Problem: React.FC<ProblemProps> = ({ t }) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-black border-y border-white/5" ref={containerRef}>
      <div className="container mx-auto px-6">
        <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {t.headline}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {t.cards.map((card, idx) => (
            <div 
              key={idx} 
              className={`group relative overflow-hidden bg-white/[0.02] border border-white/10 p-10 rounded-2xl transition-all duration-500 hover:border-primary/40 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(255,0,69,0.2)] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              {/* Radial Glow on Hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-primary/10 rounded-full group-hover:w-[400px] group-hover:h-[400px] transition-all duration-700 blur-[60px] pointer-events-none"></div>

              <div className="relative z-10 w-14 h-14 mb-6 flex items-center justify-center bg-white/5 rounded-xl text-secondary group-hover:text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                {idx === 0 && (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                )}
                {idx === 1 && (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                )}
                {idx === 2 && (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.876c1.27 0 2.09-1.383 1.453-2.486L14.053 4.457c-.637-1.103-2.227-1.103-2.864 0L4.609 14.514c-.637 1.103.183 2.486 1.453 2.486z" /></svg>
                )}
              </div>
              <h3 className="relative z-10 text-xl font-bold mb-4 group-hover:text-white transition-colors">{card.title}</h3>
              <p className="relative z-10 text-accent leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>

        <p className={`text-center text-primary italic font-serif text-xl md:text-2xl transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {t.transition}
        </p>
      </div>
    </section>
  );
};

export default Problem;
