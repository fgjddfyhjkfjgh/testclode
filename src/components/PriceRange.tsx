/**
 * PriceRange Component
 * Displays price ranges for renovation works with low/medium/high indicators
 */

import React from 'react';
import { PriceRange as PriceRangeType } from '../types/renovation';
import { formatPrice } from '../data/price-ranges';

interface PriceRangeProps {
  range: PriceRangeType;
  showLabels?: boolean;
}

export const PriceRangeItem: React.FC<PriceRangeProps> = ({
  range,
  showLabels = true,
}) => {
  return (
    <div className="price-range-item">
      <div className="price-range-description">{range.description}</div>
      <div className="price-range-values">
        <div className="price-value price-low">
          {showLabels && <span className="price-label">Bas</span>}
          <span className="price-amount">
            {formatPrice(range.low)}
            {range.unit}
          </span>
        </div>
        <div className="price-value price-medium">
          {showLabels && <span className="price-label">Moyen</span>}
          <span className="price-amount">
            {formatPrice(range.medium)}
            {range.unit}
          </span>
        </div>
        <div className="price-value price-high">
          {showLabels && <span className="price-label">Haut</span>}
          <span className="price-amount">
            {formatPrice(range.high)}
            {range.unit}
          </span>
        </div>
      </div>
    </div>
  );
};

interface PriceRangeTableProps {
  ranges: PriceRangeType[];
  title?: string;
}

export const PriceRangeTable: React.FC<PriceRangeTableProps> = ({
  ranges,
  title,
}) => {
  return (
    <div className="price-range-table">
      {title && <h4 className="price-range-table-title">{title}</h4>}
      <div className="price-range-table-header">
        <div className="header-description">Type de travaux</div>
        <div className="header-values">
          <span className="header-low">Prix bas</span>
          <span className="header-medium">Prix moyen</span>
          <span className="header-high">Prix haut</span>
        </div>
      </div>
      <div className="price-range-table-body">
        {ranges.map((range, index) => (
          <PriceRangeItem key={index} range={range} showLabels={false} />
        ))}
      </div>
      <p className="price-range-disclaimer">
        Prix indicatifs HTVA, moyennes sectorielles 2024. Les prix réels peuvent
        varier selon la région, l'accessibilité et la complexité des travaux.
      </p>
    </div>
  );
};

// Styles for the component (can be extracted to CSS file)
export const priceRangeStyles = `
  .price-range-table {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 1.5rem;
    margin: 1.5rem 0;
  }

  .price-range-table-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: #2d3436;
    margin-bottom: 1rem;
  }

  .price-range-table-header {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 2px solid #dee2e6;
    margin-bottom: 0.5rem;
  }

  .header-description {
    font-weight: 600;
    color: #495057;
  }

  .header-values {
    display: flex;
    gap: 2rem;
    text-align: right;
  }

  .header-low, .header-medium, .header-high {
    width: 80px;
    font-weight: 600;
    font-size: 0.85rem;
    color: #6c757d;
  }

  .price-range-item {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid #e9ecef;
    align-items: center;
  }

  .price-range-item:last-child {
    border-bottom: none;
  }

  .price-range-description {
    color: #495057;
    font-size: 0.95rem;
  }

  .price-range-values {
    display: flex;
    gap: 2rem;
  }

  .price-value {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    width: 80px;
  }

  .price-label {
    font-size: 0.7rem;
    text-transform: uppercase;
    color: #6c757d;
    margin-bottom: 0.25rem;
  }

  .price-amount {
    font-weight: 600;
    font-size: 0.9rem;
  }

  .price-low .price-amount {
    color: #27ae60;
  }

  .price-medium .price-amount {
    color: #f39c12;
  }

  .price-high .price-amount {
    color: #e74c3c;
  }

  .price-range-disclaimer {
    font-size: 0.8rem;
    color: #6c757d;
    font-style: italic;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e9ecef;
  }

  @media (max-width: 768px) {
    .price-range-table-header {
      display: none;
    }

    .price-range-item {
      grid-template-columns: 1fr;
      gap: 0.5rem;
    }

    .price-range-values {
      flex-wrap: wrap;
      gap: 1rem;
    }

    .price-value {
      width: auto;
      flex-direction: row;
      gap: 0.5rem;
    }

    .price-label {
      margin-bottom: 0;
    }
  }
`;

export default PriceRangeTable;
