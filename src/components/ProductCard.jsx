import React from 'react';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { formatINR } from '../utils/aiHelpers';

export function ProductCard({ product }) {
  const { openProduct, trackWhatsAppClick, company } = useSite();

  const statusColors = {
    'In Stock': 'bg-tealbrand/10 text-tealbrand-dark border-tealbrand/20',
    'Made to Order': 'bg-gold/15 text-amber-900 border-gold/30',
    'Custom Build': 'bg-navy/10 text-navy border-navy/15',
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col">
      {/* Image */}
      <button
        onClick={() => openProduct(product.id)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.newArrival && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy/90 text-gold text-[10px] font-bold tracking-wide uppercase backdrop-blur-sm">
              <Sparkles className="w-3 h-3" /> New
            </span>
          )}
          {product.featured && (
            <span className="px-2.5 py-1 rounded-full bg-white/95 text-navy text-[10px] font-bold tracking-wide uppercase shadow-sm">
              Featured
            </span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 text-navy shadow-md flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </button>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-tealbrand">
            {product.category}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusColors[product.availability] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
            {product.availability}
          </span>
        </div>

        <button
          onClick={() => openProduct(product.id)}
          className="text-left font-bold text-navy text-lg leading-snug group-hover:text-tealbrand-dark transition-colors mb-1.5"
        >
          {product.name}
        </button>

        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              {product.showPrice && product.price ? 'Indicative Price' : 'Quotation'}
            </div>
            <div className="font-extrabold text-navy text-base">
              {product.showPrice ? formatINR(product.price) : 'On Enquiry'}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                trackWhatsAppClick(
                  `Hello ${company.name}, I'm interested in "${product.name}" (${product.category}). Please share pricing & availability.`
                )
              }
              title="Enquire on WhatsApp"
              className="p-2.5 rounded-xl bg-tealbrand/10 text-tealbrand-dark hover:bg-tealbrand hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <button
              onClick={() => openProduct(product.id)}
              className="px-3.5 py-2 rounded-xl bg-navy text-white hover:bg-navy-light text-xs font-bold transition-colors"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
