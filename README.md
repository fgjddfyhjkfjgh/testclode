# Landing Page Iterator

Un système Hugo pour générer rapidement 100+ landing pages ciblant différentes démographies.

## Concept

Ce projet permet d'itérer rapidement sur des landing pages en modifiant:
- **Âge cible**: jeunes (18-25), adultes (26-45), seniors (46+)
- **Classe sociale**: budget, middle, premium, luxury
- **Verticale**: tech, santé, finance, éducation, e-commerce, immobilier
- **Style visuel**: modern, classic, bold, minimal, warm, cool

## Quick Start

```bash
# Installer Hugo (si pas déjà fait)
# macOS: brew install hugo
# Ubuntu: sudo apt install hugo

# Lister les variantes disponibles
./scripts/generate-variants.sh list

# Développer une variante
./scripts/generate-variants.sh serve

# Construire toutes les variantes
./scripts/generate-variants.sh build

# Créer une nouvelle variante
./scripts/generate-variants.sh new
```

## Structure

```
.
├── hugo.toml                    # Config de base
├── config/
│   └── variants/                # Configs par démographie
│       ├── young-budget-tech.toml
│       ├── adult-premium-finance.toml
│       └── senior-middle-health.toml
├── content/                     # Contenu des pages
├── data/
│   ├── demographics/           # Données démographiques
│   │   ├── age_groups.toml
│   │   ├── social_classes.toml
│   │   └── verticals.toml
│   ├── color_schemes.toml      # Palettes de couleurs
│   ├── features.toml           # Fonctionnalités
│   └── testimonials.toml       # Témoignages
├── layouts/
│   ├── _default/               # Layouts de base
│   ├── index.html              # Template landing page
│   └── partials/
│       └── sections/           # Sections modulaires
│           ├── hero.html
│           ├── features.html
│           ├── testimonials.html
│           ├── pricing.html
│           ├── stats.html
│           ├── cta.html
│           ├── contact.html
│           └── footer.html
├── static/
│   ├── css/custom.css
│   ├── js/main.js
│   └── images/
└── scripts/
    └── generate-variants.sh    # Script d'itération
```

## Créer une Variante

### 1. Via le script (recommandé)

```bash
./scripts/generate-variants.sh new
```

### 2. Manuellement

Créer un fichier dans `config/variants/`:

```toml
# config/variants/ma-variante.toml

title = "Mon Produit - Landing"

[params]
  targetAge = "adult"
  targetClass = "premium"
  vertical = "tech"

  headline = "Mon titre accrocheur"
  subheadline = "Ma proposition de valeur"
  ctaText = "Essayer Maintenant"

  colorScheme = "modern"
  layoutStyle = "hero-center"
  fontStyle = "sans"

[params.colors]
  primary = "#3B82F6"
  secondary = "#10B981"
```

## Paramètres Démographiques

### targetAge
| Valeur | Description | Ton | Style |
|--------|-------------|-----|-------|
| `young` | 18-25 ans | Casual, énergique | Bold, moderne |
| `adult` | 26-45 ans | Professionnel | Équilibré |
| `senior` | 46+ ans | Rassurant | Classique |

### targetClass
| Valeur | Description | Focus |
|--------|-------------|-------|
| `budget` | Prix bas | Économies, valeur |
| `middle` | Classe moyenne | Qualité/prix |
| `premium` | Haut de gamme | Service, exclusivité |
| `luxury` | Luxe | Sur-mesure, prestige |

### Verticales
- `tech` - SaaS, apps, développement
- `health` - Santé, bien-être
- `finance` - Investissement, patrimoine
- `education` - Formation, certification
- `ecommerce` - Vente en ligne
- `realestate` - Immobilier

## Styles Visuels

### colorScheme
- `modern` - Bleu/vert, clean
- `classic` - Tons neutres, élégant
- `bold` - Couleurs vives, dynamique
- `minimal` - Noir/blanc, épuré
- `warm` - Orange/jaune, chaleureux
- `cool` - Cyan/teal, frais
- `trust` - Bleu foncé, confiance
- `nature` - Vert, naturel

### layoutStyle
- `hero-center` - Titre centré, call-to-action central
- `hero-left` - Titre aligné à gauche
- `hero-split` - Texte à gauche, image à droite

## Déploiement

```bash
# Construire toutes les variantes
./scripts/generate-variants.sh build

# Les fichiers sont dans public/
# - public/base/           (site de base)
# - public/young-budget-tech/
# - public/adult-premium-finance/
# - etc.
```

Chaque variante peut être déployée sur un sous-domaine ou chemin différent.

## Workflow Itératif

1. **Hypothèse**: "Les jeunes préfèrent un design bold avec CTA direct"
2. **Variante**: Créer `young-bold-direct.toml`
3. **Test**: Déployer et mesurer conversion
4. **Itérer**: Ajuster basé sur les données

## Personnalisation Avancée

### Ajouter des témoignages ciblés

```toml
# data/testimonials.toml
[[testimonials]]
  name = "Marie L."
  quote = "..."
  demographic_tags = ["young", "budget", "tech"]
```

### Modifier les features par vertical

```toml
# data/features.toml - ajouter des features spécifiques
[[features]]
  id = "feature_health_1"
  title = "Suivi personnalisé"
  vertical = "health"
```

## License

MIT
