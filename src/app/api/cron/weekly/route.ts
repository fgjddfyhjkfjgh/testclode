/**
 * Weekly Cron API Route
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * GET /api/cron/weekly - Triggered by Vercel Cron or external scheduler
 * Sends weekly newsletter digest to weekly subscribers
 */

import { NextRequest, NextResponse } from 'next/server';
import { runWeeklyNewsletter } from '@/cron/daily-check';
import { ApiResponse } from '@/types/veille';

// Secret token for authentication
const CRON_SECRET = process.env.CRON_SECRET;

/**
 * GET /api/cron/weekly
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<{ sent: boolean }>>> {
  // Verify authentication
  const authHeader = request.headers.get('authorization');
  const cronSecretHeader = request.headers.get('x-cron-secret');
  const vercelCronSecret = request.headers.get('x-vercel-cron');

  const isVercelCron = vercelCronSecret === '1';

  if (!isVercelCron && CRON_SECRET) {
    const providedSecret =
      authHeader?.replace('Bearer ', '') || cronSecretHeader;

    if (providedSecret !== CRON_SECRET) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
  }

  try {
    console.log('🕐 Weekly cron job triggered via API');
    console.log(`   Time: ${new Date().toISOString()}`);

    await runWeeklyNewsletter();

    return NextResponse.json({
      success: true,
      data: { sent: true },
      message: 'Weekly newsletter sent successfully',
    });
  } catch (error) {
    console.error('Weekly cron job failed:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send weekly newsletter',
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<{ sent: boolean }>>> {
  return GET(request);
}
