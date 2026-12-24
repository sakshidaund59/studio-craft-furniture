import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CRAFTSMANSHIP_STAGES } from '../../data/luxuryData';

export function CraftsmanshipSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CRAFTSMANSHIP_STAGES[activeIdx];

  return (
    <section id="services" className="bg-softwhite py-24 sm:py-32 border-t border-champagne/35">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gilded" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
              Manufacturing & Services
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal leading-[1.08] mb-4">
            The Discipline of <span className="italic font-normal text-walnut">Craftsmanship</span>
          </h2>
          <p className="text-sm sm:text-base text-charcoal-soft font-light leading-relaxed">
            Every custom commission and collection piece follows a measured five-stage workflow inside our production environment.
          </p>
        </div>

        {/* Factory Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive 5-Stage Editorial List */}
          <div className="lg:col-span-5 divide-y divide-champagne/50 border-y border-champagne/50">
            {CRAFTSMANSHIP_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left py-5 px-2 transition-all duration-300 group flex items-start gap-5 ${
                    isActive ? 'bg-ivory/75' : 'hover:bg-ivory/40'
                  }`}
                >
                  <span
                    className={`font-display text-2xl transition-colors ${
                      isActive ? 'text-walnut font-semibold' : 'text-champagne-dark group-hover:text-walnut'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-sm uppercase tracking-[0.12em] font-semibold transition-colors ${isActive ? 'text-charcoal' : 'text-charcoal-soft'}`}>
                        {stage.title}
                      </h3>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-gilded shrink-0" />}
                    </div>
                    <p className={`text-xs leading-relaxed mt-1.5 font-light transition-all ${isActive ? 'text-charcoal-soft' : 'text-charcoal-muted line-clamp-1'}`}>
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Editorial Factory Photo + Active Stage Caption */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="relative rounded-[28px] overflow-hidden shadow-luxury border border-champagne/45 aspect-[16/10] bg-ivory-warm">
              <img
                src="/images/workshop-factory.jpg"
                alt="Modern architectural furniture manufacturing workshop"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 glass-overlay-dark rounded-2xl p-5 text-ivory">
                <div className="text-[10px] uppercase tracking-[0.22em] text-champagne font-semibold mb-1">
                  Stage {current.number} · {current.detail}
                </div>
                <div className="font-display text-2xl sm:text-3xl font-medium mb-1">
                  {current.title}
                </div>
                <p className="text-xs text-ivory/85 font-light leading-relaxed max-w-xl">
                  {current.description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
