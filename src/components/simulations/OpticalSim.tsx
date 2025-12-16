import React, { useState, useRef, useEffect } from 'react';
import { Sun } from 'lucide-react';

const OpticalSim: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 100, y: 100 });
  const center = { x: 400, y: 300 }; // Mirror center
  const mirrorWidth = 200;

  useEffect(() => {
    // Initial center position if container available
    if (containerRef.current) {
      setMousePos({
        x: containerRef.current.clientWidth * 0.2,
        y: containerRef.current.clientHeight * 0.2,
      });
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Calculate Reflection
  const dx = center.x - mousePos.x;
  const dy = center.y - mousePos.y;

  // Reflection over horizontal mirror at y = center.y
  const targetX = center.x + dx;
  const targetY = center.y - dy;

  // Extended Ray
  const extensionMultiplier = 1000;
  const rayEndX = center.x + dx * extensionMultiplier;
  const rayEndY = center.y + dy * extensionMultiplier;

  // Only reflect if source is above mirror (y < center)
  const isReflecting = mousePos.y < center.y;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-full flex flex-col items-center justify-center bg-slate-900 overflow-hidden cursor-crosshair"
    >
      {/* Helper Text */}
      <div className="absolute top-10 bg-white/10 backdrop-blur text-white px-6 py-3 rounded-full shadow-lg z-10 border border-white/20 select-none pointer-events-none">
        <p className="font-medium">Optics: Move your mouse to change the angle of light</p>
      </div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="beamGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="10%" stopColor="rgba(255, 255, 255, 0.8)" />
            <stop offset="90%" stopColor="rgba(255, 255, 255, 0.8)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </linearGradient>
        </defs>

        {/* Mirror */}
        <rect
          x={center.x - mirrorWidth / 2}
          y={center.y}
          width={mirrorWidth}
          height="10"
          fill="#94a3b8"
          stroke="#cbd5e1"
          strokeWidth="2"
          rx="2"
        />

        {/* Normal Line (Dashed) */}
        <line
          x1={center.x}
          y1={center.y - 150}
          x2={center.x}
          y2={center.y}
          stroke="#475569"
          strokeWidth="1"
          strokeDasharray="5,5"
        />

        {/* Incident Ray */}
        <line
          x1={mousePos.x}
          y1={mousePos.y}
          x2={center.x}
          y2={center.y}
          stroke="#fbbf24"
          strokeWidth="4"
          filter="url(#glow)"
          opacity="0.8"
        />

        {/* Reflected Ray */}
        {isReflecting ? (
          <line
            x1={center.x}
            y1={center.y}
            x2={rayEndX}
            y2={rayEndY}
            stroke="#fbbf24"
            strokeWidth="4"
            filter="url(#glow)"
            opacity="0.6"
          />
        ) : (
          // No reflection if below mirror
          <text x="50%" y="80%" textAnchor="middle" fill="white" className="opacity-50">
            Light source blocked
          </text>
        )}

        {/* Angle Arcs (Optional polish) */}
        {isReflecting && (
          <>
            <path
              d={`M ${center.x} ${center.y - 30} Q ${center.x - 20 * Math.sign(dx)} ${center.y - 30} ${
                center.x - 30 * Math.cos(Math.atan2(dy, dx))
              } ${center.y - 30 * Math.sin(Math.atan2(dy, dx))}`}
              fill="none"
              stroke="white"
              opacity="0.3"
            />
          </>
        )}
      </svg>

      {/* Light Source Icon */}
      <div
        className="absolute p-2 bg-amber-500 rounded-full shadow-[0_0_20px_#f59e0b] pointer-events-none transition-transform duration-75"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <Sun className="text-white animate-spin-slow" size={24} />
      </div>
    </div>
  );
};

export default OpticalSim;

