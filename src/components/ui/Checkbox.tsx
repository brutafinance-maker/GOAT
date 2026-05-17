import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  id,
}) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <label htmlFor={checkboxId} className="flex items-center gap-4 cursor-pointer group">
      <div className="relative">
        <input
          id={checkboxId}
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <div className={`
          w-7 h-7 rounded-lg border-2 transition-all duration-300 flex items-center justify-center
          ${checked 
            ? 'bg-accent border-accent text-primary shadow-[0_0_15px_rgba(244,255,0,0.2)]' 
            : 'bg-white/5 border-white/10 group-hover:border-white/30'
          }
        `}>
          {checked && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <Check size={18} strokeWidth={4} />
            </motion.div>
          )}
        </div>
      </div>
      
      {label && (
        <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${checked ? 'text-white' : 'text-white/40 group-hover:text-white/60'}`}>
          {label}
        </span>
      )}
    </label>
  );
};

export default Checkbox;
