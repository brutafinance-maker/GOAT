import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  error?: string;
}

const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-2">
          {label}
        </label>
      )}
      
      <div className="relative group">
        <select
          className={`
            w-full appearance-none bg-white/[0.03] border border-white/5 rounded-3xl px-6 py-4 text-sm text-white font-bold tracking-wide
            focus:bg-white/[0.07] focus:border-accent/40 focus:outline-none transition-all duration-300
            ${error ? 'border-red-500/50' : ''}
            ${className}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-secondary text-white">
              {opt.label}
            </option>
          ))}
        </select>
        
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none group-focus-within:text-accent transition-colors">
          <ChevronDown size={18} />
        </div>
      </div>

      {error && (
        <p className="text-[9px] font-bold uppercase tracking-widest ml-4 text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
