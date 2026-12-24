import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Layers, Ruler, Clock } from 'lucide-react';

export function ProductDetailModal({ product, onClose, onInquire }) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/55 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-ivory-light rounded-[28px] overflow-hidden shadow-2xl border border-champagne/60 max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-champagne/40 bg-white/70">
              <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-walnut">
                {product.collectionLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full border border-champagne/60 bg-white hover:bg-walnut hover:text-ivory flex items-center justify-center transition-colors"
                aria-label="Close product details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-ivory-warm">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 md:h-full object-cover"
                />
              </div>

              <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal leading-tight mb-3">
                    {product.name}
                  </h3>
                  <p className="text-sm text-charcoal-soft leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <div className="space-y-4 border-t border-champagne/45 pt-5 text-xs">
                    <div className="flex items-start gap-3">
                      <Layers className="w-4 h-4 text-walnut shrink-0 mt-0.5" />
                      <div>
                        <div className="uppercase tracking-[0.16em] text-charcoal-muted font-semibold text-[10px]">
                          Material & Finish
                        </div>
                        <div className="text-charcoal font-medium mt-0.5">
                          {product.material} — {product.finish}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Ruler className="w-4 h-4 text-walnut shrink-0 mt-0.5" />
                      <div>
                        <div className="uppercase tracking-[0.16em] text-charcoal-muted font-semibold text-[10px]">
                          Sizing
                        </div>
                        <div className="text-charcoal font-medium mt-0.5">
                          {product.dimensions}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-walnut shrink-0 mt-0.5" />
                      <div>
                        <div className="uppercase tracking-[0.16em] text-charcoal-muted font-semibold text-[10px]">
                          Lead Time
                        </div>
                        <div className="text-charcoal font-medium mt-0.5">
                          {product.leadTime}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onInquire(product)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-walnut hover:bg-walnut-dark text-ivory text-xs uppercase tracking-[0.14em] font-semibold transition-colors shadow-subtle"
                  >
                    Inquire About This Piece <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
