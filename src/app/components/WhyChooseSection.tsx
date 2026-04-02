'use client';

import React, { useEffect, useRef } from 'react';

const reasons = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Certified Quality',
    sub: 'ISO & BIS Compliant',
    desc: 'Every batch undergoes spectroscopic analysis and mechanical testing. We supply material test certificates (MTC) with every order.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: '99% On-Time Delivery',
    sub: 'Supply Chain Reliability',
    desc: 'Our logistics network covers all of Tamil Nadu. Same-day dispatch available for in-stock materials. No production line stoppages.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Competitive Pricing',
    sub: 'No Hidden Costs',
    desc: 'Direct manufacturer pricing with volume discounts. Transparent quotations with no surprise surcharges — ever.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: '23 Years Experience',
    sub: 'Industry Expertise',
    desc: 'Deep knowledge across automotive, construction, and heavy engineering verticals. Our team speaks your industry language.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Custom Alloy Blends',
    sub: 'Made-to-Specification',
    desc: 'Non-standard alloy compositions, custom profiles, and bespoke specifications. If you can spec it, we can manufacture it.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Pan-India Delivery',
    sub: 'Logistics Network',
    desc: 'Strategically located in Ambattur Industrial Estate with direct access to NH-16 and Chennai Port for rapid dispatch.',
  },
];

export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.why-animate');
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative z-10 py-32 md:py-48"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'linear-gradient(180deg, #0C0C0C 0%, #0F0F0F 100%)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,115,85,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className="why-animate opacity-100 flex items-center justify-center gap-4 mb-6"
            style={{ transition: 'opacity 0.8s ease, transform 0.8s ease' }}
          >
            <div className="section-divider" />
            <span
              className="uppercase font-semibold tracking-widest"
              style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.3em' }}
            >
              Why Meenatchi Metal
            </span>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, var(--color-bronze), transparent)' }} />
          </div>
          <h2
            className="why-animate opacity-100 font-display font-semibold leading-tight"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              letterSpacing: '-0.02em',
              transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s',
            }}
          >
            The standard others{' '}
            <span className="text-bronze italic">measure against.</span>
          </h2>
        </div>

        {/* Asymmetric Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.05)' }}>
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="why-animate opacity-100 group"
              style={{
                background: 'var(--color-bg)',
                padding: '2.5rem',
                transition: `opacity 0.8s ease ${i * 0.08}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s, background 0.3s ease`,
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(139,115,85,0.04)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'var(--color-bg)';
              }}
            >
              {/* Icon */}
              <div
                className="mb-6"
                style={{
                  color: '#8B7355',
                  transition: 'color 0.3s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                }}
              >
                {reason.icon}
              </div>

              {/* Content */}
              <h3
                className="font-display font-medium mb-1"
                style={{ fontSize: '1.15rem', color: '#F0F0F0', letterSpacing: '-0.01em' }}
              >
                {reason.title}
              </h3>
              <p
                className="uppercase font-semibold mb-4"
                style={{ fontSize: '0.55rem', color: '#8B7355', letterSpacing: '0.2em' }}
              >
                {reason.sub}
              </p>
              <p
                style={{ fontSize: '0.82rem', color: '#6A6A6A', lineHeight: '1.8' }}
              >
                {reason.desc}
              </p>

              {/* Bottom accent line */}
              <div
                className="mt-8"
                style={{
                  width: '0px',
                  height: '1px',
                  background: 'linear-gradient(to right, #8B7355, transparent)',
                  transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1)',
                }}
                ref={(el) => {
                  if (el) {
                    const parent = el.closest('.why-animate') as HTMLElement;
                    if (parent) {
                      parent.addEventListener('mouseenter', () => { el.style.width = '60px'; });
                      parent.addEventListener('mouseleave', () => { el.style.width = '0px'; });
                    }
                  }
                }}
              />
            </div>
          ))}
        </div>

        {/* Process / Capability strip */}
        <div
          className="mt-24 why-animate opacity-100"
          style={{
            transition: 'opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s',
            border: '1px solid rgba(255,255,255,0.06)',
            padding: '3rem',
          }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p
                className="uppercase font-semibold mb-2"
                style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.25em' }}
              >
                Manufacturing Capacity
              </p>
              <h3
                className="font-display font-medium"
                style={{ fontSize: '1.5rem', color: '#F0F0F0' }}
              >
                500+ MT monthly output
              </h3>
            </div>
            <div className="hidden md:block" style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.08)' }} />
            <div>
              <p className="uppercase font-semibold mb-2" style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.25em' }}>
                Workforce
              </p>
              <h3 className="font-display font-medium" style={{ fontSize: '1.5rem', color: '#F0F0F0' }}>
                120+ skilled operators
              </h3>
            </div>
            <div className="hidden md:block" style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.08)' }} />
            <div>
              <p className="uppercase font-semibold mb-2" style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.25em' }}>
                Testing Equipment
              </p>
              <h3 className="font-display font-medium" style={{ fontSize: '1.5rem', color: '#F0F0F0' }}>
                OES Spectrometer · UTM · CMM
              </h3>
            </div>
            <div className="hidden md:block" style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.08)' }} />
            <div>
              <p className="uppercase font-semibold mb-2" style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.25em' }}>
                Sectors Served
              </p>
              <h3 className="font-display font-medium" style={{ fontSize: '1.5rem', color: '#F0F0F0' }}>
                Auto · Aero · Infra · Defence
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}