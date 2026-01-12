/**
 * Newsletter Sender Service
 * Feature #5 - Veille Réglementaire Automatisée
 *
 * Sends newsletter emails to subscribers
 */

import { Resend } from 'resend';
import {
  Alert,
  Subscriber,
  NewsletterEdition,
  Region,
  ContentCategory,
  Language,
  Deadline,
} from '@/types/veille';
import { groupAlertsByRegion, getUrgentAlerts } from './change-detector';
import { format, startOfWeek, endOfWeek, subWeeks } from 'date-fns';
import { fr, nl, de } from 'date-fns/locale';

// Initialize Resend client (API key from environment)
const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Email sending result
 */
export interface SendResult {
  success: boolean;
  subscriberId: string;
  email: string;
  error?: string;
  sentAt?: Date;
}

/**
 * Batch sending result
 */
export interface BatchSendResult {
  totalRecipients: number;
  successCount: number;
  failCount: number;
  results: SendResult[];
  sentAt: Date;
}

/**
 * Create a newsletter edition from alerts
 */
export function createNewsletterEdition(
  alerts: Alert[],
  upcomingDeadlines: Deadline[] = []
): NewsletterEdition {
  const now = new Date();
  const periodEnd = endOfWeek(now, { weekStartsOn: 1 });
  const periodStart = startOfWeek(subWeeks(now, 1), { weekStartsOn: 1 });

  return {
    id: `edition-${format(now, 'yyyy-MM-dd')}`,
    editionDate: now,
    periodStart,
    periodEnd,
    alerts,
    urgentAlerts: getUrgentAlerts(alerts),
    alertsByRegion: groupAlertsByRegion(alerts),
    upcomingDeadlines: upcomingDeadlines.filter(
      (d) => d.date > now && d.date < new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000)
    ),
  };
}

/**
 * Filter edition content for a specific subscriber
 */
export function filterEditionForSubscriber(
  edition: NewsletterEdition,
  subscriber: Subscriber
): NewsletterEdition {
  const filteredAlerts = edition.alerts.filter(
    (alert) =>
      subscriber.regions.includes(alert.region) &&
      alert.categories.some((cat) => subscriber.categories.includes(cat))
  );

  const filteredUrgent = edition.urgentAlerts.filter(
    (alert) =>
      subscriber.regions.includes(alert.region) &&
      alert.categories.some((cat) => subscriber.categories.includes(cat))
  );

  const filteredByRegion: Record<Region, Alert[]> = {
    flanders: [],
    wallonia: [],
    brussels: [],
    federal: [],
  };

  for (const region of subscriber.regions) {
    filteredByRegion[region] = edition.alertsByRegion[region].filter((alert) =>
      alert.categories.some((cat) => subscriber.categories.includes(cat))
    );
  }

  const filteredDeadlines = edition.upcomingDeadlines.filter(
    (deadline) =>
      subscriber.regions.includes(deadline.region) &&
      deadline.categories.some((cat) => subscriber.categories.includes(cat))
  );

  return {
    ...edition,
    alerts: filteredAlerts,
    urgentAlerts: filteredUrgent,
    alertsByRegion: filteredByRegion,
    upcomingDeadlines: filteredDeadlines,
  };
}

/**
 * Generate HTML content for newsletter
 */
