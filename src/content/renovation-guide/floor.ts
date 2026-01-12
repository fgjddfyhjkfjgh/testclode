/**
 * Content for Floor/Basement Insulation
 * Priority: 3
 */

import { WorkType } from '../../types/renovation';
import { floorPriceRanges } from '../../data/price-ranges';

export const floorContent: WorkType = {
  id: 'floor',
  priority: 3,
  title: 'Plancher Bas / Cave',
  subtitle: 'Souvent oublié mais important pour le confort',
  icon: '3️⃣',

  impactPercent: { min: 7, max: 10 },
  roiYears: { min: 10, max: 20 },

  whyImportant: `Le sol représente 7 à 10% des pertes thermiques d'une maison. C'est moins que
la toiture ou les murs, mais l'impact sur le confort est significatif : un sol froid donne
une sensation d'inconfort même dans une pièce bien chauffée.

Un sol non isolé au-dessus d'une cave ou d'un vide ventilé peut être à 14-16°C alors que
l'air ambiant est à 20°C. Cette différence de température crée un inconfort et pousse à
augmenter le chauffage inutilement.

L'isolation du plancher bas est souvent oubliée car moins visible que la toiture, mais elle
contribue significativement au confort global et à l'efficacité énergétique.`,

  whyThisOrder: `Après la toiture et les murs, le plancher bas est la troisième priorité
de l'enveloppe. Son impact est moindre en termes de pertes thermiques pures, mais son
effet sur le confort justifie de le traiter avant les châssis. De plus, l'intervention
est souvent simple et peu coûteuse si vous avez une cave accessible.`,

  techniques: [
    {
      name: 'Isolation du plafond de cave',
      description:
        'Pose de panneaux isolants rigides ou semi-rigides sous le plancher, collés ou fixés mécaniquement au plafond de la cave.',
      pros: [
        'Intervention simple et rapide',
        'Pas de travaux dans les pièces de vie',
        'Cave accessible après travaux',
        'Bon rapport qualité/prix',
      ],
      cons: [
        'Réduit la hauteur sous plafond de la cave',
        'Nécessite une cave accessible',
        'Finition parfois moins esthétique',
        'Attention aux canalisations et gaines',
      ],
      suitableFor: [
        'Maison avec cave accessible',
        'Cave non aménagée',
        'Intervention rapide et économique',
      ],
    },
    {
      name: 'Isolation du vide ventilé',
      description:
        'Projection d\'isolant en mousse PUR ou pose de panneaux dans le vide sanitaire sous le plancher.',
      pros: [
        'Pas de travaux dans les pièces de vie',
        'Efficace si vide ventilé accessible',
        'Rapide (projection)',
      ],
      cons: [
        'Accès parfois difficile (hauteur limitée)',
        'Coût variable selon accessibilité',
        'Vérifier la ventilation du vide après travaux',
      ],
      suitableFor: [
        'Maison avec vide ventilé accessible',
        'Construction récente sur vide sanitaire',
      ],
    },
    {
      name: 'Isolation sur dalle existante',
      description:
        'Pose d\'un isolant mince haute performance + nouvelle chape ou plancher flottant sur le sol existant.',
      pros: [
        'Possible sans cave ni vide ventilé',
        'Améliore le confort de surface',
        'Peut intégrer un plancher chauffant',
      ],
      cons: [
        'Rehausse le niveau du sol (5-10 cm)',
        'Nécessite d\'adapter portes, escaliers',
        'Travaux dans les pièces de vie',
        'Coût plus élevé',
      ],
      suitableFor: [
        'Sol sur terre-plein sans cave',
        'Rénovation intérieure complète',
        'Installation de plancher chauffant',
      ],
    },
    {
      name: 'Isolation périphérique',
      description:
        'Isolation des fondations et du pourtour de la dalle pour limiter les ponts thermiques avec le sol.',
      pros: [
        'Traite les ponts thermiques sol/mur',
        'Complément efficace à l\'isolation principale',
        'Réduit les risques de condensation',
      ],
      cons: [
        'Nécessite souvent des travaux de terrassement',
        'Complexe à mettre en œuvre',
        'Coût variable selon configuration',
      ],
      suitableFor: [
        'Construction neuve ou rénovation lourde',
        'Complément à une isolation par l\'extérieur',
      ],
    },
  ],

  attentionPoints: [
    'Vérifier l\'absence d\'humidité dans la cave ou le vide ventilé',
    'Maintenir la ventilation du vide sanitaire après isolation',
    'Traiter les ponts thermiques périphériques (jonction mur/sol)',
    'Attention aux passages de canalisations (eau, gaz, électricité)',
    'Prévoir l\'accès aux compteurs et vannes si en cave',
    'Vérifier la hauteur sous plafond restante en cave',
  ],

  commonMistakes: [
    'Isoler sans traiter les problèmes d\'humidité préexistants',
    'Boucher les grilles de ventilation du vide sanitaire',
    'Négliger les canalisations qui pourraient geler après isolation',
    'Oublier les ponts thermiques périphériques',
    'Sous-estimer l\'épaisseur nécessaire pour une bonne performance',
    'Ne pas protéger correctement l\'isolant en cave (chocs, rongeurs)',
  ],

  questionsToAsk: [
    'Quelle technique est adaptée à ma configuration (cave, vide, dalle) ?',
    'Quelle valeur R allez-vous atteindre ?',
    'Comment traitez-vous les passages de canalisations ?',
    'La cave restera-t-elle accessible et utilisable ?',
    'Comment assurez-vous la protection contre l\'humidité ?',
    'Faut-il prévoir des travaux préparatoires (nettoyage, traitement) ?',
  ],

  priceRanges: floorPriceRanges,

  linkedPrimes: {
    wallonia: [
      'Prime isolation sol : jusqu\'à 26€/m² (R ≥ 3.5 m²K/W)',
      'Conditions : travaux par entrepreneur enregistré',
      'Majoration pour ménages à revenus modestes',
    ],
    flanders: [
      'MijnVerbouwPremie : jusqu\'à 6€/m² pour isolation sol',
      'Conditions : R ≥ 3.5 m²K/W, entrepreneur enregistré',
      'Montant selon catégorie de revenus',
    ],
    brussels: [
      'Renolution : jusqu\'à 40€/m² selon revenus',
      'Bonus si matériaux biosourcés',
      'Cumulable avec autres primes rénovation',
    ],
  },
};
