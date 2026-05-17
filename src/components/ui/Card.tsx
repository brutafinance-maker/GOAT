import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  badge?: React.ReactNode;
  variant?: 'default' | 'accent' | 'outlined';
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  actions,
  badge,
  variant = 'default',
  className = '',
  onClick,
}) => {
  const CardRoot = onClick ? motion.button : motion.div;

  const variants = {
    default: 'bg-secondary/40 backdrop-blur-md border border-white/5',
    accent: 'bg-accent/5 border border-accent/20',
    outlined: 'bg-transparent border border-white/10',
  };

  return (
    <CardRoot
      whileHover={onClick ? { y: -5, borderColor: 'rgba(244, 255, 0, 0.2)' } : {}}
      onClick={onClick}
      className={`relative w-full rounded-[2.5rem] p-6 lg:p-8 text-left overflow-hidden transition-all duration-300 ${variants[variant]} ${className}`}
    >
      <div className="flex flex-col h-full">
        {(title || subtitle || badge) && (
          <div className="flex items-start justify-between mb-6">
            <div>
              {title && <h3 className="text-xl font-black text-white italic uppercase">{title}</h3>}
              {subtitle && <p className="text-[10px] font-bold text-muted uppercase tracking-[0.2em]">{subtitle}</p>}
            </div>
            {badge && <div>{badge}</div>}
          </div>
        )}
        
        <div className="flex-grow">
          {children}
        </div>

        {actions && (
          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-end gap-3">
            {actions}
          </div>
        )}
      </div>
      
      {variant === 'accent' && (
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent/10 blur-[80px] rounded-full pointer-events-none" />
      )}
    </CardRoot>
  );
};

export default Card;
