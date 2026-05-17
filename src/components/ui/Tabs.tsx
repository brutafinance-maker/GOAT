import React from 'react';
import { motion } from 'motion/react';

interface TabsProps {
  activeTab: string;
  tabs: { id: string; label: string; icon?: any }[];
  onChange: (id: string) => void;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  activeTab,
  tabs,
  onChange,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-1 p-1.5 bg-white/5 backdrop-blur-md rounded-3xl border border-white/5 ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative flex-grow flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl transition-all duration-300
              ${isActive ? 'text-primary' : 'text-white/40 hover:text-white'}
            `}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-accent rounded-2xl"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            
            <div className="relative z-10 flex items-center gap-2">
              {Icon && <Icon size={16} />}
              <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
