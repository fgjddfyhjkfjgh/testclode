# Retrofit Intelligence

> Plateforme PropTech SaaS pour la rénovation énergétique en Belgique. Agrège 65+ sources de données pour scoring prédictif, modélisation de scénarios et calcul automatisé des primes régionales.

**Stack:** Next.js 14 (App Router) · TypeScript 5.x · Prisma · shadcn/ui · Tailwind · Leaflet/MapLibre
**Status:** MVP - Calculateur de Primes 3 Régions

---

## Table of Contents
1. [Architecture](#architecture)
2. [Conventions](#conventions)
3. [Domaine Métier](#domaine-métier)
4. [Workflow](#workflow)
5. [Intégrations](#intégrations)
6. [Testing](#testing)
7. [Sécurité](#sécurité)
8. [Ressources](#ressources)
9. [Commandes Claude](#commandes-claude)

---

## Architecture

```
├── app/                    # Next.js App Router
│   ├── (auth)/            # Routes authentifiées
│   ├── api/               # API Routes
│   └── layout.tsx         # Root layout
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── maps/              # Leaflet/MapLibre
│   └── calculators/       # Logique primes
├── lib/
│   ├── db.ts              # Prisma client
│   ├── utils.ts           # Helpers (cn, formatters)
│   ├── validators/        # Zod schemas
│   └── api/               # External API clients
├── prisma/
│   └── schema.prisma      # DB schema
├── types/                 # TypeScript types
└── public/                # Static assets
```

**Patterns:**
- Server Components par défaut, `"use client"` explicite
- Data fetching dans Server Components, mutations via Server Actions
- Composants géospatiaux toujours `"use client"` (Leaflet)

---

## Conventions

### TypeScript
```typescript
// ✅ Strict mode, no any
type Building = {
  id: string;
  address: string;
  pebScore: PEBLabel;
  coordinates: [number, number]; // [lng, lat] WGS84
};

// ✅ Zod pour validation runtime
const BuildingSchema = z.object({
  address: z.string().min(5),
  pebScore: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G']),
});
```

### Nommage
| Type | Convention | Exemple |
|------|------------|---------|
| Fichiers | kebab-case | `prime-calculator.tsx` |
| Composants | PascalCase | `PrimeCalculator` |
| Hooks | camelCase | `usePrimeCalculation` |
| Types | PascalCase | `BuildingData` |

### Commits
```
feat(calculator): add Wallonia prime rules
fix(map): correct Lambert72 projection
docs(api): update ODWB endpoints
```

---

## Domaine Métier

### Glossaire Belge
| Terme | Description |
|-------|-------------|
| **PEB/EPC** | Performance Énergétique des Bâtiments (certificat A→G) |
| **VME** | Association de copropriétaires (syndic) |
| **VEKA** | Agence flamande énergie (primes Flandre) |
| **SPW** | Service Public Wallonie |
| **Renolution** | Programme primes Bruxelles |

### Primes par Région

| Région | Programme | API/Source |
|--------|-----------|------------|
| Flandre | MijnVerbouwPremie | VEKA API |
| Wallonie | Primes Habitation | ODWB |
| Bruxelles | Renolution | IRISbox |

### Échéances Réglementaires
- **2028:** Flandre - PEB E minimum obligatoire
- **2030:** Wallonie - Rénovation obligatoire vente/location
- **2033:** Bruxelles - PEB C minimum

### Projections Géospatiales
```typescript
// Lambert 72 (Belgique) → WGS84
const EPSG_31370 = '+proj=lcc +lat_1=51.16... // Lambert 72
const EPSG_4326 = 'WGS84'; // GPS standard

// Toujours stocker en WGS84, convertir pour APIs belges
```

---

## Workflow

### Commandes
```bash
pnpm dev          # Dev server (localhost:3000)
pnpm build        # Production build
pnpm db:push      # Sync Prisma schema
pnpm db:studio    # Prisma Studio GUI
pnpm lint         # ESLint
pnpm test         # Vitest
```

### Développement
1. Feature branch: `feat/prime-calculator-wallonia`
2. Développer + tests
3. `pnpm lint && pnpm test`
4. PR → Review → Merge

### Déploiement
- **Preview:** Auto sur PR (Vercel)
- **Production:** Merge to main → Auto deploy

---

## Intégrations

### APIs Externes
| Service | Usage | Auth |
|---------|-------|------|
| ODWB Wallonie | Données cadastrales | API Key |
| Statbel | Statistiques bâtiments | Public |
| PVGIS | Potentiel solaire | Public |
| GRB Flandre | Cadastre Flandre | WMS |
| UrbIS | Cadastre Bruxelles | WFS |

### Client API Pattern
```typescript
// lib/api/odwb.ts
export async function fetchBuildingData(address: string) {
  const res = await fetch(`${ODWB_BASE}/buildings?q=${address}`, {
    headers: { 'X-API-Key': process.env.ODWB_API_KEY! },
    next: { revalidate: 3600 }, // Cache 1h
  });
  return BuildingSchema.parse(await res.json());
}
```

---

## Testing

### Stack
- **Unit:** Vitest
- **Components:** Testing Library
- **E2E:** Playwright (future)

### Tests Critiques
```typescript
// Toujours tester les calculs de primes
describe('WalloniaPrimeCalculator', () => {
  it('calculates insulation prime correctly', () => {
    const result = calculatePrime({
      region: 'wallonia',
      workType: 'insulation_roof',
      surface: 100,
      income: 'low',
    });
    expect(result.amount).toBe(6000); // €60/m² low income
  });
});
```

### CI/CD
GitHub Actions: lint → test → build → deploy

---

## Sécurité

### Secrets (.env)
```bash
# .env.local (jamais commit)
DATABASE_URL="postgresql://..."
ODWB_API_KEY="..."
NEXTAUTH_SECRET="..."
```

### RGPD
- Données PEB anonymisées (pas de noms propriétaires)
- Consentement explicite pour données personnelles
- Retention max 2 ans

### Validation
```typescript
// Toujours valider inputs avec Zod
const input = AddressSchema.safeParse(userInput);
if (!input.success) {
  throw new ValidationError(input.error);
}
```

---

## Ressources

### Documentation Officielle
- [VEKA Primes](https://www.vlaanderen.be/bouwen-wonen-en-energie/premies)
- [SPW Énergie](https://energie.wallonie.be/fr/primes.html)
- [Renolution Bruxelles](https://renolution.brussels)
- [ODWB API](https://opendata.bosa.be)

### Géospatial
- [GeoPortail Wallonie](https://geoportail.wallonie.be)
- [Geopunt Vlaanderen](https://www.geopunt.be)

---

## Commandes Claude

| Commande | Action |
|----------|--------|
| `/create-feature [nom]` | Scaffold feature (page + component + tests) |
| `/test-calculator [région]` | Lance tests calculateur primes |
| `/sync-data [source]` | Script sync données externes |
| `/generate-types [api]` | Génère types depuis API response |
| `/add-prime-rule [région]` | Ajoute règle de prime |
| `/validate-peb [file]` | Valide parsing certificat PEB |

---

*Dernière mise à jour: Janvier 2026 · v1.0 · Maintainer: SG - Retrofit Intelligence*
