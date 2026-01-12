export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Retrofit Intelligence
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Plateforme de rénovation énergétique pour la Belgique
        </p>
        <div className="flex gap-4 justify-center">
          <div className="px-4 py-2 rounded-lg bg-peb-a text-white font-semibold">
            PEB A
          </div>
          <div className="px-4 py-2 rounded-lg bg-peb-d text-black font-semibold">
            PEB D
          </div>
          <div className="px-4 py-2 rounded-lg bg-peb-g text-white font-semibold">
            PEB G
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-8">
          MVP: Calculateur de Primes 3 Régions
        </p>
      </div>
    </main>
  );
}
