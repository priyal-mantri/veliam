import type { Metadata } from 'next';
import { DM_Sans, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google';
import { VeliamProvider } from '@/components/providers/VeliamProvider';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VELIAM — Independent Digital University',
  description:
    'Knowledge is structured like an institution. Explore structured academic programmes across artificial intelligence, mathematics, computing, and biology.',
  icons: {
    icon: '/assets/images/Logo_chex.png',
    apple: '/assets/images/Logo_chex.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${instrumentSerif.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#08080A] font-sans text-white antialiased selection:bg-[#C6B16F]/25 selection:text-white">
        <VeliamProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </VeliamProvider>
      </body>
    </html>
  );
}
