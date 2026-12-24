import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !bgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  const handleMouseMove = (e) => {
    if (reduceMotion) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 16;
    const ny = (e.clientY / window.innerHeight - 0.5) * 12;
    setParallax({ x: nx, y: ny });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] w-full overflow-hidden flex items-end lg:items-center bg-ivory-warm"
    >
      {/* Full-bleed Architectural Hero Photograph */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute -inset-6 will-change-transform"
          style={{
            transform: reduceMotion
              ? undefined
              : `translate3d(${parallax.x * -0.4}px, ${parallax.y * -0.4}px, 0) scale(1.03)`,
            transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <img
            src="/images/hero-living-room.jpg"
            alt="Luxury sculptural sofa in sunlit architectural living room"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Soft architectural daylight gradient — keeps sofa crystal clear while guaranteeing crisp CTA/text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/90 via-ivory/58 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory/95 via-ivory/20 to-ivory/25" />
      </div>

      {/* Subtle Floating Liquid Water Glass Shapes (3D Parallax) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-[18%] right-[8%] w-44 h-44 lg:w-60 lg:h-60 liquid-orb-a opacity-70"
        style={{
          transform: reduceMotion
            ? undefined
            : `translate3d(${parallax.x * 1.1}px, ${parallax.y * 0.9}px, 0)`,
          transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-[18%] right-[28%] w-28 h-28 liquid-orb-b opacity-65"
        style={{
          transform: reduceMotion
            ? undefined
            : `translate3d(${parallax.x * -0.8}px, ${parallax.y * 1.2}px, 0)`,
          transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Editorial Hero Typography */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-20 lg:py-32">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-walnut/60" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
              Architectural Living · Bespoke Craft
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl lg:text-[78px] font-medium text-charcoal leading-[1.02] tracking-[-0.015em] mb-6"
          >
            Where Design{' '}
            <span className="italic font-normal text-walnut">Meets</span> Comfort.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-charcoal-soft leading-relaxed max-w-lg mb-10 font-light"
          >
            Crafting timeless furniture that transforms everyday spaces into extraordinary experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#collections"
              className="px-7 py-3.5 rounded-full bg-walnut hover:bg-walnut-dark text-ivory text-xs uppercase tracking-[0.16em] font-semibold shadow-luxury"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              href="#about"
              className="px-7 py-3.5 rounded-full glass-btn text-charcoal hover:bg-white/55 text-xs uppercase tracking-[0.16em] font-semibold"
            >
              Discover Our Story
            </MagneticButton>
          </motion.div>
        </div>

        {/* Minimal Floating Glass Material Caption (bottom right on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex items-center gap-4 glass-card-light rounded-2xl px-5 py-4 absolute right-10 bottom-12 max-w-xs"
        >
          <div className="w-10 h-10 rounded-full bg-walnut/10 border border-gilded/40 flex items-center justify-center shrink-0">
            <ArrowDownRight className="w-4 h-4 text-walnut" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
              Featured Composition
            </div>
            <div className="text-xs text-charcoal font-medium mt-0.5 leading-snug">
              Solid walnut plinth · Stone linen modular seating
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
