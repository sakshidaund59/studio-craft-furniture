import React, { useState } from 'react';
import { Menu, X, MessageCircle, ShieldCheck, ArrowUpRight, Sparkles, Phone, Mail, MapPin, RotateCcw } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function Header() {
  const { company, activePage, navigate, trackWhatsAppClick, setAssistantOpen, enquiries } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const newLeadsCount = enquiries.filter((e) => e.status === 'New').length;

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'catalogue', label: 'Catalogue' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Insights' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNav = (id) => {
    navigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Editable Announcement Bar (Dynamic Admin Preview) */}
      {company.promoBanner && activePage !== 'admin' && (
        <div className="bg-navy text-white/95 text-xs py-2 px-4 border-b border-white/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 truncate">
              <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="truncate font-medium">{company.promoBanner}</span>
            </div>
            <button
              onClick={() => handleNav('admin')}
              className="hidden sm:inline-flex items-center gap-1 text-gold hover:text-gold-light font-semibold shrink-0 transition-colors"
            >
              Open Admin Panel <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Sticky Navbar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 sm:gap-3 text-left group min-w-0 shrink"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-navy flex items-center justify-center relative overflow-hidden shadow-sm shrink-0">
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-gold rounded-sm rotate-12 group-hover:rotate-0 transition-transform duration-300" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-tealbrand" />
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-navy tracking-wider text-sm sm:text-base leading-none truncate">
                {company.name}
              </div>
              <div className="text-[9px] sm:text-[10px] tracking-[0.16em] text-tealbrand font-semibold uppercase mt-1 truncate">
                Furniture Studio
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all ${
                    active
                      ? 'bg-navy text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setAssistantOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-tealbrand/30 bg-tealbrand/5 text-tealbrand-dark hover:bg-tealbrand/10 text-xs font-bold transition-all"
              title="Ask AI Website Assistant"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Ask AI</span>
            </button>

            <button
              onClick={() => handleNav('admin')}
              className={`relative inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full text-xs font-bold transition-all border ${
                activePage === 'admin'
                  ? 'bg-gold text-navy border-gold shadow-sm'
                  : 'bg-navy/5 text-navy border-navy/15 hover:bg-navy hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden min-[340px]:inline">Admin</span>
              {newLeadsCount > 0 && activePage !== 'admin' && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-tealbrand text-white text-[10px] font-bold">
                  {newLeadsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => trackWhatsAppClick()}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tealbrand hover:bg-tealbrand-dark text-white text-sm font-semibold shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 rounded-lg text-navy hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-elevated px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activePage === item.id
                  ? 'bg-navy text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                setAssistantOpen(true);
              }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-navy/5 text-navy text-sm font-semibold"
            >
              <Sparkles className="w-4 h-4 text-tealbrand" /> Ask AI
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                trackWhatsAppClick();
              }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-tealbrand text-white text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { company, categories, navigate, trackWhatsAppClick, resetDemoData } = useSite();

  return (
    <footer className="bg-navy text-slate-300 relative overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-tealbrand via-gold to-tealbrand" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center relative">
              <div className="w-4 h-4 border-2 border-gold rounded-sm rotate-12" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tealbrand" />
            </div>
            <div>
              <div className="font-extrabold text-white tracking-wider text-base leading-none">{company.name}</div>
              <div className="text-[10px] tracking-[0.18em] text-tealbrand-light uppercase mt-1">Furniture Studio</div>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed mb-5">
            {company.tagline}. Dynamic Company Website Demo — Project 1 of the Digital Transformation & AI Roadmap.
          </p>
          <button
            onClick={() => trackWhatsAppClick()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tealbrand hover:bg-tealbrand-light text-white text-xs font-bold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" /> Quick WhatsApp Enquiry
          </button>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ['home', 'Home'],
              ['about', 'About & Manufacturing'],
              ['catalogue', 'Product Catalogue'],
              ['projects', 'Projects & Before/After'],
              ['blog', 'Insights & Guides'],
              ['contact', 'Contact & Showroom'],
              ['admin', 'Dynamic Admin Panel'],
            ].map(([id, label]) => (
              <li key={id}>
                <button
                  onClick={() => navigate(id)}
                  className="text-slate-400 hover:text-gold transition-colors"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Collections</h4>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => navigate('catalogue', { category: c.id })}
                  className="text-slate-400 hover:text-tealbrand-light transition-colors"
                >
                  {c.id}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Showroom & Factory</h4>
          <div className="space-y-3 text-sm text-slate-400">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>{company.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-tealbrand-light shrink-0" />
              <span>{company.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-tealbrand-light shrink-0" />
              <span className="break-all">{company.email}</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-4">{company.hours}</p>
        </div>
      </div>

      {/* Bottom Legal / Demo Note */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {company.name}. <span className="text-slate-500">Illustrative Demo Website — replace company branding & specs anytime via Admin Panel.</span>
          </div>
          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-gold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        </div>
      </div>
    </footer>
  );
}