export function generateNewsletterHTML(
  edition: NewsletterEdition,
  language: Language
): string {
  const locale = language === 'nl' ? nl : language === 'de' ? de : fr;
  const dateRange = `${format(edition.periodStart, 'd MMMM', { locale })} - ${format(edition.periodEnd, 'd MMMM yyyy', { locale })}`;

  const t = getTranslations(language);

  let html = `
<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t.title}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; background: white; }
    .header { background: #1a365d; color: white; padding: 24px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; }
    .header p { margin: 8px 0 0; opacity: 0.9; font-size: 14px; }
    .content { padding: 24px; }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 16px; font-weight: bold; color: #1a365d; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 16px; }
    .alert { padding: 12px; margin-bottom: 12px; border-radius: 6px; border-left: 4px solid; }
    .alert-urgent { background: #fed7d7; border-color: #c53030; }
    .alert-important { background: #feebc8; border-color: #dd6b20; }
    .alert-normal { background: #e2e8f0; border-color: #4a5568; }
    .alert-info { background: #bee3f8; border-color: #3182ce; }
    .alert-title { font-weight: bold; margin-bottom: 4px; }
    .alert-title a { color: inherit; text-decoration: none; }
    .alert-title a:hover { text-decoration: underline; }
    .alert-summary { font-size: 14px; color: #4a5568; }
    .region { margin-bottom: 20px; }
    .region-header { display: flex; align-items: center; margin-bottom: 12px; }
    .region-emoji { font-size: 20px; margin-right: 8px; }
    .region-name { font-weight: bold; color: #2d3748; }
    .deadline { padding: 8px 12px; background: #edf2f7; border-radius: 4px; margin-bottom: 8px; }
    .deadline-date { font-weight: bold; color: #c53030; }
    .footer { background: #f7fafc; padding: 16px 24px; text-align: center; font-size: 12px; color: #718096; border-top: 1px solid #e2e8f0; }
    .footer a { color: #4299e1; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${t.title}</h1>
      <p>${dateRange}</p>
    </div>
    <div class="content">
`;

  // Urgent alerts section
  if (edition.urgentAlerts.length > 0) {
    html += `
      <div class="section">
        <div class="section-title">${t.urgentAlerts}</div>
        ${edition.urgentAlerts.map((alert) => generateAlertHTML(alert, t)).join('')}
      </div>
    `;
  }

  // Alerts by region
  const regionEmojis: Record<Region, string> = {
    flanders: '🟠',
    wallonia: '🟡',
    brussels: '🟢',
    federal: '🔵',
  };

  const regionNames: Record<Region, Record<Language, string>> = {
    flanders: { fr: 'Flandre', nl: 'Vlaanderen', de: 'Flandern' },
    wallonia: { fr: 'Wallonie', nl: 'Wallonië', de: 'Wallonien' },
    brussels: { fr: 'Bruxelles', nl: 'Brussel', de: 'Brüssel' },
    federal: { fr: 'Fédéral', nl: 'Federaal', de: 'Föderalregierung' },
  };

  for (const region of ['flanders', 'wallonia', 'brussels', 'federal'] as Region[]) {
    const regionAlerts = edition.alertsByRegion[region];
    if (regionAlerts.length > 0) {
      html += `
        <div class="section region">
          <div class="region-header">
            <span class="region-emoji">${regionEmojis[region]}</span>
            <span class="region-name">${regionNames[region][language]}</span>
          </div>
          ${regionAlerts.map((alert) => generateAlertHTML(alert, t)).join('')}
        </div>
      `;
    }
  }

  // Upcoming deadlines
  if (edition.upcomingDeadlines.length > 0) {
    html += `
      <div class="section">
        <div class="section-title">${t.upcomingDeadlines}</div>
        ${edition.upcomingDeadlines.map((deadline) => `
          <div class="deadline">
            <span class="deadline-date">${format(deadline.date, 'dd/MM/yyyy')}</span> -
            ${deadline.title}
          </div>
        `).join('')}
      </div>
    `;
  }

  // Empty state
  if (edition.alerts.length === 0) {
    html += `
      <div class="section">
        <p style="text-align: center; color: #718096;">${t.noAlerts}</p>
      </div>
    `;
  }

  html += `
    </div>
    <div class="footer">
      <p><a href="{{preferences_url}}">${t.managePreferences}</a> | <a href="{{unsubscribe_url}}">${t.unsubscribe}</a></p>
      <p>&copy; ${new Date().getFullYear()} Retrofit Intelligence</p>
    </div>
  </div>
</body>
</html>
`;

  return html;
}

/**
 * Generate HTML for a single alert
 */
function generateAlertHTML(
  alert: Alert,
  t: ReturnType<typeof getTranslations>
): string {
  const urgencyClass = `alert-${alert.urgency}`;

  return `
    <div class="alert ${urgencyClass}">
      <div class="alert-title"><a href="${alert.link}" target="_blank">${alert.title}</a></div>
      <div class="alert-summary">${alert.summary}</div>
    </div>
  `;
}

/**
 * Get translations for newsletter content
 */
function getTranslations(language: Language) {
  const translations = {
    fr: {
      title: 'RETROFIT INTELLIGENCE - Veille Réglementaire',
      urgentAlerts: '🔴 ALERTES URGENTES',
      upcomingDeadlines: '📅 À VENIR',
      managePreferences: 'Gérer mes préférences',
      unsubscribe: 'Se désinscrire',
      noAlerts: 'Aucune nouvelle alerte cette semaine.',
    },
    nl: {
      title: 'RETROFIT INTELLIGENCE - Regelgevingstoezicht',
      urgentAlerts: '🔴 DRINGENDE WAARSCHUWINGEN',
      upcomingDeadlines: '📅 BINNENKORT',
      managePreferences: 'Voorkeuren beheren',
      unsubscribe: 'Uitschrijven',
      noAlerts: 'Geen nieuwe waarschuwingen deze week.',
    },
    de: {
      title: 'RETROFIT INTELLIGENCE - Regulatorische Überwachung',
      urgentAlerts: '🔴 DRINGENDE WARNUNGEN',
      upcomingDeadlines: '📅 KOMMENDE TERMINE',
      managePreferences: 'Einstellungen verwalten',
      unsubscribe: 'Abmelden',
      noAlerts: 'Keine neuen Warnungen diese Woche.',
    },
  };

  return translations[language];
}

