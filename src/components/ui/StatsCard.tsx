import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isUp: boolean;
  };
  description?: string;
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  label,
  value,
  icon: Icon,
  trend,
  description,
  className = '',
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`bg-secondary/30 backdrop-blur-md border border-white/5 p-8 rounded-[2.5rem] relative overflow-hidden group ${className}`}
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300">
            <Icon size={24} />
          </div>
          {trend && (
            <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-tight ${trend.isUp ? 'text-emerald-500' : 'text-red-500'}`}>
              {trend.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {trend.value}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">{label}</h4>
          <div className="text-4xl font-black text-white italic">{value}</div>
          {description && <p className="text-[10px] font-medium text-muted uppercase tracking-wider">{description}</p>}
        </div>
      </div>
      
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-accent/5 blur-3xl rounded-full" />
    </motion.div>
  );
};

export default StatsCard;
