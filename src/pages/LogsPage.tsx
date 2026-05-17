import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  History, 
  Search, 
  Filter, 
  ArrowLeft,
  Calendar,
  User as UserIcon,
  ShieldAlert,
  Info,
  Clock,
  Layout,
  Terminal,
  AlertTriangle,
  ChevronRight
} from "lucide-react";
import { User, GoatLog } from "../types";
import { isAdm } from "../constants";

interface LogsPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_LOGS: GoatLog[] = [
  {
    id: "1",
    usuario: "Enge",
    acao: "Alterou cargo de usuário",
    modulo: "Usuários",
    data: "2026-05-17",
    hora: "14:30",
    detalhes: "João passou de membro para diretor."
  },
  {
    id: "2",
    usuario: "Maria",
    acao: "Registrou frequência",
    modulo: "Frequência",
    data: "2026-05-17",
    hora: "18:00",
    detalhes: "Frequência do Vôlei Feminino registrada."
  },
  {
    id: "3",
    usuario: "Enge",
    acao: "Criou evento",
    modulo: "Eventos",
    data: "2026-05-16",
    hora: "20:15",
    detalhes: "Evento MedChurras criado."
  },
  {
    id: "4",
    usuario: "Admin",
    acao: "Ativou modo manutenção",
    modulo: "Configurações",
    data: "2026-05-15",
    hora: "10:00",
    detalhes: "O site foi colocado em modo manutenção para atualização."
  },
  {
    id: "5",
    usuario: "Financeiro",
    acao: "Aprovou movimentação",
    modulo: "Financeiro",
    data: "2026-05-17",
    hora: "09:45",
    detalhes: "Entrada de R$ 59,90 aprovada (Venda de camisa)."
  }
];

