import React from 'react';

interface TableProps {
  headers: string[];
  children: React.ReactNode;
  className?: string;
}

const Table: React.FC<TableProps> = ({ headers, children, className = '' }) => {
  return (
    <div className={`w-full overflow-x-auto rounded-[2rem] border border-white/5 bg-secondary/20 backdrop-blur-sm ${className}`}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5">
            {headers.map((header, idx) => (
              <th key={idx} className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {children}
        </tbody>
      </table>
    </div>
  );
};

export const TableRow: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
  <tr 
    onClick={onClick}
    className={`group transition-colors ${onClick ? 'cursor-pointer hover:bg-white/[0.02]' : ''}`}
  >
    {children}
  </tr>
);

export const TableCell: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <td className={`px-8 py-6 text-sm font-bold text-white/80 ${className}`}>
    {children}
  </td>
);

export default Table;
