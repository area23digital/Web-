
import React, { useMemo } from 'react';

const PARTICLE_COUNT = 15;

const BackgroundEffects: React.FC = () => {
  const particles = useMemo(() =>
    [...Array(PARTICLE_COUNT)].map(() => ({
      size: Math.random() * 2 + 1,
      top: Math.random() * 100,
      left: Math.random() * 100,
      opacity: Math.random() * 0.5,
      duration: Math.random() * 20 + 20,
      delay: -Math.random() * 20,
      driftX: Math.random() * 100 - 50,
      driftY: Math.random() * 100 - 50,
    })),
    []
  );

  return (
    <>
      {/* Structural Grid Layer */}
      <div className="bg-grid"></div>

      <div className="bg-mesh">
        {/* Slow drifting color blobs */}
        <div 
          className="mesh-blob bg-primary w-[900px] h-[900px] -top-[300px] -left-[200px]" 
          style={{ animationDuration: '45s', opacity: '0.08' }}
        ></div>
        <div 
          className="mesh-blob bg-primary w-[700px] h-[700px] bottom-[5%] -right-[150px]" 
          style={{ animationDuration: '50s', animationDelay: '-10s', opacity: '0.07' }}
        ></div>
        
        <div 
          className="mesh-blob bg-secondary w-[800px] h-[800px] top-[30%] left-[10%]" 
          style={{ animationDuration: '60s', animationDelay: '-20s', opacity: '0.03' }}
        ></div>

        {/* Cinematic Vertical Beam Drift */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02]">
          <div 
            className="absolute w-full h-[600px] bg-gradient-to-b from-transparent via-white to-transparent -translate-y-full"
            style={{ 
              animation: 'beamSweep 25s infinite linear',
              mixBlendMode: 'screen'
            }}
          ></div>
        </div>

        {/* Floating particles (very subtle dots) — stable across re-renders */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                top: `${p.top}%`,
                left: `${p.left}%`,
                opacity: p.opacity,
                animation: `particleDrift ${p.duration}s infinite linear alternate`,
                animationDelay: `${p.delay}s`,
                ['--drift-x']: `${p.driftX}px`,
                ['--drift-y']: `${p.driftY}px`,
              } as React.CSSProperties}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes beamSweep {
          0% { transform: translateY(-100%) skewY(-5deg); }
          100% { transform: translateY(200%) skewY(-5deg); }
        }
        @keyframes particleDrift {
          0% { transform: translate(0, 0); }
          100% { transform: translate(var(--drift-x, 0), var(--drift-y, 0)); }
        }
      `}</style>
    </>
  );
};

export default BackgroundEffects;
