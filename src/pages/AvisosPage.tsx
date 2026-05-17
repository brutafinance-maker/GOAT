import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bell, 
  Search, 
  Filter, 
  Plus, 
  Edit2, 
  Trash2, 
  ArrowLeft,
  Pin,
  AlertOctagon,
  Info,
  CheckCircle2,
  X,
  User as UserIcon,
  Calendar as CalendarIcon,
  MessageCircle,
  MoreVertical
} from "lucide-react";
import { User, GoatNotice } from "../types";
import { isAdm } from "../constants";

interface AvisosPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_NOTICES: GoatNotice[] = [
  {
    id: "1",
    titulo: "Treino aberto de futsal",
    mensagem: "Treino aberto nesta sexta-feira às 19h no Ginásio A. Todos os interessados devem comparecer com roupas esportivas.",
    publico: "Futsal Masculino",
    prioridade: "alta",
    fixado: true,
    autor: "Diretoria de Esportes",
    data: "2026-05-20"
  },
  {
    id: "2",
    titulo: "MedChurras em breve",
    mensagem: "As inscrições para o maior churrasco de medicina da UEPA serão abertas na próxima segunda-feira via portal da loja.",
    publico: "Todos",
    prioridade: "media",
    fixado: false,
    autor: "Diretoria de Eventos",
    data: "2026-05-22"
  },
  {
    id: "3",
    titulo: "Aviso Financeiro",
    mensagem: "A mensalidade da atlética foi atualizada. Verifique no portal do aluno os novos valores e prazos.",
    publico: "Todos",
    prioridade: "baixa",
    fixado: false,
    autor: "Diretoria Financeira",
    data: "2026-05-18"
  }
];

