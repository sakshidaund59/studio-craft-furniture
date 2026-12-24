import React from 'react';
import {
  ArrowRight,
  Sparkles,
  MessageCircle,
  ShieldCheck,
  Star,
  CheckCircle2,
  Layers,
  Cpu,
  Sliders,
  Search,
  Bot,
  FileText,
  TrendingUp,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ProductCard } from '../components/ProductCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

export function HomePage() {
  const {
    company,
    categories,
    products,
    projects,
    testimonials,
    navigate,
    setAssistantOpen,
    trackWhatsAppClick,
  } = useSite();

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 3);
  const featuredBeforeAfter = projects.find((p) => p.isBeforeAfter);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION (Directly echoes Slide 6 mockup!) */}
      <section className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-living-room.jpg"
            alt="STUDIO CRAFT Modern Living Room"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-gold/40 backdrop-blur-md text-gold text-[11px] font-bold tracking-[0.14em] uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              {company.heroBadge}
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-bold text-white leading-[1.04] tracking-tight mb-5">
              {company.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
              {company.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => navigate('catalogue')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold hover:bg-gold-light text-navy font-extrabold text-sm shadow-xl transition-all"
              >
                Explore Catalogue <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAssistantOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-bold text-sm transition-all"
              >
                <Bot className="w-4 h-4 text-tealbrand-light" /> Try AI Assistant
              </button>
              <button
                onClick={() => trackWhatsAppClick()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tealbrand hover:bg-tealbrand-light text-white font-bold text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Quote
              </button>
            </div>

            {/* Category quick pills */}
            <div className="mt-10 flex flex-wrap gap-2">
              {categories.slice(0, 5).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => navigate('catalogue', { category: cat.id })}
                  className="px-3.5 py-1.5 rounded-full bg-navy/60 border border-white/15 hover:border-gold/60 text-slate-200 hover:text-gold text-xs font-semibold backdrop-blur-sm transition-colors"
                >
                  {cat.id.replace(' Furniture', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Floating Demo Capability Card */}
          <div className="hidden xl:block absolute right-8 bottom-12 w-72 p-5 rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl border border-white/60 animate-float-slow">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-tealbrand">Project 1 · Live Demo</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <div className="text-sm font-extrabold text-navy mb-2">
              Zero-Code Admin Control
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Update banners, add products, adjust prices & manage AI-classified leads directly from the Admin Panel.
            </p>
            <button
              onClick={() => navigate('admin')}
              className="w-full py-2 rounded-xl bg-navy text-gold hover:bg-navy-light text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sliders className="w-3.5 h-3.5" /> Open Live Admin Panel
            </button>
          </div>
        </div>
      </section>

      {/* 2. TRUST & ACHIEVEMENTS BAR */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl shadow-elevated border border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {company.achievements.map((item, i) => (
            <div key={i} className="p-5 sm:p-6 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">{item.value}</div>
              <div className="text-xs font-bold text-tealbrand uppercase tracking-wider mt-1">{item.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. EXPLORE COLLECTIONS (6 Categories from PPT) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-tealbrand mb-2">
              Curated Categories
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Designed for Every Space
            </h2>
          </div>
          <button
            onClick={() => navigate('catalogue')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-tealbrand transition-colors self-start md:self-auto"
          >
            View All {products.length} Products <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => navigate('catalogue', { category: cat.id })}
                className="group relative h-64 rounded-2xl overflow-hidden text-left shadow-card hover:shadow-elevated transition-all duration-300 border border-slate-200"
              >
                <img
                  src={cat.image}
                  alt={cat.id}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-white/90 text-navy text-[10px] font-bold">
                  {count} {count === 1 ? 'item' : 'items'}
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h3 className="text-xl font-extrabold mb-1 group-hover:text-gold transition-colors">
                    {cat.id}
                  </h3>
                  <p className="text-xs text-slate-200 leading-snug">{cat.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. FEATURED FURNITURE */}
      <section className="bg-surface py-20 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-tealbrand mb-2">
                Signature Showcase
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
                Featured Furniture
              </h2>
              <p className="text-sm text-slate-500 mt-1.5 max-w-xl">
                Every product below is managed dynamically — edit prices, specs, or add new arrivals from the Admin Panel.
              </p>
            </div>
            <button
              onClick={() => navigate('catalogue')}
              className="px-5 py-2.5 rounded-full bg-navy text-white hover:bg-tealbrand text-xs font-bold transition-colors self-start md:self-auto flex items-center gap-2"
            >
              Browse Full Catalogue <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE BEFORE & AFTER SHOWCASE */}
      {featuredBeforeAfter && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tealbrand/10 text-tealbrand-dark text-[11px] font-bold uppercase tracking-wider mb-4">
                <Layers className="w-3.5 h-3.5" /> Before & After · Project Preview
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight mb-4 leading-tight">
                From Empty Shell to Bespoke Sanctuary
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {featuredBeforeAfter.summary}
              </p>
              <div className="space-y-2.5 mb-7">
                {[
                  'Matched camera before-and-after portfolio storytelling',
                  'Custom dimensions tailored to compact Indian apartments',
                  'Sneak peek of Project 2: AI Interior Designer roadmap',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-navy font-medium">
                    <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('projects')}
                  className="px-6 py-3 rounded-full bg-navy hover:bg-navy-light text-white text-xs font-bold transition-colors flex items-center gap-2"
                >
                  Explore All Projects <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setAssistantOpen(true)}
                  className="px-5 py-3 rounded-full border border-tealbrand/40 text-tealbrand-dark hover:bg-tealbrand/10 text-xs font-bold transition-colors"
                >
                  Request Custom Layout
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImage={featuredBeforeAfter.beforeImage}
                afterImage={featuredBeforeAfter.image}
                beforeLabel="Empty Room (Before)"
                afterLabel="Furnished (After)"
              />
            </div>
          </div>
        </section>
      )}

      {/* 6. STATIC VS DYNAMIC + AI FEATURES HIGHLIGHT (PPT Alignment Section!) */}
      <section className="bg-navy text-white py-20 relative overflow-hidden arch-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-bold uppercase tracking-wider mb-4">
              <Cpu className="w-3.5 h-3.5" /> Built Into This Demo Website
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              More Than a Brochure — An AI-Ready Dynamic Platform
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every capability from Project 1 (Slides 6 & 7 of the Digital Transformation Proposal) works interactively inside this live demo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Bot,
                title: 'AI Website Assistant',
                desc: 'Answers verified FAQs in English, Hindi & Marathi and logs qualified enquiries directly to CRM.',
                action: () => setAssistantOpen(true),
                cta: 'Try Chatbot',
              },
              {
                icon: Sliders,
                title: 'No-Code Admin Panel',
                desc: 'Employees add products, update prices, edit banners & manage blogs without touching code.',
                action: () => navigate('admin'),
                cta: 'Open Admin',
              },
              {
                icon: Search,
                title: 'AI Smart Product Search',
                desc: 'Understands everyday phrases like "walnut desk", "20 office chairs", or "sliding wardrobe".',
                action: () => navigate('catalogue'),
                cta: 'Test Search',
              },
              {
                icon: ShieldCheck,
                title: 'AI Enquiry Classification',
                desc: 'Auto-tags incoming leads as Bulk B2B, Custom Order, Showroom Visit, or Retail with priority.',
                action: () => navigate('admin'),
                cta: 'Inspect Leads',
              },
              {
                icon: FileText,
                title: 'AI Content Writing Helper',
                desc: 'Drafts crisp marketing descriptions for products and blogs right inside the Admin Panel.',
                action: () => navigate('admin'),
                cta: 'Try AI Writer',
              },
              {
                icon: TrendingUp,
                title: 'Website Analytics & CRM',
                desc: 'Tracks live page views, product interest, WhatsApp clicks, and AI chat interactions.',
                action: () => navigate('admin'),
                cta: 'View Dashboard',
              },
            ].map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/50 transition-all flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-tealbrand/20 border border-tealbrand/30 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-tealbrand-light" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4 flex-1">{feat.desc}</p>
                  <button
                    onClick={feat.action}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-gold-light transition-colors self-start"
                  >
                    {feat.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. NEW ARRIVALS */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-dark mb-2">
                Just Launched
              </div>
              <h2 className="text-3xl font-extrabold text-navy tracking-tight">
                New Arrivals
              </h2>
            </div>
            <button
              onClick={() => navigate('catalogue')}
              className="text-sm font-bold text-tealbrand hover:text-navy transition-colors"
            >
              See all →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* 8. TESTIMONIALS */}
      <section className="bg-surface py-20 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-tealbrand mb-2">
              Client Voices
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Trusted by Architects, Offices & Homeowners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-6 shadow-card border border-slate-200/80 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic mb-6 flex-1">
                  "{t.quote}"
                </p>
                <div className="pt-4 border-t border-slate-100">
                  <div className="font-bold text-navy text-sm">{t.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-navy via-navy-light to-tealbrand-dark p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-elevated relative overflow-hidden">
          <div className="max-w-xl">
            <div className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              Ready for Bulk B2B or Custom Orders?
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">
              Share your room dimensions or office chair count today.
            </h3>
            <p className="text-sm text-slate-200">
              Our Sales Team responds with verified specifications, timelines, and transparent quotations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => navigate('contact')}
              className="px-6 py-3.5 rounded-full bg-gold hover:bg-gold-light text-navy font-extrabold text-sm transition-colors"
            >
              Send Enquiry Form
            </button>
            <button
              onClick={() => trackWhatsAppClick()}
              className="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-sm transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
