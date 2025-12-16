import React, { useRef, useEffect, useState } from 'react';
import { Flame, Snowflake } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const ThermalSim: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [temperature, setTemperature] = useState(20); // 0 to 100
  const particlesRef = useRef<Particle[]>([]);
  const requestRef = useRef<number | null>(null);

  // Initialize particles
  useEffect(() => {
    const particles: Particle[] = [];
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * 800,
        y: Math.random() * 600,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: 3 + Math.random() * 3,
      });
    }
    particlesRef.current = particles;
  }, []);

  // Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize handling
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      // Speed multiplier based on temperature (0.2 to 5.0)
      const speedMultiplier = 0.2 + (temperature / 100) * 4.8;

      // Color interpolation: Blue (0) -> Red (100)
      const r = Math.min(255, Math.max(0, (temperature - 20) * 4));
      const b = Math.min(255, Math.max(0, 255 - temperature * 2.5));
      const color = `rgba(${r}, 100, ${b}, 0.8)`;

      ctx.fillStyle = '#F8FAFC'; // Background clear
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        // Move
        p.x += p.vx * speedMultiplier;
        p.y += p.vy * speedMultiplier;

        // Bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [temperature]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-50">
      {/* Helper Text */}
      <div className="absolute top-10 bg-white px-6 py-3 rounded-full shadow-lg z-10">
        <p className="text-slate-600 font-medium">Thermal Energy: Heat increases particle motion</p>
      </div>

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Controls */}
      <div className="absolute bottom-12 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl w-96 flex flex-col gap-4 border border-slate-100">
        <div className="flex justify-between items-center text-slate-600 font-semibold mb-2">
          <span>Temperature</span>
          <span style={{ color: temperature > 50 ? '#ef4444' : '#3b82f6' }}>{Math.round(temperature)}°C</span>
        </div>
        <div className="flex items-center gap-4">
          <Snowflake size={24} className="text-blue-500" />
          <input
            type="range"
            min="0"
            max="100"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <Flame size={24} className="text-red-500" />
        </div>
      </div>
    </div>
  );
};

export default ThermalSim;

