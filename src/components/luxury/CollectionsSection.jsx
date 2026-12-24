import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/luxuryData';

export function CollectionsSection({ onSelectCollection }) {
  return (
    <section id="collections" className="bg-softwhite py-24 sm:py-32 border-y border-champagne/35">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gilded" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
                Curated Categories
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal leading-[1.08]">
              Product <span className="italic font-normal text-walnut">Collections</span>
            </h2>
          </div>
          <p className="text-sm text-charcoal-soft max-w-sm font-light leading-relaxed">
            Six cohesive furniture disciplines designed to harmonize across homes, hospitality spaces, and contemporary offices.
          </p>
        </div>

        {/* 6 Interactive Architectural Category Cards (Selective Glass Overlay) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {COLLECTIONS.map((col, idx) => (
            <motion.button
              key={col.id}
              type="button"
              onClick={() => onSelectCollection(col.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[370px] rounded-[24px] overflow-hidden text-left shadow-luxury hover:shadow-luxury-hover transition-all duration-500 border border-champagne/40"
            >
              <img
                src={col.image}
                alt={col.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/65 via-walnut-deep/10 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Top Index */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <span className="font-display text-sm tracking-[0.2em] text-ivory/95 bg-charcoal/25 backdrop-blur-sm px-3 py-1 rounded-full border border-white/25">
                  {col.tag}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-ivory group-hover:bg-ivory group-hover:text-walnut transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Selective Glass Overlay Panel at Bottom */}
              <div className="absolute bottom-4 left-4 right-4 glass-overlay-dark rounded-2xl p-5 text-ivory transform group-hover:-translate-y-1 transition-transform duration-500">
                <div className="text-[10px] uppercase tracking-[0.22em] text-champagne font-medium mb-1">
                  {col.countLabel}
                </div>
                <h3 className="font-display text-2xl font-medium leading-tight mb-1.5">
                  {col.title}
                </h3>
                <p className="text-xs text-ivory/80 font-light leading-relaxed line-clamp-2 mb-3">
                  {col.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gilded-light font-semibold">
                  Explore <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
