import React from 'react';
import { Box } from 'lucide-react';
import Button from './Button';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: any;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon: Icon = Box,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-24 h-24 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white/10 mb-8 blur-glow-accent">
        <Icon size={40} className="text-white/20" />
      </div>
      
      <h3 className="text-2xl font-black text-white italic uppercase mb-2">{title}</h3>
      {description && <p className="text-[10px] font-bold text-muted uppercase tracking-widest max-w-xs mb-8 leading-relaxed">{description}</p>}
      
      {action && (
        <Button variant="outline" onClick={action.onClick} className="rounded-full">
          {action.label}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
