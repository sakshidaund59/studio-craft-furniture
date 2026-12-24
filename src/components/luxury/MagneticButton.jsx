import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function MagneticButton({ children, className = '', onClick, type = 'button', href, ...props }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const handleMove = (e) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: relX * 0.18, y: relY * 0.22 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const inner = (
    <motion.span
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
      className="inline-flex items-center justify-center gap-2.5 w-full h-full"
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className={`inline-flex items-center justify-center transition-all duration-300 ${className}`}
        {...props}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`inline-flex items-center justify-center transition-all duration-300 ${className}`}
      {...props}
    >
      {inner}
    </button>
  );
}
