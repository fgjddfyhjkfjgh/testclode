import type { Metadata } from 'next';
import Header from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: 'HeatMap Rénovation Wallonie | Trouvez vos prochains clients',
  description: 'Identifiez les communes wallonnes avec le plus de passoires énergétiques grâce aux données PEB officielles',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="font-sans bg-slate-50">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
