
export const formatCurrency = (value: number): string => {
  if (isNaN(value) || !isFinite(value)) {
    return 'R$ 0,00';
  }
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatPercentage = (value: number): string => {
  if (isNaN(value) || !isFinite(value)) {
    return '0,0%';
  }
  return `${value.toFixed(1).replace('.', ',')}%`;
};
