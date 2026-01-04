
import React from 'react';

interface DisplayFieldProps {
  label: string;
  value: string | number;
}

export const DisplayField: React.FC<DisplayFieldProps> = ({ label, value }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <div className="w-full p-3 rounded-lg border border-black bg-white">
        {value}
      </div>
    </div>
  );
};
