import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Retrofit Intelligence - Veille Réglementaire',
  description: 'Monitoring automatisé des évolutions réglementaires pour la rénovation énergétique en Belgique',
  keywords: ['PEB', 'primes', 'rénovation', 'énergie', 'Belgique', 'Wallonie', 'Flandre', 'Bruxelles'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
