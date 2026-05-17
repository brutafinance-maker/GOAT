import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  UserPlus, 
  Search, 
  Filter, 
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight,
  MoreVertical,
  Plus,
  Shield,
  Trophy,
  AlertCircle,
  User as UserIcon,
  Trash2,
  Edit2
} from "lucide-react";
import { User, GoatSolicitacao } from "../types";
import { isAdm } from "../constants";
import { 
  getSolicitacoes, 
  updateSolicitacaoStatus, 
  deleteSolicitacao,
  createSolicitacao
} from "../services/solicitacaoService";
import { approveUserModality } from "../services/userService";

interface SolicitacoesPageProps {
  user: User;
  onBack: () => void;
}

export default function SolicitacoesPage({ user, onBack }: SolicitacoesPageProps) {
  const [solicitations, setSolicitations] = useState<GoatSolicitacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalityFilter, setModalityFilter] = useState("Todas");
  const [categoryFilter, setCategoryFilter] = useState("Todas");
  const [statusFilter, setStatusFilter] = useState("Todos");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<GoatSolicitacao>>({
    modalidadeId: "futsal",
    modalidadeNome: "Futsal",
    categoria: "masculino",
  });

  useEffect(() => {
    fetchSolicitations();
  }, []);

  const fetchSolicitations = async () => {
    setLoading(true);
    const data = await getSolicitacoes();
    setSolicitations(data);
    setLoading(false);
  };

  const modalities = [
    { id: "futsal", nome: "Futsal" },
    { id: "volei", nome: "Vôlei" },
    { id: "handebol", nome: "Handebol" },
    { id: "basquete", nome: "Basquete" },
    { id: "natacao", nome: "Natação" }
  ];

  const filteredSolicitations = useMemo(() => {
    return solicitations.filter(s => {
      const matchesSearch = s.usuarioNome.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           s.modalidadeNome.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesModality = modalityFilter === "Todas" || s.modalidadeId === modalityFilter;
      const matchesCategory = categoryFilter === "Todas" || s.categoria === categoryFilter.toLowerCase();
      const matchesStatus = statusFilter === "Todos" || s.status === statusFilter.toLowerCase();
      
      // Diretor logic: only see what they direct
      if (user.roles.diretor && !isAdm(user.roles)) {
        const isDirectorOfThis = user.diretoriasModalidades?.some(d => d.modalidadeId === s.modalidadeId && d.categoria === s.categoria);
        if (!isDirectorOfThis) return false;
      }

      return matchesSearch && matchesModality && matchesCategory && matchesStatus;
    });
  }, [solicitations, searchTerm, modalityFilter, categoryFilter, statusFilter, user]);

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const mod = modalities.find(m => m.id === formData.modalidadeId);
      await createSolicitacao({
        usuarioId: user.id,
        usuarioNome: user.nome,
        modalidadeId: formData.modalidadeId!,
        modalidadeNome: mod?.nome || "Modalidade",
        categoria: formData.categoria as any,
        status: "pendente"
      });
      fetchSolicitations();
      setIsModalOpen(false);
    } catch (err) {
      alert("Falha ao criar solicitação.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (sol: GoatSolicitacao, status: "aprovado" | "recusado") => {
    setLoading(true);
    try {
      await updateSolicitacaoStatus(sol.id, status);
      
      if (status === "aprovado") {
        await approveUserModality(sol.usuarioId, {
          modalidadeId: sol.modalidadeId,
          nome: sol.modalidadeNome,
          categoria: sol.categoria
        });
      }
      
      fetchSolicitations();
    } catch (err) {
      alert("Erro ao atualizar status.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRequest = async (id: string) => {
    if (confirm("Deseja excluir esta solicitação?")) {
      setLoading(true);
      try {
        await deleteSolicitacao(id);
        fetchSolicitations();
      } catch (err) {
        alert("Erro ao excluir.");
      } finally {
        setLoading(false);
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aprovado": return "border-emerald-500/20 text-emerald-400 bg-emerald-500/5";
      case "recusado": return "border-red-500/20 text-red-400 bg-red-500/5";
      default: return "border-yellow-500/20 text-yellow-400 bg-yellow-500/5";
    }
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
            Soli<span className="text-accent italic">citações</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Gerencie entradas e vínculos de atletas.</p>
        </div>
        
        {user.roles.atleta && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-accent text-primary px-8 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
          >
            <Plus size={18} /> Nova Solicitação
          </button>
        )}
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="md:col-span-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/20 transition-all text-sm"
          />
        </div>
        <select 
          value={modalityFilter}
          onChange={(e) => setModalityFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          <option value="Todas">Modalidade: Todas</option>
          {modalities.map(m => <option key={m.id} value={m.id}>{m.nome}</option>)}
        </select>
        <select 
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          <option value="Todas">Categoria: Todas</option>
          <option value="Masculino">Masculino</option>
          <option value="Feminino">Feminino</option>
        </select>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          <option value="Todos">Status: Todos</option>
          <option value="Pendente">Pendente</option>
          <option value="Aprovado">Aprovado</option>
          <option value="Recusado">Recusado</option>
        </select>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredSolicitations.map((sol) => (
            <motion.div
              layout
              key={sol.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center gap-8 group hover:border-accent/20 transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 shrink-0 flex items-center justify-center text-white/20 group-hover:bg-accent/10 group-hover:text-accent transition-all">
                <UserIcon size={24} />
              </div>

              <div className="flex-grow space-y-1">
                 <h4 className="text-xl font-black text-white uppercase tracking-tight leading-tight">{sol.usuarioNome}</h4>
                 <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-[10px] font-black text-accent uppercase tracking-widest">{sol.modalidadeNome}</span>
                    <span className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest italic">{sol.categoria}</span>
                    <span className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="text-[8px] font-bold text-white/20 uppercase">{sol.data}</span>
                 </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-4">
                 <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase border ${getStatusColor(sol.status)} shadow-sm transition-all`}>
                    {sol.status}
                 </span>

                 {(sol.status === 'pendente' && (isAdm(user.roles) || user.roles.diretor)) && (
                   <div className="flex gap-2">
                      <button 
                        onClick={() => updateStatus(sol, 'aprovado')}
                        className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl hover:bg-emerald-500 hover:text-primary transition-all border border-emerald-500/20"
                        title="Aprovar"
                      >
                         <CheckCircle2 size={18} />
                      </button>
                      <button 
                        onClick={() => updateStatus(sol, 'recusado')}
                        className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-primary transition-all border border-red-500/20"
                        title="Reprovar"
                      >
                         <XCircle size={18} />
                      </button>
                   </div>
                 )}

                 {isAdm(user.roles) && (
                    <div className="flex gap-2">
                       <button className="p-2 text-white/10 hover:text-white transition-all">
                          <Edit2 size={14} />
                       </button>
                       <button onClick={() => handleDeleteRequest(sol.id)} className="p-2 text-white/10 hover:text-red-400 transition-all">
                          <Trash2 size={14} />
                       </button>
                    </div>
                 )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredSolicitations.length === 0 && (
           <div className="col-span-full py-24 text-center bg-white/5 border border-dashed border-white/10 rounded-[3rem]">
              <AlertCircle size={48} className="mx-auto text-white/5 mb-6" />
              <p className="text-lg font-black text-white/20 uppercase tracking-widest italic">Nenhuma solicitação encontrada</p>
           </div>
        )}
      </div>

      {/* Modal Nova Solicitação */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-primary/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-secondary border border-white/10 rounded-[3.5rem] p-8 md:p-12 shadow-2xl"
            >
              <h3 className="text-3xl font-black mb-1 uppercase italic">Nova Solicitação</h3>
              <p className="text-muted text-xs mb-10 font-bold italic">Os diretores avaliarão seu pedido.</p>
              
              <form onSubmit={handleCreateRequest} className="space-y-8">
                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-3 block ml-1 tracking-widest">Modalidade</label>
                  <div className="grid grid-cols-2 gap-4">
                    {modalities.map(m => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setFormData({...formData, modalidadeId: m.id, modalidadeNome: m.nome})}
                        className={`p-5 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all text-center ${formData.modalidadeId === m.id ? 'bg-accent/10 border-accent text-accent shadow-[0_0_20px_rgba(var(--accent-rgb),0.1)]' : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'}`}
                      >
                         {m.nome}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-3 block ml-1 tracking-widest">Categoria</label>
                  <div className="grid grid-cols-2 gap-4">
                     <button
                        type="button"
                        onClick={() => setFormData({...formData, categoria: 'masculino' as any})}
                        className={`py-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${formData.categoria === 'masculino' ? 'bg-blue-500/10 border-blue-500 text-blue-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                     >
                       Masculino
                     </button>
                     <button
                        type="button"
                        onClick={() => setFormData({...formData, categoria: 'feminino' as any})}
                        className={`py-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${formData.categoria === 'feminino' ? 'bg-pink-500/10 border-pink-500 text-pink-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                     >
                       Feminino
                     </button>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <button type="submit" className="w-full py-6 rounded-3xl bg-accent text-primary font-black uppercase tracking-widest text-xs hover-glow transition-all">
                    Enviar Solicitação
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
