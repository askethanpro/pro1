'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import LegacySection from './components/LegacySection';
import ProductsSection from './components/ProductsSection';
import WhyChooseSection from './components/WhyChooseSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import FloatingCTA from './components/FloatingCTA';

// Structured data
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Meenatchi Metal',
  description:
    'Premium aluminium manufacturer and supplier in Ambattur Industrial Estate, Chennai. Supplying alloys, bars, ingots, and coils since 2002.',
  foundingDate: '2002',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ambattur Industrial Estate',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600058',
    addressCountry: 'IN',
  },
  telephone: '+91-98418-11126',
  areaServed: 'IN',
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Meenatchi Metal — Precision Aluminium, Engineered for Excellence',
  description:
    'B2B aluminium manufacturer in Chennai supplying alloys, bars, ingots, and coils to industrial clients since 2002.',
  url: '/homepage',
  isPartOf: { '@type': 'WebSite', name: 'AluminiumCo' },
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'AluminiumCo',
  image: '/assets/images/app_logo.png',
  telephone: '+91-98418-11126',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ambattur Industrial Estate',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600058',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 09:00-18:00',
  priceRange: '₹₹',
};

export default function HomepageClient() {
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      {/* Grid background overlay */}
      <div className="grid-overlay" aria-hidden="true">
        <div className="grid-inner">
          {[...Array(5)]?.map((_, i) => (
            <div key={i} className="grid-line-v" />
          ))}
        </div>
      </div>
      {/* Noise texture */}
      <div className="noise-overlay" aria-hidden="true" />
      {/* Navigation */}
      <Header />
      {/* Main Content */}
      <main>
        <HeroSection />
        <LegacySection />
        <ProductsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      {/* Footer */}
      <Footer />
      {/* Floating CTA */}
      <FloatingCTA />
    </>
  );
}
