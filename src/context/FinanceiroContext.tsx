import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GoatMovement, GoatOrder } from '../types';

interface FinanceiroContextType {
  movimentacoes: GoatMovement[];
  pedidos: GoatOrder[];
  addMovimentacao: (m: Omit<GoatMovement, 'id' | 'status'>) => void;
  approveMovimentacao: (id: string) => void;
  updatePedidoStatus: (id: string, status: GoatOrder['status']) => void;
}

const FinanceiroContext = createContext<FinanceiroContextType | undefined>(undefined);

const MOCK_MOVIMENTACOES: GoatMovement[] = [
  { id: "1", tipo: "entrada", descricao: "Mensalidade sócios", valor: 1500.00, data: "2026-05-15", status: "aprovado", categoria: "Mensalidade" },
  { id: "2", tipo: "saida", descricao: "Material Esportivo", valor: 450.00, data: "2026-05-10", status: "pendente", categoria: "Esportes" },
  { id: "3", tipo: "entrada", descricao: "Venda Loja", valor: 250.00, data: "2026-05-08", status: "aprovado", categoria: "Vendas" },
];

const MOCK_PEDIDOS: GoatOrder[] = [
  { id: "1", userId: "u1", usuarioNome: "Lucas Oliveira", produto: "Camiseta BrutaMed G", quantidade: 1, valorTotal: 89.90, status: "pendente", data: "2026-05-17" },
  { id: "2", userId: "u2", usuarioNome: "Juliana Santos", produto: "Caneca BrutaMed", quantidade: 2, valorTotal: 60.00, status: "pago", data: "2026-05-16" },
];

export const FinanceiroProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [movimentacoes, setMovimentacoes] = useState<GoatMovement[]>(MOCK_MOVIMENTACOES);
  const [pedidos, setPedidos] = useState<GoatOrder[]>(MOCK_PEDIDOS);

  const addMovimentacao = (m: Omit<GoatMovement, 'id' | 'status'>) => {
    const newM: GoatMovement = {
      ...m,
      id: Math.random().toString(36).substr(2, 9),
      status: "pendente"
    };
    setMovimentacoes(prev => [newM, ...prev]);
    // FUTURE: addDoc(collection(db, "financeiro"), newM)
  };

  const approveMovimentacao = (id: string) => {
    setMovimentacoes(prev => prev.map(m => m.id === id ? { ...m, status: 'aprovado' } : m));
    // FUTURE: updateDoc(doc(db, "financeiro", id), { status: 'aprovado' })
  };

  const updatePedidoStatus = (id: string, status: GoatOrder['status']) => {
    setPedidos(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    // FUTURE: updateDoc(doc(db, "pedidos", id), { status })
  };

  const value = {
    movimentacoes,
    pedidos,
    addMovimentacao,
    approveMovimentacao,
    updatePedidoStatus,
  };

  return (
    <FinanceiroContext.Provider value={value}>
      {children}
    </FinanceiroContext.Provider>
  );
};

export const useFinanceiro = () => {
  const context = useContext(FinanceiroContext);
  if (context === undefined) {
    throw new Error('useFinanceiro must be used within a FinanceiroProvider');
  }
  return context;
};
