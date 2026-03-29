'use client';

import React, { useEffect, useRef } from 'react';

export default function HeroSection() {
  const barRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth - 0.5) * 2;
      mouseY = (e.clientY / innerHeight - 0.5) * 2;
    };

    const animate = () => {
      if (barRef.current) {
        const tiltX = mouseY * -8;
        const tiltY = mouseX * 10;
        barRef.current.style.transform = `rotateX(${-15 + tiltX}deg) rotateY(${tiltY}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Parallax on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const parallaxEl = heroRef.current.querySelector('.hero-parallax') as HTMLElement;
      if (parallaxEl) {
        parallaxEl.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
      style={{ paddingTop: '100px' }}
    >
      {/* Atmospheric depth layers */}
      <div
        className="hero-parallax absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 70% 40%, rgba(139,115,85,0.07) 0%, transparent 70%)',
          zIndex: 1,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%',
          right: '10%',
          width: '600px',
          height: '600px',
          background:
            'radial-gradient(ellipse, rgba(200,200,200,0.03) 0%, transparent 70%)',
          zIndex: 1,
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />

      {/* Left Decorative Panel */}
      <div
        className="absolute left-8 lg:left-16 top-1/2 hidden lg:block"
        style={{
          transform: 'translateY(-50%)',
          zIndex: 2,
          animation: 'fadeIn 1.5s ease 0.8s both',
        }}
      >
        <div
          className="flex flex-col gap-2"
          style={{ borderLeft: '1px solid rgba(200,200,200,0.1)', paddingLeft: '1.5rem' }}
        >
          {[
            { label: 'Est.', value: '2002' },
            { label: 'Location', value: 'Ambattur' },
            { label: 'Grade', value: 'A1' },
          ].map((item) => (
            <div key={item.label} className="mb-4">
              <p
                className="uppercase font-semibold"
                style={{ fontSize: '0.55rem', letterSpacing: '0.25em', color: '#5A5A5A' }}
              >
                {item.label}
              </p>
              <p
                className="font-display font-medium"
                style={{ fontSize: '1rem', color: '#9A9A9A', letterSpacing: '0.05em' }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Decorative Panel */}
      <div
        className="absolute right-8 lg:right-16 top-1/2 hidden lg:block"
        style={{
          transform: 'translateY(-50%)',
          zIndex: 2,
          animation: 'fadeIn 1.5s ease 1s both',
        }}
      >
        <div
          className="flex flex-col gap-2"
          style={{ borderRight: '1px solid rgba(200,200,200,0.1)', paddingRight: '1.5rem', textAlign: 'right' }}
        >
          {[
            { label: 'Alloys', value: '50+' },
            { label: 'Clients', value: '500+' },
            { label: 'Years', value: '23' },
          ].map((item) => (
            <div key={item.label} className="mb-4">
              <p
                className="uppercase font-semibold"
                style={{ fontSize: '0.55rem', letterSpacing: '0.25em', color: '#5A5A5A' }}
              >
                {item.label}
              </p>
              <p
                className="font-display font-medium text-bronze"
                style={{ fontSize: '1rem', letterSpacing: '0.05em' }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-3 mb-10"
          style={{ animation: 'fadeUpIn 0.8s ease 0.2s both' }}
        >
          <span
            className="block"
            style={{ width: '32px', height: '1px', background: 'linear-gradient(to right, transparent, #8B7355)' }}
          />
          <span
            className="uppercase font-semibold tracking-widest"
            style={{ fontSize: '0.6rem', color: '#B89A72', letterSpacing: '0.35em' }}
          >
            Ambattur Industrial Estate · Chennai
          </span>
          <span
            className="block"
            style={{ width: '32px', height: '1px', background: 'linear-gradient(to left, transparent, #8B7355)' }}
          />
        </div>

        {/* 3D Aluminium Bar */}
        <div
          className="aluminium-scene flex justify-center mb-10"
          style={{ animation: 'scaleIn 1s ease 0.4s both', height: '160px', alignItems: 'center' }}
        >
          <div
            style={{
              width: '200px',
              height: '60px',
              transformStyle: 'preserve-3d',
              animation: 'barRotate 12s linear infinite',
              position: 'relative',
            }}
            ref={barRef}
          >
            {/* Front face */}
            <div
              style={{
                position: 'absolute',
                width: '200px',
                height: '60px',
                background: 'linear-gradient(180deg, #D8D8D8 0%, #A8A8A8 50%, #888888 100%)',
                transform: 'translateZ(25px)',
                boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.3)',
              }}
            />
            {/* Back face */}
            <div
              style={{
                position: 'absolute',
                width: '200px',
                height: '60px',
                background: 'linear-gradient(180deg, #888888 0%, #686868 100%)',
                transform: 'translateZ(-25px) rotateY(180deg)',
              }}
            />
            {/* Right face */}
            <div
              style={{
                position: 'absolute',
                width: '50px',
                height: '60px',
                background: 'linear-gradient(180deg, #B8B8B8 0%, #787878 100%)',
                transform: 'rotateY(90deg) translateZ(175px)',
              }}
            />
            {/* Left face */}
            <div
              style={{
                position: 'absolute',
                width: '50px',
                height: '60px',
                background: 'linear-gradient(180deg, #C8C8C8 0%, #909090 100%)',
                transform: 'rotateY(-90deg) translateZ(25px)',
              }}
            />
            {/* Top face */}
            <div
              style={{
                position: 'absolute',
                width: '200px',
                height: '50px',
                background: 'linear-gradient(135deg, #E8E8E8 0%, #C0C0C0 50%, #A0A0A0 100%)',
                transform: 'rotateX(90deg) translateZ(-25px)',
              }}
            />
            {/* Bottom face */}
            <div
              style={{
                position: 'absolute',
                width: '200px',
                height: '50px',
                background: 'linear-gradient(135deg, #606060 0%, #484848 100%)',
                transform: 'rotateX(-90deg) translateZ(85px)',
              }}
            />
          </div>
        </div>

        {/* Main Headline */}
        <h1
          className="font-display font-semibold leading-none mb-6"
          style={{
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            letterSpacing: '-0.02em',
            animation: 'fadeUpIn 1s ease 0.5s both',
          }}
        >
          <span className="text-metallic block">Precision</span>
          <span
            className="block italic"
            style={{ color: '#F0F0F0', fontWeight: 300 }}
          >
            Aluminium.
          </span>
        </h1>

        <p
          className="font-display font-light text-center"
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
            color: '#8B8B8B',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '2rem',
            animation: 'fadeUpIn 0.9s ease 0.7s both',
          }}
        >
          Engineered for Excellence
        </p>

        <p
          className="max-w-xl mx-auto text-center mb-10"
          style={{
            fontSize: '0.875rem',
            color: '#6A6A6A',
            lineHeight: '1.8',
            animation: 'fadeUpIn 0.9s ease 0.85s both',
          }}
        >
          Trusted by industrial manufacturers across Tamil Nadu since 2002.
          Alloys, bars, ingots, coils — delivered with zero-compromise precision.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'fadeUpIn 0.9s ease 1s both' }}
        >
          <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Get Quote
          </a>
          <a href="#products" className="btn-outline" onClick={(e) => { e.preventDefault(); document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View Products
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-10 left-1/2 flex flex-col items-center gap-2"
        style={{ transform: 'translateX(-50%)', animation: 'fadeIn 1s ease 1.5s both', zIndex: 10 }}
      >
        <span
          className="uppercase font-semibold tracking-widest"
          style={{ fontSize: '0.5rem', color: '#5A5A5A', letterSpacing: '0.3em' }}
        >
          Scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '48px',
            background: 'linear-gradient(to bottom, #8B7355, transparent)',
          }}
        />
      </div>
    </section>
  );
}