import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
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
        {leftIcon && (
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-accent transition-colors">
            {leftIcon}
          </div>
        )}
        
        <input
          className={`
            w-full bg-white/[0.03] border border-white/5 rounded-3xl px-6 py-4 text-sm text-white font-bold tracking-wide
            focus:bg-white/[0.07] focus:border-accent/40 focus:outline-none transition-all duration-300
            placeholder:text-white/10
            ${leftIcon ? 'pl-14' : ''}
            ${rightIcon ? 'pr-14' : ''}
            ${error ? 'border-red-500/50 focus:border-red-500' : ''}
            ${className}
          `}
          {...props}
        />

        {rightIcon && (
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20">
            {rightIcon}
          </div>
        )}
      </div>

      {(error || helperText) && (
        <p className={`text-[9px] font-bold uppercase tracking-widest ml-4 ${error ? 'text-red-500' : 'text-white/20'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default Input;
