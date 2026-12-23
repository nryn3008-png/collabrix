import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import ScrollCue from '@/components/ScrollCue';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Aman Soni — Product Designer & Developer · AI-native',
    template: '%s — Aman Soni',
  },
  description:
    'Product designer with 5+ years of experience turning ideas into real, working software. I handle design, systems, and code. Open to full-time roles and freelance projects.',
  keywords: [
    'Product Designer',
    'UX Designer',
    'Design Systems',
    'Figma',
    'React Developer',
    'Freelance Designer',
    'MVP Development',
    'SaaS Design',
  ],
  authors: [{ name: 'Aman Soni' }],
  openGraph: {
    title: 'Aman Soni — Product Designer & Developer · AI-native',
    description:
      'I design products and build them too. From early concepts to shipped products.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aman Soni — Product Designer & Developer · AI-native',
    description:
      'I design products and build them too. From early concepts to shipped products.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <ScrollCue />
      </body>
    </html>
  );
}
