
import React from 'react';

interface InputControlProps {
  label: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id: string;
  prefix?: string;
}

export const InputControl: React.FC<InputControlProps> = ({ label, value, onChange, id, prefix }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
            {prefix}
          </span>
        )}
        <input
          type="number"
          id={id}
          value={value}
          onChange={onChange}
          className={`w-full p-3 rounded-lg border border-black bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow ${prefix ? 'pl-10' : ''}`}
          min="0"
          step="any"
        />
      </div>
    </div>
  );
};
