import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Calculateur de Primes Rénovation | Belgique',
  description:
    'Calculez instantanément vos primes de rénovation énergétique en Belgique. Flandre, Wallonie et Bruxelles.',
  keywords: [
    'primes rénovation',
    'Belgique',
    'rénovation énergétique',
    'Mijn VerbouwPremie',
    'Primes Habitation',
    'Renolution',
    'isolation',
    'pompe à chaleur',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <span className="text-2xl mr-2">🏠</span>
                <span className="font-bold text-gray-900">Retrofit Intelligence</span>
              </div>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Calculateur
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Guide des primes
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Contact
                </a>
              </nav>
            </div>
          </div>
        </header>
        <main className="py-8 px-4 sm:px-6 lg:px-8">{children}</main>
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-gray-500 text-sm">
              <p>© 2025 Retrofit Intelligence. Tous droits réservés.</p>
              <p className="mt-2">
                Les montants affichés sont des estimations basées sur les barèmes
                officiels. Consultez les portails régionaux pour les informations
                officielles.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
