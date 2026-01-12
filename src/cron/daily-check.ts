/**
 * Daily Check Cron Job
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Runs daily to:
 * 1. Fetch all RSS feeds
 * 2. Scrape all web pages
 * 3. Detect new content
 * 4. Send newsletters to subscribers
 *
 * Can be run via:
 * - npm run cron:daily
 * - Vercel Cron
 * - GitHub Actions
 */

import { fetchAndClassifyFeeds } from '@/services/feed-fetcher';
import { scrapeAndClassifyPages } from '@/services/web-scraper';
import {
  detectNewContent,
  createAlerts,
  cleanupOldHashes,
  getHashStoreStats,
} from '@/services/change-detector';
import {
  createNewsletterEdition,
  sendNewsletterBatch,
} from '@/services/newsletter-sender';
import { getSubscribersByFrequency } from '@/app/api/subscribe/route';
import { deduplicateByHash, sortByPriority, summarizeContent } from '@/lib/content-classifier';
import { ClassifiedContent, Deadline } from '@/types/veille';

/**
 * Main daily check function
 */
export async function runDailyCheck(): Promise<DailyCheckResult> {
  const startTime = Date.now();
  const result: DailyCheckResult = {
    success: false,
    feedsFetched: 0,
    pagesScrapped: 0,
    newItemsDetected: 0,
    alertsCreated: 0,
    newslettersSent: 0,
    errors: [],
    duration: 0,
    timestamp: new Date(),
  };

  console.log('🚀 Starting daily regulatory check...');
  console.log(`   Time: ${new Date().toISOString()}`);

  try {
    // Step 1: Fetch RSS feeds
    console.log('\n📡 Fetching RSS feeds...');
    let feedContent: ClassifiedContent[] = [];
    try {
      feedContent = await fetchAndClassifyFeeds(15);
      result.feedsFetched = feedContent.length;
      console.log(`   ✓ Fetched ${feedContent.length} items from feeds`);
    } catch (error) {
      const errorMsg = `Feed fetch error: ${error instanceof Error ? error.message : 'Unknown'}`;
      result.errors.push(errorMsg);
      console.error(`   ✗ ${errorMsg}`);
    }

    // Step 2: Scrape web pages
    console.log('\n🌐 Scraping web pages...');
    let scrapedContent: ClassifiedContent[] = [];
    try {
      scrapedContent = await scrapeAndClassifyPages(15);
      result.pagesScrapped = scrapedContent.length;
      console.log(`   ✓ Scraped ${scrapedContent.length} items from pages`);
    } catch (error) {
      const errorMsg = `Scrape error: ${error instanceof Error ? error.message : 'Unknown'}`;
      result.errors.push(errorMsg);
      console.error(`   ✗ ${errorMsg}`);
    }

    // Step 3: Combine and detect new content
    console.log('\n🔍 Detecting new content...');
    const allContent = deduplicateByHash([...feedContent, ...scrapedContent]);
    const detectionResult = detectNewContent(allContent);
    result.newItemsDetected = detectionResult.newCount;

    console.log(`   Total items: ${detectionResult.totalProcessed}`);
    console.log(`   ✓ New items detected: ${detectionResult.newCount}`);

    // Log summary by region
    if (detectionResult.newItems.length > 0) {
      const summary = summarizeContent(detectionResult.newItems);
      console.log('\n   Summary by region:');
      console.log(`     - Flanders: ${summary.byRegion.flanders}`);
      console.log(`     - Wallonia: ${summary.byRegion.wallonia}`);
      console.log(`     - Brussels: ${summary.byRegion.brussels}`);
      console.log(`     - Federal: ${summary.byRegion.federal}`);
    }

    // Step 4: Create alerts
    console.log('\n⚡ Creating alerts...');
    const sortedNewItems = sortByPriority(detectionResult.newItems);
    const alerts = createAlerts(sortedNewItems);
    result.alertsCreated = alerts.length;
    console.log(`   ✓ Created ${alerts.length} alerts`);

    // Log urgent alerts
    const urgentAlerts = alerts.filter((a) => a.urgency === 'urgent');
    if (urgentAlerts.length > 0) {
      console.log(`\n   🔴 URGENT ALERTS (${urgentAlerts.length}):`);
      for (const alert of urgentAlerts) {
        console.log(`      - [${alert.region.toUpperCase()}] ${alert.title}`);
      }
    }

    // Step 5: Send newsletters (only if there are new items)
    if (alerts.length > 0) {
      console.log('\n📬 Sending newsletters...');

      // Get upcoming deadlines (would come from database in production)
      const upcomingDeadlines: Deadline[] = getUpcomingDeadlines();

      // Create newsletter edition
      const edition = createNewsletterEdition(alerts, upcomingDeadlines);

      // Send to daily subscribers
      const dailySubscribers = getSubscribersByFrequency('daily');
      if (dailySubscribers.length > 0) {
        try {
          const sendResult = await sendNewsletterBatch(edition, dailySubscribers);
          result.newslettersSent = sendResult.successCount;
          console.log(`   ✓ Sent to ${sendResult.successCount}/${sendResult.totalRecipients} daily subscribers`);

          if (sendResult.failCount > 0) {
            result.errors.push(`Failed to send to ${sendResult.failCount} subscribers`);
          }
        } catch (error) {
          const errorMsg = `Newsletter error: ${error instanceof Error ? error.message : 'Unknown'}`;
          result.errors.push(errorMsg);
          console.error(`   ✗ ${errorMsg}`);
        }
      } else {
        console.log('   No daily subscribers found');
      }
    } else {
      console.log('\n📬 No new content - skipping newsletter');
    }

    // Step 6: Cleanup old hashes
    console.log('\n🧹 Cleaning up old data...');
    const removedHashes = cleanupOldHashes(90);
    if (removedHashes > 0) {
      console.log(`   ✓ Removed ${removedHashes} old content hashes`);
    }

    // Log hash store stats
    const hashStats = getHashStoreStats();
    console.log(`   Hash store: ${hashStats.totalHashes} total, ${hashStats.hashesLast7d} from last 7 days`);

    result.success = true;
  } catch (error) {
    const errorMsg = `Critical error: ${error instanceof Error ? error.message : 'Unknown'}`;
    result.errors.push(errorMsg);
    console.error(`\n❌ ${errorMsg}`);
  }

  // Calculate duration
  result.duration = Date.now() - startTime;

  // Final summary
  console.log('\n' + '='.repeat(50));
  console.log('📊 DAILY CHECK SUMMARY');
  console.log('='.repeat(50));
  console.log(`   Status: ${result.success ? '✅ SUCCESS' : '❌ FAILED'}`);
  console.log(`   Duration: ${(result.duration / 1000).toFixed(2)}s`);
  console.log(`   Feeds fetched: ${result.feedsFetched}`);
  console.log(`   Pages scraped: ${result.pagesScrapped}`);
  console.log(`   New items: ${result.newItemsDetected}`);
  console.log(`   Alerts created: ${result.alertsCreated}`);
  console.log(`   Newsletters sent: ${result.newslettersSent}`);
  if (result.errors.length > 0) {
    console.log(`   Errors: ${result.errors.length}`);
    for (const error of result.errors) {
      console.log(`     - ${error}`);
    }
  }
  console.log('='.repeat(50));

  return result;
}

