import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PRODUCTS, COLLECTIONS } from '../../data/luxuryData';

function ProductCard3D({ product, onOpen, index }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: y * -5, ry: x * 6 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="group bg-white rounded-[24px] overflow-hidden border border-champagne/45 shadow-subtle hover:shadow-luxury-hover transition-shadow duration-500 flex flex-col will-change-transform"
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-warm text-left"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/90 backdrop-blur-sm text-walnut text-[10px] uppercase tracking-[0.18em] font-semibold border border-champagne/50">
          {product.collectionLabel}
        </span>
      </button>

      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <h3 className="font-display text-2xl sm:text-[26px] font-medium text-charcoal leading-tight mb-2 group-hover:text-walnut transition-colors">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-soft font-light leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        <div className="text-[11px] text-charcoal-muted border-t border-champagne/40 pt-4 mb-5">
          <span className="uppercase tracking-[0.14em] text-walnut font-semibold mr-1.5">Material:</span>
          {product.material}
        </div>

        <button
          type="button"
          onClick={() => onOpen(product)}
          className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full border border-walnut/25 bg-ivory-light hover:bg-walnut hover:text-ivory hover:border-walnut text-charcoal text-[11px] uppercase tracking-[0.16em] font-semibold transition-all duration-300"
        >
          Explore Details
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </motion.article>
  );
}

export function ProductsSection({ activeCollection, setActiveCollection, onOpenProduct }) {
  const filtered =
    activeCollection === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.collection === activeCollection);

  return (
    <section id="products" className="bg-ivory py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gilded" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
                Curated Pieces
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal leading-[1.08]">
              Featured <span className="italic font-normal text-walnut">Products</span>
            </h2>
          </div>

          {/* Minimal Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCollection('all')}
              className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.14em] font-semibold transition-all ${
                activeCollection === 'all'
                  ? 'bg-walnut text-ivory shadow-subtle'
                  : 'bg-white/70 text-charcoal-soft border border-champagne/60 hover:border-walnut/50'
              }`}
            >
              All
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveCollection(col.id)}
                className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.14em] font-semibold transition-all ${
                  activeCollection === col.id
                    ? 'bg-walnut text-ivory shadow-subtle'
                    : 'bg-white/70 text-charcoal-soft border border-champagne/60 hover:border-walnut/50'
                }`}
              >
                {col.title.replace(' Furniture', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product, idx) => (
            <ProductCard3D
              key={product.id}
              product={product}
              index={idx}
              onOpen={onOpenProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
