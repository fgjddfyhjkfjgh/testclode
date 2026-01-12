/**
 * RSS/Atom Feed Parser
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Parses RSS and Atom feeds from regulatory sources
 */

import Parser from 'rss-parser';
import { FeedItem, RegulatorySource } from '@/types/veille';
import { generateContentHash } from './content-classifier';

// Custom RSS parser with additional fields
const parser = new Parser({
  customFields: {
    item: [
      ['content:encoded', 'contentEncoded'],
      ['dc:creator', 'creator'],
      ['dc:date', 'dcDate'],
    ],
  },
  timeout: 30000, // 30 second timeout
});

/**
 * Parse an RSS/Atom feed from a URL
 */
export async function parseFeed(source: RegulatorySource): Promise<FeedItem[]> {
  if (!source.feedUrl && source.type !== 'web_scraping') {
    throw new Error(`No feed URL provided for source: ${source.id}`);
  }

  if (source.type === 'web_scraping') {
    throw new Error(`Use web scraper for source: ${source.id}`);
  }

  try {
    const feed = await parser.parseURL(source.feedUrl!);
    return feed.items.map((item) => convertToFeedItem(item, source));
  } catch (error) {
    console.error(`Error parsing feed ${source.id}:`, error);
    throw new Error(`Failed to parse feed: ${source.name}`);
  }
}

/**
 * Convert RSS parser item to our FeedItem format
 */
function convertToFeedItem(
  item: Parser.Item,
  source: RegulatorySource
): FeedItem {
  const pubDate = parseDate(item.pubDate || item.isoDate || (item as any).dcDate);
  const content = item.content || (item as any).contentEncoded || '';
  const summary = item.contentSnippet || item.summary || '';

  // Generate unique ID from link or title + date
  const uniqueString = item.link || `${item.title}-${pubDate.toISOString()}`;
  const id = generateContentHash(uniqueString);

  return {
    id,
    sourceId: source.id,
    title: cleanText(item.title || 'Sans titre'),
    link: item.link || source.url,
    pubDate,
    content: cleanText(content),
    summary: cleanText(summary),
    author: item.creator || (item as any).creator,
    categories: item.categories || [],
  };
}

/**
 * Parse date from various formats
 */
function parseDate(dateString?: string): Date {
  if (!dateString) {
    return new Date();
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    // Try parsing Belgian/European date format (DD/MM/YYYY)
    const parts = dateString.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
    if (parts) {
      return new Date(parseInt(parts[3]), parseInt(parts[2]) - 1, parseInt(parts[1]));
    }
    return new Date();
  }

  return date;
}

/**
 * Clean and normalize text content
 */
function cleanText(text: string): string {
  return text
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();
}

/**
 * Validate feed items - filter out invalid entries
 */
export function validateFeedItems(items: FeedItem[]): FeedItem[] {
  return items.filter((item) => {
    // Must have a title
    if (!item.title || item.title.length < 3) {
      return false;
    }

    // Must have a link
    if (!item.link) {
      return false;
    }

    // Date should be reasonable (not in future, not too old)
    const now = new Date();
    const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    if (item.pubDate > now || item.pubDate < oneYearAgo) {
      // Allow items with bad dates, just reset to now
      item.pubDate = new Date();
    }

    return true;
  });
}

/**
 * Sort feed items by publication date (newest first)
 */
export function sortByDate(items: FeedItem[]): FeedItem[] {
  return [...items].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
}

/**
 * Get items from the last N days
 */
export function getRecentItems(items: FeedItem[], days: number = 7): FeedItem[] {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  return items.filter((item) => item.pubDate >= cutoffDate);
}
