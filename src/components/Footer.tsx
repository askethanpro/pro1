import React from 'react';
import AppLogo from '@/components/ui/AppLogo';


export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + Copyright */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <AppLogo size={24} iconName="CubeTransparentIcon" />
              <span
                className="font-display font-semibold tracking-widest uppercase text-xs"
                style={{ color: '#F0F0F0', letterSpacing: '0.2em' }}
              >
                Meenatchi Metal
              </span>
            </div>
            <span
              className="text-2xs uppercase tracking-widest hidden md:block"
              style={{ color: '#5A5A5A', letterSpacing: '0.15em', fontSize: '0.6rem' }}
            >
              © 2026 Meenatchi Metal. Est. 2002, Ambattur, Chennai.
            </span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-8">
            {['Products', 'About', 'Capabilities', 'Contact']?.map((item) => (
              <a
                key={item}
                href={`#${item?.toLowerCase()}`}
                className="text-2xs font-medium uppercase tracking-widest transition-colors duration-300"
                style={{ color: '#5A5A5A', fontSize: '0.65rem', letterSpacing: '0.15em' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8C8C8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#5A5A5A')}
              >
                {item}
              </a>
            ))}
            <a
              href="#"
              className="text-2xs font-medium uppercase tracking-widest transition-colors duration-300"
              style={{ color: '#5A5A5A', fontSize: '0.65rem', letterSpacing: '0.15em' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C8C8C8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#5A5A5A')}
            >
              Privacy
            </a>
          </nav>

          {/* Mobile copyright */}
          <p
            className="text-center md:hidden text-2xs uppercase tracking-widest"
            style={{ color: '#5A5A5A', fontSize: '0.6rem' }}
          >
            © 2026 Meenatchi Metal. Est. 2002, Chennai.
          </p>
        </div>
      </div>
    </footer>
  );
}