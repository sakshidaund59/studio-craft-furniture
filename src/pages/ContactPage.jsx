import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function ContactPage() {
  const { company, products, addEnquiry, trackWhatsAppClick, navigate } = useSite();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    product: products[0]?.name || 'Custom Furniture',
    quantity: '1',
    message: '',
  });
  const [submittedEnq, setSubmittedEnq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const created = addEnquiry({ ...form, source: 'Contact Form' });
    setSubmittedEnq(created);
    setForm({
      name: '',
      phone: '',
      email: '',
      city: '',
      product: products[0]?.name || 'Custom Furniture',
      quantity: '1',
      message: '',
    });
  };

  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-navy text-white py-14 arch-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-gold mb-2">
            Connect With Us
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
            Contact & Showroom
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Submit an enquiry below — watch it automatically receive an AI classification tag and 2-line brief inside the Admin Panel.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-elevated border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-navy">Request a Quotation</h2>
              <p className="text-xs text-slate-500 mt-1">Fast response via Phone, WhatsApp, or Email</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tealbrand/10 text-tealbrand-dark text-[10px] font-bold">
              <Sparkles className="w-3 h-3" /> AI Auto-Tagging
            </span>
          </div>

          {submittedEnq ? (
            <div className="p-6 rounded-2xl bg-tealbrand/10 border border-tealbrand/30 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-tealbrand shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-extrabold text-navy text-lg">Enquiry Received & Auto-Classified!</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Our Sales Team has been notified. Here is how AI summarized your request:
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 text-xs">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-navy text-gold font-bold">Tag: {submittedEnq.aiTag}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-tealbrand/15 text-tealbrand-dark font-bold">Priority: {submittedEnq.aiPriority}</span>
                </div>
                <p className="text-slate-700 leading-relaxed">{submittedEnq.aiSummary}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('admin')}
                  className="px-5 py-2.5 rounded-full bg-navy text-white text-xs font-bold hover:bg-navy-light"
                >
                  Inspect Lead in Admin Panel
                </button>
                <button
                  onClick={() => setSubmittedEnq(null)}
                  className="px-5 py-2.5 rounded-full bg-white border border-slate-200 text-navy text-xs font-bold hover:bg-slate-50"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">Full Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Rajesh Deshmukh"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">Phone / WhatsApp *</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">Delivery City</label>
                  <input
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="e.g. Nashik, Pune, Mumbai"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">Interested Product</label>
                  <select
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                    <option value="Custom Office / B2B Requirement">Custom Office / B2B Requirement</option>
                    <option value="Showroom Visit">Showroom Visit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">Quantity</label>
                  <input
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g. 20"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">Project Details / Message *</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder='Example: "Need 20 ergonomic office chairs delivered in Nashik with GST quotation."'
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-tealbrand/40 resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-full bg-navy hover:bg-navy-light text-white font-bold text-sm transition-colors flex items-center gap-2 shadow-sm"
                >
                  <Send className="w-4 h-4 text-gold" /> Submit Enquiry
                </button>
                <button
                  type="button"
                  onClick={() =>
                    trackWhatsAppClick(
                      `Hello ${company.name}, I would like to enquire about ${form.product} (Qty: ${form.quantity}). ${form.message}`
                    )
                  }
                  className="px-6 py-3.5 rounded-full bg-tealbrand hover:bg-tealbrand-dark text-white font-bold text-sm transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Send via WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Info + Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-navy text-white rounded-3xl p-7 shadow-elevated space-y-5">
            <h3 className="text-xl font-extrabold text-gold">Showroom & Factory</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-tealbrand-light shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Address (Demo)</div>
                  <div className="text-slate-300 text-xs mt-0.5">{company.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-tealbrand-light shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Phone / WhatsApp</div>
                  <div className="text-slate-300 text-xs mt-0.5">{company.phone}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-tealbrand-light shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Email</div>
                  <div className="text-slate-300 text-xs mt-0.5 break-all">{company.email}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Working Hours</div>
                  <div className="text-slate-300 text-xs mt-0.5">{company.hours}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card">
            <div className="h-56 w-full bg-slate-100 relative">
              <iframe
                title="Showroom Location Map"
                src={company.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <span className="text-xs font-bold text-navy">Nashik Industrial Hub (Demo Pin)</span>
              <a
                href={company.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-tealbrand hover:text-navy"
              >
                Open Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
