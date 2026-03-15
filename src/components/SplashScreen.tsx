import { useState, useEffect, useRef, useMemo } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [stage, setStage] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight });
    
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    
    const timers = [
      setTimeout(() => setStage(1), 200),
      setTimeout(() => setStage(2), 600),
      setTimeout(() => setStage(3), 1000),
      setTimeout(() => setStage(4), 1400),
      setTimeout(() => onComplete(), 3000),
    ];
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, [onComplete]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const cols = Math.max(1, Math.ceil(dimensions.width / 60));
  const rows = Math.max(1, Math.ceil(dimensions.height / 60));
  
  const dots = useMemo(() => 
    Array.from({ length: cols * rows }, (_, i) => ({
      id: i,
      x: (i % cols) * (100 / cols) + (50 / cols),
      y: Math.floor(i / cols) * (100 / rows) + (50 / rows),
      delay: Math.random() * 0.5,
      size: 0.5 + Math.random() * 1.5,
    })),
    [cols, rows]
  );

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Layer 0: Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Layer 1: Background grid dots - fullscreen */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        {/* Back layer - larger, dimmer */}
        <div 
          className="absolute"
          style={{
            width: `${dimensions.width * 1.5}px`,
            height: `${dimensions.height * 1.5}px`,
            transform: `perspective(2000px) rotateX(70deg) translateZ(-200px) translate(${-mousePos.x * 60}px, ${-mousePos.y * 60}px)`,
            transition: 'transform 0.5s ease-out',
          }}
        >
          {dots.filter((_, i) => i % 2 === 0).map((dot) => (
            <div
              key={`back-${dot.id}`}
              className="absolute rounded-full bg-chartreuse/10"
              style={{
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                width: `${dot.size * 1.5}px`,
                height: `${dot.size * 1.5}px`,
                transform: 'translate(-50%, -50%)',
                opacity: stage >= 1 ? Math.min(1, (stage - 1) * 0.3 + dot.delay * 0.15) : 0,
                transition: `opacity 0.6s ease-out ${dot.delay}s`,
              }}
            />
          ))}
        </div>
        
        {/* Front layer */}
        <div 
          className="relative"
          style={{
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            transform: `perspective(2000px) rotateX(70deg) translateZ(-100px) translate(${-mousePos.x * 30}px, ${-mousePos.y * 30}px)`,
            transition: 'transform 0.4s ease-out',
          }}
        >
          {dots.map((dot) => (
            <div
              key={dot.id}
              className="absolute rounded-full bg-chartreuse/30"
              style={{
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                transform: 'translate(-50%, -50%)',
                opacity: stage >= 1 ? Math.min(1, (stage - 1) * 0.4 + dot.delay * 0.2) : 0,
                transition: `opacity 0.6s ease-out ${dot.delay}s`,
                boxShadow: stage >= 3 ? `0 0 ${dot.size * 3}px rgba(212, 255, 0, ${0.2 + Math.random() * 0.3})` : 'none',
              }}
            />
          ))}
        </div>
      </div>

      {/* Layer 2: Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Diamond 1 */}
        <div 
          className="absolute w-16 h-16 border border-chartreuse/10"
          style={{
            top: '15%',
            left: '20%',
            transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px) rotate(45deg)`,
            transition: 'transform 0.4s ease-out',
            opacity: stage >= 2 ? 1 : 0,
          }}
        />
        {/* Diamond 2 */}
        <div 
          className="absolute w-24 h-24 border border-chartreuse/5"
          style={{
            bottom: '20%',
            right: '15%',
            transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px) rotate(30deg)`,
            transition: 'transform 0.5s ease-out',
            opacity: stage >= 2 ? 1 : 0,
          }}
        />
        {/* Corner bracket 1 */}
        <div 
          className="absolute w-20 h-20 border-l-2 border-t-2 border-chartreuse/20"
          style={{
            top: '10%',
            right: '10%',
            transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
            transition: 'transform 0.35s ease-out',
            opacity: stage >= 2 ? 1 : 0,
          }}
        />
        {/* Corner bracket 2 */}
        <div 
          className="absolute w-20 h-20 border-b-2 border-r-2 border-chartreuse/20"
          style={{
            bottom: '10%',
            left: '10%',
            transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
            transition: 'transform 0.35s ease-out',
            opacity: stage >= 2 ? 1 : 0,
          }}
        />
      </div>

      {/* Layer 3: Central logo reveal */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo mark */}
        <div 
          className="relative flex items-center justify-center"
          style={{
            opacity: stage >= 3 ? 1 : 0,
            transform: stage >= 3 ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Outer ring */}
          <div className="absolute w-24 h-24 rounded-full border border-chartreuse/30 animate-[spin_8s_linear_infinite]" 
            style={{ borderTopColor: 'transparent', borderRightColor: 'transparent' }} 
          />
          {/* Inner ring */}
          <div className="absolute w-16 h-16 rounded-full border border-chartreuse/50 animate-[spin_5s_linear_infinite_reverse]"
            style={{ borderBottomColor: 'transparent', borderLeftColor: 'transparent' }}
          />
          {/* Core */}
          <div className="w-8 h-8 bg-chartreuse rounded-sm shadow-[0_0_30px_rgba(212,255,0,0.6)]" />
        </div>

        {/* Text */}
        <div 
          className="mt-8 overflow-hidden"
          style={{
            opacity: stage >= 3 ? 1 : 0,
            transform: stage >= 3 ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >
          <h1 className="text-3xl font-light tracking-[0.3em] text-white uppercase">
            Studio<span className="text-chartreuse">.</span>Prompt
          </h1>
        </div>

        {/* Tagline */}
        <div 
          className="mt-3 overflow-hidden"
          style={{
            opacity: stage >= 4 ? 1 : 0,
            transform: stage >= 4 ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
          }}
        >
          <p className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase">
            AI-Powered Design Architecture
          </p>
        </div>
      </div>

      {/* Layer 4: Scanning line effect */}
      {stage >= 1 && stage < 4 && (
        <div 
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          <div 
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-chartreuse/40 to-transparent"
            style={{
              top: `${20 + Math.random() * 60}%`,
              opacity: 0.5,
              animation: 'scan 1.5s ease-in-out infinite',
            }}
          />
        </div>
      )}

      {/* Bottom info */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6"
        style={{
          opacity: stage >= 4 ? 1 : 0,
          transition: 'opacity 0.5s ease-out 0.5s',
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-chartreuse animate-pulse" />
          <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-wider">v4.0.2</span>
        </div>
        <div className="w-px h-3 bg-zinc-800" />
        <div className="font-mono text-[9px] text-zinc-600 uppercase tracking-wider">
          Initializing
          <span className="inline-flex ml-1">
            <span className="animate-[ellipsis_1.5s_infinite]">...</span>
          </span>
        </div>
      </div>

      {/* CSS animation keyframes */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes scan {
          0%, 100% { opacity: 0; transform: translateY(-20px); }
          50% { opacity: 0.8; transform: translateY(0); }
        }
        @keyframes ellipsis {
          0% { content: ''; }
          25% { content: '.'; }
          50% { content: '..'; }
          75% { content: '...'; }
        }
      `}</style>
    </div>
  );
};
