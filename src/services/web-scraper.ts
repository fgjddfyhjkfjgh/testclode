/**
 * Web Scraper Service
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Scrapes web pages that don't have RSS feeds
 */

import * as cheerio from 'cheerio';
import { RegulatorySource, FeedItem, ClassifiedContent } from '@/types/veille';
import { getSourcesByType } from '@/data/sources';
import { generateContentHash } from '@/lib/content-classifier';
import { classifyFeedItems, filterRelevantContent } from '@/lib/content-classifier';
import { validateFeedItems, sortByDate } from '@/lib/feed-parser';

/**
 * Result of scraping a web page
 */
export interface ScrapeResult {
  source: RegulatorySource;
  success: boolean;
  items: FeedItem[];
  error?: string;
  scrapedAt: Date;
}

/**
 * Aggregated scrape results
 */
export interface AggregatedScrapeResult {
  totalSources: number;
  successfulSources: number;
  failedSources: number;
  totalItems: number;
  results: ScrapeResult[];
  errors: Array<{ sourceId: string; error: string }>;
  scrapedAt: Date;
}

/**
 * Scrape a single web page
 */
export async function scrapeSinglePage(
  source: RegulatorySource
): Promise<ScrapeResult> {
  const result: ScrapeResult = {
    source,
    success: false,
    items: [],
    scrapedAt: new Date(),
  };

  if (source.type !== 'web_scraping') {
    result.error = 'Source is not configured for web scraping';
    return result;
  }

  if (!source.enabled) {
    result.error = 'Source is disabled';
    return result;
  }

  if (!source.selectors) {
    result.error = 'No selectors configured for web scraping';
    return result;
  }

  try {
    const response = await fetch(source.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RetrofitIntelligence/1.0; +https://retrofit.be)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'fr-BE,fr;q=0.9,nl-BE;q=0.8,nl;q=0.7,en;q=0.6',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);
    const items: FeedItem[] = [];

    const { selectors } = source;

    // Find all articles
    $(selectors.articleList).each((_, element) => {
      try {
        const $article = $(element);

        // Extract link
        const linkElement = selectors.articleLink
          ? $article.find(selectors.articleLink)
          : $article.find('a');
        let link = linkElement.attr('href') || '';

        // Make relative links absolute
        if (link && !link.startsWith('http')) {
          const baseUrl = new URL(source.url);
          link = new URL(link, baseUrl.origin).href;
        }

        // Extract title
        const titleElement = selectors.articleTitle
          ? $article.find(selectors.articleTitle)
          : linkElement;
        const title = cleanText(titleElement.text()) || 'Sans titre';

        // Extract date
        let pubDate = new Date();
        if (selectors.articleDate) {
          const dateElement = $article.find(selectors.articleDate);
          const dateText = dateElement.attr('datetime') || dateElement.text();
          if (dateText) {
            pubDate = parseDate(dateText);
          }
        }

        // Extract summary
        let summary = '';
        if (selectors.articleSummary) {
          summary = cleanText($article.find(selectors.articleSummary).text());
        }

        // Generate unique ID
        const id = generateContentHash(`${source.id}-${link || title}`);

        if (title && title.length > 3) {
          items.push({
            id,
            sourceId: source.id,
            title,
            link: link || source.url,
            pubDate,
            summary,
            content: summary,
          });
        }
      } catch (error) {
        console.error(`Error parsing article from ${source.id}:`, error);
      }
    });

    const validItems = validateFeedItems(items);
    result.success = true;
    result.items = sortByDate(validItems);
  } catch (error) {
    result.error = error instanceof Error ? error.message : 'Unknown error';
    console.error(`Failed to scrape ${source.id}:`, error);
  }

  return result;
}

/**
 * Scrape all web pages
 */
export async function scrapeAllPages(): Promise<AggregatedScrapeResult> {
  const sources = getSourcesByType('web_scraping');
  const results: ScrapeResult[] = [];
  const errors: Array<{ sourceId: string; error: string }> = [];

  // Scrape pages sequentially to avoid overwhelming servers
  for (const source of sources) {
    const result = await scrapeSinglePage(source);
    results.push(result);

    if (!result.success && result.error) {
      errors.push({ sourceId: source.id, error: result.error });
    }

    // Small delay between requests to be respectful
    await sleep(500);
  }

  const successfulResults = results.filter((r) => r.success);

  return {
    totalSources: sources.length,
    successfulSources: successfulResults.length,
    failedSources: results.length - successfulResults.length,
    totalItems: successfulResults.reduce((sum, r) => sum + r.items.length, 0),
    results,
    errors,
    scrapedAt: new Date(),
  };
}

/**
 * Scrape and classify all pages
 */
export async function scrapeAndClassifyPages(
  minRelevanceScore: number = 20
): Promise<ClassifiedContent[]> {
  const scrapeResult = await scrapeAllPages();

  const allClassified: ClassifiedContent[] = [];

  for (const result of scrapeResult.results) {
    if (result.success && result.items.length > 0) {
      const classified = classifyFeedItems(result.items, result.source);
      allClassified.push(...classified);
    }
  }

  // Filter by relevance
  const relevant = filterRelevantContent(allClassified, minRelevanceScore);

  return relevant;
}

/**
 * Retry a failed scrape with exponential backoff
 */
export async function scrapeWithRetry(
  source: RegulatorySource,
  maxRetries: number = 3,
  baseDelay: number = 2000
): Promise<ScrapeResult> {
  let lastError: string = '';

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const result = await scrapeSinglePage(source);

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
    scrapedAt: new Date(),
  };
}

/**
 * Clean and normalize text content
 */
function cleanText(text: string): string {
  return text
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Parse date from various formats
 */
function parseDate(dateString: string): Date {
  const date = new Date(dateString);
  if (!isNaN(date.getTime())) {
    return date;
  }

  // Try parsing Belgian/European date format (DD/MM/YYYY)
  const euMatch = dateString.match(/(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})/);
  if (euMatch) {
    return new Date(parseInt(euMatch[3]), parseInt(euMatch[2]) - 1, parseInt(euMatch[1]));
  }

  // Try parsing French format (DD month YYYY)
  const frMonths: Record<string, number> = {
    'janvier': 0, 'février': 1, 'mars': 2, 'avril': 3, 'mai': 4, 'juin': 5,
    'juillet': 6, 'août': 7, 'septembre': 8, 'octobre': 9, 'novembre': 10, 'décembre': 11,
  };

  const nlMonths: Record<string, number> = {
    'januari': 0, 'februari': 1, 'maart': 2, 'april': 3, 'mei': 4, 'juni': 5,
    'juli': 6, 'augustus': 7, 'september': 8, 'oktober': 9, 'november': 10, 'december': 11,
  };

  const months = { ...frMonths, ...nlMonths };

  for (const [monthName, monthIndex] of Object.entries(months)) {
    const regex = new RegExp(`(\\d{1,2})\\s+${monthName}\\s+(\\d{4})`, 'i');
    const match = dateString.match(regex);
    if (match) {
      return new Date(parseInt(match[2]), monthIndex, parseInt(match[1]));
    }
  }

  return new Date();
}

/**
 * Sleep for a given duration
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
