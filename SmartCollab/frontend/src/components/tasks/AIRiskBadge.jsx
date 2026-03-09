/**
 * Composant AIRiskBadge - Badge de risque ML avec Tailwind CSS
 */

import React from 'react';
import { getRiskColor, getRiskLabel } from '../../utils/helpers';

const AIRiskBadge = ({ riskScore }) => {
  const color = getRiskColor(riskScore);
  const label = getRiskLabel(riskScore);

  // Convertir hex en rgb pour opacity
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '0, 0, 0';
  };

  return (
    <div 
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                 text-sm font-bold border-2"
      style={{ 
        backgroundColor: `rgba(${hexToRgb(color)}, 0.1)`,
        borderColor: color,
        color: color
      }}
      title={`Score: ${(riskScore * 100).toFixed(0)}%`}
    >
      <span>🤖</span>
      <span>{label} ({(riskScore * 100).toFixed(0)}%)</span>
    </div>
  );
};

export default AIRiskBadge;