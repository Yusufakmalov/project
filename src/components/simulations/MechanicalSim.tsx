import React, { useRef, useEffect, useState, useCallback } from 'react';
import { RefreshCcw } from 'lucide-react';

const GRAVITY = 0.8;
const BOUNCE_FACTOR = 0.75;
const FLOOR_Y = 400;

const MechanicalSim: React.FC = () => {
  const ballRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Physics state (using refs for mutable state to avoid re-renders)
  const pos = useRef({ x: 0, y: 100 });
  const vel = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const requestRef = useRef<number | null>(null);

  const [hintVisible, setHintVisible] = useState(true);

  const update = useCallback(() => {
    if (!ballRef.current || !shadowRef.current || isDragging.current) {
      if (!isDragging.current) requestRef.current = requestAnimationFrame(update);
      return;
    }

    // Apply gravity
    vel.current.y += GRAVITY;
    pos.current.y += vel.current.y;

    // Floor collision
    if (pos.current.y > FLOOR_Y) {
      pos.current.y = FLOOR_Y;
      vel.current.y *= -BOUNCE_FACTOR;

      // Stop completely if velocity is very low
      if (Math.abs(vel.current.y) < GRAVITY * 2) {
        vel.current.y = 0;
      }
    }

    // Update DOM
    ballRef.current.style.transform = `translate(-50%, -50%) translate(${pos.current.x}px, ${pos.current.y}px)`;

    // Shadow logic
    const height = FLOOR_Y - pos.current.y;
    const shadowScale = Math.max(0.2, 1 - height / 600);
    const shadowOpacity = Math.max(0.1, 0.5 - height / 800);

    shadowRef.current.style.transform = `translate(-50%, -50%) translate(${pos.current.x}px, ${
      FLOOR_Y + 30
    }px) scale(${shadowScale})`;
    shadowRef.current.style.opacity = shadowOpacity.toString();

    requestRef.current = requestAnimationFrame(update);
  }, []);

  useEffect(() => {
    // Center the ball horizontally on mount
    if (containerRef.current) {
      pos.current.x = containerRef.current.clientWidth / 2;
    }
    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [update]);

  const handleInteract = () => {
    // Apply an upward impulse
    vel.current.y = -25;
    // Add a slight random horizontal velocity for realism
    vel.current.x = (Math.random() - 0.5) * 5;
    setHintVisible(false);
  };

  const reset = () => {
    if (containerRef.current) {
      pos.current.x = containerRef.current.clientWidth / 2;
    }
    pos.current.y = 100;
    vel.current.x = 0;
    vel.current.y = 0;
    setHintVisible(true);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-slate-50 select-none"
    >
      {/* Helper Text */}
      <div
        className={`absolute top-10 bg-white px-6 py-3 rounded-full shadow-lg transition-opacity duration-500 pointer-events-none z-10 ${
          hintVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="text-slate-600 font-medium">Motion & Forces: Tap the ball to apply force!</p>
      </div>

      <button
        onClick={reset}
        className="absolute top-10 right-10 p-2 text-slate-400 hover:text-indigo-600 transition-colors z-20"
        aria-label="Reset simulation"
      >
        <RefreshCcw size={24} />
      </button>

      {/* Shadow */}
      <div
        ref={shadowRef}
        className="absolute w-16 h-4 bg-black rounded-[100%] blur-sm pointer-events-none"
        style={{ top: 0, left: 0 }}
      />

      {/* Ball */}
      <div
        ref={ballRef}
        onClick={handleInteract}
        className="absolute w-24 h-24 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-inner cursor-pointer active:scale-95 transition-transform duration-75 z-20"
        style={{ top: 0, left: 0 }}
        role="button"
        aria-label="Interactive ball"
      >
        <div className="absolute top-3 left-4 w-6 h-4 bg-white opacity-30 rounded-[100%] rotate-[-45deg] blur-[2px]" />
      </div>

      {/* Floor Line */}
      <div className="absolute w-3/4 h-[2px] bg-slate-300 rounded-full z-0" style={{ top: `calc(50% + ${FLOOR_Y / 2 - 50}px)` }} />
    </div>
  );
};

export default MechanicalSim;

