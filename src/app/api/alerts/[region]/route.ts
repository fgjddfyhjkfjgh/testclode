/**
 * Region-specific Alerts API Route
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * GET /api/alerts/[region] - Get alerts for a specific region
 */

import { NextRequest, NextResponse } from 'next/server';
import { Alert, Region, ApiResponse } from '@/types/veille';

// Reference to the main alerts endpoint
const VALID_REGIONS: Region[] = ['flanders', 'wallonia', 'brussels', 'federal'];

/**
 * GET /api/alerts/[region]
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { region: string } }
): Promise<NextResponse<ApiResponse<Alert[]>>> {
  const { region } = params;

  // Validate region
  if (!VALID_REGIONS.includes(region as Region)) {
    return NextResponse.json(
      {
        success: false,
        error: `Invalid region: ${region}. Valid regions are: ${VALID_REGIONS.join(', ')}`,
      },
      { status: 400 }
    );
  }

  // Redirect to main alerts endpoint with region filter
  const baseUrl = request.nextUrl.origin;
  const redirectUrl = new URL('/api/alerts', baseUrl);
  redirectUrl.searchParams.set('region', region);

  // Copy over any other query parameters
  request.nextUrl.searchParams.forEach((value, key) => {
    if (key !== 'region') {
      redirectUrl.searchParams.set(key, value);
    }
  });

  // Fetch from the main endpoint
  try {
    const response = await fetch(redirectUrl.toString());
    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error(`Error fetching alerts for region ${region}:`, error);
    return NextResponse.json(
      {
        success: false,
        error: `Failed to fetch alerts for region: ${region}`,
      },
      { status: 500 }
    );
  }
}
