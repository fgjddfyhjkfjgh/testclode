/**
 * Veille Réglementaire - Landing Page
 * Feature #5 - Retrofit Intelligence
 */

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-slate-900 text-white py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold">Retrofit Intelligence</h1>
          <p className="text-slate-300 mt-1">Veille Réglementaire Automatisée</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Restez informé des évolutions réglementaires
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Suivi automatisé des primes, obligations et procédures pour la
            rénovation énergétique en Belgique (Flandre, Wallonie, Bruxelles).
          </p>

          {/* Subscription Form */}
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Inscrivez-vous à la newsletter
            </h3>
            <form action="/api/subscribe" method="POST" className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="votre@email.be"
                required
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <input type="hidden" name="language" value="fr" />
              <input type="hidden" name="regions" value="wallonia,brussels,flanders,federal" />
              <input type="hidden" name="categories" value="primes,obligations,equipements,procedures" />
              <input type="hidden" name="frequency" value="weekly" />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                S&apos;inscrire gratuitement
              </button>
            </form>
            <p className="text-sm text-slate-500 mt-4">
              Newsletter hebdomadaire. Désinscription en un clic.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-slate-100">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Ce que nous surveillons pour vous
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Primes */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Primes</h3>
              <p className="text-slate-600 text-sm">
                Nouveaux montants, conditions d&apos;éligibilité, épuisement des
                budgets, nouvelles primes.
              </p>
            </div>

            {/* Obligations */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚖️</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Obligations</h3>
              <p className="text-slate-600 text-sm">
                Labels minimum, interdictions, dates d&apos;entrée en vigueur,
                nouvelles exigences.
              </p>
            </div>

            {/* Équipements */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Équipements</h3>
              <p className="text-slate-600 text-sm">
                Chaudières, PAC, photovoltaïque, isolation, ventilation et leurs
                réglementations.
              </p>
            </div>

            {/* Procédures */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Procédures</h3>
              <p className="text-slate-600 text-sm">
                Formulaires, audits, certifications, agréments et processus
                administratifs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regions Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Toutes les régions belges
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🟠</div>
              <h3 className="font-semibold text-slate-900 mb-2">Flandre</h3>
              <p className="text-slate-600 text-sm">
                VEKA, MijnVerbouwPremie, Fluvius, VREG
              </p>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl mb-4">🟡</div>
              <h3 className="font-semibold text-slate-900 mb-2">Wallonie</h3>
              <p className="text-slate-600 text-sm">
                SPW Énergie, Primes Habitation, ORES, CWaPE
              </p>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl mb-4">🟢</div>
              <h3 className="font-semibold text-slate-900 mb-2">Bruxelles</h3>
              <p className="text-slate-600 text-sm">
                Renolution, Sibelga, BRUGEL, Bruxelles Environnement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} Retrofit Intelligence. Tous droits
            réservés.
          </p>
          <div className="mt-4 space-x-4">
            <a href="/api/alerts" className="text-slate-400 hover:text-white">
              API Alertes
            </a>
            <span className="text-slate-600">|</span>
            <a href="/preferences" className="text-slate-400 hover:text-white">
              Préférences
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
