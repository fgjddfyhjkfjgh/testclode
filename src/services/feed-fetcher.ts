/**
 * Feed Fetcher Service
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Fetches RSS/Atom feeds from regulatory sources
 */

import { RegulatorySource, FeedItem, ClassifiedContent } from '@/types/veille';
import { getEnabledSources, getSourcesByType } from '@/data/sources';
import { parseFeed, validateFeedItems, sortByDate } from '@/lib/feed-parser';
import { classifyFeedItems, filterRelevantContent } from '@/lib/content-classifier';

/**
 * Result of fetching feeds
 */
export interface FetchResult {
  source: RegulatorySource;
  success: boolean;
  items: FeedItem[];
  error?: string;
  fetchedAt: Date;
}

/**
 * Aggregated fetch results
 */
export interface AggregatedFetchResult {
  totalSources: number;
  successfulSources: number;
  failedSources: number;
  totalItems: number;
  results: FetchResult[];
  errors: Array<{ sourceId: string; error: string }>;
  fetchedAt: Date;
}

/**
 * Fetch a single RSS/Atom feed
 */
export async function fetchSingleFeed(
  source: RegulatorySource
): Promise<FetchResult> {
  const result: FetchResult = {
    source,
    success: false,
    items: [],
    fetchedAt: new Date(),
  };

  if (source.type === 'web_scraping') {
    result.error = 'Use web scraper for this source';
    return result;
  }

  if (!source.enabled) {
    result.error = 'Source is disabled';
    return result;
  }

  try {
    const items = await parseFeed(source);
    const validItems = validateFeedItems(items);
    const sortedItems = sortByDate(validItems);

    result.success = true;
    result.items = sortedItems;
  } catch (error) {
    result.error = error instanceof Error ? error.message : 'Unknown error';
    console.error(`Failed to fetch feed ${source.id}:`, error);
  }

  return result;
}

/**
 * Fetch all RSS/Atom feeds
 */
export async function fetchAllFeeds(): Promise<AggregatedFetchResult> {
  const sources = getSourcesByType('rss').concat(getSourcesByType('atom'));
  const results: FetchResult[] = [];
  const errors: Array<{ sourceId: string; error: string }> = [];

  // Fetch feeds in parallel with concurrency limit
  const concurrencyLimit = 3;
  const batches = chunk(sources, concurrencyLimit);

  for (const batch of batches) {
    const batchResults = await Promise.all(
      batch.map((source) => fetchSingleFeed(source))
    );
    results.push(...batchResults);
  }

  // Collect errors
  for (const result of results) {
    if (!result.success && result.error) {
      errors.push({ sourceId: result.source.id, error: result.error });
    }
  }

  const successfulResults = results.filter((r) => r.success);

  return {
    totalSources: sources.length,
    successfulSources: successfulResults.length,
    failedSources: results.length - successfulResults.length,
    totalItems: successfulResults.reduce((sum, r) => sum + r.items.length, 0),
    results,
    errors,
    fetchedAt: new Date(),
  };
}

/**
 * Fetch and classify all feeds
 */
export async function fetchAndClassifyFeeds(
  minRelevanceScore: number = 20
): Promise<ClassifiedContent[]> {
  const fetchResult = await fetchAllFeeds();

  const allClassified: ClassifiedContent[] = [];

  for (const result of fetchResult.results) {
    if (result.success && result.items.length > 0) {
      const classified = classifyFeedItems(result.items, result.source);
      allClassified.push(...classified);
    }
  }

  // Filter by relevance and deduplicate
  const relevant = filterRelevantContent(allClassified, minRelevanceScore);

  return relevant;
}

/**
 * Fetch feeds for a specific region
 */
export async function fetchFeedsByRegion(
  region: string
): Promise<AggregatedFetchResult> {
  const allSources = getSourcesByType('rss').concat(getSourcesByType('atom'));
  const sources = allSources.filter((s) => s.region === region);

  const results: FetchResult[] = [];
  const errors: Array<{ sourceId: string; error: string }> = [];

  for (const source of sources) {
    const result = await fetchSingleFeed(source);
    results.push(result);

    if (!result.success && result.error) {
      errors.push({ sourceId: source.id, error: result.error });
    }
  }

  const successfulResults = results.filter((r) => r.success);

  return {
    totalSources: sources.length,
    successfulSources: successfulResults.length,
    failedSources: results.length - successfulResults.length,
    totalItems: successfulResults.reduce((sum, r) => sum + r.items.length, 0),
    results,
    errors,
    fetchedAt: new Date(),
  };
}

/**
 * Retry a failed fetch with exponential backoff
 */
export async function fetchWithRetry(
  source: RegulatorySource,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<FetchResult> {
  let lastError: string = '';

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const result = await fetchSingleFeed(source);

    if (result.success) {
      return result;
    }

    lastError = result.error || 'Unknown error';

    if (attempt < maxRetries) {
      const delay = baseDelay * Math.pow(2, attempt);
      await sleep(delay);
    }
  }

  return {
    source,
    success: false,
    items: [],
    error: `Failed after ${maxRetries + 1} attempts: ${lastError}`,
    fetchedAt: new Date(),
  };
}

/**
 * Split array into chunks
 */
function chunk<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

/**
 * Sleep for a given duration
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
