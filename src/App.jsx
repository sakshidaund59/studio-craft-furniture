import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LuxuryNavbar } from './components/luxury/LuxuryNavbar';
import { HeroSection } from './components/luxury/HeroSection';
import { AboutSection } from './components/luxury/AboutSection';
import { CollectionsSection } from './components/luxury/CollectionsSection';
import { ProductsSection } from './components/luxury/ProductsSection';
import { CraftsmanshipSection } from './components/luxury/CraftsmanshipSection';
import { InteriorExperienceSection } from './components/luxury/InteriorExperienceSection';
import { WhyChooseSection } from './components/luxury/WhyChooseSection';
import { TestimonialsSlider } from './components/luxury/TestimonialsSlider';
import { ContactSection, LuxuryFooter } from './components/luxury/ContactAndFooter';
import { ProductDetailModal } from './components/luxury/ProductDetailModal';

export default function App() {
  const [activeCollection, setActiveCollection] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [prefilledService, setPrefilledService] = useState('');

  const handleSelectCollection = (collectionId) => {
    setActiveCollection(collectionId);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquireProduct = (product) => {
    setPrefilledService(
      product.collectionLabel === 'Living Room'
        ? 'Living Room Furniture'
        : product.collectionLabel === 'Bedroom'
          ? 'Bedroom Furniture'
          : product.collectionLabel === 'Office'
            ? 'Office Furniture'
            : product.collectionLabel === 'Modular'
              ? 'Modular Furniture'
              : product.collectionLabel === 'Custom'
                ? 'Custom Furniture'
                : 'Dining Furniture'
    );
    setSelectedProduct(null);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-charcoal">
        <LuxuryNavbar />
        <main>
          <HeroSection />
          <AboutSection />
          <CollectionsSection onSelectCollection={handleSelectCollection} />
          <ProductsSection
            activeCollection={activeCollection}
            setActiveCollection={setActiveCollection}
            onOpenProduct={setSelectedProduct}
          />
          <CraftsmanshipSection />
          <InteriorExperienceSection />
          <WhyChooseSection />
          <TestimonialsSlider />
          <ContactSection prefilledService={prefilledService} />
        </main>
        <LuxuryFooter onSelectCollection={handleSelectCollection} />
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onInquire={handleInquireProduct}
        />
      </div>
    </MotionConfig>
  );
}