/**
 * Send newsletter to a single subscriber
 */
export async function sendNewsletter(
  edition: NewsletterEdition,
  subscriber: Subscriber
): Promise<SendResult> {
  const result: SendResult = {
    success: false,
    subscriberId: subscriber.id,
    email: subscriber.email,
  };

  try {
    // Filter edition for subscriber's preferences
    const filteredEdition = filterEditionForSubscriber(edition, subscriber);

    // Skip if no relevant content
    if (filteredEdition.alerts.length === 0 && filteredEdition.upcomingDeadlines.length === 0) {
      result.success = true;
      result.sentAt = new Date();
      return result;
    }

    // Generate HTML content
    let html = generateNewsletterHTML(filteredEdition, subscriber.language);

    // Replace placeholder URLs
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://retrofit.be';
    html = html
      .replace('{{preferences_url}}', `${baseUrl}/preferences?id=${subscriber.id}`)
      .replace('{{unsubscribe_url}}', `${baseUrl}/unsubscribe?id=${subscriber.id}`);

    // Send email via Resend
    const { error } = await resend.emails.send({
      from: 'Retrofit Intelligence <newsletter@retrofit.be>',
      to: subscriber.email,
      subject: getSubjectLine(filteredEdition, subscriber.language),
      html,
    });

    if (error) {
      throw error;
    }

    result.success = true;
    result.sentAt = new Date();
  } catch (error) {
    result.error = error instanceof Error ? error.message : 'Unknown error';
    console.error(`Failed to send newsletter to ${subscriber.email}:`, error);
  }

  return result;
}

/**
 * Send newsletter to multiple subscribers
 */
export async function sendNewsletterBatch(
  edition: NewsletterEdition,
  subscribers: Subscriber[]
): Promise<BatchSendResult> {
  const results: SendResult[] = [];

  // Send emails sequentially with small delays to avoid rate limits
  for (const subscriber of subscribers) {
    if (subscriber.unsubscribedAt) {
      continue; // Skip unsubscribed users
    }

    const result = await sendNewsletter(edition, subscriber);
    results.push(result);

    // Small delay between emails
    await sleep(100);
  }

  return {
    totalRecipients: subscribers.length,
    successCount: results.filter((r) => r.success).length,
    failCount: results.filter((r) => !r.success).length,
    results,
    sentAt: new Date(),
  };
}

/**
 * Generate email subject line
 */
function getSubjectLine(edition: NewsletterEdition, language: Language): string {
  const hasUrgent = edition.urgentAlerts.length > 0;
  const alertCount = edition.alerts.length;

  const subjects = {
    fr: {
      urgent: `🔴 URGENT: ${alertCount} alerte(s) réglementaire(s)`,
      normal: `📬 Veille réglementaire: ${alertCount} nouvelle(s) alerte(s)`,
    },
    nl: {
      urgent: `🔴 DRINGEND: ${alertCount} regelgevingswaarschuwing(en)`,
      normal: `📬 Regelgevingstoezicht: ${alertCount} nieuwe waarschuwing(en)`,
    },
    de: {
      urgent: `🔴 DRINGEND: ${alertCount} regulatorische Warnung(en)`,
      normal: `📬 Regulatorische Überwachung: ${alertCount} neue Warnung(en)`,
    },
  };

  return hasUrgent ? subjects[language].urgent : subjects[language].normal;
}

/**
 * Sleep helper
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate plain text version of newsletter (for email clients that prefer text)
 */
export function generateNewsletterText(
  edition: NewsletterEdition,
  language: Language
): string {
  const t = getTranslations(language);
  let text = `${t.title}\n${'='.repeat(50)}\n\n`;

  if (edition.urgentAlerts.length > 0) {
    text += `${t.urgentAlerts}\n${'-'.repeat(30)}\n`;
    for (const alert of edition.urgentAlerts) {
      text += `• ${alert.title}\n  ${alert.summary}\n  ${alert.link}\n\n`;
    }
  }

  for (const [region, alerts] of Object.entries(edition.alertsByRegion)) {
    if (alerts.length > 0) {
      text += `\n${region.toUpperCase()}\n${'-'.repeat(30)}\n`;
      for (const alert of alerts) {
        text += `• ${alert.title}\n  ${alert.summary}\n  ${alert.link}\n\n`;
      }
    }
  }

  if (edition.upcomingDeadlines.length > 0) {
    text += `\n${t.upcomingDeadlines}\n${'-'.repeat(30)}\n`;
    for (const deadline of edition.upcomingDeadlines) {
      text += `• ${format(deadline.date, 'dd/MM/yyyy')} - ${deadline.title}\n`;
    }
  }

  return text;
}
