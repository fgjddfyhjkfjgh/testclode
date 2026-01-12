/**
 * Content for Ventilation
 * Priority: 5
 */

import { WorkType } from '../../types/renovation';
import { ventilationPriceRanges } from '../../data/price-ranges';

export const ventilationContent: WorkType = {
  id: 'ventilation',
  priority: 5,
  title: 'Ventilation',
  subtitle: 'Indispensable pour une maison isolée',
  icon: '5️⃣',

  impactPercent: { min: 0, max: 5 },
  roiYears: { min: 10, max: 20 },

  whyImportant: `Une maison isolée et étanche à l'air DOIT être ventilée mécaniquement.
C'est une règle absolue, pas une option.

Avant isolation, les maisons anciennes "respiraient" naturellement par leurs défauts :
joints de fenêtres, fissures, cheminées... Cette ventilation involontaire assurait un
renouvellement d'air minimal (souvent excessif et incontrôlé, source de gaspillage).

Après isolation et étanchéification, ces flux d'air disparaissent. Sans ventilation
contrôlée, l'humidité produite par les occupants (respiration, cuisine, douche)
s'accumule et provoque :
- Condensation sur les parois froides
- Développement de moisissures
- Dégradation de l'air intérieur (CO2, polluants)
- Risques pour la santé (allergies, asthme)

Une VMC double flux récupère jusqu'à 90% de la chaleur de l'air extrait pour
préchauffer l'air neuf entrant. C'est un élément clé d'une rénovation performante.`,

  whyThisOrder: `La ventilation vient après l'isolation et les châssis car :
1. C'est l'isolation qui rend la ventilation nécessaire (maison plus étanche)
2. Le dimensionnement dépend du volume isolé et de l'étanchéité atteinte
3. Les gaines de VMC doivent être prévues lors de l'isolation
4. L'installation se fait idéalement après les travaux lourds`,

  techniques: [
    {
      name: 'VMC simple flux (système C)',
      description:
        'Extraction mécanique de l\'air vicié dans les pièces humides (cuisine, SDB, WC). Entrées d\'air naturelles dans les pièces sèches.',
      pros: [
        'Coût d\'installation modéré',
        'Simple à installer en rénovation',
        'Peu d\'entretien',
        'Pas de gaines dans les pièces sèches',
      ],
      cons: [
        'Pas de récupération de chaleur',
        'Entrées d\'air = source de déperditions',
        'Courants d\'air possibles en hiver',
        'Moins adapté aux maisons très performantes',
      ],
      suitableFor: [
        'Rénovation légère',
        'Budget limité',
        'Maisons moyennement isolées',
      ],
    },
    {
      name: 'VMC double flux (système D)',
      description:
        'Extraction et insufflation mécaniques avec échangeur de chaleur pour récupérer l\'énergie de l\'air extrait.',
      pros: [
        'Récupération de chaleur jusqu\'à 90%',
        'Air neuf filtré et tempéré',
        'Pas d\'entrées d\'air dans la façade',
        'Confort optimal (pas de courants d\'air)',
        'Indispensable pour maisons passives',
      ],
      cons: [
        'Coût d\'installation élevé',
        'Nécessite un réseau de gaines complet',
        'Entretien régulier (filtres)',
        'Encombrement du groupe et des gaines',
      ],
      suitableFor: [
        'Rénovation performante (basse énergie, passif)',
        'Construction neuve',
        'Zones bruyantes ou polluées',
      ],
    },
    {
      name: 'Ventilation décentralisée',
      description:
        'Unités individuelles de ventilation avec récupération de chaleur, installées pièce par pièce.',
      pros: [
        'Pas de réseau de gaines',
        'Installation pièce par pièce possible',
        'Solution pour rénovation difficile',
        'Récupération de chaleur locale',
      ],
      cons: [
        'Coût par pièce élevé si nombreuses',
        'Encombrement en façade',
        'Bruit possible dans les pièces',
        'Moins efficace qu\'un système centralisé',
      ],
      suitableFor: [
        'Rénovation partielle',
        'Impossibilité de passer des gaines',
        'Appartements',
      ],
    },
    {
      name: 'Ventilation naturelle assistée (système B)',
      description:
        'Insufflation mécanique avec extraction naturelle. Moins courant en Belgique.',
      pros: [
        'Air neuf filtré',
        'Mise en surpression du bâtiment',
      ],
      cons: [
        'Pas de récupération de chaleur',
        'Peu adapté au climat belge',
        'Rarement utilisé en résidentiel',
      ],
      suitableFor: [
        'Cas spécifiques (locaux techniques)',
      ],
    },
  ],

  attentionPoints: [
    'Dimensionner selon le débit réglementaire (NBN D50-001)',
    'Prévoir les passages de gaines AVANT les finitions',
    'Équilibrer les débits insufflation/extraction',
    'Isoler les gaines dans les espaces non chauffés',
    'Prévoir l\'accès au groupe pour l\'entretien',
    'Planifier le remplacement régulier des filtres',
    'Attention au bruit : silencieux et vitesse réduite',
  ],

  commonMistakes: [
    'Oublier la ventilation après avoir isolé (moisissures garanties)',
    'Sous-dimensionner les débits (air vicié)',
    'Boucher les entrées d\'air existantes sans alternative',
    'Installer la VMC après les finitions (gaines apparentes)',
    'Négliger l\'entretien des filtres (perte de performance)',
    'Oublier l\'isolation des gaines (condensation)',
    'Placer le groupe dans un espace inaccessible',
  ],

  questionsToAsk: [
    'Quel système recommandez-vous pour ma configuration ?',
    'Quel est le rendement de l\'échangeur de chaleur ?',
    'Comment passerez-vous les gaines (combles, faux-plafonds) ?',
    'Quel est le niveau sonore du groupe ?',
    'Comment les débits sont-ils équilibrés ?',
    'Quel entretien est nécessaire et à quelle fréquence ?',
    'Où sera placé le groupe et comment y accéder ?',
  ],

  priceRanges: ventilationPriceRanges,

  linkedPrimes: {
    wallonia: [
      'Prime ventilation : jusqu\'à 1.500€ pour VMC double flux',
      'Conditions : système D avec récupération ≥ 85%',
      'Attestation de conformité requise',
    ],
    flanders: [
      'MijnVerbouwPremie : jusqu\'à 1.500€ pour système D',
      'Conditions : rendement ≥ 85%, installateur certifié',
      'Montant selon catégorie de revenus',
    ],
    brussels: [
      'Renolution : jusqu\'à 3.000€ selon revenus pour VMC double flux',
      'Prime réduite pour système C',
      'Étude aéraulique parfois exigée',
    ],
  },
};
