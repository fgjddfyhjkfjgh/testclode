/**
 * Regulatory sources to monitor for Belgian energy renovation
 * Feature #5 - Veille Réglementaire Automatisée
 */

import { RegulatorySource } from '@/types/veille';

export const REGULATORY_SOURCES: RegulatorySource[] = [
  // ============================================
  // FLANDERS (Vlaanderen)
  // ============================================
  {
    id: 'veka-news',
    name: 'VEKA',
    region: 'flanders',
    type: 'rss',
    url: 'https://www.veka.be',
    feedUrl: 'https://www.veka.be/nieuws/rss',
    language: 'nl',
    description: 'Vlaams Energie- en Klimaatagentschap - Primes et réglementation énergie',
    categories: ['primes', 'obligations', 'procedures'],
    enabled: true,
  },
  {
    id: 'vlaanderen-news',
    name: 'Gouvernement flamand',
    region: 'flanders',
    type: 'rss',
    url: 'https://www.vlaanderen.be',
    feedUrl: 'https://www.vlaanderen.be/nieuws/rss',
    language: 'nl',
    description: 'Communiqués officiels du gouvernement flamand',
    categories: ['obligations', 'procedures'],
    enabled: true,
  },
  {
    id: 'fluvius-news',
    name: 'Fluvius',
    region: 'flanders',
    type: 'web_scraping',
    url: 'https://www.fluvius.be/nl/nieuws',
    language: 'nl',
    description: 'Gestionnaire de réseau - Primes réseau Flandre',
    categories: ['primes', 'equipements'],
    selectors: {
      articleList: '.news-list .news-item',
      articleLink: 'a',
      articleTitle: '.news-title',
      articleDate: '.news-date',
      articleSummary: '.news-summary',
    },
    enabled: true,
  },
  {
    id: 'vreg-news',
    name: 'VREG',
    region: 'flanders',
    type: 'rss',
    url: 'https://www.vreg.be',
    feedUrl: 'https://www.vreg.be/nl/nieuws/rss',
    language: 'nl',
    description: 'Régulateur flamand de l\'énergie',
    categories: ['obligations', 'procedures'],
    enabled: true,
  },

  // ============================================
  // WALLONIA (Wallonie)
  // ============================================
  {
    id: 'spw-energie',
    name: 'SPW Énergie',
    region: 'wallonia',
    type: 'rss',
    url: 'https://energie.wallonie.be',
    feedUrl: 'https://energie.wallonie.be/fr/actualites/rss',
    language: 'fr',
    description: 'Service Public de Wallonie - Primes Habitation',
    categories: ['primes', 'obligations', 'procedures'],
    enabled: true,
  },
  {
    id: 'wallonie-gov',
    name: 'Gouvernement wallon',
    region: 'wallonia',
    type: 'rss',
    url: 'https://www.wallonie.be',
    feedUrl: 'https://www.wallonie.be/fr/presse/rss',
    language: 'fr',
    description: 'Communiqués officiels du gouvernement wallon',
    categories: ['obligations', 'procedures'],
    enabled: true,
  },
  {
    id: 'ores-news',
    name: 'ORES',
    region: 'wallonia',
    type: 'web_scraping',
    url: 'https://www.ores.be/actualites',
    language: 'fr',
    description: 'Gestionnaire de réseau - Primes réseau Wallonie',
    categories: ['primes', 'equipements'],
    selectors: {
      articleList: '.actualites-list .actualite-item',
      articleLink: 'a.actualite-link',
      articleTitle: '.actualite-title',
      articleDate: '.actualite-date',
      articleSummary: '.actualite-excerpt',
    },
    enabled: true,
  },
  {
    id: 'cwape-news',
    name: 'CWaPE',
    region: 'wallonia',
    type: 'web_scraping',
    url: 'https://www.cwape.be',
    language: 'fr',
    description: 'Commission wallonne pour l\'énergie - Régulation',
    categories: ['obligations', 'procedures'],
    selectors: {
      articleList: '.news-container .news-item',
      articleLink: 'a',
      articleTitle: 'h3',
      articleDate: '.date',
      articleSummary: '.excerpt',
    },
    enabled: true,
  },

  // ============================================
  // BRUSSELS (Bruxelles)
  // ============================================
  {
    id: 'bruxelles-env',
    name: 'Bruxelles Environnement',
    region: 'brussels',
    type: 'rss',
    url: 'https://environnement.brussels',
    feedUrl: 'https://environnement.brussels/news/rss',
    language: 'fr',
    description: 'Renolution et réglementation PEB bruxelloise',
    categories: ['primes', 'obligations', 'procedures'],
    enabled: true,
  },
  {
    id: 'sibelga-news',
    name: 'Sibelga',
    region: 'brussels',
    type: 'web_scraping',
    url: 'https://www.sibelga.be/fr/actualites',
    language: 'fr',
    description: 'Gestionnaire de réseau - Primes réseau Bruxelles',
    categories: ['primes', 'equipements'],
    selectors: {
      articleList: '.news-list article',
      articleLink: 'a.news-link',
      articleTitle: '.news-title',
      articleDate: 'time',
      articleSummary: '.news-intro',
    },
    enabled: true,
  },
  {
    id: 'brugel-news',
    name: 'BRUGEL',
    region: 'brussels',
    type: 'web_scraping',
    url: 'https://www.brugel.brussels',
    language: 'fr',
    description: 'Régulateur bruxellois de l\'énergie',
    categories: ['obligations', 'procedures'],
    selectors: {
      articleList: '.news-section .news-card',
      articleLink: 'a',
      articleTitle: '.card-title',
      articleDate: '.card-date',
      articleSummary: '.card-text',
    },
    enabled: true,
  },

  // ============================================
  // FEDERAL (Fédéral)
  // ============================================
  {
    id: 'moniteur-belge',
    name: 'Moniteur Belge',
    region: 'federal',
    type: 'rss',
    url: 'https://www.ejustice.just.fgov.be',
    feedUrl: 'https://www.ejustice.just.fgov.be/cgi/rss.pl',
    language: 'fr',
    description: 'Arrêtés officiels et textes légaux',
    categories: ['obligations', 'procedures'],
    enabled: true,
  },
];

/**
 * Get sources by region
 */
export function getSourcesByRegion(region: string): RegulatorySource[] {
  return REGULATORY_SOURCES.filter(
    (source) => source.region === region && source.enabled
  );
}

/**
 * Get sources by type
 */
export function getSourcesByType(type: string): RegulatorySource[] {
  return REGULATORY_SOURCES.filter(
    (source) => source.type === type && source.enabled
  );
}

/**
 * Get all enabled sources
 */
export function getEnabledSources(): RegulatorySource[] {
  return REGULATORY_SOURCES.filter((source) => source.enabled);
}

/**
 * Get source by ID
 */
export function getSourceById(id: string): RegulatorySource | undefined {
  return REGULATORY_SOURCES.find((source) => source.id === id);
}
