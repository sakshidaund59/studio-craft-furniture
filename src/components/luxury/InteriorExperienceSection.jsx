import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { INTERIOR_EXPERIENCES } from '../../data/luxuryData';
import { BeforeAfterSlider } from '../BeforeAfterSlider';

export function InteriorExperienceSection() {
  const [activeId, setActiveId] = useState(INTERIOR_EXPERIENCES[0].id);
  const current = INTERIOR_EXPERIENCES.find((item) => item.id === activeId) || INTERIOR_EXPERIENCES[0];

  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gilded" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
                Spatial Curation
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal leading-[1.08]">
              Interior Design <span className="italic font-normal text-walnut">Experience</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {INTERIOR_EXPERIENCES.map((exp) => {
              const active = exp.id === activeId;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveId(exp.id)}
                  className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.12em] font-semibold transition-all ${
                    active
                      ? 'bg-charcoal text-ivory'
                      : 'bg-white/75 text-charcoal-soft border border-champagne/60 hover:border-walnut/50'
                  }`}
                >
                  {exp.label.replace('Modern ', '').replace('Luxury ', '').replace('Contemporary ', '').replace('Premium ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Immersive Full-Width Experience Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {current.beforeImage ? (
              <div className="space-y-4">
                <BeforeAfterSlider
                  beforeImage={current.beforeImage}
                  afterImage={current.image}
                  beforeLabel="Before · Empty Space"
                  afterLabel="After · Furnished Sanctuary"
                />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-charcoal">
                    {current.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-soft max-w-md font-light">
                    {current.description}
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative rounded-[28px] overflow-hidden shadow-luxury border border-champagne/50 aspect-[16/9] sm:aspect-[21/10] bg-ivory-warm">
                <img
                  src={current.image}
                  alt={current.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-8 right-5 sm:right-auto max-w-lg glass-overlay-dark rounded-2xl p-5 sm:p-7 text-ivory">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-champagne font-semibold mb-1">
                    {current.label}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium mb-2">
                    {current.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory/85 font-light leading-relaxed">
                    {current.description}
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
