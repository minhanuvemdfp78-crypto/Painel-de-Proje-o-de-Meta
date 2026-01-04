
import React from 'react';
import { formatPercentage } from '../utils/formatters';

interface ProgressBarProps {
  percentage: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ percentage }) => {
  const safePercentage = Math.max(0, percentage);
  const displayPercentage = Math.min(100, safePercentage);
  
  let barColor = 'bg-red-500';
  if (safePercentage >= 100) {
    barColor = 'bg-green-500';
  } else if (safePercentage >= 90) {
    barColor = 'bg-yellow-500';
  }

  return (
    <div className="mt-4">
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-slate-700">Projeção de Entrega</span>
        <span className="text-sm font-medium text-slate-700">{formatPercentage(safePercentage)}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-4">
        <div 
          className={`h-4 rounded-full transition-all duration-500 ease-out ${barColor}`} 
          style={{ width: `${displayPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};
