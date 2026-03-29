'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const increment = end / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>);

}

const stats = [
{ value: 23, suffix: '+', label: 'Years of Excellence', desc: 'Since 2002, Ambattur' },
{ value: 500, suffix: '+', label: 'Industrial Clients', desc: 'Across Tamil Nadu & beyond' },
{ value: 50, suffix: '+', label: 'Product Variants', desc: 'Alloys, bars, ingots, coils' },
{ value: 99, suffix: '%', label: 'On-Time Delivery', desc: 'Supply chain reliability' }];


export default function LegacySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const words = [
  'We', 'do', 'not', 'just', 'supply', 'aluminium.',
  'We', 'engineer', 'reliability',
  'into', 'every', 'batch,',
  'every', 'alloy,', 'every',
  'long-term', 'partnership.'];

  const [activeWords, setActiveWords] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!textRef.current) return;
      const rect = textRef.current.getBoundingClientRect();
      const winH = window.innerHeight;
      const startReveal = winH * 0.9;
      const endReveal = winH * 0.2;
      let progress = (startReveal - rect.top) / (startReveal - endReveal);
      progress = Math.max(0, Math.min(1, progress));
      setActiveWords(Math.floor(progress * words.length));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [words.length]);

  // Animate section items on scroll
  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.stat-animate');
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 py-32 md:py-48"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 60% at 0% 50%, rgba(139,115,85,0.04) 0%, transparent 70%)'
        }} />
      

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 stat-animate opacity-100">
          <div className="section-divider" />
          <span
            className="uppercase font-semibold tracking-widest"
            style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.3em' }}>
            
            Our Legacy
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mb-32">
          {stats.map((stat, i) =>
          <div
            key={stat.label}
            className="stat-animate opacity-100 p-8 md:p-10"
            style={{
              borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              borderRight: '1px solid rgba(255,255,255,0.08)',
              borderTop: i >= 2 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              animationDelay: `${i * 0.12}s`
            }}>
            
              <div className="counter-num text-metallic mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2000 + i * 200} />
              </div>
              <p
              className="font-semibold mb-1"
              style={{ fontSize: '0.75rem', color: '#C8C8C8', letterSpacing: '0.05em' }}>
              
                {stat.label}
              </p>
              <p
              style={{ fontSize: '0.7rem', color: '#5A5A5A' }}>
              
                {stat.desc}
              </p>
            </div>
          )}
        </div>

        {/* Scroll Word Reveal */}
        <div ref={textRef} className="max-w-4xl mx-auto text-center">
          <p
            className="font-display font-light leading-relaxed"
            style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)', lineHeight: 1.4 }}>
            
            {words.map((word, i) =>
            <React.Fragment key={i}>
                <span
                className="reveal-word"
                style={{
                  opacity: i < activeWords ? 1 : 0.1,
                  transition: 'opacity 0.4s ease',
                  color: word === 'reliability' || word === 'precision' ? '#B89A72' : '#F0F0F0'
                }}>
                
                  {word}
                </span>
                {' '}
              </React.Fragment>
            )}
          </p>
        </div>

        {/* About Blurb */}
        <div className="grid md:grid-cols-2 gap-16 mt-32 items-center">
          <div className="stat-animate opacity-100">
            <h2
              className="font-display font-semibold mb-6 leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
              
              Built on{' '}
              <span className="text-bronze italic">trust.</span>
              <br />
              Driven by precision.
            </h2>
            <p style={{ color: '#6A6A6A', lineHeight: '1.9', fontSize: '0.9rem' }} className="mb-6">
              Founded in 2002 in the heart of Ambattur Industrial Estate, Meenatchi Metal has grown into one of Chennai&apos;s most trusted aluminium manufacturers. We serve automotive, construction, aerospace, and heavy engineering sectors — with unwavering consistency.
            </p>
            <p style={{ color: '#6A6A6A', lineHeight: '1.9', fontSize: '0.9rem' }}>
              Our philosophy is simple: every bar, every ingot, every coil must meet the exact specification our clients demand. No exceptions. No compromises.
            </p>
            <div className="flex items-center gap-6 mt-10">
              <div className="section-divider" style={{ width: '60px' }} />
              <span
                className="uppercase font-semibold tracking-widest"
                style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.25em' }}>
                
                ISO Compliant · BIS Certified · MSME Registered
              </span>
            </div>
          </div>

          {/* Visual accent */}
          <div
            className="stat-animate opacity-100 relative hidden md:block"
            style={{ height: '400px' }}>
            
            <div
              className="absolute inset-0 glass-card"
              style={{ borderRadius: '2px', overflow: 'hidden' }}>
              
              <img
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1adbd1250-1768457861696.png"
                alt="Industrial aluminium manufacturing facility with precision equipment"
                className="w-full h-full object-cover"
                style={{ opacity: 0.6 }} />
              
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(12,12,12,0.5) 0%, transparent 60%, rgba(139,115,85,0.1) 100%)'
                }} />
              
              <div
                className="absolute bottom-8 left-8"
                style={{
                  borderLeft: '2px solid #8B7355',
                  paddingLeft: '1rem'
                }}>
                
                <p
                  className="uppercase font-semibold"
                  style={{ fontSize: '0.55rem', color: '#B89A72', letterSpacing: '0.25em' }}>
                  
                  Manufacturing Floor
                </p>
                <p
                  className="font-display"
                  style={{ fontSize: '1.1rem', color: '#F0F0F0' }}>
                  
                  Ambattur Industrial Estate
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}