# HeatMap Rénovation Wallonie - MVP

Application web permettant aux installateurs de rénovation énergétique d'identifier les communes wallonnes avec le plus de passoires énergétiques.

## 🚀 Fonctionnalités

- **Carte thermique des communes** : Visualisez les 262 communes wallonnes classées par potentiel de rénovation
- **Données PEB officielles** : Plus de 150 000 certificats de performance énergétique
- **Filtres avancés** : Filtrez par province et triez par potentiel, nom ou volume
- **Pages détail** : Statistiques complètes par commune avec graphiques
- **Export CSV** : Exportez les données de vos communes cibles
- **Responsive** : Interface adaptée mobile, tablette et desktop

## 📦 Technologies utilisées

- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS** (styling)
- **SQLite** (base de données via Prisma)
- **Recharts** (graphiques)
- **Prisma 7** (ORM)

## 🛠️ Installation

### Prérequis

- Node.js 18+
- npm ou yarn

### Étapes

1. **Installer les dépendances** :
```bash
npm install
```

2. **Configurer la base de données** :
```bash
npm run db:push
```

3. **Importer les données de test** :
```bash
npm run seed
```

> **Note** : Le script `npm run import` permet d'importer les vraies données depuis l'API ODWB, mais nécessite une connexion Internet.

4. **Lancer le serveur de développement** :
```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📚 Scripts disponibles

- `npm run dev` - Lancer le serveur de développement
- `npm run build` - Construire l'application pour la production
- `npm run start` - Lancer l'application en production
- `npm run lint` - Linter le code
- `npm run seed` - Importer des données de test
- `npm run import` - Importer les données réelles depuis l'API ODWB
- `npm run db:push` - Synchroniser le schéma Prisma avec la base de données
- `npm run db:studio` - Ouvrir Prisma Studio pour visualiser la base de données

## 🗂️ Structure du projet

```
heatmap-renovation/
├── prisma/
│   ├── schema.prisma          # Schéma de la base de données
│   └── dev.db                 # Base de données SQLite
├── src/
│   ├── app/                   # Pages Next.js (App Router)
│   │   ├── layout.tsx
│   │   ├── page.tsx           # Page d'accueil
│   │   ├── commune/[code]/    # Page détail commune
│   │   ├── pricing/           # Page tarifs
│   │   └── api/               # API routes
│   ├── components/            # Composants React
│   ├── lib/                   # Librairies utilitaires
│   └── scripts/               # Scripts d'import
├── .env                       # Variables d'environnement
├── next.config.js             # Configuration Next.js
├── tailwind.config.ts         # Configuration Tailwind
└── tsconfig.json              # Configuration TypeScript
```

## 🔑 Variables d'environnement

Créez un fichier `.env` à la racine avec :

```env
DATABASE_URL="file:./dev.db"
```

## 📊 Source des données

Toutes les données proviennent de **Open Data Wallonie-Bruxelles (ODWB)** :
- API : https://www.odwb.be/
- Dataset : Certificats PEB résidentiels - Bâtiments existants
- Licence : Utilisation commerciale autorisée
- Mise à jour : Mensuelle

## 🎨 Design

- **Palette** :
  - Primary : #1e3a5f (bleu foncé)
  - Accent : #f97316 (orange)
  - Background : #f8fafc (slate-50)
- **Typographie** : System font stack (optimisé)
- **Mobile-first** : Responsive design

## 🚢 Déploiement

### Vercel (recommandé)

1. Connectez votre repository GitHub
2. Vercel détectera automatiquement Next.js
3. Ajoutez la variable d'environnement `DATABASE_URL`
4. Déployez !

### Autres plateformes

L'application est compatible avec toute plateforme supportant Next.js :
- Netlify
- AWS Amplify
- Railway
- Render

## 📝 Licence

MIT

## 👥 Contact

Pour toute question ou support :
- Email : contact@heatmap-renovation.be
- GitHub Issues : [Créer une issue](https://github.com/votre-repo/issues)

---

**Fait avec ❤️ pour les installateurs de rénovation énergétique en Wallonie**
