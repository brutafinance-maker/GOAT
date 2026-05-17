import React from 'react';
import { Filter } from 'lucide-react';
import { motion } from 'motion/react';

interface FilterBarProps {
  activeFilter: string;
  filters: { id: string; label: string }[];
  onFilterChange: (id: string) => void;
  className?: string;
}

const FilterBar: React.FC<FilterBarProps> = ({
  activeFilter,
  filters,
  onFilterChange,
  className = "",
}) => {
  return (
    <div className={`flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide ${className}`}>
      <div className="flex items-center gap-2 pr-4 border-r border-white/5 mr-2">
        <Filter size={14} className="text-white/20" />
      </div>
      
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <motion.button
            key={filter.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFilterChange(filter.id)}
            className={`
              whitespace-nowrap px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all
              ${isActive 
                ? 'bg-accent text-primary shadow-lg shadow-accent/10' 
                : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10 hover:text-white'
              }
            `}
          >
            {filter.label}
          </motion.button>
        );
      })}
    </div>
  );
};

export default FilterBar;
