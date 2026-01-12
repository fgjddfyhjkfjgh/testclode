/**
 * Content for Heating Systems
 * Priority: 6 (Last)
 */

import { WorkType } from '../../types/renovation';
import { heatingPriceRanges } from '../../data/price-ranges';

export const heatingContent: WorkType = {
  id: 'heating',
  priority: 6,
  title: 'Chauffage / PAC',
  subtitle: 'À dimensionner APRÈS isolation',
  icon: '6️⃣',

  impactPercent: { min: 15, max: 40 },
  roiYears: { min: 5, max: 15 },

  whyImportant: `Le système de chauffage est souvent le premier réflexe quand on veut
réduire sa consommation d'énergie. "Ma chaudière est vieille, je vais la remplacer par
une pompe à chaleur." C'est logique... mais pas optimal.

Le problème : si vous installez une PAC de 12 kW dans une maison mal isolée qui en a
besoin de 12 kW, vous aurez une PAC performante dans une passoire thermique. Si vous
isolez ENSUITE, vos besoins passent peut-être à 6 kW, et vous vous retrouvez avec une
PAC surdimensionnée qui :
- A coûté plus cher à l'achat
- Fait du "court-cycle" (marche/arrêt fréquents)
- A un rendement dégradé
- S'use plus vite

À l'inverse, isoler d'abord permet de :
- Réduire les besoins de 30 à 50%
- Dimensionner une PAC plus petite et moins chère
- Obtenir un meilleur rendement (COP)
- Pouvoir utiliser des radiateurs basse température existants

C'est pourquoi le chauffage vient EN DERNIER dans la séquence de rénovation.`,

  whyThisOrder: `Le chauffage est le dernier poste à traiter car :
1. Les besoins de chauffage dépendent de l'isolation
2. Une PAC se dimensionne sur les besoins APRÈS travaux
3. Isoler d'abord = PAC plus petite et moins chère
4. Le chauffage "comble le reste" selon le principe Trias Energetica`,

  techniques: [
    {
      name: 'Pompe à chaleur air-eau',
      description:
        'Capte les calories de l\'air extérieur pour chauffer l\'eau du circuit de chauffage (radiateurs ou plancher chauffant).',
      pros: [
        'COP de 3 à 4 (1 kWh électrique = 3-4 kWh chaleur)',
        'Compatible avec radiateurs existants (basse température)',
        'Production d\'eau chaude sanitaire possible',
        'Éligible aux primes importantes',
        'Pas de forage ni capteurs enterrés',
      ],
      cons: [
        'Performance réduite par grand froid',
        'Unité extérieure (bruit, esthétique)',
        'Nécessite une puissance électrique suffisante',
        'Investissement initial élevé',
      ],
      suitableFor: [
        'Maison bien isolée',
        'Émetteurs basse température (plancher, radiateurs surdimensionnés)',
        'Remplacement chaudière gaz/mazout',
      ],
    },
    {
      name: 'Pompe à chaleur géothermique',
      description:
        'Capte les calories du sol (capteurs horizontaux) ou de la nappe phréatique (forage) pour chauffer le bâtiment.',
      pros: [
        'Meilleur COP (4 à 5), stable toute l\'année',
        'Silencieux (pas d\'unité extérieure visible)',
        'Idéal pour plancher chauffant/rafraîchissant',
        'Durée de vie élevée',
      ],
      cons: [
        'Coût très élevé (forage ou terrassement)',
        'Emprise au sol importante (capteurs horizontaux)',
        'Étude de sol nécessaire',
        'Délai de mise en œuvre',
      ],
      suitableFor: [
        'Construction neuve avec grand terrain',
        'Maison très performante (passif)',
        'Budget important',
      ],
    },
    {
      name: 'Pompe à chaleur air-air',
      description:
        'Climatisation réversible qui chauffe ou rafraîchit directement l\'air de la pièce.',
      pros: [
        'Coût d\'installation modéré',
        'Installation rapide',
        'Chauffage ET climatisation',
        'Solution d\'appoint efficace',
      ],
      cons: [
        'Pas de production d\'eau chaude',
        'Confort variable (brassage d\'air)',
        'Pas de prime en chauffage principal',
        'Une unité par pièce (ou multi-split)',
      ],
      suitableFor: [
        'Appoint dans maison bien isolée',
        'Remplacement convecteurs électriques',
        'Besoin de climatisation',
      ],
    },
    {
      name: 'Chaudière gaz à condensation',
      description:
        'Chaudière haute performance qui récupère la chaleur des fumées par condensation.',
      pros: [
        'Rendement jusqu\'à 108% (PCI)',
        'Coût d\'installation modéré',
        'Technologie mature et fiable',
        'Compatible avec radiateurs existants',
      ],
      cons: [
        'Énergie fossile (pas d\'avenir à long terme)',
        'Primes en diminution',
        'Prix du gaz volatile',
        'Interdiction progressive dans le neuf',
      ],
      suitableFor: [
        'Remplacement urgente d\'ancienne chaudière',
        'Budget limité pour PAC',
        'Transition avant rénovation complète',
      ],
    },
    {
      name: 'Chaudière biomasse (pellets)',
      description:
        'Chaudière automatique brûlant des granulés de bois (pellets) pour chauffer le bâtiment.',
      pros: [
        'Énergie renouvelable (bilan carbone faible)',
        'Indépendance énergétique (stock)',
        'Compatible avec radiateurs haute température',
        'Primes intéressantes',
      ],
      cons: [
        'Stockage des pellets nécessaire',
        'Entretien plus fréquent',
        'Approvisionnement à gérer',
        'Émissions de particules (filtrage nécessaire)',
      ],
      suitableFor: [
        'Maison avec espace de stockage',
        'Zone rurale',
        'Remplacement chaudière mazout',
      ],
    },
  ],

  attentionPoints: [
    'Faire un calcul de déperditions APRÈS isolation pour dimensionner correctement',
    'Vérifier la puissance électrique disponible (PAC = 16A minimum)',
    'Adapter les émetteurs si nécessaire (radiateurs basse température)',
    'Prévoir la production d\'eau chaude sanitaire',
    'Vérifier les nuisances sonores (unité extérieure PAC)',
    'Demander plusieurs devis avec calcul de dimensionnement',
    'Vérifier l\'éligibilité aux primes AVANT travaux',
  ],

  commonMistakes: [
    'Installer une PAC dans une maison mal isolée',
    'Surdimensionner la PAC "pour être tranquille"',
    'Garder des radiateurs haute température avec une PAC',
    'Négliger la production d\'eau chaude (ballon séparé vs intégré)',
    'Oublier de demander les primes AVANT les travaux',
    'Choisir uniquement sur le prix sans considérer le COP',
    'Installer l\'unité extérieure près des chambres',
  ],

  questionsToAsk: [
    'Avez-vous fait un calcul de déperditions pour ma maison ?',
    'Quelle puissance recommandez-vous et pourquoi ?',
    'Quel COP/SCOP annoncez-vous pour ce modèle ?',
    'Mes radiateurs actuels sont-ils compatibles ?',
    'Comment sera gérée l\'eau chaude sanitaire ?',
    'Où sera placée l\'unité extérieure (bruit, esthétique) ?',
    'Quelles sont les primes et comment les obtenir ?',
    'Quelle garantie et quel contrat d\'entretien proposez-vous ?',
  ],

  priceRanges: heatingPriceRanges,

  linkedPrimes: {
    wallonia: [
      'Prime PAC : jusqu\'à 6.000€ (air-eau) ou 10.000€ (géothermie)',
      'Conditions : COP minimum, installateur certifié RESCert',
      'Majoration si remplacement chaudière mazout',
    ],
    flanders: [
      'MijnVerbouwPremie : jusqu\'à 5.500€ pour PAC',
      'Conditions : SCOP ≥ 4.0, installateur certifié',
      'Montant selon catégorie de revenus',
    ],
    brussels: [
      'Renolution : jusqu\'à 8.000€ selon revenus pour PAC',
      'Prime "sortie du mazout" supplémentaire',
      'Audit énergétique parfois exigé',
    ],
  },
};
