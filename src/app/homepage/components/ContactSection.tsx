'use client';

import React, { useRef, useEffect, useState } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', requirement: '' });
  const [submitted, setSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Ensure client-side rendering for hydration safety
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const items = sectionRef.current?.querySelectorAll('.contact-animate');
    if (!items) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [mounted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Connect to your backend or Formspree/EmailJS here
    console.log("Enquiry Data:", formData);
    setSubmitted(true);
  };

  if (!mounted) return null;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-10 py-32 md:py-48 bg-black"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Background Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(139,115,85,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div
          className="contact-animate mb-16"
          style={{ 
            opacity: 0, 
            transform: 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease' 
          }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#8B7355]" />
            <span
              className="uppercase font-semibold tracking-widest"
              style={{ fontSize: '0.65rem', color: '#8B7355', letterSpacing: '0.3em' }}
            >
              Get In Touch
            </span>
          </div>
          <h2
            className="font-display font-semibold leading-tight text-white"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}
          >
            Start your <span className="italic text-[#B89A72]">enquiry.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          {/* Left: Contact Info */}
          <div
            className="contact-animate"
            style={{ 
              opacity: 0, 
              transform: 'translateY(20px)',
              transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s' 
            }}
          >
            {/* Location card */}
            <div className="p-8 mb-6 bg-white/5 backdrop-blur-sm border-l-2 border-[#8B7355]">
              <div className="flex gap-4 items-start">
                <div className="text-[#8B7355] shrink-0 mt-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="uppercase font-semibold mb-2 tracking-widest text-[#8B7355]" style={{ fontSize: '0.6rem' }}>Location</p>
                  <p className="font-medium text-[#F0F0F0] mb-1">Meenatchi Metal</p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Ambattur Industrial Estate<br />
                    Chennai – 600 058<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-8 mb-6 bg-white/5 backdrop-blur-sm border-l-2 border-[#8B7355]/30">
              <div className="flex gap-4 items-center">
                <div className="text-[#8B7355] shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l.91-1.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.5 16.5z" />
                  </svg>
                </div>
                <div>
                  <p className="uppercase font-semibold mb-1 tracking-widest text-[#8B7355]" style={{ fontSize: '0.6rem' }}>Direct Line</p>
                  <a href="tel:+919841811126" className="text-xl font-medium text-white hover:text-[#B89A72] transition-colors">
                    +91 98418 11126
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div
            className="contact-animate"
            style={{ 
              opacity: 0, 
              transform: 'translateY(20px)',
              transition: 'opacity 0.8s ease 0.25s, transform 0.8s ease 0.25s' 
            }}
          >
            {submitted ? (
              <div className="p-12 text-center bg-white/5 backdrop-blur-sm h-[400px] flex flex-col items-center justify-center gap-6">
                <div className="text-[#8B7355]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className="text-2xl font-medium text-white">Enquiry Received</h3>
                <p className="text-sm text-gray-500 max-w-[300px] leading-relaxed">
                  Our team will contact you within 2 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block uppercase font-semibold mb-2 text-[#8B7355] tracking-widest" style={{ fontSize: '0.6rem' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-[#8B7355] transition-colors"
                    suppressHydrationWarning
                  />
                </div>

                <div>
                  <label className="block uppercase font-semibold mb-2 text-[#8B7355] tracking-widest" style={{ fontSize: '0.6rem' }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-[#8B7355] transition-colors"
                    suppressHydrationWarning
                  />
                </div>

                <div>
                  <label className="block uppercase font-semibold mb-2 text-[#8B7355] tracking-widest" style={{ fontSize: '0.6rem' }}>
                    Requirement *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Material type, grade, quantity..."
                    value={formData.requirement}
                    onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 p-4 text-white focus:outline-none focus:border-[#8B7355] transition-colors resize-none"
                    suppressHydrationWarning
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button type="submit" className="bg-[#8B7355] hover:bg-[#B89A72] text-black font-bold py-4 px-8 flex-1 flex items-center justify-center gap-2 transition-all">
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}