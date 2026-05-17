import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Edit2, 
  Trash2, 
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  UserPlus,
  MessageSquare,
  X,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { User, GoatDirectorate } from "../types";
import { isAdm } from "../constants";

interface DiretoriaPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_DIRECTORATES: GoatDirectorate[] = [
  {
    id: "esportes",
    nome: "Diretoria de Esportes",
    descricao: "Responsável pelas modalidades, treinos e frequência dos atletas.",
    status: "ativa",
    responsaveis: ["João Silva", "Maria Souza"],
    membros: 6
  },
  {
    id: "eventos",
    nome: "Diretoria de Eventos",
    descricao: "Responsável pela criação e organização dos eventos da atlética.",
    status: "ativa",
    responsaveis: ["Ana Lima"],
    membros: 4
  },
  {
    id: "financeiro",
    nome: "Diretoria Financeira",
    descricao: "Responsável pelo controle financeiro, aprovações e relatórios.",
    status: "ativa",
    responsaveis: ["Enge"],
    membros: 3
  },
  {
    id: "marketing",
    nome: "Diretoria de Marketing",
    descricao: "Responsável pela comunicação, redes sociais e identidade visual.",
    status: "ativa",
    responsaveis: ["Lucas Mendes"],
    membros: 5
  }
];

export default function DiretoriaPage({ user, onBack }: DiretoriaPageProps) {
  const [directorates, setDirectorates] = useState<GoatDirectorate[]>(MOCK_DIRECTORATES);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todas");
  const [selectedDir, setSelectedDir] = useState<GoatDirectorate | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDir, setEditingDir] = useState<GoatDirectorate | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<GoatDirectorate>>({
    nome: "",
    descricao: "",
    status: "ativa",
    responsaveis: [],
    membros: 0
  });

  const filteredDirectorates = useMemo(() => {
    return directorates.filter(dir => {
      const matchesSearch = dir.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           dir.descricao.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "Todas" || dir.status === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [directorates, searchTerm, statusFilter]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDir) {
      setDirectorates(prev => prev.map(d => d.id === editingDir.id ? { ...d, ...formData } as GoatDirectorate : d));
    } else {
      const newDir = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        membros: formData.membros || 0,
        responsaveis: typeof formData.responsaveis === 'string' 
          ? (formData.responsaveis as string).split(',').map(s => s.trim()) 
          : formData.responsaveis
      } as GoatDirectorate;
      setDirectorates(prev => [...prev, newDir]);
    }
    setIsModalOpen(false);
  };

  const deleteDir = (id: string) => {
    if (window.confirm("Deseja realmente excluir esta diretoria?")) {
      setDirectorates(prev => prev.filter(d => d.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setDirectorates(prev => prev.map(d => 
      d.id === id ? { ...d, status: d.status === "ativa" ? "inativa" : "ativa" } : d
    ));
  };

  const openAdminModal = (d?: GoatDirectorate) => {
    if (d) {
       setEditingDir(d);
       setFormData({ ...d, responsaveis: d.responsaveis });
    } else {
       setEditingDir(null);
       setFormData({
         nome: "",
         descricao: "",
         status: "ativa",
         responsaveis: [],
         membros: 0
       });
    }
    setIsModalOpen(true);
  };

  // Check if current user is a director of specifically this selected directorate
  const isUserResponsible = (dir: GoatDirectorate) => {
    return dir.responsaveis.includes(user.nome);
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
            Nossas <span className="text-accent italic">Diretorias</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">A força da BrutaMed vem da organização.</p>
        </div>
        
        {isAdm(user.roles) && (
          <button 
            onClick={() => openAdminModal()}
            className="bg-accent text-primary px-8 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
          >
            <Plus size={18} /> Nova Diretoria
          </button>
        )}
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar diretorias..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/20 transition-all text-sm"
          />
        </div>
        <div className="flex gap-2">
          {["Todas", "Ativa", "Inativa"].map(f => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`flex-1 py-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${statusFilter === f ? "bg-accent/10 border-accent text-accent" : "bg-white/5 border-white/5 text-white/40 hover:text-white"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <AnimatePresence>
          {filteredDirectorates.map((dir, idx) => (
            <motion.div
              key={dir.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[3rem] p-8 flex flex-col group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-8">
                 <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                    <ShieldCheck size={28} />
                 </div>
                 <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase border ${dir.status === "ativa" ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" : "border-red-500/20 text-red-400 bg-red-500/5"}`}>
                   {dir.status}
                 </span>
              </div>

              <h3 className="text-2xl font-black text-white mb-3 uppercase tracking-tight group-hover:text-accent transition-colors">{dir.nome}</h3>
              <p className="text-xs text-muted font-medium mb-8 leading-relaxed italic line-clamp-2">
                {dir.descricao}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {dir.responsaveis.map(resp => (
                  <span key={resp} className="px-3 py-1.5 bg-white/5 rounded-lg text-[9px] font-black uppercase text-white/60 tracking-widest border border-white/5">
                    {resp}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                 <div className="flex flex-col">
                    <span className="text-[7px] font-black uppercase text-white/20 tracking-[0.2em]">Equipe</span>
                    <span className="text-lg font-black text-white">{dir.membros} Membros</span>
                 </div>
                 
                 <div className="flex gap-2">
                    {isAdm(user.roles) && (
                      <button 
                        onClick={() => openAdminModal(dir)}
                        className="p-3 bg-white/5 rounded-xl text-white/20 hover:text-white hover:bg-white/10 transition-all"
                      >
                         <Edit2 size={16} />
                      </button>
                    )}
                    <button 
                      onClick={() => setSelectedDir(dir)}
                      className="bg-accent text-primary px-6 py-3 rounded-xl flex items-center gap-2 font-black uppercase tracking-widest text-[10px] hover-glow transition-all"
                    >
                      Detalhes <ChevronRight size={14} />
                    </button>
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedDir && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDir(null)}
              className="absolute inset-0 bg-primary/95 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-4xl bg-secondary border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedDir(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/5 rounded-full text-white/40 hover:text-white transition-all"
              >
                <X size={20} />
              </button>

              {/* Sidebar Info */}
              <div className="w-full md:w-80 bg-white/5 p-8 flex flex-col border-b md:border-b-0 md:border-r border-white/10 scrollbar-hide overflow-y-auto">
                 <div className="flex flex-col items-center text-center mb-10 pt-4">
                    <div className="w-20 h-20 rounded-[2rem] bg-accent/20 flex items-center justify-center text-accent mb-6 shadow-xl shadow-accent/10">
                      <ShieldCheck size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase leading-tight mb-2">{selectedDir.nome}</h3>
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase border ${selectedDir.status === "ativa" ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" : "border-red-500/20 text-red-500 bg-red-500/5"}`}>
                      {selectedDir.status}
                    </span>
                 </div>

                 <div className="space-y-6">
                    <div>
                       <p className="text-[10px] font-black uppercase text-white/20 mb-3 tracking-widest border-b border-white/5 pb-2">Responsáveis</p>
                       <div className="space-y-2">
                         {selectedDir.responsaveis.map(resp => (
                           <div key={resp} className="flex items-center gap-2 text-xs font-bold text-white/80">
                             <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                             {resp}
                           </div>
                         ))}
                       </div>
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase text-white/20 mb-3 tracking-widest border-b border-white/5 pb-2">Estatísticas</p>
                       <div className="grid grid-cols-1 gap-3">
                          <div className="bg-white/5 p-4 rounded-2xl text-center">
                             <p className="text-[8px] font-black uppercase text-white/20 mb-1">Total de Membros</p>
                             <p className="text-xl font-black text-white">{selectedDir.membros}</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="mt-10 space-y-3">
                    {isAdm(user.roles) ? (
                      <>
                        <button className="w-full py-4 rounded-xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all flex items-center justify-center gap-2 shadow-lg">
                          <UserPlus size={16} /> Gerenciar Membros
                        </button>
                        <button onClick={() => toggleStatus(selectedDir.id)} className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white/60 font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all">
                          {selectedDir.status === "ativa" ? "Inativar Diretoria" : "Ativar Diretoria"}
                        </button>
                      </>
                    ) : (isUserResponsible(selectedDir) || user.roles.diretor) ? (
                      <>
                        <button className="w-full py-4 rounded-xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all flex items-center justify-center gap-2">
                          <Users size={16} /> Ver Minha Equipe
                        </button>
                        <button className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white/60 font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                          <MessageSquare size={16} /> Enviar Aviso
                        </button>
                      </>
                    ) : (
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-start gap-3 opacity-60">
                         <AlertTriangle size={20} className="text-accent flex-shrink-0" />
                         <p className="text-[8px] font-bold text-white/40 uppercase leading-relaxed tracking-widest text-left">As ações avançadas estão restritas aos membros desta diretoria.</p>
                      </div>
                    )}
                 </div>
              </div>

              {/* Main Content Detail */}
              <div className="flex-grow p-8 md:p-12 overflow-y-auto bg-primary/20 scrollbar-hide">
                 <div className="mb-12">
                   <h4 className="text-[10px] font-black text-accent uppercase tracking-[0.3em] mb-4">Sobre a Unidade</h4>
                   <p className="text-sm md:text-base font-medium text-white/80 leading-relaxed italic">
                     "{selectedDir.descricao}"
                   </p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                       <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                         <div className="w-3 h-[1px] bg-white/20" /> Funções Principais
                       </h4>
                       <ul className="space-y-4">
                          {[
                            "Planejamento Estratégico",
                            "Relatórios de Performance",
                            "Coordenação de Pessoal",
                            "Alinhamento com a Presidência"
                          ].map((func, i) => (
                            <li key={i} className="flex items-center gap-3 text-xs font-bold text-white/60">
                               <CheckCircle2 size={14} className="text-emerald-500/50" />
                               {func}
                            </li>
                          ))}
                       </ul>
                    </div>

                    <div>
                       <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                         <div className="w-3 h-[1px] bg-white/20" /> Calendário Interno
                       </h4>
                       <div className="space-y-3">
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                             <p className="text-[8px] font-black text-accent uppercase mb-1">Reunião Mensal</p>
                             <p className="text-[10px] font-bold text-white/80 uppercase">Toda primeira Segunda-feira</p>
                          </div>
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                             <p className="text-[8px] font-black text-accent uppercase mb-1">Check-in Semanal</p>
                             <p className="text-[10px] font-bold text-white/80 uppercase">Quintas-feiras às 21h</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="mt-12 bg-white/5 rounded-3xl p-8 border border-white/5">
                    <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-6">Membros Exemplares</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                       {["Gabriel Lima", "Sofia Rocha", "M. Enge"].map(name => (
                          <div key={name} className="flex flex-col items-center gap-3">
                             <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-black text-[10px] text-accent">
                               {name.substring(0, 1)}
                             </div>
                             <p className="text-[8px] font-black uppercase text-white/40 tracking-widest">{name}</p>
                          </div>
                       ))}
                    </div>
                 </div>

                 <p className="mt-12 text-[7px] font-bold text-white/10 uppercase tracking-[0.4em] text-center">Protocolo de Confidencialidade Ativo · BrutaMed 2026</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Admin Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-primary/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-secondary border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-2xl font-black mb-1 uppercase italic">{editingDir ? "Editar" : "Nova"} Diretoria</h3>
              <p className="text-muted text-xs mb-8 font-bold">Crie novas unidades organizacionais para a Atlética.</p>
              
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Nome da Diretoria</label>
                  <input 
                    type="text"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                    placeholder="Ex: Diretoria de Marketing"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Descrição / Missão</label>
                  <textarea 
                    rows={3}
                    required
                    value={formData.descricao}
                    onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold resize-none"
                    placeholder="Qual o objetivo desta diretoria?"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Responsáveis (separados por vírgula)</label>
                  <input 
                    type="text"
                    required
                    value={Array.isArray(formData.responsaveis) ? formData.responsaveis.join(", ") : formData.responsaveis}
                    onChange={(e) => setFormData({...formData, responsaveis: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                    placeholder="Ex: João, Maria, Enge"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Membros</label>
                    <input 
                      type="number"
                      required
                      value={formData.membros}
                      onChange={(e) => setFormData({...formData, membros: parseInt(e.target.value)})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Status</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold uppercase text-xs"
                    >
                      <option value="ativa">Ativa</option>
                      <option value="inativa">Inativa</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <button 
                    type="submit"
                    className="w-full py-5 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all"
                  >
                    {editingDir ? "Salvar Alterações" : "Criar Diretoria"}
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="w-full py-2 text-[8px] font-black uppercase text-muted hover:text-white transition-colors"
                  >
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
