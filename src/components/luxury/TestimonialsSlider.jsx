import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../../data/luxuryData';

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const current = SAMPLE_TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % SAMPLE_TESTIMONIALS.length);

  return (
    <section className="bg-softwhite py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gilded" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
                Client Perspectives · Sample Preview
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal leading-[1.08]">
              Spaces & <span className="italic font-normal text-walnut">Reflections</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              className="w-11 h-11 rounded-full border border-champagne/70 bg-ivory-light hover:bg-walnut hover:text-ivory hover:border-walnut flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="w-11 h-11 rounded-full border border-champagne/70 bg-ivory-light hover:bg-walnut hover:text-ivory hover:border-walnut flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border border-champagne/50 shadow-luxury bg-ivory"
          >
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-ivory-warm">
              <img
                src={current.projectImage}
                alt={current.role}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <Quote className="w-9 h-9 text-gilded/70 mb-6" strokeWidth={1.3} />
                <p className="font-display text-2xl sm:text-3xl text-charcoal leading-[1.35] font-normal italic mb-8">
                  {current.quote}
                </p>
              </div>

              <div className="pt-6 border-t border-champagne/50 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-charcoal tracking-wide">
                    {current.author}
                  </div>
                  <div className="text-xs text-charcoal-muted mt-0.5">
                    {current.role}
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {SAMPLE_TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View sample testimonial ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === index ? 'w-7 bg-walnut' : 'w-2 bg-champagne'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="text-[11px] text-charcoal-muted mt-4 text-center">
          Note: Testimonials above are placeholder sample content and should be replaced with verified client reviews before final launch.
        </p>
      </div>
    </section>
  );
}
