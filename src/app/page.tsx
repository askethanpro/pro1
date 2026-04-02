import React from 'react';
import type { Metadata } from 'next';
import HomepageClient from './HomepageClient';

export const metadata: Metadata = {
  title: 'Meenatchi Metal — Precision Aluminium, Engineered for Excellence',
  description:
    'Meenatchi Metal is a Chennai-based aluminium manufacturer supplying alloys, bars, ingots, and coils to B2B industrial clients since 2002. Based in Ambattur Industrial Estate.',
  alternates: {
    canonical: '/homepage',
  },
  openGraph: {
    title: 'Meenatchi Metal — Precision Aluminium',
    description:
      'Trusted aluminium manufacturer in Chennai since 2002. Alloys, bars, ingots, coils for industrial B2B clients.',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Meenatchi Metal — Precision Aluminium Manufacturer, Chennai',
      },
    ],
  },
};

export default function Homepage() {
  return <HomepageClient />;
}