export default function AvisosPage({ user, onBack }: AvisosPageProps) {
  const [notices, setNotices] = useState<GoatNotice[]>(MOCK_NOTICES);
  const [searchTerm, setSearchTerm] = useState("");
  const [publicFilter, setPublicFilter] = useState("Todos");
  const [priorityFilter, setPriorityFilter] = useState("Todas");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<GoatNotice | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<GoatNotice>>({
    titulo: "",
    mensagem: "",
    publico: "Todos",
    prioridade: "media",
    fixado: false
  });

  const filteredNotices = useMemo(() => {
    return notices
      .filter(n => {
        const matchesSearch = n.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             n.mensagem.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPublic = publicFilter === "Todos" || n.publico === publicFilter;
        const matchesPriority = priorityFilter === "Todas" || n.prioridade === priorityFilter.toLowerCase();
        return matchesSearch && matchesPublic && matchesPriority;
      })
      .sort((a, b) => {
        if (a.fixado && !b.fixado) return -1;
        if (!a.fixado && b.fixado) return 1;
        return new Date(b.data).getTime() - new Date(a.data).getTime();
      });
  }, [notices, searchTerm, publicFilter, priorityFilter]);

  const publics = useMemo(() => {
    const basePublics = ["Todos", "Diretoria"];
    if (isAdm(user.roles)) {
      return [...basePublics, "Futsal Masculino", "Futsal Feminino", "Vôlei Masculino", "Vôlei Feminino", "Handebol", "Basquete", "Natação"];
    }
    if (user.roles.diretor && user.diretoriasModalidades) {
      const directorPublics = user.diretoriasModalidades.map(d => `${d.modalidadeId.charAt(0).toUpperCase() + d.modalidadeId.slice(1)} ${d.categoria.charAt(0).toUpperCase() + d.categoria.slice(1)}`);
      return [...basePublics, ...directorPublics];
    }
    return basePublics;
  }, [user]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNotice) {
      setNotices(prev => prev.map(n => n.id === editingNotice.id ? { ...n, ...formData } as GoatNotice : n));
    } else {
      const newNotice = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        autor: user.nome,
        autorId: user.id, // Store author ID for permission check
        data: new Date().toISOString().split('T')[0]
      } as GoatNotice;
      setNotices(prev => [...prev, newNotice]);
    }
    setIsModalOpen(false);
  };

  const deleteNotice = (id: string) => {
    if (window.confirm("Deseja realmente excluir este aviso?")) {
      setNotices(prev => prev.filter(n => n.id !== id));
    }
  };

  const togglePin = (id: string) => {
    setNotices(prev => prev.map(n => n.id === id ? { ...n, fixado: !n.fixado } : n));
  };

  const openModal = (n?: GoatNotice) => {
    if (n) {
      setEditingNotice(n);
      setFormData(n);
    } else {
      setEditingNotice(null);
      setFormData({
        titulo: "",
        mensagem: "",
        publico: publics[0],
        prioridade: "media",
        fixado: false
      });
    }
    setIsModalOpen(true);
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case "alta": return "text-red-400 bg-red-400/10 border-red-500/20";
      case "media": return "text-yellow-400 bg-yellow-400/10 border-yellow-500/20";
      case "baixa": return "text-emerald-400 bg-emerald-400/10 border-emerald-500/20";
      default: return "text-white/40 bg-white/5 border-white/10";
    }
  };

  const canManageNotice = (notice: GoatNotice) => {
    if (isAdm(user.roles)) return true;
    if (user.roles.diretor && notice.autorId === user.id) return true;
    return false;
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
            Avisos <span className="text-accent italic">Oficiais</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Informação é poder dentro da BrutaMed.</p>
        </div>
        
        {(isAdm(user.roles) || user.roles.diretor) && (
          <button 
            onClick={() => openModal()}
            className="bg-accent text-primary px-8 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
          >
            <Plus size={18} /> Novo Comunicado
          </button>
        )}
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Pesquisar boletins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/20 transition-all text-sm"
          />
        </div>
        <select 
          value={publicFilter}
          onChange={(e) => setPublicFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          {publics.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select 
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
        >
          <option value="Todas">Prioridade: Todas</option>
          <option value="Alta">Alta</option>
          <option value="Media">Média</option>
          <option value="Baixa">Baixa</option>
        </select>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredNotices.map((notice, idx) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-secondary/40 backdrop-blur-sm border rounded-[2.5rem] p-8 flex flex-col group relative overflow-hidden transition-all h-full ${notice.prioridade === "alta" ? "border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.05)]" : "border-white/5"}`}
            >
              <div className="flex items-center justify-between mb-8">
                 <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase border ${getPriorityColor(notice.prioridade)}`}>
                   {notice.prioridade}
                 </div>
                 {notice.fixado && (
                   <div className="flex items-center gap-1.5 text-accent text-[8px] font-black uppercase tracking-widest animate-pulse">
                      <Pin size={10} /> Fixado
                   </div>
                 )}
              </div>

              <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tight group-hover:text-accent transition-colors leading-tight">
                {notice.titulo}
              </h3>
              
              <p className="text-xs text-muted font-medium mb-10 leading-relaxed italic line-clamp-4">
                {notice.mensagem}
              </p>

              <div className="mt-auto space-y-4">
                 <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                          <UserIcon size={14} />
                       </div>
                       <div>
                          <p className="text-[10px] font-black text-white/80 uppercase">{notice.autor}</p>
                          <p className="text-[7px] font-bold text-white/20 uppercase tracking-[0.2em]">{notice.data}</p>
                       </div>
                    </div>
                    <div className={`px-2 py-0.5 rounded-lg bg-white/5 text-[7px] font-black uppercase tracking-widest text-white/40 border border-white/5`}>
                      {notice.publico}
                    </div>
                 </div>

                 {canManageNotice(notice) && (
                   <div className="flex gap-2">
                      <button onClick={() => openModal(notice)} className="flex-1 bg-white/5 py-3 rounded-xl flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all">
                         <Edit2 size={14} />
                      </button>
                      {isAdm(user.roles) && (
                        <button 
                          onClick={() => togglePin(notice.id)} 
                          className={`flex-1 py-3 rounded-xl flex items-center justify-center transition-all ${notice.fixado ? "bg-accent/10 text-accent" : "bg-white/5 text-white/40 hover:text-white"}`}
                        >
                           <Pin size={14} />
                        </button>
                      )}
                      <button onClick={() => deleteNotice(notice.id)} className="flex-1 bg-white/5 py-3 rounded-xl flex items-center justify-center text-white/40 hover:bg-red-500/10 hover:text-red-500 transition-all">
                         <Trash2 size={14} />
                      </button>
                   </div>
                 )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-primary/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-secondary border border-white/10 rounded-[3rem] p-8 md:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-2xl font-black mb-1 uppercase italic">{editingNotice ? "Editar" : "Novo"} Comunicado</h3>
              <p className="text-muted text-xs mb-8 font-bold">Os comunicados são transmitidos para toda a rede BrutaMed.</p>
              
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Título do Aviso</label>
                  <input type="text" required value={formData.titulo} onChange={e => setFormData({...formData, titulo: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Mensagem</label>
                  <textarea rows={4} required value={formData.mensagem} onChange={e => setFormData({...formData, mensagem: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold resize-none font-medium italic" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Público-Alvo</label>
                      <select value={formData.publico} onChange={e => setFormData({...formData, publico: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold text-xs">
                        {publics.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                   </div>
                   <div>
                      <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Prioridade</label>
                      <select value={formData.prioridade} onChange={e => setFormData({...formData, prioridade: e.target.value as any})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold text-xs">
                        <option value="baixa">Baixa</option>
                        <option value="media">Média</option>
                        <option value="alta">Alta</option>
                      </select>
                   </div>
                </div>

                {isAdm(user.roles) && (
                   <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                      <input 
                        type="checkbox" 
                        id="fixado"
                        checked={formData.fixado}
                        onChange={e => setFormData({...formData, fixado: e.target.checked})}
                        className="w-5 h-5 rounded border-white/20 bg-primary accent-accent"
                      />
                      <label htmlFor="fixado" className="text-[10px] font-black uppercase text-white/60 select-none cursor-pointer">Fixar comunicado no topo</label>
                   </div>
                )}

                <div className="pt-4 flex flex-col gap-3">
                  <button type="submit" className="w-full py-5 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all">
                    {editingNotice ? "Salvar Alterações" : "Publicar Boletim"}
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
