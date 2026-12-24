import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../../data/luxuryData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#collections', label: 'Collections' },
  { href: '#products', label: 'Products' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export function LuxuryNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(NAV_LINKS[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href) => {
    setActive(href);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full px-4 sm:px-7 h-14 sm:h-16 flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'glass-nav-scrolled' : 'glass-nav'
        }`}
      >
        {/* Minimal Architectural Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="flex items-center gap-3 group shrink-0"
        >
          <span className="w-8 h-8 rounded-full border border-walnut/40 bg-white/70 flex items-center justify-center relative overflow-hidden">
            <span className="w-3.5 h-3.5 border border-walnut rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            <span className="absolute w-1.5 h-1.5 rounded-full bg-gilded" />
          </span>
          <div className="leading-none">
            <div className="font-display font-semibold text-charcoal tracking-[0.16em] text-base sm:text-lg">
              {BRAND.name}
            </div>
            <div className="text-[9px] uppercase tracking-[0.24em] text-walnut/80 font-medium mt-0.5 hidden min-[380px]:block">
              {BRAND.subtitle}
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`relative px-4 py-2 text-[12px] tracking-[0.08em] uppercase font-medium transition-colors duration-300 ${
                  isActive ? 'text-walnut' : 'text-charcoal/75 hover:text-charcoal'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="luxury-nav-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute bottom-1 left-4 right-4 h-[1.5px] bg-gilded rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-charcoal hover:bg-walnut/10 transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto lg:hidden max-w-md mx-auto mt-3 rounded-3xl glass-nav-scrolled p-4 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`px-4 py-3 rounded-2xl text-sm tracking-[0.06em] uppercase font-medium transition-colors ${
                  active === item.href
                    ? 'bg-walnut text-ivory'
                    : 'text-charcoal hover:bg-champagne/30'
                }`}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
