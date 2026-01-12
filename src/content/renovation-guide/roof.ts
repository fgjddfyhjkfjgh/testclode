/**
 * Content for Roof/Attic Insulation
 * Priority: 1 (Most important)
 */

import { WorkType } from '../../types/renovation';
import { roofPriceRanges } from '../../data/price-ranges';

export const roofContent: WorkType = {
  id: 'roof',
  priority: 1,
  title: 'Toiture / Combles',
  subtitle: 'Le meilleur retour sur investissement',
  icon: '1️⃣',

  impactPercent: { min: 25, max: 30 },
  roiYears: { min: 3, max: 5 },

  whyImportant: `La toiture représente jusqu'à 30% des pertes thermiques d'une maison.
L'air chaud monte naturellement, et c'est par là qu'il s'échappe le plus facilement.
C'est aussi le poste avec le meilleur retour sur investissement, souvent amorti en moins de 5 ans.

Une toiture mal isolée, c'est comme chauffer avec la fenêtre ouverte : vous perdez de l'argent
en continu. En hiver, la chaleur s'échappe vers l'extérieur. En été, la chaleur du soleil
pénètre et transforme vos combles en sauna.`,

  whyThisOrder: `Les pertes par le haut sont les plus importantes car l'air chaud monte
naturellement (convection). De plus, l'isolation de toiture est généralement la plus
accessible et la moins coûteuse à réaliser, avec le meilleur rapport coût/bénéfice.`,

  techniques: [
    {
      name: 'Isolation entre chevrons',
      description:
        'Pose d\'isolant (laine minérale, fibre de bois) dans l\'espace entre les chevrons de la charpente.',
      pros: [
        'Coût modéré',
        'Conserve l\'aspect extérieur de la toiture',
        'Intervention possible de l\'intérieur',
        'Bonne solution pour combles aménageables',
      ],
      cons: [
        'Épaisseur limitée par la profondeur des chevrons',
        'Ponts thermiques possibles au niveau des chevrons',
        'Performance thermique moyenne',
      ],
      suitableFor: [
        'Combles aménageables',
        'Budget limité',
        'Toiture en bon état qu\'on ne souhaite pas toucher',
      ],
    },
    {
      name: 'Isolation par l\'extérieur (Sarking)',
      description:
        'Panneaux isolants rigides (PUR, PIR, fibre de bois) posés sur les chevrons, sous la couverture.',
      pros: [
        'Excellente performance thermique',
        'Pas de ponts thermiques',
        'Conserve le volume habitable des combles',
        'Protection optimale de la charpente',
      ],
      cons: [
        'Plus coûteux',
        'Nécessite de refaire la couverture',
        'Intervention plus lourde',
        'Peut nécessiter un permis si modification de la hauteur',
      ],
      suitableFor: [
        'Rénovation complète de toiture',
        'Hautes performances visées (passif, basse énergie)',
        'Charpente apparente à conserver',
      ],
    },
    {
      name: 'Isolation des combles perdus',
      description:
        'Soufflage ou déroulage d\'isolant (laine, ouate de cellulose) sur le plancher des combles non aménagés.',
      pros: [
        'Très économique (meilleur ROI)',
        'Mise en œuvre rapide (quelques heures)',
        'Excellente performance si épaisseur suffisante',
        'Idéal pour la ouate de cellulose soufflée',
      ],
      cons: [
        'Combles non utilisables après travaux',
        'Nécessite un accès aux combles',
        'Attention à l\'étanchéité à l\'air du plancher',
      ],
      suitableFor: [
        'Combles non aménagés et non utilisés',
        'Recherche du meilleur ROI',
        'Intervention rapide et économique',
      ],
    },
    {
      name: 'Isolation sous rampants',
      description:
        'Pose de panneaux ou rouleaux d\'isolant sous les rampants (partie inclinée du toit), côté intérieur.',
      pros: [
        'Conserve le volume des combles',
        'Intervention depuis l\'intérieur',
        'Permet de traiter aussi les pignons',
      ],
      cons: [
        'Réduit légèrement le volume habitable',
        'Nécessite une finition intérieure',
        'Attention au pare-vapeur',
      ],
      suitableFor: [
        'Combles aménagés ou à aménager',
        'Rénovation intérieure en cours',
      ],
    },
  ],

  attentionPoints: [
    'Vérifier l\'état de la charpente AVANT d\'isoler (humidité, insectes, champignons)',
    'Prévoir un pare-vapeur côté intérieur (indispensable en climat belge humide)',
    'Assurer la ventilation de la sous-toiture (lame d\'air entre isolant et couverture)',
    'Traiter les ponts thermiques (pannes, chevrons, jonctions mur/toiture)',
    'Vérifier l\'étanchéité à l\'eau de la couverture avant d\'isoler',
    'Prévoir le passage des gaines (électricité, VMC) avant l\'isolation',
  ],

  commonMistakes: [
    'Isoler sans vérifier l\'étanchéité à l\'eau de la toiture',
    'Oublier le pare-vapeur (risque de condensation dans l\'isolant)',
    'Comprimer l\'isolant (perd son efficacité thermique)',
    'Négliger les jonctions mur/toiture (ponts thermiques majeurs)',
    'Boucher les entrées d\'air de ventilation de la sous-toiture',
    'Sous-dimensionner l\'épaisseur pour gagner de la place',
    'Utiliser un isolant inadapté au support (humidité)',
  ],

  questionsToAsk: [
    'Quelle valeur R (résistance thermique) allez-vous atteindre ?',
    'Comment traitez-vous les ponts thermiques aux jonctions ?',
    'Quel type de pare-vapeur utilisez-vous et comment assurez-vous sa continuité ?',
    'Avez-vous vérifié l\'état de la charpente et de la couverture ?',
    'Comment assurez-vous la ventilation de la sous-toiture ?',
    'Êtes-vous certifié pour l\'obtention des primes (attestation de conformité) ?',
    'Quelle garantie offrez-vous sur les travaux ?',
  ],

  priceRanges: roofPriceRanges,

  linkedPrimes: {
    wallonia: [
      'Prime isolation toiture : jusqu\'à 40€/m² (R ≥ 4.5 m²K/W)',
      'Bonus si combiné avec audit énergétique',
      'Majoration pour ménages à revenus modestes',
    ],
    flanders: [
      'MijnVerbouwPremie : montant selon revenus et type de travaux',
      'Jusqu\'à 8€/m² pour isolation toiture',
      'Conditions : R ≥ 4.5 m²K/W, entrepreneur enregistré',
    ],
    brussels: [
      'Renolution : jusqu\'à 50€/m² selon revenus',
      'Bonus pour isolation avec matériaux biosourcés',
      'Prime majorée en zone de rénovation',
    ],
  },
};
