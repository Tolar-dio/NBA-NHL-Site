import type { Metadata } from 'next';
import './globals.css';
import { SportProvider } from '@/lib/sport-context';
import { Navigation } from '@/components/shared/Navigation';

export const metadata: Metadata = {
  title: 'StatLine | NBA & NHL Live Scores, Stats & Insights',
  description: 'Track NBA and NHL games live with advanced stats, play-by-play, box scores, and AI-powered statistical insights that highlight what matters.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface-950">
        <SportProvider>
          <Navigation />
          <main className="pt-16">
            {children}
          </main>
        </SportProvider>
      </body>
    </html>
  );
}
