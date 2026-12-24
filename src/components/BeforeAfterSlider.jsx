import React, { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function BeforeAfterSlider({ beforeImage, afterImage, beforeLabel = 'Before (Empty Space)', afterLabel = 'After (STUDIO CRAFT Design)' }) {
  const [pos, setPos] = useState(52);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updatePos = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    updatePos(e.clientX);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updatePos(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[28px] overflow-hidden select-none cursor-ew-resize shadow-luxury border border-champagne/50 bg-ivory-warm touch-none"
    >
      {/* After image (full background) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      {/* Before image (clipped left side) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-charcoal/75 backdrop-blur-md text-ivory text-[11px] uppercase tracking-[0.12em] font-medium pointer-events-none border border-white/20">
        {beforeLabel}
      </div>
      <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-walnut/85 backdrop-blur-md text-ivory text-[11px] uppercase tracking-[0.12em] font-medium pointer-events-none border border-champagne/30">
        {afterLabel}
      </div>

      {/* Vertical Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-ivory shadow-[0_0_12px_rgba(36,27,20,0.45)] pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-walnut text-ivory border-2 border-ivory shadow-xl flex items-center justify-center">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>

      {/* Subtle Bottom Hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-walnut-deep/60 backdrop-blur-sm text-ivory text-[11px] font-medium pointer-events-none border border-white/15">
        Drag to compare Before & After
      </div>
    </div>
  );
}