/**
 * Result of daily check
 */
export interface DailyCheckResult {
  success: boolean;
  feedsFetched: number;
  pagesScrapped: number;
  newItemsDetected: number;
  alertsCreated: number;
  newslettersSent: number;
  errors: string[];
  duration: number;
  timestamp: Date;
}

/**
 * Get upcoming deadlines (mock implementation)
 * In production, this would fetch from a database
 */
function getUpcomingDeadlines(): Deadline[] {
  const now = new Date();

  return [
    {
      id: 'deadline-1',
      title: 'Label PEB minimum E obligatoire pour location (Bruxelles)',
      description: 'Les logements avec un label F ou G ne pourront plus être loués',
      date: new Date('2033-01-01'),
      region: 'brussels',
      categories: ['obligations'],
      impactLevel: 'high',
    },
    {
      id: 'deadline-2',
      title: 'Fin des chaudières mazout neuves (Flandre)',
      description: 'Installation de nouvelles chaudières au mazout interdite',
      date: new Date('2035-01-01'),
      region: 'flanders',
      categories: ['obligations', 'equipements'],
      impactLevel: 'high',
    },
    {
      id: 'deadline-3',
      title: 'Label PEB minimum D obligatoire (Wallonie)',
      description: 'Rénovation obligatoire pour atteindre le label D',
      date: new Date('2030-01-01'),
      region: 'wallonia',
      categories: ['obligations'],
      impactLevel: 'high',
    },
  ].filter((d) => d.date > now);
}

/**
 * Weekly newsletter job
 * Runs once a week to send to weekly subscribers
 */
export async function runWeeklyNewsletter(): Promise<void> {
  console.log('📬 Running weekly newsletter job...');

  try {
    // Get all alerts from the past week
    // In production, this would fetch from database
    const weeklySubscribers = getSubscribersByFrequency('weekly');

    if (weeklySubscribers.length === 0) {
      console.log('   No weekly subscribers found');
      return;
    }

    // Create edition with empty alerts for now (would fetch from DB)
    const edition = createNewsletterEdition([], getUpcomingDeadlines());

    const result = await sendNewsletterBatch(edition, weeklySubscribers);
    console.log(`   ✓ Sent to ${result.successCount}/${result.totalRecipients} weekly subscribers`);
  } catch (error) {
    console.error('   ✗ Weekly newsletter failed:', error);
  }
}

// Run if called directly (for npm run cron:daily)
if (require.main === module) {
  runDailyCheck()
    .then((result) => {
      process.exit(result.success ? 0 : 1);
    })
    .catch((error) => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}
