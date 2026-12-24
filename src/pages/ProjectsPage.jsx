import React, { useState } from 'react';
import { MapPin, Calendar, Layers, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

export function ProjectsPage() {
  const { projects, navigate } = useSite();
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const heroBA = projects.find((p) => p.isBeforeAfter);

  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-navy text-white py-14 arch-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-gold mb-2">
            Completed Portfolio
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
            Projects & Transformations
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Corporate boardrooms, commercial interiors, and bespoke residential transformations — add new case studies live inside the Admin Panel.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Highlighted Before & After */}
        {heroBA && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-elevated grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImage={heroBA.beforeImage}
                afterImage={heroBA.image}
                beforeLabel="Before (Empty Room)"
                afterLabel="After (Furnished)"
              />
            </div>
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tealbrand/10 text-tealbrand-dark text-[11px] font-bold uppercase tracking-wider mb-3">
                <Layers className="w-3.5 h-3.5" /> Interactive Case Study
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-3">{heroBA.title}</h2>
              <div className="flex flex-wrap gap-3 text-xs text-slate-500 font-semibold mb-4">
                <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-tealbrand" /> {heroBA.location}</span>
                <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-gold" /> {heroBA.year}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{heroBA.summary}</p>
              <div className="p-3.5 rounded-xl bg-surface border border-slate-200 text-xs text-navy font-semibold mb-6">
                Scope: {heroBA.scope}
              </div>
              <button
                onClick={() => navigate('contact')}
                className="px-6 py-3 rounded-full bg-navy hover:bg-tealbrand text-white text-xs font-bold transition-colors inline-flex items-center gap-2"
              >
                Plan a Similar Project <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Filter & Project Grid */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-extrabold text-navy">All Showcase Projects</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    filter === cat ? 'bg-navy text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((proj) => (
              <div key={proj.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-card hover:shadow-elevated transition-all flex flex-col">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy/90 text-gold text-[10px] font-bold uppercase tracking-wider">
                    {proj.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold mb-2">
                    <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-tealbrand" /> {proj.location}</span>
                    <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-gold" /> {proj.year}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-navy mb-2">{proj.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">{proj.summary}</p>
                  <div className="pt-3 border-t border-slate-100 text-[11px] font-bold text-tealbrand-dark">
                    Scope: {proj.scope}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
