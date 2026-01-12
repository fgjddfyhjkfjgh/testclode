/**
 * Keyword Matching Utility
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Matches content against configured keywords for classification
 */

import {
  KEYWORD_CONFIGS,
  URGENT_KEYWORDS,
  getAllKeywords,
  getCategoryWeight,
} from '@/data/keywords';
import { ContentCategory, AlertUrgency } from '@/types/veille';

/**
 * Result of keyword matching on content
 */
export interface KeywordMatchResult {
  matchedKeywords: string[];
  categories: ContentCategory[];
  relevanceScore: number;
  urgency: AlertUrgency;
  categoryScores: Record<ContentCategory, number>;
}

/**
 * Match content against all keywords
 */
export function matchKeywords(
  title: string,
  content: string,
  summary?: string
): KeywordMatchResult {
  // Combine all text for analysis, with title weighted more heavily
  const fullText = `${title} ${title} ${summary || ''} ${content}`.toLowerCase();

  const matchedKeywords: string[] = [];
  const categoryScores: Record<ContentCategory, number> = {
    primes: 0,
    obligations: 0,
    equipements: 0,
    procedures: 0,
  };

  // Check each category's keywords
  for (const config of KEYWORD_CONFIGS) {
    for (const keyword of config.keywords) {
      const keywordLower = keyword.toLowerCase();
      // Count occurrences
      const regex = new RegExp(`\\b${escapeRegex(keywordLower)}\\b`, 'gi');
      const matches = fullText.match(regex);

      if (matches && matches.length > 0) {
        if (!matchedKeywords.includes(keyword)) {
          matchedKeywords.push(keyword);
        }
        // Score based on occurrences and category weight
        categoryScores[config.category] += matches.length * config.weight;

        // Bonus for title matches
        if (title.toLowerCase().includes(keywordLower)) {
          categoryScores[config.category] += 2 * config.weight;
        }
      }
    }
  }

  // Determine primary categories (those with significant scores)
  const categories = determineCategories(categoryScores);

  // Calculate overall relevance score
  const relevanceScore = calculateRelevanceScore(categoryScores, matchedKeywords.length);

  // Determine urgency based on urgent keywords
  const urgency = determineUrgency(fullText, relevanceScore);

  return {
    matchedKeywords,
    categories,
    relevanceScore,
    urgency,
    categoryScores,
  };
}

/**
 * Determine which categories are relevant based on scores
 */
function determineCategories(scores: Record<ContentCategory, number>): ContentCategory[] {
  const categories: ContentCategory[] = [];
  const threshold = 2; // Minimum score to be considered relevant

  // Sort by score and pick top categories
  const sorted = Object.entries(scores)
    .filter(([_, score]) => score >= threshold)
    .sort((a, b) => b[1] - a[1]);

  for (const [category] of sorted) {
    categories.push(category as ContentCategory);
  }

  return categories;
}

/**
 * Calculate overall relevance score (0-100)
 */
function calculateRelevanceScore(
  scores: Record<ContentCategory, number>,
  keywordCount: number
): number {
  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);

  // Normalize to 0-100 scale
  // High score = many keywords matched across categories
  const normalizedScore = Math.min(100, (totalScore * 5) + (keywordCount * 2));

  return Math.round(normalizedScore);
}

/**
 * Determine urgency level based on content and score
 */
function determineUrgency(text: string, relevanceScore: number): AlertUrgency {
  // Check for urgent keywords
  const hasUrgentKeyword = URGENT_KEYWORDS.some((keyword) =>
    text.includes(keyword.toLowerCase())
  );

  if (hasUrgentKeyword) {
    return 'urgent';
  }

  if (relevanceScore >= 70) {
    return 'important';
  }

  if (relevanceScore >= 40) {
    return 'normal';
  }

  return 'info';
}

/**
 * Check if content is relevant (meets minimum threshold)
 */
export function isRelevantContent(result: KeywordMatchResult): boolean {
  return result.relevanceScore >= 20 && result.matchedKeywords.length >= 2;
}

/**
 * Get the primary category for content
 */
export function getPrimaryCategory(
  result: KeywordMatchResult
): ContentCategory | null {
  if (result.categories.length === 0) {
    return null;
  }
  return result.categories[0];
}

/**
 * Filter items by category
 */
export function filterByCategory<T extends { categories: ContentCategory[] }>(
  items: T[],
  category: ContentCategory
): T[] {
  return items.filter((item) => item.categories.includes(category));
}

/**
 * Filter items by minimum relevance score
 */
export function filterByRelevance<T extends { relevanceScore: number }>(
  items: T[],
  minScore: number
): T[] {
  return items.filter((item) => item.relevanceScore >= minScore);
}

/**
 * Filter items by urgency
 */
export function filterByUrgency<T extends { urgency: AlertUrgency }>(
  items: T[],
  urgencies: AlertUrgency[]
): T[] {
  return items.filter((item) => urgencies.includes(item.urgency));
}

/**
 * Escape special regex characters in a string
 */
function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Highlight matched keywords in text
 */
export function highlightKeywords(text: string, keywords: string[]): string {
  let highlighted = text;

  for (const keyword of keywords) {
    const regex = new RegExp(`\\b(${escapeRegex(keyword)})\\b`, 'gi');
    highlighted = highlighted.replace(regex, '**$1**');
  }

  return highlighted;
}
