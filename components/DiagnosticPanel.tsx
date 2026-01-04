
import React from 'react';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface DiagnosticPanelProps {
  projectedPercentage: number;
  projectedDifference: number;
  remainingAmount: number;
}

export const DiagnosticPanel: React.FC<DiagnosticPanelProps> = ({ projectedPercentage, projectedDifference, remainingAmount }) => {
  let icon = 'fa-solid fa-triangle-exclamation';
  let bgColor = 'bg-red-100';
  let textColor = 'text-red-800';
  let title = 'Atenção: Ritmo Insuficiente';
  let description = `No ritmo atual, a loja não atingirá a meta. Projeção de entrega é de ${formatPercentage(projectedPercentage)}, com um déficit de ${formatCurrency(Math.abs(projectedDifference))}.`;

  if (projectedPercentage >= 100) {
    icon = 'fa-solid fa-circle-check';
    bgColor = 'bg-green-100';
    textColor = 'text-green-800';
    title = 'Excelente: Rumo a Superar a Meta!';
    description = `No ritmo atual, a loja está projetando superar a meta! A entrega projetada é de ${formatPercentage(projectedPercentage)}, com um excedente de ${formatCurrency(projectedDifference)}.`;
  } else if (projectedPercentage >= 90) {
    icon = 'fa-solid fa-hourglass-half';
    bgColor = 'bg-yellow-100';
    textColor = 'text-yellow-800';
    title = 'Alerta: Próximo da Meta';
    description = `A loja está próxima de atingir a meta. A projeção de entrega é de ${formatPercentage(projectedPercentage)}. Ainda faltam ${formatCurrency(remainingAmount)} para o objetivo.`;
  }

  return (
    <div className={`p-4 rounded-lg flex items-start space-x-4 ${bgColor} ${textColor}`}>
      <div className="text-2xl mt-1">
        <i className={icon}></i>
      </div>
      <div>
        <h3 className="font-bold">{title}</h3>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
};
