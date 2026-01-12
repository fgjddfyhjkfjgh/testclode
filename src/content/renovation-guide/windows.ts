/**
 * Content for Windows/Glazing
 * Priority: 4
 */

import { WorkType } from '../../types/renovation';
import { windowsPriceRanges } from '../../data/price-ranges';

export const windowsContent: WorkType = {
  id: 'windows',
  priority: 4,
  title: 'Châssis / Vitrages',
  subtitle: 'Confort immédiat mais ROI plus long',
  icon: '4️⃣',

  impactPercent: { min: 10, max: 15 },
  roiYears: { min: 15, max: 25 },

  whyImportant: `Les fenêtres et portes représentent 10 à 15% des pertes thermiques d'une maison.
Mais leur impact va au-delà des chiffres : des fenêtres performantes éliminent les courants
d'air froid, réduisent les nuisances sonores et améliorent immédiatement le confort ressenti.

Attention toutefois : les châssis sont le poste de rénovation le plus visible et le plus
"gratifiant" psychologiquement. C'est pourquoi beaucoup de propriétaires veulent commencer
par là. Mais d'un point de vue purement énergétique et économique, c'est rarement le meilleur
premier investissement.

Le ROI des châssis est généralement de 15 à 25 ans, bien plus long que l'isolation de
toiture (3-5 ans). Cela ne veut pas dire qu'il ne faut pas les remplacer, mais plutôt
qu'il faut d'abord isoler l'enveloppe pour maximiser le retour sur investissement global.`,

  whyThisOrder: `Les châssis viennent après l'isolation de l'enveloppe pour plusieurs raisons :
1. L'isolation a un meilleur ROI
2. En isolant d'abord, on peut dimensionner correctement les châssis
3. L'isolation extérieure modifie les dimensions des tableaux de fenêtre
4. Les châssis représentent une surface relativement faible vs le coût`,

  techniques: [
    {
      name: 'Remplacement complet (châssis + vitrage)',
      description:
        'Dépose des anciens châssis et pose de nouveaux châssis avec vitrage performant.',
      pros: [
        'Performance optimale garantie',
        'Esthétique renouvelée',
        'Possibilité de modifier les dimensions',
        'Garantie fabricant complète',
      ],
      cons: [
        'Coût le plus élevé',
        'Travaux plus importants (finitions intérieures/extérieures)',
        'Peut nécessiter un permis si modification de l\'aspect',
      ],
      suitableFor: [
        'Châssis en mauvais état ou très anciens',
        'Changement de matériau souhaité',
        'Rénovation complète de la façade',
      ],
    },
    {
      name: 'Remplacement du vitrage seul',
      description:
        'Conservation des châssis existants et remplacement du simple ou ancien double vitrage par du double ou triple vitrage performant.',
      pros: [
        'Moins coûteux que le remplacement complet',
        'Conserve l\'aspect des châssis (patrimoine)',
        'Intervention plus rapide',
      ],
      cons: [
        'Châssis existants doivent être en bon état',
        'Performance limitée si châssis non performants',
        'Pas toujours possible (épaisseur du nouveau vitrage)',
      ],
      suitableFor: [
        'Châssis récents en bon état',
        'Bâtiments classés ou à valeur patrimoniale',
        'Budget limité',
      ],
    },
    {
      name: 'Double vitrage standard',
      description:
        'Vitrage isolant composé de deux feuilles de verre avec lame d\'air ou gaz argon.',
      pros: [
        'Bon rapport qualité/prix',
        'Amélioration significative vs simple vitrage',
        'Compatible avec la plupart des châssis',
      ],
      cons: [
        'Performance inférieure au triple vitrage',
        'Peut créer un pont thermique relatif si murs très isolés',
      ],
      suitableFor: [
        'Remplacement de simple vitrage',
        'Budget modéré',
        'Orientations Sud (apports solaires)',
      ],
    },
    {
      name: 'Triple vitrage',
      description:
        'Vitrage haute performance avec trois feuilles de verre et double lame de gaz.',
      pros: [
        'Excellente performance thermique (Ug ≤ 0.6)',
        'Isolation acoustique supérieure',
        'Confort optimal près des fenêtres',
      ],
      cons: [
        'Plus lourd (adaptation des ferrures)',
        'Plus épais (adaptation des châssis)',
        'Coût plus élevé',
        'Moins d\'apports solaires gratuits',
      ],
      suitableFor: [
        'Maisons passives ou basse énergie',
        'Orientations Nord ou très exposées',
        'Environnement bruyant',
      ],
    },
  ],

  attentionPoints: [
    'Vérifier la compatibilité avec l\'isolation prévue (épaisseur, tableaux)',
    'Choisir un coefficient Uw adapté (châssis + vitrage)',
    'Prévoir la ventilation : châssis étanches = ventilation obligatoire',
    'Attention au facteur solaire : équilibre isolation/apports gratuits',
    'Vérifier les autorisations urbanistiques si changement d\'aspect',
    'Prévoir les finitions intérieures et extérieures',
  ],

  commonMistakes: [
    'Remplacer les châssis avant d\'isoler (dimensions à refaire)',
    'Choisir le triple vitrage partout (inutile au Sud)',
    'Négliger la pose (80% des problèmes viennent de la pose)',
    'Oublier de prévoir la ventilation (condensation garantie)',
    'Se focaliser sur le Ug vitrage en oubliant le Uw châssis',
    'Sous-estimer l\'importance des joints et de l\'étanchéité',
  ],

  questionsToAsk: [
    'Quel coefficient Uw (châssis + vitrage) proposez-vous ?',
    'Comment assurez-vous l\'étanchéité à l\'air de la pose ?',
    'Prévoyez-vous des entrées d\'air ou grilles de ventilation ?',
    'Quel est le facteur solaire g du vitrage ?',
    'Comment traitez-vous les ponts thermiques au niveau des tableaux ?',
    'Quelle est la garantie sur les châssis et la pose ?',
    'Êtes-vous certifié pour l\'obtention des primes ?',
  ],

  priceRanges: windowsPriceRanges,

  linkedPrimes: {
    wallonia: [
      'Prime châssis : jusqu\'à 110€/m² de vitrage (Uw ≤ 1.5 W/m²K)',
      'Prime majorée pour triple vitrage',
      'Conditions : entrepreneur enregistré, attestation de conformité',
    ],
    flanders: [
      'MijnVerbouwPremie : jusqu\'à 60€/m² de vitrage',
      'Conditions : Uw ≤ 1.5 W/m²K, entrepreneur enregistré',
      'Montant selon catégorie de revenus',
    ],
    brussels: [
      'Renolution : jusqu\'à 120€/m² de vitrage selon revenus',
      'Bonus pour menuiseries en bois certifié',
      'Prime majorée en zone de rénovation',
    ],
  },
};
