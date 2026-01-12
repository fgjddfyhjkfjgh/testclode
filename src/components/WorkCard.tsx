/**
 * WorkCard Component
 * Displays detailed information about a specific type of renovation work
 */

import React, { useState } from 'react';
import { WorkType, Region } from '../types/renovation';
import { PriceRangeTable } from './PriceRange';

interface WorkCardProps {
  workType: WorkType;
  isExpanded?: boolean;
  onToggle?: () => void;
  selectedRegion?: Region;
}

export const WorkCard: React.FC<WorkCardProps> = ({
  workType,
  isExpanded = false,
  onToggle,
  selectedRegion = 'wallonia',
}) => {
  const [activeTab, setActiveTab] = useState<
    'techniques' | 'attention' | 'mistakes' | 'questions' | 'prices' | 'primes'
  >('techniques');

  const regionLabels: Record<Region, string> = {
    flanders: 'Flandre',
    wallonia: 'Wallonie',
    brussels: 'Bruxelles',
  };

  return (
    <div className={`work-card ${isExpanded ? 'expanded' : ''}`}>
      <div className="work-card-header" onClick={onToggle}>
        <div className="work-card-icon">{workType.icon}</div>
        <div className="work-card-title-section">
          <h3 className="work-card-title">{workType.title}</h3>
          <p className="work-card-subtitle">{workType.subtitle}</p>
        </div>
        <div className="work-card-stats">
          <div className="stat">
            <span className="stat-value">
              -{workType.impactPercent.min}-{workType.impactPercent.max}%
            </span>
            <span className="stat-label">pertes thermiques</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {workType.roiYears.min}-{workType.roiYears.max} ans
            </span>
            <span className="stat-label">retour investissement</span>
          </div>
        </div>
        <div className="work-card-expand-icon">{isExpanded ? '−' : '+'}</div>
      </div>

      {isExpanded && (
        <div className="work-card-content">
          <div className="work-card-intro">
            <h4>Pourquoi c'est important ?</h4>
            <p className="whitespace-pre-line">{workType.whyImportant}</p>

            <h4>Pourquoi à cette position ?</h4>
            <p className="whitespace-pre-line">{workType.whyThisOrder}</p>
          </div>

          <div className="work-card-tabs">
            <button
              className={`tab ${activeTab === 'techniques' ? 'active' : ''}`}
              onClick={() => setActiveTab('techniques')}
            >
              Techniques
            </button>
            <button
              className={`tab ${activeTab === 'attention' ? 'active' : ''}`}
              onClick={() => setActiveTab('attention')}
            >
              Points d'attention
            </button>
            <button
              className={`tab ${activeTab === 'mistakes' ? 'active' : ''}`}
              onClick={() => setActiveTab('mistakes')}
            >
              Erreurs courantes
            </button>
            <button
              className={`tab ${activeTab === 'questions' ? 'active' : ''}`}
              onClick={() => setActiveTab('questions')}
            >
              Questions à poser
            </button>
            <button
              className={`tab ${activeTab === 'prices' ? 'active' : ''}`}
              onClick={() => setActiveTab('prices')}
            >
              Prix indicatifs
            </button>
            <button
              className={`tab ${activeTab === 'primes' ? 'active' : ''}`}
              onClick={() => setActiveTab('primes')}
            >
              Primes
            </button>
          </div>

          <div className="work-card-tab-content">
            {activeTab === 'techniques' && (
              <div className="techniques-list">
                {workType.techniques.map((technique, index) => (
                  <div key={index} className="technique-item">
                    <h5 className="technique-name">{technique.name}</h5>
                    <p className="technique-description">
                      {technique.description}
                    </p>
                    <div className="technique-details">
                      <div className="technique-pros">
                        <h6>✅ Avantages</h6>
                        <ul>
                          {technique.pros.map((pro, i) => (
                            <li key={i}>{pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="technique-cons">
                        <h6>⚠️ Inconvénients</h6>
                        <ul>
                          {technique.cons.map((con, i) => (
                            <li key={i}>{con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="technique-suitable">
                      <h6>🎯 Adapté pour</h6>
                      <ul>
                        {technique.suitableFor.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'attention' && (
              <div className="attention-list">
                <ul className="icon-list">
                  {workType.attentionPoints.map((point, index) => (
                    <li key={index}>
                      <span className="icon">⚠️</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'mistakes' && (
              <div className="mistakes-list">
                <ul className="icon-list">
                  {workType.commonMistakes.map((mistake, index) => (
                    <li key={index}>
                      <span className="icon">❌</span>
                      {mistake}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'questions' && (
              <div className="questions-list">
                <ol className="numbered-list">
                  {workType.questionsToAsk.map((question, index) => (
                    <li key={index}>{question}</li>
                  ))}
                </ol>
              </div>
            )}

            {activeTab === 'prices' && (
              <PriceRangeTable
                ranges={workType.priceRanges}
                title="Fourchettes de prix (HTVA)"
              />
            )}

            {activeTab === 'primes' && (
              <div className="primes-section">
                <div className="region-selector">
                  {(Object.keys(regionLabels) as Region[]).map((region) => (
                    <button
                      key={region}
                      className={`region-btn ${
                        selectedRegion === region ? 'active' : ''
                      }`}
                    >
                      {regionLabels[region]}
                    </button>
                  ))}
                </div>
                <div className="primes-list">
                  <h5>Primes disponibles en {regionLabels[selectedRegion]}</h5>
                  <ul>
                    {workType.linkedPrimes[selectedRegion].map(
                      (prime, index) => (
                        <li key={index}>
                          <span className="prime-icon">💰</span>
                          {prime}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Styles for the component
export const workCardStyles = `
  .work-card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    margin-bottom: 1rem;
    overflow: hidden;
    transition: box-shadow 0.3s ease;
  }

  .work-card:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }

  .work-card.expanded {
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
  }

  .work-card-header {
    display: flex;
    align-items: center;
    padding: 1.5rem;
    cursor: pointer;
    gap: 1rem;
  }

  .work-card-icon {
    font-size: 2rem;
    flex-shrink: 0;
  }

  .work-card-title-section {
    flex: 1;
  }

  .work-card-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #2d3436;
    margin: 0;
  }

  .work-card-subtitle {
    font-size: 0.9rem;
    color: #6c757d;
    margin: 0.25rem 0 0;
  }

  .work-card-stats {
    display: flex;
    gap: 2rem;
  }

  .stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .stat-value {
    font-size: 1.1rem;
    font-weight: 700;
    color: #0a3d62;
  }

  .stat-label {
    font-size: 0.75rem;
    color: #6c757d;
  }

  .work-card-expand-icon {
    font-size: 1.5rem;
    font-weight: 300;
    color: #6c757d;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #f8f9fa;
  }

  .work-card-content {
    padding: 0 1.5rem 1.5rem;
    border-top: 1px solid #e9ecef;
  }

  .work-card-intro {
    padding: 1.5rem 0;
  }

  .work-card-intro h4 {
    font-size: 1rem;
    font-weight: 600;
    color: #2d3436;
    margin: 1.5rem 0 0.5rem;
  }

  .work-card-intro h4:first-child {
    margin-top: 0;
  }

  .work-card-intro p {
    color: #495057;
    line-height: 1.6;
  }

  .whitespace-pre-line {
    white-space: pre-line;
  }

  .work-card-tabs {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    padding-bottom: 0.5rem;
    margin-bottom: 1rem;
    border-bottom: 2px solid #e9ecef;
  }

  .tab {
    padding: 0.5rem 1rem;
    border: none;
    background: none;
    font-size: 0.9rem;
    font-weight: 500;
    color: #6c757d;
    cursor: pointer;
    white-space: nowrap;
    border-radius: 8px;
    transition: all 0.2s ease;
  }

  .tab:hover {
    background: #f8f9fa;
    color: #495057;
  }

  .tab.active {
    background: #0a3d62;
    color: white;
  }

  .work-card-tab-content {
    padding: 1rem 0;
  }

  .technique-item {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 1.25rem;
    margin-bottom: 1rem;
  }

  .technique-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: #2d3436;
    margin: 0 0 0.5rem;
  }

  .technique-description {
    color: #495057;
    margin-bottom: 1rem;
    line-height: 1.5;
  }

  .technique-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .technique-pros h6,
  .technique-cons h6,
  .technique-suitable h6 {
    font-size: 0.9rem;
    font-weight: 600;
    margin: 0 0 0.5rem;
  }

  .technique-pros ul,
  .technique-cons ul,
  .technique-suitable ul {
    margin: 0;
    padding-left: 1.25rem;
    font-size: 0.9rem;
    color: #495057;
  }

  .technique-pros li,
  .technique-cons li,
  .technique-suitable li {
    margin-bottom: 0.25rem;
  }

  .icon-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .icon-list li {
    display: flex;
    gap: 0.75rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid #e9ecef;
    color: #495057;
  }

  .icon-list li:last-child {
    border-bottom: none;
  }

  .icon-list .icon {
    flex-shrink: 0;
  }

  .numbered-list {
    padding-left: 1.5rem;
    margin: 0;
  }

  .numbered-list li {
    padding: 0.5rem 0;
    color: #495057;
  }

  .primes-section {
    padding: 1rem 0;
  }

  .region-selector {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }

  .region-btn {
    padding: 0.5rem 1rem;
    border: 2px solid #e9ecef;
    background: white;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 500;
    color: #6c757d;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .region-btn:hover {
    border-color: #0a3d62;
    color: #0a3d62;
  }

  .region-btn.active {
    background: #0a3d62;
    border-color: #0a3d62;
    color: white;
  }

  .primes-list h5 {
    font-size: 1rem;
    font-weight: 600;
    color: #2d3436;
    margin: 0 0 1rem;
  }

  .primes-list ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .primes-list li {
    display: flex;
    gap: 0.75rem;
    padding: 0.75rem;
    background: #f8f9fa;
    border-radius: 8px;
    margin-bottom: 0.5rem;
    color: #495057;
  }

  .prime-icon {
    flex-shrink: 0;
  }

  @media (max-width: 768px) {
    .work-card-header {
      flex-wrap: wrap;
    }

    .work-card-stats {
      width: 100%;
      justify-content: space-around;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #e9ecef;
    }

    .technique-details {
      grid-template-columns: 1fr;
    }
  }
`;

export default WorkCard;
