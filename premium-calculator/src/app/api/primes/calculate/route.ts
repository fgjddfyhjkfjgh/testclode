import { NextRequest, NextResponse } from 'next/server';
import { PropertyInfo, HouseholdInfo, WorkItem } from '@/types';
import { calculatePrimes } from '@/lib/calculator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { property, household, works } = body as {
      property: PropertyInfo;
      household: HouseholdInfo;
      works: WorkItem[];
    };

    // Validation basique
    if (!property || !property.postalCode || !property.region) {
      return NextResponse.json(
        { error: 'Informations du bien manquantes ou invalides' },
        { status: 400 }
      );
    }

    if (!works || works.length === 0) {
      return NextResponse.json(
        { error: 'Aucun travaux sélectionné' },
        { status: 400 }
      );
    }

    // Calculer les primes
    const result = calculatePrimes(property, household, works);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('Erreur lors du calcul des primes:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
