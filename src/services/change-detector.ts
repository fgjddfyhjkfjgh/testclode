/**
 * Change Detector Service
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Detects new content by comparing against previously seen hashes
 */

import { ClassifiedContent, ContentHash, Alert, AlertUrgency, Region } from '@/types/veille';
import { generateContentHash } from '@/lib/content-classifier';
import { sortByPriority, deduplicateByHash } from '@/lib/content-classifier';

/**
 * In-memory storage for content hashes (would be replaced by database in production)
 * This is a simple implementation - in production, use a proper database
 */
let contentHashStore: Map<string, ContentHash> = new Map();

/**
 * Detection result
 */
export interface DetectionResult {
  newItems: ClassifiedContent[];
  existingItems: ClassifiedContent[];
  totalProcessed: number;
  newCount: number;
  detectedAt: Date;
}

/**
 * Initialize the hash store (load from database in production)
 */
export function initializeHashStore(hashes: ContentHash[]): void {
  contentHashStore = new Map(hashes.map((h) => [h.hash, h]));
}

/**
 * Get all stored hashes
 */
export function getStoredHashes(): ContentHash[] {
  return Array.from(contentHashStore.values());
}

/**
 * Clear the hash store
 */
export function clearHashStore(): void {
  contentHashStore.clear();
}

/**
 * Check if a content hash has been seen before
 */
export function isKnownContent(hash: string): boolean {
  return contentHashStore.has(hash);
}

/**
 * Mark content as seen
 */
export function markAsSeen(content: ClassifiedContent): void {
  const existingHash = contentHashStore.get(content.contentHash);

  if (existingHash) {
    existingHash.lastSeenAt = new Date();
  } else {
    contentHashStore.set(content.contentHash, {
      hash: content.contentHash,
      sourceId: content.feedItem.sourceId,
      firstSeenAt: new Date(),
      lastSeenAt: new Date(),
    });
  }
}

/**
 * Detect new content from a list of classified items
 */
export function detectNewContent(items: ClassifiedContent[]): DetectionResult {
  // Deduplicate first
  const uniqueItems = deduplicateByHash(items);

  const newItems: ClassifiedContent[] = [];
  const existingItems: ClassifiedContent[] = [];

  for (const item of uniqueItems) {
    if (isKnownContent(item.contentHash)) {
      item.isNew = false;
      existingItems.push(item);
    } else {
      item.isNew = true;
      newItems.push(item);
      markAsSeen(item);
    }
  }

  // Sort new items by priority
  const sortedNewItems = sortByPriority(newItems);

  return {
    newItems: sortedNewItems,
    existingItems,
    totalProcessed: uniqueItems.length,
    newCount: newItems.length,
    detectedAt: new Date(),
  };
}

/**
 * Convert classified content to alerts
 */
export function createAlerts(items: ClassifiedContent[]): Alert[] {
  return items.map((item) => ({
    id: generateContentHash(`alert-${item.id}-${Date.now()}`),
    contentId: item.id,
    title: item.feedItem.title,
    summary: item.feedItem.summary || truncateText(item.feedItem.content || '', 200),
    link: item.feedItem.link,
    region: item.region,
    categories: item.categories,
    urgency: item.urgency,
    createdAt: new Date(),
  }));
}

/**
 * Filter alerts by urgency level
 */
export function filterAlertsByUrgency(
  alerts: Alert[],
  minUrgency: AlertUrgency
): Alert[] {
  const urgencyOrder: Record<AlertUrgency, number> = {
    urgent: 0,
    important: 1,
    normal: 2,
    info: 3,
  };

  const threshold = urgencyOrder[minUrgency];

  return alerts.filter((alert) => urgencyOrder[alert.urgency] <= threshold);
}

/**
 * Filter alerts by region
 */
export function filterAlertsByRegion(alerts: Alert[], regions: Region[]): Alert[] {
  return alerts.filter((alert) => regions.includes(alert.region));
}

/**
 * Get only urgent alerts
 */
export function getUrgentAlerts(alerts: Alert[]): Alert[] {
  return alerts.filter((alert) => alert.urgency === 'urgent');
}

/**
 * Group alerts by region
 */
export function groupAlertsByRegion(alerts: Alert[]): Record<Region, Alert[]> {
  const grouped: Record<Region, Alert[]> = {
    flanders: [],
    wallonia: [],
    brussels: [],
    federal: [],
  };

  for (const alert of alerts) {
    grouped[alert.region].push(alert);
  }

  return grouped;
}

/**
 * Clean up old hashes (older than specified days)
 */
export function cleanupOldHashes(maxAgeDays: number = 90): number {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - maxAgeDays);

  let removedCount = 0;

  for (const [hash, contentHash] of contentHashStore.entries()) {
    if (contentHash.lastSeenAt < cutoffDate) {
      contentHashStore.delete(hash);
      removedCount++;
    }
  }

  return removedCount;
}

/**
 * Get statistics about stored hashes
 */
export interface HashStoreStats {
  totalHashes: number;
  hashesLast24h: number;
  hashesLast7d: number;
  hashesLast30d: number;
  oldestHash: Date | null;
  newestHash: Date | null;
}

export function getHashStoreStats(): HashStoreStats {
  const now = new Date();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  let hashesLast24h = 0;
  let hashesLast7d = 0;
  let hashesLast30d = 0;
  let oldestHash: Date | null = null;
  let newestHash: Date | null = null;

  for (const contentHash of contentHashStore.values()) {
    const seenAt = contentHash.firstSeenAt;

    if (seenAt >= oneDayAgo) hashesLast24h++;
    if (seenAt >= sevenDaysAgo) hashesLast7d++;
    if (seenAt >= thirtyDaysAgo) hashesLast30d++;

    if (!oldestHash || seenAt < oldestHash) oldestHash = seenAt;
    if (!newestHash || seenAt > newestHash) newestHash = seenAt;
  }

  return {
    totalHashes: contentHashStore.size,
    hashesLast24h,
    hashesLast7d,
    hashesLast30d,
    oldestHash,
    newestHash,
  };
}

/**
 * Truncate text to a maximum length
 */
function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Export hash store to JSON (for persistence)
 */
export function exportHashStore(): string {
  const hashes = Array.from(contentHashStore.values());
  return JSON.stringify(hashes);
}

/**
 * Import hash store from JSON
 */
export function importHashStore(json: string): void {
  try {
    const hashes: ContentHash[] = JSON.parse(json);
    initializeHashStore(hashes);
  } catch (error) {
    console.error('Failed to import hash store:', error);
    throw new Error('Invalid hash store JSON');
  }
}
