import React, { useState, useMemo, useEffect } from 'react';
import { Search, Sparkles, SlidersHorizontal, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ProductCard } from '../components/ProductCard';
import { smartSearchProducts } from '../utils/aiHelpers';

export function CataloguePage() {
  const { products, categories } = useSite();
  const [selectedCat, setSelectedCat] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    if (window.__SC_INITIAL_CAT__) {
      setSelectedCat(window.__SC_INITIAL_CAT__);
      window.__SC_INITIAL_CAT__ = null;
    }
  }, []);

  const filtered = useMemo(() => {
    let list = query.trim() ? smartSearchProducts(products, query) : [...products];
    if (selectedCat !== 'All') {
      list = list.filter((p) => p.category === selectedCat);
    }
    if (availability !== 'All') {
      list = list.filter((p) => p.availability === availability);
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.price || 9999999) - (b.price || 9999999));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === 'new') {
      list.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
    }
    return list;
  }, [products, query, selectedCat, availability, sortBy]);

  const quickQueries = [
    'walnut desk',
    'office chair',
    'sliding wardrobe',
    'boardroom table',
    'modular sofa',
    'bedroom suite',
  ];

  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-navy text-white py-14 arch-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> AI-Powered Smart Catalogue
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
              Furniture Collection
            </h1>
            <p className="text-sm text-slate-300">
              Search in plain everyday language (English, Hinglish, or Marathi words like "kursi", "almirah", "meeting table").
            </p>
          </div>

          {/* AI Smart Search Bar */}
          <div className="mt-7 max-w-3xl">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-tealbrand-light absolute left-4" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Try: "ergonomic chair", "walnut office desk", "sliding wardrobe"...'
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white text-navy placeholder:text-slate-400 text-sm font-medium shadow-xl focus:outline-none focus:ring-2 focus:ring-gold"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-4 p-1 rounded-full hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-slate-400 font-semibold">Try AI search:</span>
              {quickQueries.map((q) => (
                <button
                  key={q}
                  onClick={() => setQuery(q)}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-tealbrand text-slate-200 hover:text-white text-[11px] font-medium transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Chips + Sort */}
        <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-200/80 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCat('All')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                selectedCat === 'All'
                  ? 'bg-navy text-white'
                  : 'bg-surface text-slate-600 hover:bg-slate-200'
              }`}
            >
              All ({products.length})
            </button>
            {categories.map((c) => {
              const count = products.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCat(c.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    selectedCat === c.id
                      ? 'bg-navy text-white'
                      : 'bg-surface text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c.id.replace(' Furniture', '')} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-surface border border-slate-200 text-xs font-semibold text-navy focus:outline-none"
            >
              <option value="All">All Status</option>
              <option value="In Stock">In Stock</option>
              <option value="Made to Order">Made to Order</option>
              <option value="Custom Build">Custom Build</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-surface border border-slate-200 text-xs font-semibold text-navy focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="new">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results Meta */}
        <div className="flex items-center justify-between mb-5 text-xs text-slate-500 font-medium">
          <span>
            Showing <strong className="text-navy">{filtered.length}</strong> product{filtered.length === 1 ? '' : 's'}
            {query.trim() ? ` matching "${query.trim()}"` : ''}
          </span>
          {(query || selectedCat !== 'All' || availability !== 'All') && (
            <button
              onClick={() => {
                setQuery('');
                setSelectedCat('All');
                setAvailability('All');
              }}
              className="text-tealbrand hover:text-navy font-bold"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-card">
            <p className="text-lg font-bold text-navy mb-2">No exact product match found</p>
            <p className="text-sm text-slate-500 mb-5">
              We also manufacture custom furniture to your dimensions. Clear filters or ask our Sales Team!
            </p>
            <button
              onClick={() => {
                setQuery('');
                setSelectedCat('All');
                setAvailability('All');
              }}
              className="px-5 py-2.5 rounded-full bg-tealbrand text-white text-xs font-bold"
            >
              Show All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
