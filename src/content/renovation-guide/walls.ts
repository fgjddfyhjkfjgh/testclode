/**
 * Content for Wall Insulation
 * Priority: 2
 */

import { WorkType } from '../../types/renovation';
import { wallsPriceRanges } from '../../data/price-ranges';

export const wallsContent: WorkType = {
  id: 'walls',
  priority: 2,
  title: 'Murs Extérieurs',
  subtitle: 'La plus grande surface d\'échange thermique',
  icon: '2️⃣',

  impactPercent: { min: 20, max: 25 },
  roiYears: { min: 8, max: 15 },

  whyImportant: `Les murs représentent la plus grande surface d'échange entre l'intérieur
et l'extérieur de votre maison. Une maison typique perd 20 à 25% de sa chaleur par les murs.

L'isolation des murs améliore considérablement le confort en supprimant l'effet de "paroi froide" :
cette sensation désagréable de froid ressenti près d'un mur non isolé, même quand le chauffage
fonctionne. Un mur isolé reste à une température proche de l'air ambiant, augmentant le confort
sans augmenter le thermostat.`,

  whyThisOrder: `Après la toiture, les murs constituent la deuxième source de déperditions.
Ils offrent la plus grande surface d'échange thermique avec l'extérieur. Isoler les murs
avant de changer les châssis permet de traiter les ponts thermiques aux jonctions
mur/menuiserie de manière optimale.`,

  techniques: [
    {
      name: 'Isolation par injection (murs creux)',
      description:
        'Injection d\'isolant (billes EPS, laine de verre, PUR) dans la coulisse d\'un mur creux existant.',
      pros: [
        'Très économique',
        'Rapide (1 journée pour une maison)',
        'Pas de modification de l\'aspect intérieur ou extérieur',
        'Pas de perte de surface habitable',
      ],
      cons: [
        'Uniquement pour murs creux avec coulisse suffisante',
        'Performance limitée par l\'épaisseur de la coulisse',
        'Contrôle de qualité difficile',
        'Pas adapté si problèmes d\'humidité',
      ],
      suitableFor: [
        'Maisons construites après 1945 avec murs creux',
        'Budget limité',
        'Intervention rapide sans travaux lourds',
      ],
    },
    {
      name: 'Isolation par l\'extérieur (ETICS/crépi)',
      description:
        'Pose de panneaux isolants sur la façade, recouverts d\'un enduit de finition (crépi).',
      pros: [
        'Excellente performance thermique',
        'Supprime les ponts thermiques',
        'Protège et rénove la façade',
        'Pas de perte de surface intérieure',
        'Inertie thermique conservée à l\'intérieur',
      ],
      cons: [
        'Coût élevé',
        'Modifie l\'aspect de la façade (permis parfois requis)',
        'Travaux importants (échafaudages)',
        'Attention aux détails (appuis de fenêtre, débords de toiture)',
      ],
      suitableFor: [
        'Façade à rénover de toute façon',
        'Recherche de haute performance',
        'Maison 4 façades',
      ],
    },
    {
      name: 'Isolation par l\'extérieur (bardage ventilé)',
      description:
        'Isolant fixé sur le mur, recouvert d\'un bardage (bois, composite, métal) avec lame d\'air ventilée.',
      pros: [
        'Très bonne performance thermique',
        'Esthétique moderne',
        'Bonne gestion de l\'humidité',
        'Durabilité du bardage',
      ],
      cons: [
        'Coût le plus élevé',
        'Modification importante de l\'aspect',
        'Épaisseur totale importante',
        'Permis généralement requis',
      ],
      suitableFor: [
        'Changement esthétique souhaité',
        'Façade en mauvais état',
        'Maison contemporaine ou rénovation complète',
      ],
    },
    {
      name: 'Isolation par l\'intérieur',
      description:
        'Pose de panneaux isolants (laine + plaque de plâtre, ou panneaux composites) sur les murs intérieurs.',
      pros: [
        'Moins cher que l\'isolation extérieure',
        'Pas de modification de la façade',
        'Peut se faire pièce par pièce',
        'Indépendant des conditions météo',
      ],
      cons: [
        'Réduit la surface habitable (5-15 cm par mur)',
        'Ponts thermiques aux jonctions difficiles à traiter',
        'Perte d\'inertie thermique',
        'Travaux intérieurs (électricité, plinthes à refaire)',
      ],
      suitableFor: [
        'Façade à conserver (patrimoine, mitoyenneté)',
        'Rénovation intérieure en cours',
        'Appartement en copropriété',
      ],
    },
  ],

  attentionPoints: [
    'Vérifier l\'état du mur (humidité, fissures) avant d\'isoler',
    'Traiter les ponts thermiques (dalles, linteaux, appuis)',
    'Assurer la continuité avec l\'isolation de toiture et du sol',
    'Prévoir la ventilation du bâtiment (une maison isolée doit ventiler)',
    'Attention aux détails de finition (appuis de fenêtre, seuils)',
    'Vérifier les autorisations urbanistiques si modification de façade',
  ],

  commonMistakes: [
    'Isoler par l\'intérieur sans traiter les ponts thermiques (condensation)',
    'Négliger le traitement des jonctions mur/plancher',
    'Oublier de prévoir le débord de toiture suffisant',
    'Sous-estimer l\'impact sur les menuiseries (appuis, tableaux)',
    'Ne pas ventiler correctement après isolation',
    'Choisir une technique inadaptée au type de mur',
  ],

  questionsToAsk: [
    'Quelle technique recommandez-vous pour mon type de mur ?',
    'Quelle valeur R allez-vous atteindre ?',
    'Comment traitez-vous les ponts thermiques aux jonctions ?',
    'Comment gérez-vous les détails autour des fenêtres ?',
    'Faut-il un permis d\'urbanisme pour ces travaux ?',
    'Quelle est la durée des travaux ?',
    'Quelles garanties offrez-vous (décennale) ?',
  ],

  priceRanges: wallsPriceRanges,

  linkedPrimes: {
    wallonia: [
      'Prime isolation murs : jusqu\'à 36€/m² (R ≥ 3.5 m²K/W)',
      'Bonus si isolation par l\'extérieur',
      'Majoration pour ménages à revenus modestes',
    ],
    flanders: [
      'MijnVerbouwPremie : jusqu\'à 6€/m² murs creux, 8€/m² autres',
      'Conditions : R ≥ 3.5 m²K/W, entrepreneur enregistré',
      'Montant selon catégorie de revenus',
    ],
    brussels: [
      'Renolution : jusqu\'à 70€/m² selon revenus (isolation extérieure)',
      'Prime réduite pour isolation intérieure',
      'Bonus matériaux biosourcés',
    ],
  },
};
