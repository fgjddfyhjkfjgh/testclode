/**
 * Newsletter Subscription API Route
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * POST /api/subscribe - Subscribe to newsletter
 * DELETE /api/subscribe - Unsubscribe from newsletter
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  Subscriber,
  SubscriptionRequest,
  SubscriptionResponse,
  ApiResponse,
  Region,
  ContentCategory,
  Language,
  ProfessionalType,
} from '@/types/veille';
import CryptoJS from 'crypto-js';

// In-memory storage for subscribers (would be replaced by database in production)
let subscribersStore: Map<string, Subscriber> = new Map();

// Valid options for validation
const VALID_REGIONS: Region[] = ['flanders', 'wallonia', 'brussels', 'federal'];
const VALID_CATEGORIES: ContentCategory[] = ['primes', 'obligations', 'equipements', 'procedures'];
const VALID_LANGUAGES: Language[] = ['fr', 'nl', 'de'];
const VALID_FREQUENCIES = ['daily', 'weekly', 'monthly'] as const;
const VALID_PROFESSIONAL_TYPES: ProfessionalType[] = [
  'auditor', 'agent', 'installer', 'syndic', 'notary', 'architect', 'contractor', 'other'
];

/**
 * POST /api/subscribe
 * Subscribe to the newsletter
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<SubscriptionResponse>>> {
  try {
    const body = await request.json();

    // Validate request
    const validationError = validateSubscriptionRequest(body);
    if (validationError) {
      return NextResponse.json(
        { success: false, error: validationError },
        { status: 400 }
      );
    }

    const { email, name, language, regions, categories, frequency, professionalType } =
      body as SubscriptionRequest;

    // Check if already subscribed
    const existingSubscriber = findSubscriberByEmail(email);
    if (existingSubscriber) {
      // Update existing subscription
      existingSubscriber.name = name || existingSubscriber.name;
      existingSubscriber.language = language;
      existingSubscriber.regions = regions;
      existingSubscriber.categories = categories;
      existingSubscriber.frequency = frequency;
      existingSubscriber.professionalType = professionalType;
      existingSubscriber.unsubscribedAt = undefined; // Resubscribe if was unsubscribed

      subscribersStore.set(existingSubscriber.id, existingSubscriber);

      return NextResponse.json({
        success: true,
        data: {
          subscriberId: existingSubscriber.id,
          confirmationRequired: false,
          message: 'Subscription updated successfully',
        },
      });
    }

    // Create new subscriber
    const subscriberId = generateSubscriberId(email);
    const newSubscriber: Subscriber = {
      id: subscriberId,
      email,
      name,
      language,
      regions,
      categories,
      frequency,
      professionalType,
      createdAt: new Date(),
      // In production, confirmedAt would be set after email confirmation
      confirmedAt: new Date(), // Auto-confirm for MVP
    };

    subscribersStore.set(subscriberId, newSubscriber);

    // In production, send confirmation email here
    // await sendConfirmationEmail(newSubscriber);

    return NextResponse.json({
      success: true,
      data: {
        subscriberId,
        confirmationRequired: false, // Would be true in production
        message: 'Successfully subscribed to newsletter',
      },
    });
  } catch (error) {
    console.error('Error processing subscription:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to process subscription',
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/subscribe
 * Unsubscribe from the newsletter
 */
