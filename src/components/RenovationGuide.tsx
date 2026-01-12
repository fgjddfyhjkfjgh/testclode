/**
 * RenovationGuide Component
 * Main component for the Priority Work Guide feature
 * Feature #4 - Guide Travaux par Ordre de Priorité
 */

import React, { useState } from 'react';
import { WorkType, Region, RenovationGuideData } from '../types/renovation';
import { PriorityPyramid, priorityPyramidStyles } from './PriorityPyramid';
import { WorkCard, workCardStyles } from './WorkCard';
import { priceRangeStyles } from './PriceRange';

// Import all work type content
import { roofContent } from '../content/renovation-guide/roof';
import { wallsContent } from '../content/renovation-guide/walls';
import { floorContent } from '../content/renovation-guide/floor';
import { windowsContent } from '../content/renovation-guide/windows';
import { ventilationContent } from '../content/renovation-guide/ventilation';
import { heatingContent } from '../content/renovation-guide/heating';

// Assemble the guide data
const guideData: RenovationGuideData = {
  title: 'Guide des Travaux par Ordre de Priorité',
  introduction: `Face à une maison énergivore, par où commencer ? Le réflexe naturel est souvent
de vouloir changer les châssis (visible, gratifiant) ou la chaudière (on nous dit qu'elle est vieille).
Or, ces investissements sont souvent sous-optimaux s'ils ne sont pas précédés par l'isolation de l'enveloppe.

Ce guide vous présente l'ordre optimal de rénovation énergétique, basé sur le principe "Trias Energetica"
et les retours d'expérience du secteur. Suivre cette séquence maximise votre retour sur investissement
et garantit des performances optimales.`,
  triasEnergeticaExplanation: `Le Trias Energetica est un principe fondamental de la rénovation énergétique :
1. D'abord, RÉDUIRE les besoins en énergie (isolation de l'enveloppe)
2. Ensuite, utiliser les ÉNERGIES RENOUVELABLES disponibles
3. Enfin, COMBLER le reste avec des systèmes efficaces, dimensionnés sur les besoins réels`,
  disclaimer: `Ce guide est fourni à titre informatif et ne remplace pas l'analyse personnalisée
d'un professionnel. Chaque situation est unique : une maison mitoyenne n'a pas les mêmes priorités
qu'une maison 4 façades, un appartement au dernier étage n'a pas besoin d'isoler le sol. Les prix
sont des moyennes indicatives qui peuvent varier selon la région, l'accessibilité et la complexité
des travaux.`,
  lastUpdated: '2024',
  workTypes: [
    roofContent,
    wallsContent,
    floorContent,
    windowsContent,
    ventilationContent,
    heatingContent,
  ],
};

interface RenovationGuideProps {
  initialRegion?: Region;
}

