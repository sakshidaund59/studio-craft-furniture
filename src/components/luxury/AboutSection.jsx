import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FurnitureScene3D } from './FurnitureScene3D';

const PILLARS = [
  {
    num: '01',
    title: 'Manufacturing Expertise',
    desc: 'Disciplined workshop workflows uniting precision machinery with seasoned furniture joinery.',
  },
  {
    num: '02',
    title: 'Quality Commitment',
    desc: 'Thoughtful timber seasoning, clean edge finishing, and stage-wise inspection before dispatch.',
  },
  {
    num: '03',
    title: 'Modern Craftsmanship',
    desc: 'Quiet, architectural proportions engineered to age gracefully across residential and office spaces.',
  },
  {
    num: '04',
    title: 'Customer Satisfaction',
    desc: 'Transparent consultation on materials, custom sizing, and delivery timelines from day one.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-ivory py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Intro Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gilded" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
                Our Philosophy
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium text-charcoal leading-[1.08] mb-6">
              Crafted with Passion.{' '}
              <span className="italic font-normal text-walnut">Designed for Living.</span>
            </h2>

            <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed mb-5 font-light">
              Every room deserves furniture that feels intentional, grounded, and quietly enduring. Our studio approaches furniture making as interior architecture — balancing tactile natural woods, generous ergonomics, and serene minimalist lines.
            </p>
            <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed mb-8 font-light">
              From bespoke living room sofas and calm bedroom suites to executive workspaces and modular storage, each piece is thoughtfully engineered to complement the way you live and work.
            </p>

            <a
              href="#services"
              className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] font-semibold text-walnut border-b border-gilded/70 pb-2 hover:border-walnut transition-colors"
            >
              Explore Our Craftsmanship Process
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Interactive 3D Furniture Visual (Three.js!) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <FurnitureScene3D />
            <p className="text-[11px] text-charcoal-muted mt-3 text-right">
              Interactive 3D architectural study — switch timber finishes in real time.
            </p>
          </motion.div>
        </div>

        {/* Clean Minimal Four Pillars (No clutter, hairline borders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-14 border-t border-champagne/60">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
            >
              <div className="font-display text-2xl text-gilded font-medium mb-2">{item.num}</div>
              <h3 className="text-sm uppercase tracking-[0.12em] font-semibold text-charcoal mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-soft leading-relaxed font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
