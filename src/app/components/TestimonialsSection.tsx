'use client';

import React, { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    quote: "Meenatchi Metal has been our primary supplier for 11 years. Their consistency in alloy composition is unmatched in the Chennai market. Zero rejections in the last three years.",
    name: "Ramachandran Pillai",
    role: "Head of Procurement",
    company: "Sundaram Auto Components, Ambattur",
    initial: "R",
  },
  {
    quote: "We shifted to Meenatchi Metal after two failed suppliers. Their on-time delivery record and material certificates have made our production planning predictable for the first time.",
    name: "Karthikeyan Subramaniam",
    role: "VP – Manufacturing",
    company: "Chennai Forgings Ltd, Guindy",
    initial: "K",
  },
  {
    quote: "The custom alloy blend they developed for our aerospace component reduced our machining rejection rate by 34%. Their technical team actually understands metallurgy.",
    name: "Priya Venkatesh",
    role: "Materials Engineer",
    company: "Aerostructures India, Siruseri",
    initial: "P",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.testi-animate');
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
      { threshold: 0.15 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-32 md:py-48"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 40% 50% at 20% 50%, rgba(139,115,85,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Label + Active Quote */}
          <div>
            <div
              className="testi-animate opacity-100 flex items-center gap-4 mb-10"
              style={{ transition: 'opacity 0.8s ease, transform 0.8s ease' }}
            >
              <div className="section-divider" />
              <span
                className="uppercase font-semibold tracking-widest"
                style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.3em' }}
              >
                Client Voices
              </span>
            </div>

            <div
              className="testi-animate opacity-100"
              style={{ transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s', minHeight: '280px' }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={t.name}
                  style={{
                    display: i === active ? 'block' : 'none',
                    animation: i === active ? 'fadeUpIn 0.6s ease' : 'none',
                  }}
                >
                  {/* Big quote mark */}
                  <div
                    className="font-display mb-4"
                    style={{ fontSize: '5rem', color: 'rgba(139,115,85,0.2)', lineHeight: 1, marginLeft: '-0.25rem' }}
                  >
                    "
                  </div>
                  <blockquote
                    className="font-display font-light mb-8"
                    style={{
                      fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                      color: '#C8C8C8',
                      lineHeight: 1.6,
                      fontStyle: 'italic',
                    }}
                  >
                    {t.quote}
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div
                      className="flex-shrink-0 flex items-center justify-center font-display font-semibold"
                      style={{
                        width: '44px',
                        height: '44px',
                        background: 'linear-gradient(135deg, #8B7355, #B89A72)',
                        color: '#fff',
                        fontSize: '1.1rem',
                      }}
                    >
                      {t.initial}
                    </div>
                    <div>
                      <p
                        className="font-semibold"
                        style={{ fontSize: '0.85rem', color: '#F0F0F0' }}
                      >
                        {t.name}
                      </p>
                      <p style={{ fontSize: '0.72rem', color: '#5A5A5A' }}>
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation dots */}
            <div className="flex items-center gap-3 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  style={{
                    width: i === active ? '32px' : '8px',
                    height: '2px',
                    background: i === active ? '#8B7355' : 'rgba(255,255,255,0.15)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'width 0.4s cubic-bezier(0.16,1,0.3,1), background 0.3s ease',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: Trust Badges */}
          <div className="space-y-4">
            {[
              {
                title: 'Trusted by 500+ industrial clients',
                desc: 'Across automotive, construction, aerospace, and defence sectors in Tamil Nadu.',
              },
              {
                title: 'ISO-compliant quality processes',
                desc: 'Every batch tested for composition, hardness, and dimensional accuracy before dispatch.',
              },
              {
                title: 'MSME registered. BIS certified.',
                desc: 'Recognized by Government of India. Eligible for public sector procurement.',
              },
              {
                title: 'Zero-tolerance rejection policy',
                desc: 'If a batch doesn\'t meet spec, it doesn\'t leave our facility. No exceptions.',
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="testi-animate opacity-100 glass-card"
                style={{
                  padding: '1.5rem 2rem',
                  transition: `opacity 0.8s ease ${0.2 + i * 0.1}s, transform 0.8s ease ${0.2 + i * 0.1}s`,
                  display: 'flex',
                  gap: '1.25rem',
                  alignItems: 'flex-start',
                }}
              >
                <div
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: '#8B7355' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <p
                    className="font-semibold mb-1"
                    style={{ fontSize: '0.85rem', color: '#F0F0F0' }}
                  >
                    {item.title}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#5A5A5A', lineHeight: '1.7' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}