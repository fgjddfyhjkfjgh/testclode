/**
 * Alerts API Route
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * GET /api/alerts - Get recent alerts with optional filtering
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  Alert,
  Region,
  ContentCategory,
  AlertUrgency,
  ApiResponse,
  AlertsResponse,
} from '@/types/veille';
import { fetchAndClassifyFeeds } from '@/services/feed-fetcher';
import { scrapeAndClassifyPages } from '@/services/web-scraper';
import { detectNewContent, createAlerts, groupAlertsByRegion } from '@/services/change-detector';
import { sortByPriority, deduplicateByHash } from '@/lib/content-classifier';

// In-memory cache for alerts (would be replaced by database in production)
let alertsCache: Alert[] = [];
let lastFetchTime: Date | null = null;
const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 hour

/**
 * GET /api/alerts
 *
 * Query parameters:
 * - region: Filter by region (flanders, wallonia, brussels, federal)
 * - category: Filter by category (primes, obligations, equipements, procedures)
 * - urgency: Filter by minimum urgency (urgent, important, normal, info)
 * - page: Page number (default: 1)
 * - pageSize: Items per page (default: 20, max: 100)
 * - refresh: Force refresh from sources (true/false)
 */
export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<AlertsResponse>>> {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Parse query parameters
    const region = searchParams.get('region') as Region | null;
    const category = searchParams.get('category') as ContentCategory | null;
    const urgency = searchParams.get('urgency') as AlertUrgency | null;
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const pageSize = Math.min(100, Math.max(1, parseInt(searchParams.get('pageSize') || '20', 10)));
    const forceRefresh = searchParams.get('refresh') === 'true';

    // Check if we need to refresh the cache
    const shouldRefresh =
      forceRefresh ||
      !lastFetchTime ||
      Date.now() - lastFetchTime.getTime() > CACHE_DURATION_MS;

    if (shouldRefresh) {
      await refreshAlerts();
    }

    // Filter alerts
    let filteredAlerts = [...alertsCache];

    if (region) {
      filteredAlerts = filteredAlerts.filter((alert) => alert.region === region);
    }

    if (category) {
      filteredAlerts = filteredAlerts.filter((alert) =>
        alert.categories.includes(category)
      );
    }

    if (urgency) {
      const urgencyOrder: Record<AlertUrgency, number> = {
        urgent: 0,
        important: 1,
        normal: 2,
        info: 3,
      };
      const threshold = urgencyOrder[urgency];
      filteredAlerts = filteredAlerts.filter(
        (alert) => urgencyOrder[alert.urgency] <= threshold
      );
    }

    // Paginate
    const total = filteredAlerts.length;
    const startIndex = (page - 1) * pageSize;
    const paginatedAlerts = filteredAlerts.slice(startIndex, startIndex + pageSize);

    return NextResponse.json({
      success: true,
      data: {
        alerts: paginatedAlerts,
        total,
        page,
        pageSize,
      },
    });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch alerts',
      },
      { status: 500 }
    );
  }
}

/**
 * Refresh alerts from all sources
 */
async function refreshAlerts(): Promise<void> {
  try {
    // Fetch from RSS feeds and scrape web pages in parallel
    const [feedContent, scrapedContent] = await Promise.all([
      fetchAndClassifyFeeds(20),
      scrapeAndClassifyPages(20),
    ]);

    // Combine and deduplicate
    const allContent = deduplicateByHash([...feedContent, ...scrapedContent]);

    // Detect new content
    const detectionResult = detectNewContent(allContent);

    // Sort by priority
    const sortedContent = sortByPriority([
      ...detectionResult.newItems,
      ...detectionResult.existingItems,
    ]);

    // Create alerts
    alertsCache = createAlerts(sortedContent);
    lastFetchTime = new Date();

    console.log(
      `Refreshed alerts: ${alertsCache.length} total, ${detectionResult.newCount} new`
    );
  } catch (error) {
    console.error('Error refreshing alerts:', error);
    // Keep existing cache on error
  }
}

/**
 * POST /api/alerts/refresh
 * Force refresh alerts from all sources
 */
export async function POST(): Promise<NextResponse<ApiResponse<{ refreshed: boolean; count: number }>>> {
  try {
    await refreshAlerts();

    return NextResponse.json({
      success: true,
      data: {
        refreshed: true,
        count: alertsCache.length,
      },
      message: 'Alerts refreshed successfully',
    });
  } catch (error) {
    console.error('Error refreshing alerts:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to refresh alerts',
      },
      { status: 500 }
    );
  }
}
