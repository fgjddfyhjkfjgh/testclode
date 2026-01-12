/**
 * Renovation Guide Content Index
 * Exports all work type content and utility functions
 */

// Re-export all work type content
export { roofContent } from './roof';
export { wallsContent } from './walls';
export { floorContent } from './floor';
export { windowsContent } from './windows';
export { ventilationContent } from './ventilation';
export { heatingContent } from './heating';

// Import for aggregation
import { roofContent } from './roof';
import { wallsContent } from './walls';
import { floorContent } from './floor';
import { windowsContent } from './windows';
import { ventilationContent } from './ventilation';
import { heatingContent } from './heating';
import { WorkType, WorkTypeId } from '../../types/renovation';

/**
 * All work types in priority order
 */
export const allWorkTypes: WorkType[] = [
  roofContent,
  wallsContent,
  floorContent,
  windowsContent,
  ventilationContent,
  heatingContent,
];

/**
 * Get work types sorted by priority
 */
export const getWorkTypesByPriority = (): WorkType[] => {
  return [...allWorkTypes].sort((a, b) => a.priority - b.priority);
};

/**
 * Get a specific work type by ID
 */
export const getWorkTypeById = (id: WorkTypeId): WorkType | undefined => {
  return allWorkTypes.find((wt) => wt.id === id);
};

/**
 * Guide metadata
 */
export const guideMetadata = {
  title: 'Guide des Travaux par Ordre de Priorité',
  description:
    'Découvrez l\'ordre optimal de rénovation énergétique pour maximiser votre retour sur investissement.',
  keywords: [
    'rénovation énergétique',
    'isolation',
    'PAC',
    'pompe à chaleur',
    'primes rénovation',
    'Belgique',
    'Wallonie',
    'Flandre',
    'Bruxelles',
    'ordre travaux',
    'Trias Energetica',
  ],
  lastUpdated: '2024',
  version: '1.0.0',
};

/**
 * SEO-friendly content for the guide
 */
export const seoContent = {
  h1: 'Guide des Travaux de Rénovation Énergétique par Ordre de Priorité',
  metaDescription:
    'Par quoi commencer votre rénovation énergétique ? Découvrez l\'ordre optimal des travaux (toiture, murs, sol, châssis, ventilation, chauffage) pour maximiser votre ROI et obtenir les meilleures primes en Belgique.',
  canonicalPath: '/guide-renovation',
  ogImage: '/images/renovation-guide-og.jpg',
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Comment rénover sa maison de manière énergétique',
    description:
      'Guide étape par étape pour une rénovation énergétique optimale',
    step: allWorkTypes.map((wt) => ({
      '@type': 'HowToStep',
      position: wt.priority,
      name: wt.title,
      text: wt.whyImportant.split('\n')[0],
    })),
  },
};
