import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Plus, 
  ArrowLeft,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  FileText,
  AlertCircle,
  MoreVertical,
  Download
} from "lucide-react";
import { User, GoatMovement } from "../types";
import { isAdm } from "../constants";

interface FinanceiroPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_MOVEMENTS: GoatMovement[] = [
  {
    id: "1",
    tipo: "entrada",
    descricao: "Venda de camisa",
    valor: 59.90,
    data: "2026-05-17",
    status: "aprovado",
    categoria: "Loja"
  },
  {
    id: "2",
    tipo: "saida",
    descricao: "Compra de materiais esportivos",
    valor: 320.00,
    data: "2026-05-16",
    status: "aprovado",
    categoria: "Esportes"
  },
  {
    id: "3",
    tipo: "entrada",
    descricao: "Inscrição MedChurras",
    valor: 80.00,
    data: "2026-05-15",
    status: "pendente",
    categoria: "Eventos"
  }
];

const MOCK_SUMMARY = {
  saldoAtual: 2450.75,
  entradasMes: 1800.00,
  saidasMes: 620.50,
  pendencias: 4
};

export default function FinanceiroPage({ user, onBack }: FinanceiroPageProps) {
  const [movements, setMovements] = useState<GoatMovement[]>(MOCK_MOVEMENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("Todos");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [categoryFilter, setCategoryFilter] = useState("Todas");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<GoatMovement>>({
    tipo: "entrada",
    descricao: "",
    valor: 0,
    data: new Date().toISOString().split('T')[0],
    categoria: "Loja",
    status: "aprovado"
  });

  const categories = ["Todas", ...new Set(movements.map(m => m.categoria))];

  const filteredMovements = useMemo(() => {
    return movements.filter(m => {
      const matchesSearch = m.descricao.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === "Todos" || m.tipo === typeFilter.toLowerCase();
      const matchesStatus = statusFilter === "Todos" || m.status === statusFilter.toLowerCase();
      const matchesCategory = categoryFilter === "Todas" || m.categoria === categoryFilter;
      return matchesSearch && matchesType && matchesStatus && matchesCategory;
    }).sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
  }, [movements, searchTerm, typeFilter, statusFilter, categoryFilter]);

  const handleAddMovement = (e: React.FormEvent) => {
    e.preventDefault();
    const newMovement: GoatMovement = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
    } as GoatMovement;
    setMovements(prev => [newMovement, ...prev]);
    setIsModalOpen(false);
  };

  const updateStatus = (id: string, status: "aprovado" | "rejeitado") => {
    setMovements(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  };

  const handleExport = () => {
    alert("Relatório gerado visualmente. Firebase será conectado para exportações reais.");
  };

  return (
    <div className="pb-32 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-accent text-[10px] font-black uppercase tracking-widest mb-4 hover:gap-3 transition-all"
          >
            <ArrowLeft size={14} /> Dashboard
          </button>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-black text-white leading-tight uppercase"
          >
            Gestão <span className="text-accent italic">Financeira</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Transparência e controle na BrutaMed.</p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleExport}
            className="bg-white/5 text-white/60 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
          >
            <Download size={18} /> Exportar
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-accent text-primary px-8 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
          >
            <Plus size={18} /> Nova Movimentação
          </button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 flex flex-col">
           <span className="text-[10px] font-black uppercase text-white/20 mb-4 tracking-[0.2em] flex items-center gap-2">
             <DollarSign size={12} className="text-accent" /> Saldo Atual
           </span>
           <p className="text-3xl font-black text-white tracking-tighter">R$ {MOCK_SUMMARY.saldoAtual.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
           <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-[8px] font-bold text-accent uppercase">
              <TrendingUp size={10} /> +12% vs mês anterior
           </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 flex flex-col">
           <span className="text-[10px] font-black uppercase text-white/20 mb-4 tracking-[0.2em] flex items-center gap-2">
             <TrendingUp size={12} className="text-emerald-400" /> Entradas (Mês)
           </span>
           <p className="text-3xl font-black text-emerald-400 tracking-tighter">R$ {MOCK_SUMMARY.entradasMes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
           <p className="text-[8px] font-bold text-white/20 uppercase mt-4">Referente a Maio 2026</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 flex flex-col">
           <span className="text-[10px] font-black uppercase text-white/20 mb-4 tracking-[0.2em] flex items-center gap-2">
             <TrendingDown size={12} className="text-red-400" /> Saídas (Mês)
           </span>
           <p className="text-3xl font-black text-red-400 tracking-tighter">R$ {MOCK_SUMMARY.saidasMes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
           <p className="text-[8px] font-bold text-white/40 uppercase mt-4">Previsão: R$ 800,00</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 flex flex-col">
           <span className="text-[10px] font-black uppercase text-white/20 mb-4 tracking-[0.2em] flex items-center gap-2">
             <Clock size={12} className="text-yellow-400" /> Pendências
           </span>
           <p className="text-3xl font-black text-yellow-400 tracking-tighter">{MOCK_SUMMARY.pendencias}</p>
           <div className="mt-4 pt-4 border-t border-white/5">
              <span className="px-3 py-1 bg-yellow-400/10 text-yellow-400 text-[8px] font-black uppercase rounded-lg border border-yellow-400/20">Ação necessária</span>
           </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="md:col-span-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar descrição..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/20 transition-all text-sm"
          />
        </div>
        <select 
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          <option value="Todos">Tipo: Todos</option>
          <option value="Entrada">Entrada</option>
          <option value="Saida">Saída</option>
        </select>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          <option value="Todos">Status: Todos</option>
          <option value="Aprovado">Aprovado</option>
          <option value="Pendente">Pendente</option>
          <option value="Rejeitado">Rejeitado</option>
        </select>
        <select 
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Movements Table/List */}
      <div className="bg-secondary/40 border border-white/5 rounded-[2.5rem] overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 bg-white/5 text-[9px] font-black uppercase tracking-widest text-white/20">
          <div className="col-span-2">Data</div>
          <div className="col-span-4">Descrição / Categoria</div>
          <div className="col-span-2 text-center">Status</div>
          <div className="col-span-2 text-right">Valor</div>
          <div className="col-span-2 text-right">Ações</div>
        </div>

        <AnimatePresence>
          {filteredMovements.map((movement) => (
            <motion.div 
              key={movement.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 px-8 py-6 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all"
            >
              <div className="col-span-2 flex items-center gap-4">
                 <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${movement.tipo === 'entrada' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                    {movement.tipo === 'entrada' ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                 </div>
                 <span className="text-[10px] font-black text-white/40 uppercase">{movement.data}</span>
              </div>

              <div className="col-span-4">
                 <h4 className="text-sm font-black text-white uppercase">{movement.descricao}</h4>
                 <span className="text-[8px] font-bold text-accent uppercase tracking-widest">{movement.categoria}</span>
              </div>

              <div className="col-span-2 flex justify-center">
                 <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase border ${
                   movement.status === 'aprovado' ? 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5' : 
                   movement.status === 'pendente' ? 'border-yellow-500/20 text-yellow-400 bg-yellow-500/5' : 
                   'border-red-500/20 text-red-400 bg-red-500/5'
                 }`}>
                   {movement.status}
                 </span>
              </div>

              <div className="col-span-2 text-right">
                 <p className={`text-lg font-black tracking-tighter ${movement.tipo === 'entrada' ? 'text-emerald-400' : 'text-red-400'}`}>
                   {movement.tipo === 'entrada' ? '+' : '-'} R$ {movement.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                 </p>
              </div>

              <div className="col-span-2 flex justify-end gap-2">
                 {movement.status === 'pendente' ? (
                   <>
                     <button onClick={() => updateStatus(movement.id, 'aprovado')} className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl hover:bg-emerald-500 hover:text-primary transition-all">
                        <CheckCircle2 size={16} />
                     </button>
                     <button onClick={() => updateStatus(movement.id, 'rejeitado')} className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-primary transition-all">
                        <XCircle size={16} />
                     </button>
                   </>
                 ) : (
                   <button className="p-3 bg-white/5 text-white/20 rounded-xl hover:text-white transition-all">
                      <MoreVertical size={16} />
                   </button>
                 )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal Nova Movimentação */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-primary/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-secondary border border-white/10 rounded-[3.5rem] p-8 md:p-12 shadow-2xl"
            >
              <h3 className="text-3xl font-black mb-1 uppercase italic">Nova Movimentação</h3>
              <p className="text-muted text-xs mb-10 font-bold">Lance fluxos de caixa para o ecossistema BrutaMed.</p>
              
              <form onSubmit={handleAddMovement} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, tipo: 'entrada'})}
                    className={`py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest border transition-all ${formData.tipo === 'entrada' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500 shadow-xl shadow-emerald-500/10' : 'bg-white/5 border-white/5 text-white/40'}`}
                  >
                    Entrada
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, tipo: 'saida'})}
                    className={`py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest border transition-all ${formData.tipo === 'saida' ? 'bg-red-500/10 border-red-500 text-red-500 shadow-xl shadow-red-500/10' : 'bg-white/5 border-white/5 text-white/40'}`}
                  >
                    Saída
                  </button>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Descrição</label>
                  <input type="text" required value={formData.descricao} onChange={e => setFormData({...formData, descricao: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Valor (R$)</label>
                    <input type="number" step="0.01" required value={formData.valor} onChange={e => setFormData({...formData, valor: parseFloat(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Data</label>
                    <input type="date" required value={formData.data} onChange={e => setFormData({...formData, data: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Categoria</label>
                    <select value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold uppercase text-xs">
                      <option value="Loja">Loja</option>
                      <option value="Esportes">Esportes</option>
                      <option value="Eventos">Eventos</option>
                      <option value="Operacional">Operacional</option>
                      <option value="Outros">Outros</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Status Inicial</label>
                    <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold uppercase text-xs">
                      <option value="aprovado">Aprovado</option>
                      <option value="pendente">Pendente</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <button type="submit" className="w-full py-5 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all">
                    Lançar Movimentação
                  </button>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="w-full py-2 text-[8px] font-black uppercase text-muted hover:text-white transition-colors">
                    Cancelar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
