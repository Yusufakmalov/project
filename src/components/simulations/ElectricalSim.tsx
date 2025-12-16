import React, { useState, useEffect, useRef } from 'react';
import { Zap } from 'lucide-react';

const ElectricalSim: React.FC = () => {
  const [charge, setCharge] = useState(0);
  const [discharging, setDischarging] = useState(false);
  const lightningPathRef = useRef<string>('');

  const MAX_CHARGE = 100;

  const buildCharge = () => {
    if (discharging) return;
    setCharge((prev) => Math.min(prev + 15, MAX_CHARGE));
  };

  const generateLightning = (x1: number, y1: number, x2: number, y2: number) => {
    let path = `M ${x1} ${y1}`;
    const segments = 10;
    const dx = (x2 - x1) / segments;
    const dy = (y2 - y1) / segments;

    for (let i = 1; i < segments; i++) {
      const x = x1 + dx * i + (Math.random() - 0.5) * 50;
      const y = y1 + dy * i + (Math.random() - 0.5) * 50;
      path += ` L ${x} ${y}`;
    }
    path += ` L ${x2} ${y2}`;
    return path;
  };

  // Discharge Loop
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (discharging) {
      interval = setInterval(() => {
        setCharge((prev) => {
          if (prev <= 0) {
            setDischarging(false);
            return 0;
          }
          return prev - 5;
        });
        lightningPathRef.current = generateLightning(200, 300, 800, 300);
      }, 50);
    } else if (charge >= MAX_CHARGE) {
      // Auto trigger discharge at max
      setDischarging(true);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [discharging, charge]);

  // Visualize electron flow (dots)
  const electrons = Array.from({ length: 8 }).map((_, i) => (
    <div
      key={i}
      className="absolute w-2 h-2 bg-yellow-300 rounded-full shadow-[0_0_8px_rgba(253,224,71,0.8)]"
      style={{
        top: '50%',
        left: '50%',
        transform: `translate(-50%, -50%)`,
        animation: `electronOrbit 2s linear infinite`,
        animationDelay: `${i * 0.25}s`,
        opacity: charge / MAX_CHARGE,
      }}
    />
  ));

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-900 overflow-hidden select-none">
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Helper Text */}
      <div className="absolute top-10 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg z-10 border border-slate-700">
        <p className="font-medium">Electrical Charge: Tap the generator to build static charge!</p>
      </div>

      <div className="relative w-full max-w-4xl h-[400px] flex items-center justify-between px-20">
        {/* Left Node (Generator) */}
        <div
          onClick={buildCharge}
          className={`relative w-32 h-32 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200
                ${
                  discharging
                    ? 'shadow-[0_0_50px_#fbbf24]'
                    : 'hover:scale-105 active:scale-95 shadow-[0_0_20px_#4f46e5]'
                }
            `}
          style={{
            background: `linear-gradient(135deg, #312e81, #4338ca)`,
          }}
        >
          <Zap
            className={`text-white transition-all ${discharging ? 'opacity-100 scale-125' : 'opacity-50'}`}
            size={40}
          />
          {/* Charge Level Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
            <circle cx="64" cy="64" r="60" stroke="white" strokeWidth="4" fill="none" className="opacity-10" />
            <circle
              cx="64"
              cy="64"
              r="60"
              stroke={discharging ? '#fbbf24' : '#6366f1'}
              strokeWidth="4"
              fill="none"
              strokeDasharray={377}
              strokeDashoffset={377 - (377 * charge) / MAX_CHARGE}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          {electrons}
        </div>

        {/* Discharge Arc (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
          {discharging && (
            <>
              <path
                d={generateLightning(160, 200, 730, 200)}
                stroke="#fbbf24"
                strokeWidth="4"
                fill="none"
                className="drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]"
              />
              <path d={generateLightning(160, 200, 730, 200)} stroke="white" strokeWidth="2" fill="none" />
            </>
          )}
        </svg>

        {/* Right Node (Ground) */}
        <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center shadow-inner relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          <div className="w-4 h-4 bg-slate-500 rounded-full animate-pulse" />
        </div>
      </div>

      <div className="absolute bottom-20 text-slate-400 font-mono text-sm">CHARGE LEVEL: {Math.round(charge)}%</div>
    </div>
  );
};

export default ElectricalSim;

