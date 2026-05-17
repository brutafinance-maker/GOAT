import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  ArrowLeft, 
  Download, 
  RefreshCw, 
  Filter, 
  ChevronRight,
  TrendingUp,
  Users,
  Calendar,
  ShoppingBag,
  DollarSign,
  Clock,
  PieChart,
  Trophy,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { User, GoatReportSummary, GoatReportItem } from "../types";
import { isAdm, MOCK_MODALITIES } from "../constants";

interface RelatoriosPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_SUMMARY: GoatReportSummary = {
  frequenciaMedia: "84%",
  atletasAtivos: 56,
  eventosAtivos: 3,
  produtosVendidos: 42,
  receitaEstimada: 2450.75,
  pendencias: 4
};

const MOCK_ITEMS: GoatReportItem[] = [
  { id: "1", tipo: "frequencia", label: "Futsal Masc", valor1: "92%", valor2: "2 faltas", status: "Excelente", detalhes: "Treino Ter/Qui" },
  { id: "2", tipo: "frequencia", label: "Vôlei Fem", valor1: "78%", valor2: "5 faltas", status: "Alerta", detalhes: "Treino Seg/Qua" },
  { id: "10", tipo: "evento", label: "MedChurras", valor1: "150/200", valor2: "R$ 4.500", status: "Aberto", detalhes: "Vagas restantes: 50" },
  { id: "11", tipo: "evento", label: "Intermed", valor1: "42 inscritos", valor2: "N/A", status: "Planejamento", detalhes: "Inscrições fecham em 10 dias" },
  { id: "20", tipo: "loja", label: "Camisa BrutaMed", valor1: "28 vend.", valor2: "Estoque: 12", status: "Alta", detalhes: "Mais vendido do mês" },
  { id: "21", tipo: "loja", label: "Tirante", valor1: "14 vend.", valor2: "Estoque: 30", status: "Normal", detalhes: "Margem: 40%" },
  { id: "30", tipo: "financeiro", label: "Mensalidades", valor1: "R$ 1.800", valor2: "R$ 200 pend.", status: "Entrada", detalhes: "Junho/2026" },
  { id: "31", tipo: "financeiro", label: "Material Esportivo", valor1: "R$ 620", valor2: "N/A", status: "Saída", detalhes: "Compra de bolas" }
];

