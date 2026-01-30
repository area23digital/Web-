
import React, { useState, useEffect, useRef } from 'react';
import { Translation } from '../types';

interface ApproachProps {
  t: Translation['approach'];
}

const Approach: React.FC<ApproachProps> = ({ t }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeNode, setActiveNode] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Icons for the nodes (Strategy, Paid Media, Automation, Sales)
  const nodeIcons = [
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>,
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ];

  return (
    <section className="py-32 bg-black relative overflow-hidden" id="how-we-work" ref={sectionRef}>
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* LEFT: The "Growth Engine" Visual Diagram */}
          <div className={`relative flex-1 w-full max-w-[600px] aspect-square transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            
            {/* Engine Container */}
            <div className="absolute inset-0 rounded-[3rem] border border-white/5 bg-white/[0.02] overflow-hidden">
              {/* Technical Grid Background */}
              <div className="absolute inset-0 opacity-10" style={{ 
                backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}></div>
              <div className="absolute inset-0 border-[40px] border-black/20 pointer-events-none"></div>
              
              {/* SVG Overlay for Connections and Data Flow */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 600">
                {/* Central Ring */}
                <circle cx="300" cy="300" r="140" className="stroke-white/10 fill-none" strokeWidth="2" />
                
                {/* Active Segment Highlight (rotates based on activeNode) */}
                <path 
                  d="M 300 160 A 140 140 0 0 1 440 300" 
                  className="stroke-primary fill-none transition-all duration-500"
                  strokeWidth="4"
                  strokeDasharray="220"
                  strokeDashoffset={0}
                  style={{
                    transformOrigin: '300px 300px',
                    transform: `rotate(${activeNode * 90 - 90}deg)`
                  }}
                />

                {/* Animated Data Particles */}
                <circle r="4" fill="#ff0045">
                   <animateMotion dur="4s" repeatCount="indefinite" path="M 300 160 A 140 140 0 1 1 299.9 160 Z" />
                </circle>
                <circle r="3" fill="white">
                   <animateMotion dur="4s" begin="2s" repeatCount="indefinite" path="M 300 160 A 140 140 0 1 1 299.9 160 Z" />
                </circle>

                {/* Crosslines to Center */}
                <line x1="300" y1="160" x2="300" y2="250" className="stroke-white/10" strokeDasharray="4 4" />
                <line x1="440" y1="300" x2="350" y2="300" className="stroke-white/10" strokeDasharray="4 4" />
                <line x1="300" y1="440" x2="300" y2="350" className="stroke-white/10" strokeDasharray="4 4" />
                <line x1="160" y1="300" x2="250" y2="300" className="stroke-white/10" strokeDasharray="4 4" />
              </svg>

              {/* Central Core */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/10 bg-black/60 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.8)] z-10">
                <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
                    <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_#ff0045]"></div>
                    </div>
                    <span className="absolute mt-12 text-[0.5rem] font-black uppercase tracking-widest text-primary/80 left-1/2 -translate-x-1/2 whitespace-nowrap">Growth Core</span>
                </div>
              </div>

              {/* Orbital Nodes */}
              {t.steps.map((step, idx) => {
                const angles = [270, 0, 90, 180]; // Top, Right, Bottom, Left
                const radius = 140; // Match the SVG circle radius
                const angleRad = (angles[idx] * Math.PI) / 180;
                const x = 300 + Math.cos(angleRad) * radius;
                const y = 300 + Math.sin(angleRad) * radius;

                return (
                  <div 
                    key={idx}
                    onMouseEnter={() => setActiveNode(idx)}
                    className="absolute transition-all duration-500 cursor-pointer group z-20"
                    style={{ 
                      transform: `translate(-50%, -50%)`,
                      left: `${(x / 600) * 100}%`,
                      top: `${(y / 600) * 100}%`,
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-500 border relative
                        ${activeNode === idx 
                          ? 'bg-black border-primary shadow-[0_0_30px_rgba(255,0,69,0.4)] scale-110' 
                          : 'bg-black border-white/20 group-hover:border-primary/50'}
                      `}>
                        <div className={`transition-colors duration-500 ${activeNode === idx ? 'text-primary' : 'text-accent'}`}>
                          {nodeIcons[idx]}
                        </div>
                        {/* Ping effect for active node */}
                         {activeNode === idx && (
                            <div className="absolute inset-0 rounded-full border border-primary opacity-50 animate-ping"></div>
                         )}
                      </div>
                      
                      {/* Label below node */}
                      <div className={`mt-3 px-3 py-1 rounded bg-black/80 backdrop-blur text-[0.6rem] font-black tracking-[0.15em] uppercase transition-all duration-500 border border-transparent
                        ${activeNode === idx ? 'text-white border-primary/30 translate-y-1' : 'text-secondary'}
                      `}>
                        {step.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Content Section */}
          <div className={`flex-1 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Top Badges (Chips) */}
            <div className="flex flex-wrap gap-3 mb-8">
              {t.badges.map((badge, i) => (
                <span key={i} className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary text-white text-[0.6rem] font-black uppercase tracking-[0.15em] shadow-[0_0_15px_rgba(255,0,69,0.2)]">
                  {badge}
                </span>
              ))}
            </div>

            {/* Headline */}
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight">
              {t.headline}
            </h2>

            {/* Subheadline */}
            <p className="text-accent text-lg leading-relaxed mb-10 opacity-80 border-l-4 border-primary pl-6">
              {t.subheadline}
            </p>

            {/* Action Button */}
            <a href="#contact" className="group relative inline-flex items-center gap-3 text-primary font-black uppercase tracking-widest text-sm hover:text-white transition-colors">
              <span className="relative z-10">{t.cta}</span>
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary group-hover:w-0 transition-all duration-300"></div>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
