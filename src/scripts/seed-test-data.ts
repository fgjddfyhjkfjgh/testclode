// Script pour insérer des données de test

import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '../generated/prisma/client';

async function main() {
  const adapter = new PrismaLibSql({
    url: 'file:./dev.db',
  });

  const prisma = new PrismaClient({
    adapter,
  });

  console.log('📝 Ajout de données de test...\n');

  // Nettoyer
  await prisma.communeStats.deleteMany();

  // Ajouter des communes de test
  const communes = [
    {
      codeIns: '52011',
      nom: 'Charleroi',
      province: 'Hainaut',
      totalCertificats: 12450,
      pctLabelA: 5.2,
      pctLabelB: 8.3,
      pctLabelC: 12.5,
      pctLabelD: 15.8,
      pctLabelE: 18.2,
      pctLabelF: 22.5,
      pctLabelG: 17.5,
      eSpecMoyen: 385.2,
      scorePotentiel: 446.7,
      potentielLabel: 'Très fort',
      statsParType: JSON.stringify([
        { type: 'Maison unifamiliale', count: 8200, pctFG: 45.2, eSpecMoyen: 412.3 },
        { type: 'Appartement', count: 4250, pctFG: 32.1, eSpecMoyen: 298.5 }
      ]),
    },
    {
      codeIns: '62003',
      nom: 'Liège',
      province: 'Liège',
      totalCertificats: 15230,
      pctLabelA: 6.1,
      pctLabelB: 9.2,
      pctLabelC: 13.4,
      pctLabelD: 16.5,
      pctLabelE: 19.3,
      pctLabelF: 20.8,
      pctLabelG: 14.7,
      eSpecMoyen: 362.5,
      scorePotentiel: 438.5,
      potentielLabel: 'Fort',
      statsParType: JSON.stringify([
        { type: 'Maison unifamiliale', count: 9850, pctFG: 38.5, eSpecMoyen: 389.7 },
        { type: 'Appartement', count: 5380, pctFG: 30.2, eSpecMoyen: 285.3 }
      ]),
    },
    {
      codeIns: '93010',
      nom: 'Namur',
      province: 'Namur',
      totalCertificats: 8920,
      pctLabelA: 8.5,
      pctLabelB: 11.2,
      pctLabelC: 16.8,
      pctLabelD: 18.5,
      pctLabelE: 17.2,
      pctLabelF: 16.3,
      pctLabelG: 11.5,
      eSpecMoyen: 318.7,
      scorePotentiel: 262.8,
      potentielLabel: 'Modéré',
      statsParType: JSON.stringify([
        { type: 'Maison unifamiliale', count: 6100, pctFG: 30.1, eSpecMoyen: 342.8 },
        { type: 'Appartement', count: 2820, pctFG: 25.6, eSpecMoyen: 265.2 }
      ]),
    },
    {
      codeIns: '25005',
      nom: 'Arlon',
      province: 'Luxembourg',
      totalCertificats: 3250,
      pctLabelA: 12.3,
      pctLabelB: 15.6,
      pctLabelC: 22.1,
      pctLabelD: 20.5,
      pctLabelE: 15.2,
      pctLabelF: 9.8,
      pctLabelG: 4.5,
      eSpecMoyen: 265.3,
      scorePotentiel: 81.5,
      potentielLabel: 'Faible',
      statsParType: JSON.stringify([
        { type: 'Maison unifamiliale', count: 2180, pctFG: 15.2, eSpecMoyen: 285.7 },
        { type: 'Appartement', count: 1070, pctFG: 12.8, eSpecMoyen: 225.1 }
      ]),
    },
    {
      codeIns: '25121',
      nom: 'Wavre',
      province: 'Brabant wallon',
      totalCertificats: 6780,
      pctLabelA: 10.2,
      pctLabelB: 13.8,
      pctLabelC: 19.5,
      pctLabelD: 21.2,
      pctLabelE: 16.8,
      pctLabelF: 12.1,
      pctLabelG: 6.4,
      eSpecMoyen: 285.9,
      scorePotentiel: 152.5,
      potentielLabel: 'Faible',
      statsParType: JSON.stringify([
        { type: 'Maison unifamiliale', count: 4850, pctFG: 19.8, eSpecMoyen: 305.2 },
        { type: 'Appartement', count: 1930, pctFG: 16.5, eSpecMoyen: 248.6 }
      ]),
    },
    {
      codeIns: '53053',
      nom: 'Mons',
      province: 'Hainaut',
      totalCertificats: 9650,
      pctLabelA: 7.2,
      pctLabelB: 10.5,
      pctLabelC: 14.8,
      pctLabelD: 17.9,
      pctLabelE: 18.6,
      pctLabelF: 18.5,
      pctLabelG: 12.5,
      eSpecMoyen: 342.8,
      scorePotentiel: 304.8,
      potentielLabel: 'Fort',
      statsParType: JSON.stringify([
        { type: 'Maison unifamiliale', count: 6420, pctFG: 33.2, eSpecMoyen: 365.9 },
        { type: 'Appartement', count: 3230, pctFG: 28.7, eSpecMoyen: 298.4 }
      ]),
    }
  ];

  for (const commune of communes) {
    await prisma.communeStats.create({ data: commune });
  }

  console.log(`✓ ${communes.length} communes de test ajoutées\n`);

  await prisma.$disconnect();
}

main().catch(console.error);
