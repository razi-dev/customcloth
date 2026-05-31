import type {Metadata} from 'next';
import './globals.css';
import {cn} from '@/lib/utils';

// Fonts
import {Inter, Space_Grotesk} from 'next/font/google';

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const headlineFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-headline',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NetWear Studio',
  description: 'A next-generation custom apparel platform where users can design, personalize, and order premium T-shirts, jerseys, hoodies, and sportswear using an immersive 3D design experience.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts: Inter for body text */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" />

        {/* Google Fonts: Space Grotesk for headlines */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn(bodyFont.variable, headlineFont.variable, 'font-body antialiased dark')}>
        {children}
      </body>
    </html>
  );
}
