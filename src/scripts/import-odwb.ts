// Script d'import des données ODWB vers la base de données SQLite

import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '../generated/prisma/client';
import { fetchAllODWBRecords } from '../lib/odwb';
import {
  calculatePercentage,
  calculateAverage,
  calculateScorePotentiel,
  getPotentielLabel,
} from '../lib/calculations';
import type { ODWBRecord, LabelPEB, StatsParType } from '../lib/types';

interface CommuneData {
  codeIns: string;
  nom: string;
  province: string;
  records: ODWBRecord[];
}

async function main() {
  console.log('🚀 Démarrage de l\'import des données ODWB...\n');

  // Créer la connexion Prisma
  const adapter = new PrismaLibSql({
    url: 'file:./dev.db',
  });

  const prisma = new PrismaClient({
    adapter,
    log: ['error', 'warn'],
  });

  try {
    // 1. Vider la table CommuneStats
    console.log('🗑️  Nettoyage de la base de données...');
    await prisma.communeStats.deleteMany();
    console.log('✓ Table CommuneStats vidée\n');

    // 2. Récupérer tous les records ODWB
    console.log('📥 Récupération des données ODWB...');
    const allRecords = await fetchAllODWBRecords((current, total) => {
      process.stdout.write(`\r   Progression: ${current}/${total} certificats`);
    });
    console.log('\n✓ Données ODWB récupérées\n');

    // 3. Grouper les records par commune
    console.log('📊 Traitement des données par commune...');
    const communesMap = new Map<string, CommuneData>();

    for (const record of allRecords) {
      if (!record.ins_commune || !record.commune || !record.province) continue;

      if (!communesMap.has(record.ins_commune)) {
        communesMap.set(record.ins_commune, {
          codeIns: record.ins_commune,
          nom: record.commune,
          province: record.province,
          records: [],
        });
      }

      communesMap.get(record.ins_commune)!.records.push(record);
    }

    console.log(`✓ ${communesMap.size} communes identifiées\n`);

    // 4. Calculer les stats pour chaque commune
    console.log('💾 Sauvegarde des statistiques...');
    let processedCount = 0;

    for (const [codeIns, communeData] of communesMap) {
      const { nom, province, records } = communeData;

      // Compter les labels
      const labelCounts: Record<LabelPEB, number> = {
        'A++': 0,
        'A+': 0,
        'A': 0,
        'B': 0,
        'C': 0,
        'D': 0,
        'E': 0,
        'F': 0,
        'G': 0,
      };

      const eSpecValues: number[] = [];
      const typeMap = new Map<string, ODWBRecord[]>();

      for (const record of records) {
        // Compter les labels
        if (record.label_peb) {
          labelCounts[record.label_peb]++;
        }

        // Collecter les valeurs e_spec
        if (record.e_spec && !isNaN(record.e_spec)) {
          eSpecValues.push(record.e_spec);
        }

        // Grouper par type de bâtiment
        if (record.type_batiment) {
          if (!typeMap.has(record.type_batiment)) {
            typeMap.set(record.type_batiment, []);
          }
          typeMap.get(record.type_batiment)!.push(record);
        }
      }

      const totalCertificats = records.length;

      // Calculer les pourcentages
      const pctLabelA = calculatePercentage(labelCounts['A++'] + labelCounts['A+'] + labelCounts['A'], totalCertificats);
      const pctLabelB = calculatePercentage(labelCounts['B'], totalCertificats);
      const pctLabelC = calculatePercentage(labelCounts['C'], totalCertificats);
      const pctLabelD = calculatePercentage(labelCounts['D'], totalCertificats);
      const pctLabelE = calculatePercentage(labelCounts['E'], totalCertificats);
      const pctLabelF = calculatePercentage(labelCounts['F'], totalCertificats);
      const pctLabelG = calculatePercentage(labelCounts['G'], totalCertificats);

      const pctFG = pctLabelF + pctLabelG;

      // Calculer e_spec moyen
      const eSpecMoyen = calculateAverage(eSpecValues);

      // Calculer le score de potentiel
      const scorePotentiel = calculateScorePotentiel(pctFG, totalCertificats);
      const potentielInfo = getPotentielLabel(pctFG);

      // Calculer stats par type
      const statsParType: StatsParType[] = [];
      for (const [type, typeRecords] of typeMap) {
        const typeLabels: Record<LabelPEB, number> = {
          'A++': 0,
          'A+': 0,
          'A': 0,
          'B': 0,
          'C': 0,
          'D': 0,
          'E': 0,
          'F': 0,
          'G': 0,
        };
        const typeESpec: number[] = [];

        for (const record of typeRecords) {
          if (record.label_peb) typeLabels[record.label_peb]++;
          if (record.e_spec && !isNaN(record.e_spec)) typeESpec.push(record.e_spec);
        }

        const typePctF = calculatePercentage(typeLabels['F'], typeRecords.length);
        const typePctG = calculatePercentage(typeLabels['G'], typeRecords.length);

        statsParType.push({
          type,
          count: typeRecords.length,
          pctFG: typePctF + typePctG,
          eSpecMoyen: calculateAverage(typeESpec),
        });
      }

      // Sauvegarder dans la base
      await prisma.communeStats.upsert({
        where: { codeIns },
        update: {
          nom,
          province,
          totalCertificats,
          pctLabelA,
          pctLabelB,
          pctLabelC,
          pctLabelD,
          pctLabelE,
          pctLabelF,
          pctLabelG,
          eSpecMoyen,
          scorePotentiel,
          potentielLabel: potentielInfo.label,
          statsParType: JSON.stringify(statsParType),
        },
        create: {
          codeIns,
          nom,
          province,
          totalCertificats,
          pctLabelA,
          pctLabelB,
          pctLabelC,
          pctLabelD,
          pctLabelE,
          pctLabelF,
          pctLabelG,
          eSpecMoyen,
          scorePotentiel,
          potentielLabel: potentielInfo.label,
          statsParType: JSON.stringify(statsParType),
        },
      });

      processedCount++;
      process.stdout.write(`\r   Importé ${processedCount}/${communesMap.size} communes...`);
    }

    console.log('\n✓ Toutes les communes ont été importées\n');

    // 5. Afficher un résumé
    const totalCommunes = await prisma.communeStats.count();
    const totalCertificats = await prisma.communeStats.aggregate({
      _sum: { totalCertificats: true },
    });

    console.log('📈 Résumé de l\'import:');
    console.log(`   • ${totalCommunes} communes importées`);
    console.log(`   • ${totalCertificats._sum.totalCertificats?.toLocaleString('fr-BE') || 0} certificats PEB au total`);

    const topCommunes = await prisma.communeStats.findMany({
      take: 5,
      orderBy: { scorePotentiel: 'desc' },
      select: { nom: true, province: true, scorePotentiel: true, potentielLabel: true },
    });

    console.log('\n🔥 Top 5 communes à fort potentiel:');
    topCommunes.forEach((commune, i) => {
      console.log(`   ${i + 1}. ${commune.nom} (${commune.province}) - ${commune.potentielLabel}`);
    });

    console.log('\n✅ Import terminé avec succès !');
  } catch (error) {
    console.error('\n❌ Erreur lors de l\'import:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
