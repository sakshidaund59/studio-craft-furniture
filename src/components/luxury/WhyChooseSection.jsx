import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, SlidersHorizontal, Shield, Hammer, Headphones } from 'lucide-react';
import { WHY_CHOOSE_US } from '../../data/luxuryData';

const ICON_MAP = {
  quality: Award,
  design: Compass,
  custom: SlidersHorizontal,
  durable: Shield,
  craft: Hammer,
  support: Headphones,
};

export function WhyChooseSection() {
  return (
    <section className="bg-ivory-warm/65 py-24 sm:py-32 border-y border-champagne/40 relative overflow-hidden">
      {/* Subtle architectural sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-champagne/25 blur-3xl"
      />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative">
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gilded" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
              Standards of Excellence
            </span>
            <span className="h-px w-8 bg-gilded" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal leading-[1.08]">
            Why Choose <span className="italic font-normal text-walnut">Our Studio</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.id] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.08 }}
                className="glass-card-light rounded-[24px] p-7 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-walnut/8 border border-gilded/35 flex items-center justify-center mb-5 text-walnut">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-display text-2xl font-medium text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-soft font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
