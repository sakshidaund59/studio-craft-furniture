import React, { useState } from 'react';
import { X, MessageCircle, Ruler, Layers, Clock, ShieldCheck, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { formatINR, getRecommendedProducts } from '../utils/aiHelpers';

export function ProductModal() {
  const { selectedProduct, closeProduct, products, openProduct, company, trackWhatsAppClick, addEnquiry } = useSite();
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', city: '', quantity: '1', message: '' });

  if (!selectedProduct) return null;

  const recommended = getRecommendedProducts(products, selectedProduct, 3);

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({
      ...form,
      product: selectedProduct.name,
      category: selectedProduct.category,
      source: 'Product Quote Modal',
      message: form.message || `Requesting quotation for ${form.quantity} × ${selectedProduct.name}`,
    });
    setSubmitted(true);
    setForm({ name: '', phone: '', city: '', quantity: '1', message: '' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy/70 backdrop-blur-sm animate-fade-in-up" onClick={closeProduct}>
      <div
        className="bg-white w-full max-w-5xl max-h-[92vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Strip */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-surface">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-tealbrand">
            <span>{selectedProduct.category}</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500">{selectedProduct.availability}</span>
          </div>
          <button
            onClick={() => {
              setShowQuoteForm(false);
              setSubmitted(false);
              closeProduct();
            }}
            className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-navy hover:text-white flex items-center justify-center transition-colors"
            aria-label="Close product modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
            {/* Image */}
            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-soft">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 rounded-2xl bg-navy/5 border border-navy/10 text-xs text-slate-600 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-tealbrand shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-navy mb-0.5">Verified Specification & Safe Pricing Rule</div>
                  Dimensions, finishes, and bulk B2B customization are confirmed by our Sales Team prior to final order approval.
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-6 flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-2">
                {selectedProduct.name}
              </h2>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-extrabold text-tealbrand-dark">
                  {selectedProduct.showPrice ? formatINR(selectedProduct.price) : 'Price on Enquiry'}
                </span>
                {selectedProduct.showPrice && selectedProduct.price && (
                  <span className="text-xs text-slate-400">Indicative (excl. custom sizes & GST)</span>
                )}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {selectedProduct.description}
              </p>

              {/* Spec Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-xl bg-surface border border-slate-200/70">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-1">
                    <Ruler className="w-3.5 h-3.5 text-tealbrand" /> Dimensions
                  </div>
                  <div className="text-xs font-semibold text-navy">{selectedProduct.dimensions}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-surface border border-slate-200/70">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-1">
                    <Layers className="w-3.5 h-3.5 text-tealbrand" /> Finish
                  </div>
                  <div className="text-xs font-semibold text-navy">{selectedProduct.finish}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-surface border border-slate-200/70">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-1">
                    <Clock className="w-3.5 h-3.5 text-gold" /> Lead Time
                  </div>
                  <div className="text-xs font-semibold text-navy">{selectedProduct.leadTime}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-surface border border-slate-200/70">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold" /> Warranty
                  </div>
                  <div className="text-xs font-semibold text-navy">{selectedProduct.warranty}</div>
                </div>
              </div>

              <div className="text-xs text-slate-500 mb-6">
                <strong className="text-navy">Material:</strong> {selectedProduct.material}
              </div>

              {/* Action Buttons */}
              {!showQuoteForm && !submitted && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                  <button
                    onClick={() => setShowQuoteForm(true)}
                    className="py-3.5 px-5 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Send className="w-4 h-4 text-gold" /> Request Quotation
                  </button>
                  <button
                    onClick={() =>
                      trackWhatsAppClick(
                        `Hello ${company.name}, I would like pricing and customization details for "${selectedProduct.name}" (${selectedProduct.dimensions}).`
                      )
                    }
                    className="py-3.5 px-5 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" /> Enquire on WhatsApp
                  </button>
                </div>
              )}

              {/* Inline Quote Form */}
              {showQuoteForm && !submitted && (
                <form onSubmit={handleSubmit} className="mt-2 p-4 rounded-2xl bg-surface border border-tealbrand/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy">Quick Quotation Brief</span>
                    <button type="button" onClick={() => setShowQuoteForm(false)} className="text-xs text-slate-400 hover:text-navy">Cancel</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      required
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                    />
                    <input
                      required
                      placeholder="Phone / WhatsApp *"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                    />
                    <input
                      placeholder="Delivery City (e.g. Nashik)"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                    />
                    <input
                      placeholder="Quantity"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Custom dimensions, finish, or GST requirement..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40 resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-bold text-sm transition-colors"
                  >
                    Submit & Auto-Log to Sales CRM
                  </button>
                </form>
              )}

              {submitted && (
                <div className="p-4 rounded-2xl bg-tealbrand/10 border border-tealbrand/30 text-sm text-navy flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-tealbrand shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Quotation enquiry logged!</div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      AI has classified this lead and pushed a 2-line summary directly into the Admin Panel's Enquiries inbox.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* AI Recommendations Strip */}
          {recommended.length > 0 && (
            <div className="px-6 sm:px-8 pb-8 pt-6 border-t border-slate-100 bg-surface/70">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-tealbrand" />
                <h3 className="text-sm font-extrabold text-navy uppercase tracking-wider">
                  AI Recommended Pairings
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recommended.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setShowQuoteForm(false);
                      setSubmitted(false);
                      openProduct(item.id);
                    }}
                    className="group flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200/80 hover:border-tealbrand/50 hover:shadow-card transition-all text-left"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase text-tealbrand truncate">{item.category}</div>
                      <div className="text-xs font-bold text-navy group-hover:text-tealbrand-dark truncate">{item.name}</div>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">
                        {item.showPrice ? formatINR(item.price) : 'On Enquiry'}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
