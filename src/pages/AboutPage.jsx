import React from 'react';
import { Award, Compass, Target, Factory, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const MANUFACTURING_STAGES = [
  { step: '01', name: 'Raw Material', desc: 'Seasoned walnut, oak & E1 engineered boards inspected.' },
  { step: '02', name: 'CNC Cutting', desc: 'Millimeter-accurate panel sizing & minimal wastage.' },
  { step: '03', name: 'Processing', desc: 'Edge banding, drilling & concealed hardware grooves.' },
  { step: '04', name: 'Assembly', desc: 'Precision joinery & dry-fit structural checks.' },
  { step: '05', name: 'Finishing', desc: 'Satin matte lacquer, oil coats & surface polish.' },
  { step: '06', name: 'Quality Check', desc: 'Multi-point dimension, stability & visual audit.' },
  { step: '07', name: 'Packaging', desc: 'Edge-protected multi-layer safe transit crating.' },
  { step: '08', name: 'Dispatch', desc: 'Scheduled delivery & on-site team installation.' },
];

export function AboutPage() {
  const { company, navigate } = useSite();

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-navy text-white py-16 sm:py-20 arch-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-gold mb-3">
              About {company.name} · Est. {company.founded} (Demo)
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-5">
              Precision Craftsmanship Meets Digital Excellence
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-7">
              {company.aboutStory}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('catalogue')}
                className="px-6 py-3 rounded-full bg-gold hover:bg-gold-light text-navy font-extrabold text-sm transition-colors flex items-center gap-2"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('contact')}
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-colors"
              >
                Schedule Factory Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="/images/workshop-factory.jpg"
                alt="Modern Furniture Manufacturing Workshop"
                className="w-full h-full object-cover aspect-[16/10]"
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-2 text-right">
              Illustrative manufacturing facility view — replaceable via Admin Panel.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-surface border border-slate-200/80">
            <div className="w-12 h-12 rounded-2xl bg-navy text-gold flex items-center justify-center mb-5">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-navy mb-3">Our Vision</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{company.vision}</p>
          </div>
          <div className="p-8 rounded-3xl bg-navy text-white border border-navy-light">
            <div className="w-12 h-12 rounded-2xl bg-tealbrand/25 text-tealbrand-light flex items-center justify-center mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold mb-3">Our Mission</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{company.mission}</p>
          </div>
        </div>
      </section>

      {/* 8-Stage Manufacturing Workflow (From Slide 18!) */}
      <section className="bg-surface py-20 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-tealbrand mb-2">
              <Factory className="w-4 h-4" /> Infrastructure & Workflow
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              8-Stage Production Management Pipeline
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Standardized workflow designed for clear stage tracking, reduced material wastage, and dependable dispatch schedules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MANUFACTURING_STAGES.map((s, idx) => (
              <div
                key={s.step}
                className="relative bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:border-tealbrand/50 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg bg-navy text-gold text-xs font-extrabold">
                    {s.step}
                  </span>
                  {idx < 7 && <span className="text-tealbrand text-xs font-bold">→</span>}
                </div>
                <h3 className="font-bold text-navy text-base mb-1">{s.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-gold-dark mb-2">
              <Award className="w-4 h-4" /> Standards & Assurance
            </div>
            <h2 className="text-3xl font-extrabold text-navy tracking-tight">
              Quality Standards & Certifications
            </h2>
          </div>
          <span className="text-xs text-slate-400">Sample cards — customize to exact client certificates</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {company.certifications.map((cert, i) => (
            <div key={i} className="p-6 rounded-2xl border border-slate-200 bg-white shadow-card">
              <CheckCircle2 className="w-6 h-6 text-tealbrand mb-3" />
              <h3 className="font-bold text-navy text-sm mb-1.5">{cert.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{cert.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