export async function DELETE(
  request: NextRequest
): Promise<NextResponse<ApiResponse<{ unsubscribed: boolean }>>> {
  try {
    const { searchParams } = request.nextUrl;
    const subscriberId = searchParams.get('id');
    const email = searchParams.get('email');

    if (!subscriberId && !email) {
      return NextResponse.json(
        { success: false, error: 'Either id or email is required' },
        { status: 400 }
      );
    }

    let subscriber: Subscriber | undefined;

    if (subscriberId) {
      subscriber = subscribersStore.get(subscriberId);
    } else if (email) {
      subscriber = findSubscriberByEmail(email);
    }

    if (!subscriber) {
      return NextResponse.json(
        { success: false, error: 'Subscriber not found' },
        { status: 404 }
      );
    }

    // Mark as unsubscribed (soft delete)
    subscriber.unsubscribedAt = new Date();
    subscribersStore.set(subscriber.id, subscriber);

    return NextResponse.json({
      success: true,
      data: { unsubscribed: true },
      message: 'Successfully unsubscribed from newsletter',
    });
  } catch (error) {
    console.error('Error processing unsubscription:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to process unsubscription',
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/subscribe
 * Get subscription status
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Subscriber | { subscribed: boolean }>>> {
  try {
    const { searchParams } = request.nextUrl;
    const subscriberId = searchParams.get('id');
    const email = searchParams.get('email');

    if (!subscriberId && !email) {
      return NextResponse.json(
        { success: false, error: 'Either id or email is required' },
        { status: 400 }
      );
    }

    let subscriber: Subscriber | undefined;

    if (subscriberId) {
      subscriber = subscribersStore.get(subscriberId);
    } else if (email) {
      subscriber = findSubscriberByEmail(email);
    }

    if (!subscriber) {
      return NextResponse.json({
        success: true,
        data: { subscribed: false },
      });
    }

    // Return sanitized subscriber data (exclude sensitive fields)
    const sanitizedSubscriber: Partial<Subscriber> = {
      id: subscriber.id,
      email: subscriber.email,
      name: subscriber.name,
      language: subscriber.language,
      regions: subscriber.regions,
      categories: subscriber.categories,
      frequency: subscriber.frequency,
      professionalType: subscriber.professionalType,
      confirmedAt: subscriber.confirmedAt,
      unsubscribedAt: subscriber.unsubscribedAt,
    };

    return NextResponse.json({
      success: true,
      data: sanitizedSubscriber as Subscriber,
    });
  } catch (error) {
    console.error('Error fetching subscription:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch subscription',
      },
      { status: 500 }
    );
  }
}

/**
 * Validate subscription request
 */
function validateSubscriptionRequest(body: unknown): string | null {
  if (!body || typeof body !== 'object') {
    return 'Invalid request body';
  }

  const data = body as Record<string, unknown>;

  // Email validation
  if (!data.email || typeof data.email !== 'string') {
    return 'Email is required';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return 'Invalid email format';
  }

  // Language validation
  if (!data.language || !VALID_LANGUAGES.includes(data.language as Language)) {
    return `Language must be one of: ${VALID_LANGUAGES.join(', ')}`;
  }

  // Regions validation
  if (!data.regions || !Array.isArray(data.regions) || data.regions.length === 0) {
    return 'At least one region is required';
  }

  for (const region of data.regions) {
    if (!VALID_REGIONS.includes(region as Region)) {
      return `Invalid region: ${region}. Valid regions are: ${VALID_REGIONS.join(', ')}`;
    }
  }

  // Categories validation
  if (!data.categories || !Array.isArray(data.categories) || data.categories.length === 0) {
    return 'At least one category is required';
  }

  for (const category of data.categories) {
    if (!VALID_CATEGORIES.includes(category as ContentCategory)) {
      return `Invalid category: ${category}. Valid categories are: ${VALID_CATEGORIES.join(', ')}`;
    }
  }

  // Frequency validation
  if (!data.frequency || !VALID_FREQUENCIES.includes(data.frequency as typeof VALID_FREQUENCIES[number])) {
    return `Frequency must be one of: ${VALID_FREQUENCIES.join(', ')}`;
  }

  // Professional type validation (optional)
  if (data.professionalType && !VALID_PROFESSIONAL_TYPES.includes(data.professionalType as ProfessionalType)) {
    return `Invalid professional type: ${data.professionalType}. Valid types are: ${VALID_PROFESSIONAL_TYPES.join(', ')}`;
  }

  return null;
}

/**
 * Generate a unique subscriber ID
 */
function generateSubscriberId(email: string): string {
  const timestamp = Date.now().toString();
  const combined = `${email}-${timestamp}`;
  return CryptoJS.SHA256(combined).toString(CryptoJS.enc.Hex).substring(0, 16);
}

/**
 * Find subscriber by email
 */
function findSubscriberByEmail(email: string): Subscriber | undefined {
  for (const subscriber of subscribersStore.values()) {
    if (subscriber.email.toLowerCase() === email.toLowerCase()) {
      return subscriber;
    }
  }
  return undefined;
}

/**
 * Get all active subscribers (for admin/cron use)
 */
export function getActiveSubscribers(): Subscriber[] {
  return Array.from(subscribersStore.values()).filter(
    (s) => s.confirmedAt && !s.unsubscribedAt
  );
}

/**
 * Get subscribers by frequency
 */
export function getSubscribersByFrequency(
  frequency: 'daily' | 'weekly' | 'monthly'
): Subscriber[] {
  return getActiveSubscribers().filter((s) => s.frequency === frequency);
}
