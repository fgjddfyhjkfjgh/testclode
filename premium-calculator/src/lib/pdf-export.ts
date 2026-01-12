import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  PrimeCalculation,
  REGION_LABELS,
  PROPERTY_TYPE_LABELS,
  CONSTRUCTION_PERIOD_LABELS,
  OCCUPANCY_STATUS_LABELS,
  WORK_TYPE_LABELS,
  UNIT_LABELS,
} from '@/types';
import { formatCurrency, formatDate, formatPercentage } from './utils';
import { OFFICIAL_PORTALS, BAREMES_LAST_UPDATE } from '@/data/baremes';

/**
 * Génère un PDF récapitulatif du calcul des primes
 */
export function generatePDF(calculation: PrimeCalculation): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let yPos = 20;

  // En-tête
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('RÉCAPITULATIF PRIMES RÉNOVATION ÉNERGÉTIQUE', pageWidth / 2, yPos, { align: 'center' });

  yPos += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Généré le ${formatDate(new Date())} par Retrofit Intelligence`, pageWidth / 2, yPos, { align: 'center' });

  // Ligne de séparation
  yPos += 10;
  doc.setDrawColor(200, 200, 200);
  doc.line(14, yPos, pageWidth - 14, yPos);

  // Section: Informations du bien
  yPos += 10;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('INFORMATIONS DU BIEN', 14, yPos);

  yPos += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');

  const propertyInfo = [
    `• Code postal : ${calculation.property.postalCode} - ${REGION_LABELS[calculation.property.region]}`,
    `• Type : ${PROPERTY_TYPE_LABELS[calculation.property.propertyType]}`,
    `• Année de construction : ${CONSTRUCTION_PERIOD_LABELS[calculation.property.constructionPeriod]}`,
    `• Statut d'occupation : ${OCCUPANCY_STATUS_LABELS[calculation.property.occupancyStatus]}`,
  ];

  if (calculation.property.livingArea) {
    propertyInfo.push(`• Surface habitable : ${calculation.property.livingArea} m²`);
  }

  if (calculation.property.currentEpcLabel && calculation.property.currentEpcLabel !== 'unknown') {
    propertyInfo.push(`• Label PEB actuel : ${calculation.property.currentEpcLabel}`);
  }

  for (const line of propertyInfo) {
    doc.text(line, 14, yPos);
    yPos += 6;
  }

  // Section: Catégorie de revenus
  yPos += 4;
  doc.setFont('helvetica', 'bold');
  doc.text('CATÉGORIE DE REVENUS', 14, yPos);
  yPos += 8;
  doc.setFont('helvetica', 'normal');

  let incomeInfo = '';
  switch (calculation.property.region) {
    case 'FL':
      incomeInfo = `Catégorie ${calculation.household.flandersCategory || 2} (Mijn VerbouwPremie)`;
      break;
    case 'WL':
      incomeInfo = `Revenus déclarés - ${calculation.household.dependentChildren} enfant(s) à charge`;
      break;
    case 'BXL':
      incomeInfo = `Revenus ${calculation.household.brusselsCategory || 'moyens'} (Renolution)`;
      break;
  }
  doc.text(`• ${incomeInfo}`, 14, yPos);

  // Ligne de séparation
  yPos += 10;
  doc.line(14, yPos, pageWidth - 14, yPos);

  // Section: Travaux envisagés
  yPos += 10;
  doc.setFont('helvetica', 'bold');
  doc.text('TRAVAUX ENVISAGÉS', 14, yPos);
  yPos += 8;

  // Tableau des travaux
  const worksTableData = calculation.regionalResult.details.map(detail => [
    detail.workLabel,
    `${detail.quantity} ${UNIT_LABELS[detail.unit]}`,
    formatCurrency(detail.unitAmount * detail.quantity * 0.8), // Coût estimé (approximation)
    formatCurrency(detail.totalAmount),
  ]);

  autoTable(doc, {
    startY: yPos,
    head: [['Travaux', 'Quantité', 'Coût estimé', 'Prime']],
    body: worksTableData,
    theme: 'striped',
    headStyles: { fillColor: [37, 99, 235], textColor: 255 },
    styles: { fontSize: 9 },
    margin: { left: 14, right: 14 },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Vérifier si on a besoin d'une nouvelle page
  if (yPos > 230) {
    doc.addPage();
    yPos = 20;
  }

  // Section: Synthèse financière
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('SYNTHÈSE FINANCIÈRE', 14, yPos);
  yPos += 8;

  const summaryData = [
    ['Coût total estimé (HTVA)', formatCurrency(calculation.summary.totalEstimatedCost)],
    ['TVA 6%', formatCurrency(calculation.summary.vatAmount)],
    ['Total TTC', formatCurrency(calculation.summary.totalWithVat)],
    ['', ''],
    [`Primes ${calculation.regionalResult.programName}`, formatCurrency(calculation.summary.totalRegionalPrimes)],
    ['Primes GRD', formatCurrency(calculation.summary.totalGrdPrimes)],
    ['', ''],
    ['RESTE À CHARGE', formatCurrency(calculation.summary.remainingCost)],
    ['Économie', formatPercentage(calculation.summary.savingsPercentage)],
  ];

  autoTable(doc, {
    startY: yPos,
    body: summaryData,
    theme: 'plain',
    styles: { fontSize: 10 },
    columnStyles: {
      0: { fontStyle: 'normal' },
      1: { fontStyle: 'bold', halign: 'right' },
    },
    margin: { left: 14, right: 14 },
    didParseCell: function (data) {
      if (data.row.index === 7) {
        data.cell.styles.fillColor = [220, 252, 231];
        data.cell.styles.fontStyle = 'bold';
      }
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Vérifier si on a besoin d'une nouvelle page
  if (yPos > 200) {
    doc.addPage();
    yPos = 20;
  }

  // Section: Prochaines étapes
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('PROCHAINES ÉTAPES', 14, yPos);
  yPos += 8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);

  const steps: string[] = [];
  switch (calculation.property.region) {
    case 'FL':
      steps.push('1. Obtenir 2-3 devis d\'entrepreneurs enregistrés');
      steps.push('2. Vérifier l\'éligibilité sur le portail Mijn VerbouwPremie');
      steps.push('3. Réaliser les travaux');
      steps.push('4. Soumettre la demande de prime avec factures');
      break;
    case 'WL':
      steps.push('1. Demander un audit logement (obligatoire sauf toiture/grenier)');
      steps.push('2. Obtenir 2-3 devis d\'entrepreneurs');
      steps.push('3. Soumettre la demande sur le portail SPW Énergie');
      steps.push('4. Réaliser les travaux après approbation');
      steps.push('5. Envoyer les factures pour paiement');
      break;
    case 'BXL':
      steps.push('1. Surveiller la reprise du programme Renolution');
      steps.push('2. Consulter bruxelles-environnement.be pour les mises à jour');
      steps.push('3. Préparer les devis en attendant');
      break;
  }

  for (const step of steps) {
    doc.text(step, 14, yPos);
    yPos += 6;
  }

  yPos += 4;
  const portal = OFFICIAL_PORTALS[calculation.property.region];
  doc.text(`Portail officiel : ${portal.url}`, 14, yPos);

  // Section: Avertissements
  yPos += 15;
  doc.setFillColor(254, 243, 199);
  doc.rect(14, yPos - 4, pageWidth - 28, 30, 'F');

  doc.setFont('helvetica', 'bold');
  doc.text('⚠️ AVERTISSEMENT', 18, yPos + 2);
  yPos += 8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const warnings = [
    'Ce document est une estimation indicative basée sur les barèmes officiels.',
    'Les montants réels dépendent des conditions d\'éligibilité vérifiées par l\'administration.',
    `Validité des barèmes utilisés : ${formatDate(BAREMES_LAST_UPDATE)}`,
  ];

  for (const warning of warnings) {
    doc.text(warning, 18, yPos);
    yPos += 5;
  }

  // Ajouter les avertissements spécifiques de la région
  if (calculation.regionalResult.warnings.length > 0) {
    yPos += 5;
    for (const warning of calculation.regionalResult.warnings.slice(0, 2)) {
      doc.text(`• ${warning}`, 18, yPos);
      yPos += 5;
    }
  }

  // Pied de page
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(128);
    doc.text(
      `Retrofit Intelligence - Calculateur de Primes Rénovation Énergétique - Page ${i}/${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
    doc.setTextColor(0);
  }

  // Télécharger le PDF
  const fileName = `primes-renovation-${calculation.property.postalCode}-${formatDate(new Date()).replace(/\//g, '-')}.pdf`;
  doc.save(fileName);
}
