import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight, Instagram, Linkedin, Facebook } from 'lucide-react';
import { BRAND, COLLECTIONS } from '../../data/luxuryData';
import { MagneticButton } from './MagneticButton';

export function ContactSection({ prefilledService }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Living Room Furniture',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setForm((prev) => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('studio_craft_luxury_inquiries') || '[]');
      localStorage.setItem(
        'studio_craft_luxury_inquiries',
        JSON.stringify([{ ...form, createdAt: new Date().toISOString() }, ...existing])
      );
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      phone: '',
      service: 'Living Room Furniture',
      message: '',
    });
  };

  return (
    <section id="contact" className="bg-ivory py-24 sm:py-32 border-t border-champagne/40">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Contact Info & Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-gilded" />
                <span className="text-[11px] uppercase tracking-[0.26em] text-walnut font-semibold">
                  Begin a Conversation
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal leading-[1.08] mb-5">
                Visit Our Studio or <span className="italic font-normal text-walnut">Inquire</span>
              </h2>
              <p className="text-sm text-charcoal-soft font-light leading-relaxed mb-8">
                Share your floor plan, custom furniture dimensions, or commercial project requirements for a tailored consultation.
              </p>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-walnut shrink-0 mt-1" strokeWidth={1.6} />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">Address</div>
                    <div className="text-charcoal-soft mt-0.5">{BRAND.addressPlaceholder}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-walnut shrink-0 mt-1" strokeWidth={1.6} />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">Telephone</div>
                    <div className="text-charcoal-soft mt-0.5">{BRAND.phonePlaceholder}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-walnut shrink-0 mt-1" strokeWidth={1.6} />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">Business Email</div>
                    <div className="text-charcoal-soft mt-0.5 break-all">{BRAND.emailPlaceholder}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-walnut shrink-0 mt-1" strokeWidth={1.6} />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">Hours</div>
                    <div className="text-charcoal-soft mt-0.5">{BRAND.hoursPlaceholder}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Architectural Google Maps Integration Placeholder */}
            <div className="rounded-3xl border border-champagne/60 bg-ivory-warm/70 p-6 flex flex-col justify-center items-center text-center min-h-[160px]">
              <MapPin className="w-6 h-6 text-walnut/70 mb-2" strokeWidth={1.5} />
              <div className="text-xs uppercase tracking-[0.18em] font-semibold text-charcoal mb-1">
                Google Maps Integration Placeholder
              </div>
              <p className="text-[11px] text-charcoal-muted max-w-xs leading-relaxed">
                {BRAND.mapNote}
              </p>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7 bg-white rounded-[28px] p-7 sm:p-11 border border-champagne/50 shadow-luxury"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-ivory border border-gilded/50 flex items-center justify-center text-walnut">
                  <CheckCircle2 className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-3xl font-medium text-charcoal">
                  Inquiry Received
                </h3>
                <p className="text-sm text-charcoal-soft max-w-sm font-light leading-relaxed">
                  Thank you for reaching out. In a live production setup, this form routes directly to your sales team email or CRM.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 rounded-full border border-walnut/30 text-walnut text-xs uppercase tracking-[0.16em] font-semibold hover:bg-walnut hover:text-ivory transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inq-name" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-walnut mb-2">
                      Name *
                    </label>
                    <input
                      id="inq-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3.5 rounded-xl bg-ivory-light border border-champagne/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:border-walnut transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-email" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-walnut mb-2">
                      Email *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-ivory-light border border-champagne/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:border-walnut transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-walnut mb-2">
                      Phone *
                    </label>
                    <input
                      id="inq-phone"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3.5 rounded-xl bg-ivory-light border border-champagne/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:border-walnut transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-service" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-walnut mb-2">
                      Service Required
                    </label>
                    <select
                      id="inq-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-ivory-light border border-champagne/60 text-sm text-charcoal focus:outline-none focus:border-walnut transition-colors"
                    >
                      {COLLECTIONS.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                      <option value="Full Interior Turnkey Commission">Full Interior Turnkey Commission</option>
                      <option value="Showroom Consultation">Showroom Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-message" className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-walnut mb-2">
                    Message *
                  </label>
                  <textarea
                    id="inq-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your room dimensions, preferred finishes, quantity, or project timeline..."
                    className="w-full px-4 py-3.5 rounded-xl bg-ivory-light border border-champagne/60 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:border-walnut transition-colors resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full sm:w-auto px-9 py-4 rounded-full bg-walnut hover:bg-walnut-dark text-ivory text-xs uppercase tracking-[0.18em] font-semibold shadow-subtle"
                >
                  Submit Inquiry
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function LuxuryFooter({ onSelectCollection }) {
  return (
    <footer className="bg-walnut-deep text-ivory/85 border-t border-gilded/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-9 h-9 rounded-full border border-gilded/50 flex items-center justify-center relative">
              <span className="w-3.5 h-3.5 border border-champagne rotate-45" />
              <span className="absolute w-1.5 h-1.5 rounded-full bg-gilded" />
            </span>
            <div>
              <div className="font-display font-semibold text-ivory tracking-[0.16em] text-lg leading-none">
                {BRAND.name}
              </div>
              <div className="text-[9px] uppercase tracking-[0.24em] text-champagne mt-1">
                {BRAND.subtitle}
              </div>
            </div>
          </div>
          <p className="text-xs text-ivory/65 leading-relaxed font-light mb-6">
            Crafting timeless architectural furniture for serene residences, hospitality environments, and refined workspaces.
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Facebook, label: 'Facebook' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#contact"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-ivory/20 hover:border-gilded hover:text-gilded flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-champagne font-semibold mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3 text-xs font-light">
            {[
              ['#home', 'Home'],
              ['#about', 'About Studio'],
              ['#collections', 'Collections'],
              ['#products', 'Featured Products'],
              ['#services', 'Craftsmanship & Services'],
              ['#contact', 'Contact'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-ivory/70 hover:text-gilded-light transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Product Categories */}
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-champagne font-semibold mb-5">
            Collections
          </h4>
          <ul className="space-y-3 text-xs font-light">
            {COLLECTIONS.map((col) => (
              <li key={col.id}>
                <button
                  type="button"
                  onClick={() => onSelectCollection(col.id)}
                  className="text-ivory/70 hover:text-gilded-light transition-colors text-left"
                >
                  {col.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-champagne font-semibold mb-5">
            Studio Details
          </h4>
          <div className="space-y-3 text-xs text-ivory/70 font-light leading-relaxed">
            <p>{BRAND.addressPlaceholder}</p>
            <p>{BRAND.phonePlaceholder}</p>
            <p className="break-all">{BRAND.emailPlaceholder}</p>
            <p className="text-ivory/50 pt-1">{BRAND.hoursPlaceholder}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-ivory/50 font-light">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span>Placeholder branding & contact fields ready for company customization.</span>
        </div>
      </div>
    </footer>
  );
}
