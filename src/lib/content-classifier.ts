/**
 * Content Classifier
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Classifies feed items by region, category, and relevance
 */

import CryptoJS from 'crypto-js';
import {
  FeedItem,
  ClassifiedContent,
  Region,
  Language,
  ContentCategory,
  AlertUrgency,
  RegulatorySource,
} from '@/types/veille';
import { matchKeywords, isRelevantContent } from './keyword-matcher';
import { getSourceById } from '@/data/sources';

/**
 * Generate a content hash for deduplication
 */
export function generateContentHash(content: string): string {
  return CryptoJS.SHA256(content).toString(CryptoJS.enc.Hex).substring(0, 16);
}

/**
 * Classify a single feed item
 */
export function classifyFeedItem(
  item: FeedItem,
  source?: RegulatorySource
): ClassifiedContent {
  // Get source info if not provided
  const sourceInfo = source || getSourceById(item.sourceId);

  if (!sourceInfo) {
    throw new Error(`Source not found: ${item.sourceId}`);
  }

  // Match keywords in content
  const keywordResult = matchKeywords(
    item.title,
    item.content || '',
    item.summary
  );

  // Generate content hash for deduplication
  const contentHash = generateContentHash(
    `${item.title}-${item.link}-${item.pubDate.toISOString()}`
  );

  // Merge source categories with detected categories
  const categories = mergeCategories(
    sourceInfo.categories,
    keywordResult.categories
  );

  return {
    id: item.id,
    feedItem: item,
    region: sourceInfo.region,
    categories,
    keywords: keywordResult.matchedKeywords,
    relevanceScore: keywordResult.relevanceScore,
    urgency: keywordResult.urgency,
    language: sourceInfo.language,
    contentHash,
    processedAt: new Date(),
    isNew: true, // Will be updated by change detector
  };
}

/**
 * Classify multiple feed items
 */
export function classifyFeedItems(
  items: FeedItem[],
  source?: RegulatorySource
): ClassifiedContent[] {
  return items
    .map((item) => {
      try {
        return classifyFeedItem(item, source);
      } catch (error) {
        console.error(`Error classifying item ${item.id}:`, error);
        return null;
      }
    })
    .filter((item): item is ClassifiedContent => item !== null);
}

/**
 * Merge source categories with detected categories
 */
function mergeCategories(
  sourceCategories: ContentCategory[],
  detectedCategories: ContentCategory[]
): ContentCategory[] {
  const merged = new Set([...sourceCategories, ...detectedCategories]);
  return Array.from(merged);
}

/**
 * Filter classified content by relevance
 */
export function filterRelevantContent(
  items: ClassifiedContent[],
  minScore: number = 20
): ClassifiedContent[] {
  return items.filter((item) => item.relevanceScore >= minScore);
}

/**
 * Filter classified content by region
 */
export function filterByRegion(
  items: ClassifiedContent[],
  regions: Region[]
): ClassifiedContent[] {
  return items.filter((item) => regions.includes(item.region));
}

/**
 * Filter classified content by category
 */
export function filterByCategory(
  items: ClassifiedContent[],
  categories: ContentCategory[]
): ClassifiedContent[] {
  return items.filter((item) =>
    item.categories.some((cat) => categories.includes(cat))
  );
}

/**
 * Filter classified content by language
 */
export function filterByLanguage(
  items: ClassifiedContent[],
  languages: Language[]
): ClassifiedContent[] {
  return items.filter((item) => languages.includes(item.language));
}

/**
 * Sort classified content by urgency, then by relevance, then by date
 */
export function sortByPriority(items: ClassifiedContent[]): ClassifiedContent[] {
  const urgencyOrder: Record<AlertUrgency, number> = {
    urgent: 0,
    important: 1,
    normal: 2,
    info: 3,
  };

  return [...items].sort((a, b) => {
    // First by urgency
    const urgencyDiff = urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    if (urgencyDiff !== 0) return urgencyDiff;

    // Then by relevance score
    const scoreDiff = b.relevanceScore - a.relevanceScore;
    if (scoreDiff !== 0) return scoreDiff;

    // Finally by date (newest first)
    return b.feedItem.pubDate.getTime() - a.feedItem.pubDate.getTime();
  });
}

/**
 * Group classified content by region
 */
export function groupByRegion(
  items: ClassifiedContent[]
): Record<Region, ClassifiedContent[]> {
  const grouped: Record<Region, ClassifiedContent[]> = {
    flanders: [],
    wallonia: [],
    brussels: [],
    federal: [],
  };

  for (const item of items) {
    grouped[item.region].push(item);
  }

  return grouped;
}

/**
 * Group classified content by category
 */
export function groupByCategory(
  items: ClassifiedContent[]
): Record<ContentCategory, ClassifiedContent[]> {
  const grouped: Record<ContentCategory, ClassifiedContent[]> = {
    primes: [],
    obligations: [],
    equipements: [],
    procedures: [],
  };

  for (const item of items) {
    for (const category of item.categories) {
      grouped[category].push(item);
    }
  }

  return grouped;
}

/**
 * Get urgent items only
 */
export function getUrgentItems(items: ClassifiedContent[]): ClassifiedContent[] {
  return items.filter((item) => item.urgency === 'urgent');
}

/**
 * Deduplicate items by content hash
 */
export function deduplicateByHash(items: ClassifiedContent[]): ClassifiedContent[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.contentHash)) {
      return false;
    }
    seen.add(item.contentHash);
    return true;
  });
}

/**
 * Create a summary of classified content
 */
export interface ContentSummary {
  total: number;
  byRegion: Record<Region, number>;
  byCategory: Record<ContentCategory, number>;
  byUrgency: Record<AlertUrgency, number>;
  averageRelevance: number;
}

export function summarizeContent(items: ClassifiedContent[]): ContentSummary {
  const summary: ContentSummary = {
    total: items.length,
    byRegion: { flanders: 0, wallonia: 0, brussels: 0, federal: 0 },
    byCategory: { primes: 0, obligations: 0, equipements: 0, procedures: 0 },
    byUrgency: { urgent: 0, important: 0, normal: 0, info: 0 },
    averageRelevance: 0,
  };

  if (items.length === 0) {
    return summary;
  }

  let totalRelevance = 0;

  for (const item of items) {
    summary.byRegion[item.region]++;
    summary.byUrgency[item.urgency]++;
    totalRelevance += item.relevanceScore;

    for (const category of item.categories) {
      summary.byCategory[category]++;
    }
  }

  summary.averageRelevance = Math.round(totalRelevance / items.length);

  return summary;
}