export const RenovationGuide: React.FC<RenovationGuideProps> = ({
  initialRegion = 'wallonia',
}) => {
  const [expandedWorkTypeId, setExpandedWorkTypeId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<Region>(initialRegion);

  const handleWorkTypeClick = (workType: WorkType) => {
    setExpandedWorkTypeId(
      expandedWorkTypeId === workType.id ? null : workType.id
    );
  };

  const handlePyramidClick = (workType: WorkType) => {
    setExpandedWorkTypeId(workType.id);
    // Scroll to the work card
    setTimeout(() => {
      const element = document.getElementById(`work-card-${workType.id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const sortedWorkTypes = [...guideData.workTypes].sort(
    (a, b) => a.priority - b.priority
  );

  return (
    <div className="renovation-guide">
      <style>
        {renovationGuideStyles}
        {priorityPyramidStyles}
        {workCardStyles}
        {priceRangeStyles}
      </style>

      <header className="guide-header">
        <h1>{guideData.title}</h1>
        <p className="guide-intro">{guideData.introduction}</p>
      </header>

      <section className="guide-pyramid-section">
        <PriorityPyramid
          workTypes={guideData.workTypes}
          onWorkTypeClick={handlePyramidClick}
          activeWorkTypeId={expandedWorkTypeId || undefined}
        />
      </section>

      <section className="guide-region-selector">
        <h3>Sélectionnez votre région pour les primes</h3>
        <div className="region-buttons">
          <button
            className={`region-button ${selectedRegion === 'wallonia' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('wallonia')}
          >
            🇧🇪 Wallonie
          </button>
          <button
            className={`region-button ${selectedRegion === 'flanders' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('flanders')}
          >
            🦁 Flandre
          </button>
          <button
            className={`region-button ${selectedRegion === 'brussels' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('brussels')}
          >
            🏛️ Bruxelles
          </button>
        </div>
      </section>

      <section className="guide-work-types">
        <h2>Détail des travaux par ordre de priorité</h2>
        <p className="section-intro">
          Cliquez sur chaque poste pour découvrir les techniques, les prix et les
          primes disponibles.
        </p>
        <div className="work-cards-container">
          {sortedWorkTypes.map((workType) => (
            <div key={workType.id} id={`work-card-${workType.id}`}>
              <WorkCard
                workType={workType}
                isExpanded={expandedWorkTypeId === workType.id}
                onToggle={() => handleWorkTypeClick(workType)}
                selectedRegion={selectedRegion}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="guide-cta">
        <h3>Prêt à passer à l'action ?</h3>
        <p>
          Découvrez les primes disponibles pour vos travaux et calculez votre
          retour sur investissement.
        </p>
        <div className="cta-buttons">
          <a href="#calculateur-primes" className="cta-button primary">
            💰 Calculer mes primes
          </a>
          <a href="#calculateur-roi" className="cta-button secondary">
            📊 Calculer mon ROI
          </a>
        </div>
      </section>

      <footer className="guide-footer">
        <div className="disclaimer">
          <h4>⚠️ Avertissement</h4>
          <p>{guideData.disclaimer}</p>
        </div>
        <p className="last-updated">
          Dernière mise à jour des prix : {guideData.lastUpdated}
        </p>
      </footer>
    </div>
  );
};

// Main styles for the guide
const renovationGuideStyles = `
  .renovation-guide {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #2d3436;
    line-height: 1.6;
  }

  .guide-header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .guide-header h1 {
    font-size: 2.5rem;
    font-weight: 700;
    color: #0a3d62;
    margin: 0 0 1.5rem;
    font-family: 'Playfair Display', Georgia, serif;
  }

  .guide-intro {
    max-width: 800px;
    margin: 0 auto;
    color: #495057;
    font-size: 1.1rem;
    white-space: pre-line;
  }

  .guide-pyramid-section {
    margin-bottom: 3rem;
  }

  .guide-region-selector {
    text-align: center;
    margin-bottom: 3rem;
    padding: 1.5rem;
    background: #f8f9fa;
    border-radius: 16px;
  }

  .guide-region-selector h3 {
    font-size: 1.1rem;
    font-weight: 600;
    color: #2d3436;
    margin: 0 0 1rem;
  }

  .region-buttons {
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .region-button {
    padding: 0.75rem 1.5rem;
    border: 2px solid #e9ecef;
    background: white;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 500;
    color: #495057;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .region-button:hover {
    border-color: #0a3d62;
    color: #0a3d62;
  }

  .region-button.active {
    background: #0a3d62;
    border-color: #0a3d62;
    color: white;
  }

  .guide-work-types {
    margin-bottom: 3rem;
  }

  .guide-work-types h2 {
    font-size: 1.75rem;
    font-weight: 600;
    color: #2d3436;
    margin: 0 0 0.5rem;
    text-align: center;
  }

  .section-intro {
    text-align: center;
    color: #6c757d;
    margin-bottom: 2rem;
  }

  .work-cards-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .guide-cta {
    text-align: center;
    padding: 3rem;
    background: linear-gradient(135deg, #0a3d62 0%, #1e6f9f 100%);
    border-radius: 20px;
    color: white;
    margin-bottom: 3rem;
  }

  .guide-cta h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0 0 0.5rem;
  }

  .guide-cta p {
    opacity: 0.9;
    margin: 0 0 1.5rem;
  }

  .cta-buttons {
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .cta-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.2s ease;
  }

  .cta-button.primary {
    background: white;
    color: #0a3d62;
  }

  .cta-button.primary:hover {
    background: #f8f9fa;
    transform: translateY(-2px);
  }

  .cta-button.secondary {
    background: transparent;
    color: white;
    border: 2px solid white;
  }

  .cta-button.secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }

  .guide-footer {
    text-align: center;
  }

  .disclaimer {
    background: #fff3cd;
    border: 1px solid #ffc107;
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1rem;
  }

  .disclaimer h4 {
    font-size: 1rem;
    font-weight: 600;
    color: #856404;
    margin: 0 0 0.5rem;
  }

  .disclaimer p {
    color: #856404;
    margin: 0;
    font-size: 0.9rem;
    white-space: pre-line;
  }

  .last-updated {
    color: #6c757d;
    font-size: 0.85rem;
  }

  @media (max-width: 768px) {
    .renovation-guide {
      padding: 1rem;
    }

    .guide-header h1 {
      font-size: 1.75rem;
    }

    .guide-intro {
      font-size: 1rem;
    }

    .guide-cta {
      padding: 2rem 1rem;
    }
  }
`;

// Export the guide data for external use
export { guideData };

export default RenovationGuide;
