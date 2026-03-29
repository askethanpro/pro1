'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Link from 'next/link';

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-scrolled' : 'bg-transparent'
      }`}
      style={{ borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/homepage" className="flex items-center gap-3 group">
          <AppLogo
            size={32}
            iconName="CubeTransparentIcon"
            className="opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span
            className="font-display font-semibold tracking-widest uppercase text-sm"
            style={{ color: '#F0F0F0', letterSpacing: '0.25em' }}
          >
            Meenatchi Metal
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-2xs font-semibold uppercase tracking-widest transition-colors duration-300"
              style={{ color: '#8B8B8B', letterSpacing: '0.2em', fontSize: '0.65rem' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F0F0F0')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#8B8B8B')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, '#contact')}
            className="btn-primary hidden md:inline-flex"
          >
            Get Quote
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: '#C8C8C8',
                transform: mobileOpen ? 'rotate(45deg) translateY(3px)' : 'none',
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: '#C8C8C8',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: '#C8C8C8',
                transform: mobileOpen ? 'rotate(-45deg) translateY(-3px)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{
          maxHeight: mobileOpen ? '300px' : '0',
          background: 'rgba(12,12,12,0.96)',
          backdropFilter: 'blur(20px)',
          borderTop: mobileOpen ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <nav className="flex flex-col px-6 py-6 gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: '#9A9A9A' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, '#contact')}
            className="btn-primary self-start"
          >
            Get Quote
          </a>
        </nav>
      </div>
    </header>
  );
}