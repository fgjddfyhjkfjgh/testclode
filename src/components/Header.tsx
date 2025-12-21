'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary">
              HeatMap Rénovation
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className="text-slate-700 hover:text-primary transition-colors font-medium"
            >
              Accueil
            </Link>
            <Link
              href="/pricing"
              className="text-slate-700 hover:text-primary transition-colors font-medium"
            >
              Tarifs
            </Link>
            <Link
              href="/pricing"
              className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg transition-colors font-medium"
            >
              Essai gratuit
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
