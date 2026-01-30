
import React, { useState, useEffect, useRef } from 'react';
import { Translation } from '../types';

interface HeroProps {
  t: Translation['hero'];
}

const Hero: React.FC<HeroProps> = ({ t }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(0);

  // Professional avatars for the "Trusted By" section
  const avatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64&q=80"
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-[100dvh] md:min-h-[110vh] flex flex-col items-center overflow-hidden bg-[#020202]"
    >
      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 1. Ambient Glows (Static) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[50vw] h-[50vw] bg-primary/10 blur-[150px] rounded-full mix-blend-screen opacity-40 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[40vw] h-[40vw] bg-blue-600/10 blur-[150px] rounded-full mix-blend-screen opacity-30"></div>
      </div>

      {/* 2. 3D Perspective Grid Floor */}
      <div 
        className="absolute inset-0 pointer-events-none perspective-[1000px]"
        style={{
          opacity: 0.4,
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 40%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 40%)'
        }}
      >
        <div 
          className="absolute inset-0 w-[200%] h-[200%] -left-[50%]"
          style={{
            transform: 'rotateX(60deg) translateY(-100px) translateZ(-200px)',
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            animation: 'gridMove 20s linear infinite',
          }}
        ></div>
      </div>

      {/* 3. Mouse Spotlight Effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(1000px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 0, 69, 0.08), transparent 40%)`
        }}
      ></div>

      {/* --- CONTENT LAYER --- */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center flex-grow pt-32 pb-16">
        
        {/* Animated Badge */}
        <div className="mb-10 animate-fadeSlideDown" style={{ animationDelay: '0s' }}>
          <div className="relative group cursor-default">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-primary rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative px-6 py-2 bg-black rounded-full border border-white/10 flex items-center gap-2 transition-all group-hover:bg-white/5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/90">
                System v2.5 Active
              </span>
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-center max-w-6xl mx-auto mb-8 relative">
          <div className="text-5xl md:text-8xl font-bold tracking-tight leading-[1.1] md:leading-[1.1] flex flex-col items-center">
            {/* Part 1 */}
            <span 
              className="block bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 animate-reveal"
              style={{ transform: `translateY(${scrolled * -0.2}px)`, animationDelay: '0.1s' }}
            >
              {t.headlineParts[0]}
            </span>
            
            {/* Part 2 (Italic Accent) */}
            <span 
              className="block font-serif italic text-white/90 mix-blend-overlay animate-reveal"
              style={{ textShadow: '0 0 30px rgba(255,255,255,0.3)', animationDelay: '0.2s' }}
            >
              {t.headlineParts[1]}
            </span>
            
            {/* Part 3 (Gradient) */}
            <span className="block animate-reveal" style={{ animationDelay: '0.3s' }}>
              <span 
                className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-pink-500 to-primary bg-300% animate-gradient"
              >
                {t.headlineParts[2]}
              </span>
            </span>
          </div>
        </h1>

        {/* Subheadline */}
        <p 
          className="text-lg md:text-2xl text-accent/80 text-center max-w-2xl mx-auto mb-12 leading-relaxed animate-fadeSlideUp"
          style={{ animationDelay: '0.4s' }}
        >
          {t.subheadline}
        </p>

        {/* CTAs */}
        <div 
          className="flex flex-col md:flex-row items-center gap-6 animate-fadeSlideUp"
          style={{ animationDelay: '0.5s' }}
        >
          <a 
            href="#contact" 
            className="group relative px-8 py-4 bg-white text-black rounded-lg font-bold text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-white to-primary opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
            <span className="relative z-10 flex items-center gap-2">
              {t.primaryCTA}
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </span>
          </a>

          <a 
            href="#how-we-work" 
            className="group px-8 py-4 rounded-lg font-bold text-lg text-white border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2 backdrop-blur-sm"
          >
            {t.secondaryCTA}
            <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-primary transition-colors"></span>
          </a>
        </div>
      </div>

      {/* --- FLOATING GLASS BAR (Bottom) --- */}
      {/* 
        Mobile: Relative positioning to participate in flex flow, preventing overlap.
        Desktop: Absolute positioning to float at bottom.
      */}
      <div 
        className="relative w-full max-w-[600px] mb-12 md:mb-0 md:absolute md:bottom-10 md:left-1/2 md:-translate-x-1/2 md:w-auto md:min-w-[600px] z-20 animate-fadeIn px-6 md:px-0"
        style={{ animationDelay: '0.8s' }}
      >
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12 shadow-2xl shadow-black/50">
          
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {avatars.map((src, i) => (
                 <div key={i} className="w-8 h-8 rounded-full border border-black bg-white/10 backdrop-blur-md flex items-center justify-center overflow-hidden">
                   <img 
                     src={src} 
                     alt={`Growth Partner ${i+1}`}
                     className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-300" 
                   />
                 </div>
              ))}
            </div>
            <div className="text-left">
              <div className="text-[0.6rem] text-secondary uppercase tracking-widest font-bold">Trusted By</div>
              <div className="text-xs text-white font-bold">50+ Growth Partners</div>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10"></div>

          <div className="flex items-center gap-3">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
             <span className="text-xs font-mono text-green-400">{t.trustBadge}</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