export default function RelatoriosPage({ user, onBack }: RelatoriosPageProps) {
  const [period, setPeriod] = useState("Mês");
  const [activeTab, setActiveTab] = useState<"todos" | "frequencia" | "evento" | "loja" | "financeiro">("todos");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Check access: Member cannot access
  if (!user.roles.adm && !user.roles.diretor && !user.roles.financeiro) {
    return (
      <div className="pt-32 px-8 text-center max-w-2xl mx-auto h-screen flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center text-red-500 mb-8 border border-red-500/20">
           <AlertCircle size={40} />
        </div>
        <h2 className="text-3xl font-black text-white uppercase italic mb-4">Acesso Restrito</h2>
        <p className="text-white/40 font-bold uppercase tracking-widest text-xs leading-relaxed">
          Membros comuns não possuem permissão para visualizar relatórios estratégicos da BrutaMed.
        </p>
        <button 
          onClick={onBack}
          className="mt-12 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black uppercase text-[10px] tracking-widest hover:bg-white/10 transition-all"
        >
          Voltar ao Início
        </button>
      </div>
    );
  }

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleExport = (type: string) => {
    alert(`Exportação ${type} será conectada ao Firebase Cloud Functions futuramente.`);
  };

  const filteredItems = useMemo(() => {
    return MOCK_ITEMS.filter(item => {
      const matchesTab = activeTab === "todos" || item.tipo === activeTab;
      
      // Director restriction: only see reports for their modalities/categories if it's a frequency report
      if (item.tipo === "frequencia" && !isAdm(user.roles)) {
        // Mock check: in reality, the item should have modalidadeId and category
        // For mock, we'll check if the label starts with any of their modalities
        const hasAccess = user.diretoriasModalidades?.some(dm => {
          const modName = MOCK_MODALITIES.find(m => m.id === dm.modalidadeId)?.nome;
          return item.label.includes(modName || "");
        });
        if (!hasAccess) return false;
      }
      
      return matchesTab;
    });
  }, [activeTab, user]);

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
            Data <span className="text-accent italic">Analytics</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Performance e saúde da Atlética BrutaMed.</p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleRefresh}
            className="p-4 bg-white/5 text-white/40 rounded-2xl border border-white/10 hover:text-white transition-all"
          >
            <RefreshCw size={20} className={isRefreshing ? "animate-spin" : ""} />
          </button>
          <button 
            onClick={() => handleExport('PDF')}
            className="bg-white/5 text-white border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
          >
            <Download size={18} /> PDF
          </button>
          <button 
            onClick={() => handleExport('CSV')}
            className="bg-accent text-primary px-8 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
          >
            <Download size={18} /> CSV
          </button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-12">
        <SummaryCard label="Frequência" value={MOCK_SUMMARY.frequenciaMedia} icon={PieChart} color="text-accent" />
        <SummaryCard label="Atletas" value={MOCK_SUMMARY.atletasAtivos} icon={Users} color="text-blue-400" />
        <SummaryCard label="Eventos" value={MOCK_SUMMARY.eventosAtivos} icon={Calendar} color="text-purple-400" />
        <SummaryCard label="Vendas" value={MOCK_SUMMARY.produtosVendidos} icon={ShoppingBag} color="text-orange-400" />
        <SummaryCard label="Receita" value={`R$ ${MOCK_SUMMARY.receitaEstimada.toLocaleString()}`} icon={DollarSign} color="text-emerald-400" />
        <SummaryCard label="Pendente" value={MOCK_SUMMARY.pendencias} icon={Clock} color="text-red-400" />
      </div>

      {/* Filters & Tabs */}
      <div className="flex flex-col md:flex-row gap-6 mb-10 items-start md:items-center justify-between">
         <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1 overflow-x-auto no-scrollbar max-w-full">
            {[
               { id: "todos", label: "Geral", icon: BarChart3 },
               { id: "frequencia", label: "Frequência", icon: PieChart },
               { id: "evento", label: "Eventos", icon: Calendar },
               { id: "loja", label: "Loja", icon: ShoppingBag },
               { id: "financeiro", label: "Financeiro", icon: DollarSign }
            ].map(tab => (
               <button 
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id as any)}
                 className={`px-6 py-3 rounded-xl flex items-center gap-2 text-[8px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-accent text-primary' : 'text-white/40 hover:text-white'}`}
               >
                 <tab.icon size={12} /> {tab.label}
               </button>
            ))}
         </div>

         <div className="flex gap-3">
            <select 
               value={period} 
               onChange={(e) => setPeriod(e.target.value)}
               className="bg-secondary/40 border border-white/5 rounded-2xl px-6 py-3 outline-none text-white/60 font-black text-[10px] uppercase tracking-widest"
            >
               <option>Semana</option>
               <option>Mês</option>
               <option>Ano</option>
               <option>Geral</option>
            </select>
         </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
               <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 group hover:border-accent/20 transition-all flex flex-col justify-between"
               >
                  <div>
                     <div className="flex justify-between items-start mb-6">
                        <span className="px-3 py-1 bg-white/5 rounded-lg text-[7px] font-black uppercase text-accent tracking-[0.2em]">{item.tipo}</span>
                        <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase border ${
                           item.status === 'Excelente' || item.status === 'Entrada' ? 'border-emerald-500/20 text-emerald-400' : 
                           item.status === 'Alerta' || item.status === 'Saída' ? 'border-red-500/20 text-red-400' : 'border-white/10 text-white/40'
                        }`}>
                           {item.status}
                        </div>
                     </div>
                     <h4 className="text-2xl font-black text-white uppercase tracking-tight mb-2 group-hover:text-accent transition-colors">{item.label}</h4>
                     <p className="text-xs font-medium text-white/40 italic mb-8">{item.detalhes}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                     <div>
                        <p className="text-[7px] font-black text-white/20 uppercase tracking-widest mb-1">Principal</p>
                        <p className="text-xl font-black text-white italic">{item.valor1}</p>
                     </div>
                     <div>
                        <p className="text-[7px] font-black text-white/20 uppercase tracking-widest mb-1">Secundário</p>
                        <p className="text-xl font-black text-white italic whitespace-nowrap">{item.valor2}</p>
                     </div>
                  </div>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>

      <p className="mt-16 text-[7px] font-bold text-white/10 uppercase tracking-[0.5em] text-center italic">BrutaMed Analytics Engine · Cloud Kernel v5.0 · 2026</p>
    </div>
  );
}

function SummaryCard({ label, value, icon: Icon, color }: { label: string, value: string | number, icon: any, color: string }) {
   return (
      <motion.div 
         initial={{ opacity: 0, y: 10 }}
         animate={{ opacity: 1, y: 0 }}
         className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2rem] p-6 flex flex-col"
      >
         <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-lg bg-white/5 ${color}`}>
               <Icon size={14} />
            </div>
            <span className="text-[8px] font-black uppercase text-white/20 tracking-widest">{label}</span>
         </div>
         <p className="text-2xl font-black text-white tracking-tighter">{value}</p>
      </motion.div>
   );
}
