
import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon: string;
  color: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 flex items-center space-x-4">
      <div className={`text-3xl ${color}`}>
        <i className={icon}></i>
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
};
