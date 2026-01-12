/**
 * Daily Cron API Route
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * GET /api/cron/daily - Triggered by Vercel Cron or external scheduler
 *
 * This endpoint should be protected in production with a secret token
 */

import { NextRequest, NextResponse } from 'next/server';
import { runDailyCheck, DailyCheckResult } from '@/cron/daily-check';
import { ApiResponse } from '@/types/veille';

// Secret token for authentication (set in environment variables)
const CRON_SECRET = process.env.CRON_SECRET;

/**
 * GET /api/cron/daily
 *
 * Headers required:
 * - Authorization: Bearer <CRON_SECRET>
 * - Or x-cron-secret: <CRON_SECRET>
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<DailyCheckResult>>> {
  // Verify authentication
  const authHeader = request.headers.get('authorization');
  const cronSecretHeader = request.headers.get('x-cron-secret');
  const vercelCronSecret = request.headers.get('x-vercel-cron');

  // Check if request is from Vercel Cron
  const isVercelCron = vercelCronSecret === '1';

  // Check authentication for non-Vercel requests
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
    console.log('🕐 Daily cron job triggered via API');
    console.log(`   Source: ${isVercelCron ? 'Vercel Cron' : 'External'}`);
    console.log(`   Time: ${new Date().toISOString()}`);

    const result = await runDailyCheck();

    return NextResponse.json({
      success: result.success,
      data: result,
      message: result.success
        ? 'Daily check completed successfully'
        : 'Daily check completed with errors',
    });
  } catch (error) {
    console.error('Daily cron job failed:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to run daily check',
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/cron/daily
 * Alternative method for triggering the cron job
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<DailyCheckResult>>> {
  return GET(request);
}
