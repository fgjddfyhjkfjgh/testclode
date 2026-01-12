import { NextRequest, NextResponse } from 'next/server';
import { getRegionFromPostalCode, isValidPostalCode } from '@/lib/utils';
import { REGION_LABELS } from '@/types';

// Données des provinces belges par code postal
const PROVINCES: Record<string, { province: string; region: string }> = {
  // Bruxelles
  '10': { province: 'Bruxelles-Capitale', region: 'BXL' },
  '11': { province: 'Bruxelles-Capitale', region: 'BXL' },
  '12': { province: 'Bruxelles-Capitale', region: 'BXL' },

  // Brabant wallon (Wallonie)
  '13': { province: 'Brabant wallon', region: 'WL' },
  '14': { province: 'Brabant wallon', region: 'WL' },

  // Brabant flamand (Flandre)
  '15': { province: 'Brabant flamand', region: 'FL' },
  '16': { province: 'Brabant flamand', region: 'FL' },
  '17': { province: 'Brabant flamand', region: 'FL' },
  '18': { province: 'Brabant flamand', region: 'FL' },
  '19': { province: 'Brabant flamand', region: 'FL' },
  '30': { province: 'Brabant flamand', region: 'FL' },
  '31': { province: 'Brabant flamand', region: 'FL' },
  '32': { province: 'Brabant flamand', region: 'FL' },
  '33': { province: 'Brabant flamand', region: 'FL' },
  '34': { province: 'Brabant flamand', region: 'FL' },

  // Anvers (Flandre)
  '20': { province: 'Anvers', region: 'FL' },
  '21': { province: 'Anvers', region: 'FL' },
  '22': { province: 'Anvers', region: 'FL' },
  '23': { province: 'Anvers', region: 'FL' },
  '24': { province: 'Anvers', region: 'FL' },
  '25': { province: 'Anvers', region: 'FL' },
  '26': { province: 'Anvers', region: 'FL' },
  '27': { province: 'Anvers', region: 'FL' },
  '28': { province: 'Anvers', region: 'FL' },
  '29': { province: 'Anvers', region: 'FL' },

  // Limbourg (Flandre)
  '35': { province: 'Limbourg', region: 'FL' },
  '36': { province: 'Limbourg', region: 'FL' },
  '37': { province: 'Limbourg', region: 'FL' },
  '38': { province: 'Limbourg', region: 'FL' },
  '39': { province: 'Limbourg', region: 'FL' },

  // Liège (Wallonie)
  '40': { province: 'Liège', region: 'WL' },
  '41': { province: 'Liège', region: 'WL' },
  '42': { province: 'Liège', region: 'WL' },
  '43': { province: 'Liège', region: 'WL' },
  '44': { province: 'Liège', region: 'WL' },
  '45': { province: 'Liège', region: 'WL' },
  '46': { province: 'Liège', region: 'WL' },
  '47': { province: 'Liège', region: 'WL' },
  '48': { province: 'Liège', region: 'WL' },
  '49': { province: 'Liège', region: 'WL' },

  // Namur (Wallonie)
  '50': { province: 'Namur', region: 'WL' },
  '51': { province: 'Namur', region: 'WL' },
  '52': { province: 'Namur', region: 'WL' },
  '53': { province: 'Namur', region: 'WL' },
  '54': { province: 'Namur', region: 'WL' },
  '55': { province: 'Namur', region: 'WL' },
  '56': { province: 'Namur', region: 'WL' },
  '57': { province: 'Namur', region: 'WL' },

  // Hainaut (Wallonie)
  '60': { province: 'Hainaut', region: 'WL' },
  '61': { province: 'Hainaut', region: 'WL' },
  '62': { province: 'Hainaut', region: 'WL' },
  '63': { province: 'Hainaut', region: 'WL' },
  '64': { province: 'Hainaut', region: 'WL' },
  '65': { province: 'Hainaut', region: 'WL' },
  '70': { province: 'Hainaut', region: 'WL' },
  '71': { province: 'Hainaut', region: 'WL' },
  '72': { province: 'Hainaut', region: 'WL' },
  '73': { province: 'Hainaut', region: 'WL' },
  '74': { province: 'Hainaut', region: 'WL' },
  '75': { province: 'Hainaut', region: 'WL' },
  '76': { province: 'Hainaut', region: 'WL' },
  '77': { province: 'Hainaut', region: 'WL' },
  '78': { province: 'Hainaut', region: 'WL' },
  '79': { province: 'Hainaut', region: 'WL' },

  // Luxembourg (Wallonie)
  '66': { province: 'Luxembourg', region: 'WL' },
  '67': { province: 'Luxembourg', region: 'WL' },
  '68': { province: 'Luxembourg', region: 'WL' },
  '69': { province: 'Luxembourg', region: 'WL' },

  // Flandre occidentale
  '80': { province: 'Flandre occidentale', region: 'FL' },
  '81': { province: 'Flandre occidentale', region: 'FL' },
  '82': { province: 'Flandre occidentale', region: 'FL' },
  '83': { province: 'Flandre occidentale', region: 'FL' },
  '84': { province: 'Flandre occidentale', region: 'FL' },
  '85': { province: 'Flandre occidentale', region: 'FL' },
  '86': { province: 'Flandre occidentale', region: 'FL' },
  '87': { province: 'Flandre occidentale', region: 'FL' },
  '88': { province: 'Flandre occidentale', region: 'FL' },
  '89': { province: 'Flandre occidentale', region: 'FL' },

  // Flandre orientale
  '90': { province: 'Flandre orientale', region: 'FL' },
  '91': { province: 'Flandre orientale', region: 'FL' },
  '92': { province: 'Flandre orientale', region: 'FL' },
  '93': { province: 'Flandre orientale', region: 'FL' },
  '94': { province: 'Flandre orientale', region: 'FL' },
  '95': { province: 'Flandre orientale', region: 'FL' },
  '96': { province: 'Flandre orientale', region: 'FL' },
  '97': { province: 'Flandre orientale', region: 'FL' },
  '98': { province: 'Flandre orientale', region: 'FL' },
  '99': { province: 'Flandre orientale', region: 'FL' },
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const postalCode = searchParams.get('postalCode');

  if (!postalCode) {
    return NextResponse.json(
      { error: 'Code postal requis' },
      { status: 400 }
    );
  }

  if (!isValidPostalCode(postalCode)) {
    return NextResponse.json(
      { error: 'Code postal invalide. Doit être entre 1000 et 9999.' },
      { status: 400 }
    );
  }

  const region = getRegionFromPostalCode(postalCode);

  if (!region) {
    return NextResponse.json(
      { error: 'Code postal non reconnu' },
      { status: 404 }
    );
  }

  // Obtenir la province à partir des 2 premiers chiffres
  const prefix = postalCode.substring(0, 2);
  const provinceInfo = PROVINCES[prefix];

  return NextResponse.json({
    postalCode,
    region,
    regionName: REGION_LABELS[region],
    province: provinceInfo?.province || 'Inconnue',
  });
}
