/**
 * PriorityPyramid Component
 * Visual representation of the renovation priority hierarchy
 * Displays an inverted pyramid/staircase showing the optimal order
 */

import React from 'react';
import { WorkType } from '../types/renovation';

interface PriorityPyramidProps {
  workTypes: WorkType[];
  onWorkTypeClick?: (workType: WorkType) => void;
  activeWorkTypeId?: string;
}

export const PriorityPyramid: React.FC<PriorityPyramidProps> = ({
  workTypes,
  onWorkTypeClick,
  activeWorkTypeId,
}) => {
  // Sort by priority
  const sortedWorkTypes = [...workTypes].sort((a, b) => a.priority - b.priority);

  // Calculate widths for pyramid effect (inverted - wider at top)
  const getWidth = (priority: number, total: number): number => {
    // Inverted: priority 1 = widest, priority 6 = narrowest
    return 100 - (priority - 1) * (50 / total);
  };

  // Colors for each level (gradient from green to blue)
  const getColor = (priority: number): string => {
    const colors = [
      '#27ae60', // Green - most impactful
      '#2ecc71',
      '#3498db',
      '#2980b9',
      '#9b59b6',
      '#8e44ad', // Purple - last step
    ];
    return colors[priority - 1] || colors[0];
  };

  return (
    <div className="priority-pyramid">
      <div className="pyramid-header">
        <h3>🏠 Ordre Optimal de Rénovation</h3>
        <p>Suivez le principe "Trias Energetica" : réduire les besoins avant tout</p>
      </div>

      <div className="pyramid-container">
        {sortedWorkTypes.map((workType) => (
          <div
            key={workType.id}
            className={`pyramid-level ${activeWorkTypeId === workType.id ? 'active' : ''}`}
            style={{
              width: `${getWidth(workType.priority, sortedWorkTypes.length)}%`,
              backgroundColor: getColor(workType.priority),
            }}
            onClick={() => onWorkTypeClick?.(workType)}
          >
            <div className="pyramid-level-content">
              <span className="pyramid-level-icon">{workType.icon}</span>
              <div className="pyramid-level-info">
                <span className="pyramid-level-title">{workType.title}</span>
                <span className="pyramid-level-impact">
                  -{workType.impactPercent.min}-{workType.impactPercent.max}% pertes
                </span>
              </div>
              <div className="pyramid-level-roi">
                ROI: {workType.roiYears.min}-{workType.roiYears.max} ans
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pyramid-legend">
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#27ae60' }}></span>
          <span>Meilleur ROI</span>
        </div>
        <div className="legend-arrow">→</div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#8e44ad' }}></span>
          <span>À dimensionner après isolation</span>
        </div>
      </div>

      <div className="pyramid-principle">
        <h4>Le principe Trias Energetica</h4>
        <ol>
          <li>
            <strong>Réduire les besoins</strong>
            <span>Isolation de l'enveloppe (toiture, murs, sol)</span>
          </li>
          <li>
            <strong>Utiliser les énergies renouvelables</strong>
            <span>PAC, solaire, biomasse</span>
          </li>
          <li>
            <strong>Combler le reste efficacement</strong>
            <span>Systèmes performants dimensionnés sur les besoins réels</span>
          </li>
        </ol>
      </div>
    </div>
  );
};

// Styles for the component
export const priorityPyramidStyles = `
  .priority-pyramid {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 20px;
    padding: 2rem;
    margin: 2rem 0;
  }

  .pyramid-header {
    text-align: center;
    margin-bottom: 2rem;
  }

  .pyramid-header h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #2d3436;
    margin: 0 0 0.5rem;
  }

  .pyramid-header p {
    color: #6c757d;
    margin: 0;
  }

  .pyramid-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 2rem;
  }

  .pyramid-level {
    border-radius: 12px;
    padding: 1rem 1.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 300px;
  }

  .pyramid-level:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }

  .pyramid-level.active {
    transform: scale(1.03);
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.2);
    outline: 3px solid #2d3436;
  }

  .pyramid-level-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    color: white;
  }

  .pyramid-level-icon {
    font-size: 1.5rem;
    flex-shrink: 0;
  }

  .pyramid-level-info {
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .pyramid-level-title {
    font-weight: 600;
    font-size: 1rem;
  }

  .pyramid-level-impact {
    font-size: 0.8rem;
    opacity: 0.9;
  }

  .pyramid-level-roi {
    font-size: 0.85rem;
    font-weight: 500;
    background: rgba(255, 255, 255, 0.2);
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    white-space: nowrap;
  }

  .pyramid-legend {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: #495057;
  }

  .legend-color {
    width: 16px;
    height: 16px;
    border-radius: 4px;
  }

  .legend-arrow {
    color: #6c757d;
  }

  .pyramid-principle {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
  }

  .pyramid-principle h4 {
    font-size: 1.1rem;
    font-weight: 600;
    color: #2d3436;
    margin: 0 0 1rem;
    text-align: center;
  }

  .pyramid-principle ol {
    margin: 0;
    padding-left: 1.5rem;
    counter-reset: principle-counter;
    list-style: none;
  }

  .pyramid-principle li {
    display: flex;
    flex-direction: column;
    padding: 0.75rem 0;
    border-bottom: 1px solid #e9ecef;
    position: relative;
    padding-left: 2rem;
  }

  .pyramid-principle li:last-child {
    border-bottom: none;
  }

  .pyramid-principle li::before {
    counter-increment: principle-counter;
    content: counter(principle-counter);
    position: absolute;
    left: 0;
    top: 0.75rem;
    width: 1.5rem;
    height: 1.5rem;
    background: #0a3d62;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    font-weight: 600;
  }

  .pyramid-principle li strong {
    color: #2d3436;
    font-weight: 600;
  }

  .pyramid-principle li span {
    font-size: 0.9rem;
    color: #6c757d;
    margin-top: 0.25rem;
  }

  @media (max-width: 768px) {
    .priority-pyramid {
      padding: 1rem;
    }

    .pyramid-level {
      min-width: 100%;
      width: 100% !important;
      padding: 0.75rem 1rem;
    }

    .pyramid-level-content {
      flex-wrap: wrap;
    }

    .pyramid-level-roi {
      width: 100%;
      text-align: center;
      margin-top: 0.5rem;
    }
  }
`;

export default PriorityPyramid;
