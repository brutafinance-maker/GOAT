import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent' | 'bronze' | 'prata' | 'ouro' | 'elite';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'neutral',
  className = '' 
}) => {
  const styles = {
    success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    danger: 'bg-red-500/10 text-red-500 border-red-500/20',
    info: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    neutral: 'bg-white/5 text-white/40 border-white/10',
    accent: 'bg-accent/10 text-accent border-accent/20',
    bronze: 'bg-orange-400/10 text-orange-400 border-orange-400/20',
    prata: 'bg-slate-300/10 text-slate-300 border-slate-300/20',
    ouro: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    elite: 'bg-amber-400/10 text-amber-400 border-amber-400/20 shadow-[0_0_10px_rgba(251,191,36,0.2)]',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[8px] font-black uppercase tracking-widest ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
