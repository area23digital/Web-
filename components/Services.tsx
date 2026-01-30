
import React, { useState, useEffect, useRef } from 'react';
import { Translation } from '../types';

interface ServicesProps {
  t: Translation['services'];
}

const PlatformMockup = ({ type }: { type: number }) => {
  return (
    <div className="relative w-full h-56 mb-10 rounded-xl bg-[#0a0a0a] border border-white/10 overflow-hidden group-hover:border-primary/30 transition-all duration-500 shadow-inner shadow-black/50">
      
      {/* Glass Reflection */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none z-20"></div>

      {/* --- MOCKUP 1: META ADS DASHBOARD --- */}
      {type === 0 && (
        <div className="absolute inset-0 p-4 flex flex-col gap-3">
          {/* Header */}
          <div className="flex justify-between items-center mb-1">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-20 h-3 rounded-sm bg-white/10"></div>
            </div>
            <div className="px-2 py-0.5 rounded bg-primary/20 border border-primary/30 text-[0.5rem] font-bold text-primary">ROAS 4.2x</div>
          </div>
          
          {/* Graph Area */}
          <div className="relative h-16 w-full border-b border-white/5 mb-1">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff0045" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#ff0045" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0,50 C20,40 40,55 60,30 C80,10 100,25 120,15 C140,5 160,20 180,10 L180,64 L0,64 Z" fill="url(#chartGradient)" />
              <path d="M0,50 C20,40 40,55 60,30 C80,10 100,25 120,15 C140,5 160,20 180,10" fill="none" stroke="#ff0045" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {/* Hover Tooltip Simulation */}
            <div className="absolute top-2 right-1/4 flex flex-col items-center animate-pulse">
              <div className="w-1.5 h-1.5 bg-white rounded-full mb-1 shadow-[0_0_10px_white]"></div>
              <div className="h-full w-px bg-white/20"></div>
            </div>
          </div>

          {/* Campaign Rows */}
          <div className="flex flex-col gap-2">
             {[1, 2, 3].map((i) => (
               <div key={i} className="flex items-center justify-between p-2 rounded bg-white/[0.03] border border-white/5">
                 <div className="flex items-center gap-2">
                   <div className="w-6 h-3 rounded-sm bg-blue-500/20"></div> {/* Toggle */}
                   <div className="w-16 h-2 rounded-sm bg-white/10"></div>
                 </div>
                 <div className="flex gap-2">
                    <div className="w-8 h-2 rounded-sm bg-white/5"></div>
                    <div className="w-8 h-2 rounded-sm bg-primary/20"></div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      )}

      {/* --- MOCKUP 2: STRATEGY BLUEPRINT --- */}
      {type === 1 && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#050505]">
          <div className="relative w-full h-full">
            {/* Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            
            <svg className="absolute inset-0 w-full h-full">
              {/* Connecting Lines */}
              <g className="stroke-white/10" strokeWidth="1">
                <path d="M 100 30 L 100 60" /> {/* Top to Center */}
                <path d="M 100 90 L 100 120" /> {/* Center to Bottom */}
                <path d="M 100 75 L 50 75 L 50 90" /> {/* Center to Left */}
                <path d="M 100 75 L 150 75 L 150 90" /> {/* Center to Right */}
              </g>
              
              {/* Animated Data Packets */}
              <circle r="2" fill="#ff0045">
                 <animateMotion dur="2s" repeatCount="indefinite" path="M 100 30 L 100 60" />
              </circle>
              <circle r="2" fill="#ff0045">
                 <animateMotion dur="2s" begin="0.5s" repeatCount="indefinite" path="M 100 75 L 50 75 L 50 90" />
              </circle>
            </svg>

            {/* Nodes */}
            <div className="absolute top-[30px] left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-white/5 border border-white/20 rounded text-[0.4rem] text-white">Source</div>
            
            <div className="absolute top-[75px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary/10 border border-primary text-primary flex items-center justify-center shadow-[0_0_15px_rgba(255,0,69,0.3)] z-10">
               <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
            </div>

            <div className="absolute top-[120px] left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-1 bg-green-500/10 border border-green-500/30 text-green-500 rounded text-[0.4rem]">Sale</div>
            <div className="absolute top-[90px] left-[50px] -translate-x-1/2 px-2 py-1 bg-white/5 border border-white/10 rounded text-[0.4rem] text-accent">Nurture</div>
            <div className="absolute top-[90px] left-[150px] -translate-x-1/2 px-2 py-1 bg-white/5 border border-white/10 rounded text-[0.4rem] text-accent">Retarget</div>
          </div>
        </div>
      )}

      {/* --- MOCKUP 3: AUTOMATION WORKFLOW (GHL Style) --- */}
      {type === 2 && (
        <div className="absolute inset-0 p-6 flex flex-col items-center gap-3 overflow-hidden">
          {/* Card 1: Trigger */}
          <div className="relative w-48 p-3 rounded-lg bg-[#1a1a1a] border border-orange-500/30 flex items-center gap-3 shadow-lg z-10 group-hover:scale-105 transition-transform">
             <div className="w-6 h-6 rounded bg-orange-500/20 flex items-center justify-center text-[0.6rem] text-orange-500 font-bold">⚡</div>
             <div>
               <div className="text-[0.5rem] text-orange-500 uppercase font-bold tracking-wider">TRIGGER</div>
               <div className="text-[0.6rem] text-white font-medium">New Lead Form</div>
             </div>
          </div>

          {/* Connection Line */}
          <div className="h-4 w-0.5 bg-white/10 relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-white/50 rounded-full animate-[ping_1.5s_infinite]"></div>
          </div>

          {/* Card 2: Action */}
          <div className="relative w-48 p-3 rounded-lg bg-[#1a1a1a] border border-blue-500/30 flex items-center gap-3 shadow-lg z-10 group-hover:scale-105 transition-transform delay-75">
             <div className="w-6 h-6 rounded bg-blue-500/20 flex items-center justify-center text-[0.6rem] text-blue-500 font-bold">✉️</div>
             <div>
               <div className="text-[0.5rem] text-blue-500 uppercase font-bold tracking-wider">ACTION</div>
               <div className="text-[0.6rem] text-white font-medium">Send SMS & Email</div>
             </div>
          </div>

          {/* Connection Line */}
          <div className="h-4 w-0.5 bg-white/10"></div>

          {/* Card 3: Wait */}
          <div className="relative w-48 p-3 rounded-lg bg-[#1a1a1a] border border-white/10 flex items-center gap-3 shadow-lg opacity-60 z-10">
             <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-[0.6rem] text-white font-bold">⏱</div>
             <div>
               <div className="text-[0.5rem] text-white/50 uppercase font-bold tracking-wider">WAIT</div>
               <div className="text-[0.6rem] text-white font-medium">2 Days</div>
             </div>
          </div>
        </div>
      )}

      {/* --- MOCKUP 4: WEB / CRO HEATMAP --- */}
      {type === 3 && (
        <div className="absolute inset-0 bg-[#0f0f0f] flex flex-col">
          {/* Browser Bar */}
          <div className="h-6 w-full bg-[#1a1a1a] border-b border-white/5 flex items-center px-3 gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-green-500/20"></div>
            <div className="ml-4 h-3 w-1/2 bg-black/50 rounded-full"></div>
          </div>

          {/* Website Mockup */}
          <div className="relative flex-grow p-4 flex flex-col items-center gap-3">
             {/* Heatmap Overlay */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(255,0,69,0.25),transparent_60%)] pointer-events-none z-20 mix-blend-screen"></div>
             
             {/* Nav */}
             <div className="w-full flex justify-between items-center mb-2">
                <div className="w-6 h-2 bg-white/20 rounded"></div>
                <div className="flex gap-1">
                   <div className="w-8 h-2 bg-white/5 rounded"></div>
                   <div className="w-8 h-2 bg-white/5 rounded"></div>
                </div>
             </div>

             {/* Hero */}
             <div className="w-full h-24 rounded bg-white/5 border border-white/5 flex flex-col items-center justify-center gap-2">
                <div className="w-3/4 h-2 bg-white/20 rounded"></div>
                <div className="w-1/2 h-2 bg-white/10 rounded"></div>
                
                {/* CTA Button (Heatmap Hotspot) */}
                <div className="mt-1 px-4 py-1.5 bg-primary rounded shadow-[0_0_15px_rgba(255,0,69,0.5)] scale-100 group-hover:scale-110 transition-transform duration-500">
                   <div className="w-10 h-1 bg-white rounded-full"></div>
                </div>
             </div>
             
             {/* Conversion Notification */}
             <div className="absolute bottom-4 right-4 bg-white text-black px-3 py-2 rounded shadow-lg flex items-center gap-2 animate-[shake_4s_infinite]">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="flex flex-col">
                   <div className="h-1 w-12 bg-black/20 rounded mb-0.5"></div>
                   <div className="h-1 w-8 bg-black/10 rounded"></div>
                </div>
             </div>
          </div>
        </div>
      )}

    </div>
  );
};

const Services: React.FC<ServicesProps> = ({ t }) => {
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
    <section className="py-32 bg-black" id="services" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className={`text-4xl md:text-6xl font-black mb-6 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {t.headlineParts[0]} <span className="text-primary italic font-serif">{t.headlineParts[1]}</span>
          </h2>
          <p className={`text-accent text-lg md:text-xl max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>{t.subheadline}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-20">
          {t.cards.map((service, i) => (
            <div 
              key={i} 
              className={`group relative overflow-hidden bg-white/[0.02] border border-white/10 p-10 md:p-12 rounded-[2.5rem] transition-all duration-500 hover:border-primary/20 hover:-translate-y-3 hover:shadow-[0_40px_80px_rgba(0,0,0,0.6)] flex flex-col h-full ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Internal Soft Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              {/* Header: Icon & Title */}
              <div className="relative z-10 flex items-center justify-between mb-8">
                <div className="flex flex-col">
                    <span className="text-[0.6rem] font-black tracking-[0.3em] text-primary uppercase mb-2">System Component 0{i+1}</span>
                    <h3 className="text-2xl md:text-3xl font-black tracking-tight">{service.title}</h3>
                </div>
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-700 shadow-xl border border-white/10
                    ${i === 0 ? 'bg-primary/10 text-primary' : 
                      i === 1 ? 'bg-purple-500/10 text-purple-400' : 
                      i === 2 ? 'bg-blue-500/10 text-blue-400' : 
                      'bg-orange-500/10 text-orange-400'}
                  `}>
                  {i === 0 && <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                  {i === 1 && <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
                  {i === 2 && <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                  {i === 3 && <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                </div>
              </div>

              {/* PLATFORM MOCKUP INTEGRATION */}
              <div className="relative z-10">
                <PlatformMockup type={i} />
              </div>
              
              <p className="relative z-10 text-accent mb-10 leading-relaxed text-lg flex-grow opacity-80">{service.description}</p>
              
              <div className="relative z-10 bg-white/5 p-6 rounded-[1.5rem] border border-white/5 transition-all duration-300 group-hover:bg-primary/5 group-hover:border-primary/20">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-[0.65rem] uppercase tracking-[0.25em] text-secondary font-black block">SYSTEM ADVANTAGE</span>
                </div>
                <span className="text-white font-bold group-hover:text-primary transition-colors">{service.benefit}</span>
              </div>
              
            </div>
          ))}
        </div>

        <p className={`text-center text-secondary italic text-lg transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>{t.note}</p>
      </div>
    </section>
  );
};

export default Services;
