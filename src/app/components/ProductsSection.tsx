'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const products = [
{
  id: 1,
  name: 'Aluminium Alloys',
  grade: 'Series 1xxx – 7xxx',
  spec: 'Custom composition · Heat-treatable grades available',
  desc: 'Precision-formulated aluminium alloys for structural, automotive, and aerospace applications. Available in custom compositions per client spec.',
  image: "https://images.unsplash.com/photo-1638264767524-264ae4d4381a",
  alt: 'Shiny aluminium alloy rods arranged in parallel on industrial surface',
  tag: 'Core Product',
  span: 'col-span-1 md:col-span-2',
  tall: false
},
{
  id: 2,
  name: 'Aluminium Bars',
  grade: 'Solid · Hollow · Hex',
  spec: 'Lengths up to 6m · Custom cutting available',
  desc: 'Extruded aluminium bars in round, square, flat, and hex profiles. Manufactured to DIN, IS, and ASTM standards.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1780710c9-1766757226514.png",
  alt: 'Stack of silver aluminium bars in industrial warehouse with metallic sheen',
  tag: 'High Volume',
  span: 'col-span-1',
  tall: true
},
{
  id: 3,
  name: 'Aluminium Ingots',
  grade: 'LM-Series · 99.5% Purity',
  spec: 'T-bar · Sow · Standard formats',
  desc: 'High-purity aluminium ingots for casting and remelting. Consistent composition, minimal impurities, reliable density.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d9faad5f-1772664447555.png",
  alt: 'Raw aluminium ingots stacked in metallic silver blocks at foundry',
  tag: 'Foundry Grade',
  span: 'col-span-1',
  tall: true
},
{
  id: 4,
  name: 'Aluminium Coils',
  grade: '1050 · 1060 · 3003 · 5052',
  spec: 'Thickness 0.2mm – 6mm · Width up to 1800mm',
  desc: 'Cold-rolled and hot-rolled aluminium coils for sheet metal fabrication, roofing, packaging, and industrial applications.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f986f714-1767717378918.png",
  alt: 'Large aluminium coils in industrial facility with metallic roll surface',
  tag: 'Sheet & Roll',
  span: 'col-span-1 md:col-span-2',
  tall: false
},
{
  id: 5,
  name: 'Custom Industrial Materials',
  grade: 'Bespoke Specification',
  spec: 'Minimum order negotiable · Delivery across India',
  desc: 'Custom-alloyed materials engineered to your exact requirement. From unique alloy blends to non-standard profiles — we manufacture to spec.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12eeb6c6d-1772055149420.png",
  alt: 'Precision industrial metal components and custom aluminium parts on workbench',
  tag: 'Custom Order',
  span: 'col-span-1 md:col-span-3',
  tall: false
}];


export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.product-animate');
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
      id="products"
      className="relative z-10 py-32 md:py-48"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 60% at 100% 50%, rgba(139,115,85,0.04) 0%, transparent 70%)'
        }} />
      

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div
            className="product-animate opacity-100"
            style={{ transition: 'opacity 0.8s ease, transform 0.8s ease' }}>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="section-divider" />
              <span
                className="uppercase font-semibold tracking-widest"
                style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.3em' }}>
                
                Product Range
              </span>
            </div>
            <h2
              className="font-display font-semibold leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}>
              
              Industrial{' '}
              <span className="text-bronze italic">Grade</span>
              <br />
              Materials
            </h2>
          </div>
          <p
            className="product-animate opacity-100 max-w-sm"
            style={{
              fontSize: '0.85rem',
              color: '#6A6A6A',
              lineHeight: '1.8',
              transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s'
            }}>
            
            Every material in our range is manufactured to exact industrial standards. No compromise on grade, composition, or tolerance.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((product, i) =>
          <div
            key={product.id}
            className={`product-animate opacity-100 product-card glass-card ${product.span}`}
            style={{
              transition: `opacity 0.8s ease ${i * 0.1}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
              minHeight: product.tall ? '400px' : '280px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
            
              {/* Image */}
              <div
              className="image-zoom flex-shrink-0"
              style={{ height: product.tall ? '200px' : '160px', overflow: 'hidden' }}>
              
                <AppImage
                src={product.image}
                alt={product.alt}
                width={800}
                height={400}
                className="w-full h-full object-cover"
                style={{ opacity: 0.65, filter: 'saturate(0.7) contrast(1.1)' }} />
              
              </div>

              {/* Content */}
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between" style={{ position: 'relative', zIndex: 2 }}>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                    className="uppercase font-semibold tracking-widest"
                    style={{
                      fontSize: '0.55rem',
                      color: '#8B7355',
                      letterSpacing: '0.25em',
                      background: 'rgba(139,115,85,0.1)',
                      padding: '0.2rem 0.6rem',
                      border: '1px solid rgba(139,115,85,0.2)'
                    }}>
                    
                      {product.tag}
                    </span>
                    <span
                    className="uppercase font-semibold"
                    style={{ fontSize: '0.55rem', color: '#5A5A5A', letterSpacing: '0.15em' }}>
                    
                      {product.grade}
                    </span>
                  </div>
                  <h3
                  className="font-display font-medium mb-2"
                  style={{ fontSize: '1.25rem', color: '#F0F0F0', letterSpacing: '-0.01em' }}>
                  
                    {product.name}
                  </h3>
                  <p
                  style={{ fontSize: '0.75rem', color: '#5A5A5A', lineHeight: '1.7', marginBottom: '0.75rem' }}>
                  
                    {product.spec}
                  </p>
                  <p
                  style={{ fontSize: '0.8rem', color: '#6A6A6A', lineHeight: '1.7' }}>
                  
                    {product.desc}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6">
                  <a
                  href="#contact"
                  onClick={(e) => {e.preventDefault();document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });}}
                  className="inline-flex items-center gap-2 uppercase font-semibold tracking-widest transition-colors duration-300"
                  style={{ fontSize: '0.6rem', color: '#8B7355', letterSpacing: '0.2em' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#B89A72'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#8B7355'}>
                  
                    Enquire
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}