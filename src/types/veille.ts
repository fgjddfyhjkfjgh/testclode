/**
 * Types for Veille Réglementaire Automatisée (Automated Regulatory Monitoring)
 * Feature #5 - Retrofit Intelligence
 */

// Regions of Belgium
export type Region = 'flanders' | 'wallonia' | 'brussels' | 'federal';

// Language support
export type Language = 'fr' | 'nl' | 'de';

// Content categories
export type ContentCategory = 'primes' | 'obligations' | 'equipements' | 'procedures';

// Source type
export type SourceType = 'rss' | 'atom' | 'web_scraping';

// Alert urgency levels
export type AlertUrgency = 'urgent' | 'important' | 'normal' | 'info';

/**
 * Regulatory source configuration
 */
export interface RegulatorySource {
  id: string;
  name: string;
  region: Region;
  type: SourceType;
  url: string;
  feedUrl?: string;
  language: Language;
  description: string;
  categories: ContentCategory[];
  selectors?: WebScrapingSelectors;
  checkInterval?: number; // in hours, default 24
  enabled: boolean;
}

/**
 * CSS selectors for web scraping
 */
export interface WebScrapingSelectors {
  articleList: string;
  articleLink: string;
  articleTitle: string;
  articleDate?: string;
  articleSummary?: string;
}

/**
 * Parsed feed item from RSS/Atom or web scraping
 */
export interface FeedItem {
  id: string;
  sourceId: string;
  title: string;
  link: string;
  pubDate: Date;
  content?: string;
  summary?: string;
  author?: string;
  categories?: string[];
}

/**
 * Processed and classified content item
 */
export interface ClassifiedContent {
  id: string;
  feedItem: FeedItem;
  region: Region;
  categories: ContentCategory[];
  keywords: string[];
  relevanceScore: number;
  urgency: AlertUrgency;
  language: Language;
  contentHash: string;
  processedAt: Date;
  isNew: boolean;
}

/**
 * Alert notification
 */
export interface Alert {
  id: string;
  contentId: string;
  title: string;
  summary: string;
  link: string;
  region: Region;
  categories: ContentCategory[];
  urgency: AlertUrgency;
  createdAt: Date;
  sentAt?: Date;
}

/**
 * Newsletter subscriber
 */
export interface Subscriber {
  id: string;
  email: string;
  name?: string;
  language: Language;
  regions: Region[];
  categories: ContentCategory[];
  frequency: 'daily' | 'weekly' | 'monthly';
  professionalType?: ProfessionalType;
  confirmedAt?: Date;
  unsubscribedAt?: Date;
  createdAt: Date;
}

/**
 * Professional types from the market study
 */
export type ProfessionalType =
  | 'auditor'       // Auditeur énergétique
  | 'agent'         // Agent immobilier
  | 'installer'     // Installateur HVAC
  | 'syndic'        // Syndic de copropriété
  | 'notary'        // Notaire
  | 'architect'     // Architecte
  | 'contractor'    // Entrepreneur général
  | 'other';

/**
 * Newsletter edition
 */
export interface NewsletterEdition {
  id: string;
  editionDate: Date;
  periodStart: Date;
  periodEnd: Date;
  alerts: Alert[];
  urgentAlerts: Alert[];
  alertsByRegion: Record<Region, Alert[]>;
  upcomingDeadlines: Deadline[];
  sentAt?: Date;
  recipientCount?: number;
}

/**
 * Upcoming regulatory deadline
 */
export interface Deadline {
  id: string;
  title: string;
  description: string;
  date: Date;
  region: Region;
  categories: ContentCategory[];
  source?: string;
  impactLevel: 'high' | 'medium' | 'low';
}

/**
 * Keyword configuration
 */
export interface KeywordConfig {
  category: ContentCategory;
  keywords: string[];
  weight: number;
}

/**
 * Content hash record for deduplication
 */
export interface ContentHash {
  hash: string;
  sourceId: string;
  firstSeenAt: Date;
  lastSeenAt: Date;
}

/**
 * Subscription request
 */
export interface SubscriptionRequest {
  email: string;
  name?: string;
  language: Language;
  regions: Region[];
  categories: ContentCategory[];
  frequency: 'daily' | 'weekly' | 'monthly';
  professionalType?: ProfessionalType;
}

/**
 * API response types
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AlertsResponse {
  alerts: Alert[];
  total: number;
  page: number;
  pageSize: number;
}

export interface SubscriptionResponse {
  subscriberId: string;
  confirmationRequired: boolean;
  message: string;
}