export default function LogsPage({ user, onBack }: LogsPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [moduleFilter, setModuleFilter] = useState("Todos");
  const [selectedLog, setSelectedLog] = useState<GoatLog | null>(null);

  if (!isAdm(user.roles)) {
    return (
      <div className="pt-32 px-8 text-center max-w-2xl mx-auto h-screen flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center text-red-500 mb-8 border border-red-500/20">
           <AlertTriangle size={40} />
        </div>
        <h2 className="text-3xl font-black text-white uppercase italic mb-4">Acesso Restrito</h2>
        <p className="text-white/40 font-bold uppercase tracking-widest text-xs leading-relaxed">
          Esta área é reservada exclusivamente para administradores master do sistema GOAT.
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

  const modules = ["Todos", "Usuários", "Frequência", "Eventos", "Loja", "Financeiro", "Configurações"];

  const filteredLogs = useMemo(() => {
    return MOCK_LOGS.filter(log => {
      const matchesSearch = log.usuario.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           log.acao.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesModule = moduleFilter === "Todos" || log.modulo === moduleFilter;
      return matchesSearch && matchesModule;
    }).sort((a, b) => {
        const dateA = new Date(`${a.data}T${a.hora}`).getTime();
        const dateB = new Date(`${b.data}T${b.hora}`).getTime();
        return dateB - dateA;
    });
  }, [searchTerm, moduleFilter]);

  return (
    <div className="pb-32 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-accent text-[10px] font-black uppercase tracking-widest mb-4 hover:gap-3 transition-all"
        >
          <ArrowLeft size={14} /> Dashboard
        </button>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl font-black text-white leading-tight uppercase"
            >
              Auditoria <span className="text-accent italic">& Logs</span>
            </motion.h2>
            <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Histórico completo de ações no sistema.</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4">
             <Terminal size={18} className="text-accent" />
             <div>
                <p className="text-[8px] font-black uppercase text-white/20 tracking-widest">Total de Eventos</p>
                <p className="text-lg font-black text-white leading-none">{MOCK_LOGS.length}</p>
             </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar por usuário ou ação..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/20 transition-all text-sm"
          />
        </div>
        <select 
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          {modules.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <div className="relative">
          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="date"
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 outline-none text-white/60 font-bold text-xs"
          />
        </div>
      </div>

      {/* Logs Table/List */}
      <div className="bg-secondary/40 border border-white/5 rounded-[2.5rem] overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 bg-white/5 text-[9px] font-black uppercase tracking-widest text-white/20">
          <div className="col-span-2">Data / Hora</div>
          <div className="col-span-2">Usuário</div>
          <div className="col-span-3">Módulo</div>
          <div className="col-span-4">Ação</div>
          <div className="col-span-1 text-right"></div>
        </div>

        <section className="divide-y divide-white/5">
          <AnimatePresence>
            {filteredLogs.map((log) => (
              <motion.div 
                key={log.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setSelectedLog(log)}
                className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 px-8 py-6 hover:bg-white/5 transition-all cursor-pointer group"
              >
                <div className="col-span-2 flex flex-col">
                   <p className="text-[10px] font-black text-white/80 uppercase">{log.data}</p>
                   <p className="text-[8px] font-bold text-accent/60 uppercase">{log.hora}</p>
                </div>

                <div className="col-span-2 flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                      <UserIcon size={14} />
                   </div>
                   <p className="text-xs font-black text-white/80 uppercase">{log.usuario}</p>
                </div>

                <div className="col-span-3">
                   <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[8px] font-black uppercase text-white/40 group-hover:text-accent group-hover:border-accent/20 transition-all">
                      {log.modulo}
                   </span>
                </div>

                <div className="col-span-4">
                   <p className="text-sm font-bold text-white uppercase group-hover:translate-x-1 transition-all">{log.acao}</p>
                </div>

                <div className="col-span-1 flex justify-end">
                   <ChevronRight size={16} className="text-white/10 group-hover:text-accent transition-all" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredLogs.length === 0 && (
            <div className="py-20 text-center">
               <History size={48} className="mx-auto text-white/5 mb-4" />
               <p className="text-[10px] font-black uppercase text-white/20 tracking-widest">Nenhum registro encontrado</p>
            </div>
          )}
        </section>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedLog && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedLog(null)} className="absolute inset-0 bg-primary/95 backdrop-blur-xl" />
             <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 30 }}
               className="relative w-full max-w-xl bg-secondary border border-white/10 rounded-[3rem] p-10 shadow-2xl flex flex-col"
             >
                <div className="flex items-center justify-between mb-10">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                         <Info size={24} />
                      </div>
                      <div>
                         <h3 className="text-2xl font-black text-white uppercase tracking-tight">Detalhes do <span className="text-accent italic">Log</span></h3>
                         <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em]">ID: #{selectedLog.id}</p>
                      </div>
                   </div>
                   <button onClick={() => setSelectedLog(null)} className="p-2 bg-white/5 rounded-full text-white/20 hover:text-white transition-all">
                      <XCircleIcon size={20} />
                   </button>
                </div>

                <div className="space-y-8">
                   <div className="grid grid-cols-2 gap-8">
                      <div>
                         <label className="text-[9px] font-black uppercase text-white/20 mb-2 block tracking-widest">Usuário</label>
                         <p className="text-sm font-black text-white uppercase">{selectedLog.usuario}</p>
                      </div>
                      <div>
                         <label className="text-[9px] font-black uppercase text-white/20 mb-2 block tracking-widest">Módulo</label>
                         <p className="text-sm font-black text-accent uppercase">{selectedLog.modulo}</p>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/5">
                      <div>
                         <label className="text-[9px] font-black uppercase text-white/20 mb-2 block tracking-widest">Data</label>
                         <div className="flex items-center gap-2 text-white/80 font-bold">
                            <Calendar size={14} className="text-white/20" />
                            {selectedLog.data}
                         </div>
                      </div>
                      <div>
                         <label className="text-[9px] font-black uppercase text-white/20 mb-2 block tracking-widest">Hora</label>
                         <div className="flex items-center gap-2 text-white/80 font-bold">
                            <Clock size={14} className="text-white/20" />
                            {selectedLog.hora}
                         </div>
                      </div>
                   </div>

                   <div className="pt-6 border-t border-white/5">
                      <label className="text-[9px] font-black uppercase text-white/20 mb-2 block tracking-widest">Ação Realizada</label>
                      <p className="text-lg font-black text-white uppercase leading-tight italic">"{selectedLog.acao}"</p>
                   </div>

                   <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                      <label className="text-[9px] font-black uppercase text-white/40 mb-3 block tracking-widest">Dados Adicionais</label>
                      <p className="text-xs font-medium text-white/60 leading-relaxed italic">
                        {selectedLog.detalhes}
                      </p>
                   </div>
                </div>

                <p className="mt-12 text-[7px] font-bold text-white/10 uppercase tracking-[0.4em] text-center italic">Este registro foi selado e não pode ser alterado · BrutaMed GOAT Auditor</p>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <p className="mt-16 text-[7px] font-bold text-white/10 uppercase tracking-[0.4em] text-center italic">Kernel Guardian Auditor · v1.4.2 · BrutaMed 2026</p>
    </div>
  );
}

function XCircleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  );
}
