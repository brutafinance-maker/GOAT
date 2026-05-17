import React from 'react';

const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-2',
    lg: 'w-16 h-16 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`${sizes[size]} border-accent border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(244,255,0,0.1)]`} />
      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 animate-pulse">Carregando...</span>
    </div>
  );
};

export default LoadingSpinner;
