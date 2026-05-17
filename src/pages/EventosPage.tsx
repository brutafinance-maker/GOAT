import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Plus, 
  Edit2, 
  Trash2, 
  Copy, 
  Heart, 
  ArrowLeft,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Share2
} from "lucide-react";
import { User, GoatEvent } from "../types";
import { isAdm } from "../constants";
import { ImageUpload } from "../components/ui";

interface EventosPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_EVENTS: GoatEvent[] = [
  {
    id: "medchurras",
    nome: "MedChurras",
    descricao: "O maior evento de integração da BrutaMed. Open bar e open food em um ambiente premium.",
    data: "2026-06-15",
    horario: "18:00",
    local: "Espaço Bruta Lounge",
    status: "ativo",
    vagas: 120,
    interessados: 48
  },
  {
    id: "interclasse",
    nome: "Interclasse BrutaMed",
    descricao: "Competição poliesportiva entre as turmas de medicina. Quem levará a taça este ano?",
    data: "2026-07-10",
    horario: "08:00",
    local: "Ginásio Poliesportivo Central",
    status: "ativo",
    vagas: 200,
    interessados: 92
  },
  {
    id: "treino-aberto",
    nome: "Treino Aberto",
    descricao: "Venha conhecer nossas modalidades e fazer um treino experimental com a gente.",
    data: "2026-05-30",
    horario: "19:00",
    local: "Quadra Poliesportiva UEPA",
    status: "rascunho",
    vagas: 60,
    interessados: 15
  }
];

export default function EventosPage({ user, onBack }: EventosPageProps) {
  const [events, setEvents] = useState<GoatEvent[]>(MOCK_EVENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<GoatEvent | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<GoatEvent>>({
    nome: "",
    descricao: "",
    data: "",
    horario: "",
    local: "",
    status: "ativo",
    vagas: 0
  });

  const filteredEvents = useMemo(() => {
    return events.filter(ev => {
      const matchesSearch = ev.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           ev.descricao.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "Todos" || ev.status === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [events, searchTerm, statusFilter]);

  const handleInterest = (id: string) => {
    // FUTURE: updateDoc(doc(db, "eventos", id), { interessados: increment(1) })
    // setDoc(doc(db, "eventos", id, "interessados", user.id), { ... })
    setEvents(prev => prev.map(ev => 
      ev.id === id ? { ...ev, interessados: ev.interessados + 1 } : ev
    ));
    alert("Interesse registrado! Você será notificado sobre novidades.");
  };

  const copyPromotion = (ev: GoatEvent) => {
    const text = `🔥 *${ev.nome}* 🔥\n\n📅 Data: ${ev.data}\n⌚ Horário: ${ev.horario}\n📍 Local: ${ev.local}\n\n${ev.descricao}\n\n_Bora com a BrutaMed!_ 🐐`;
    navigator.clipboard.writeText(text);
    alert("Texto de divulgação copiado!");
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Tem certeza que deseja excluir este evento?")) {
      setEvents(prev => prev.filter(ev => ev.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setEvents(prev => prev.map(ev => {
      if (ev.id === id) {
        const nextStatus = ev.status === "ativo" ? "rascunho" : "ativo";
        return { ...ev, status: nextStatus as any };
      }
      return ev;
    }));
  };

  const openModal = (ev?: GoatEvent) => {
    if (ev) {
      setEditingEvent(ev);
      setFormData(ev);
    } else {
      setEditingEvent(null);
      setFormData({
        nome: "",
        descricao: "",
        data: "",
        horario: "",
        local: "",
        status: "ativo",
        vagas: 0
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEvent) {
      setEvents(prev => prev.map(ev => ev.id === editingEvent.id ? { ...ev, ...formData } as GoatEvent : ev));
    } else {
      const newEvent = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        interessados: 0
      } as GoatEvent;
      setEvents(prev => [...prev, newEvent]);
    }
    setIsModalOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ativo": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "rascunho": return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      case "encerrado": return "bg-red-500/10 text-red-400 border-red-500/20";
      default: return "";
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
            Nossos <span className="text-accent italic">Eventos</span>
          </motion.h2>
        </div>
        
        {isAdm(user.roles) && (
          <button 
            onClick={() => openModal()}
            className="bg-accent text-primary px-8 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
          >
            <Plus size={18} /> Novo Evento
          </button>
        )}
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar eventos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/20 transition-all text-sm"
          />
        </div>
        <div className="flex gap-2">
          {["Todos", "Ativo", "Rascunho", "Encerrado"].map(f => (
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

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <AnimatePresence>
          {filteredEvents.map((ev, idx) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-6 md:p-8 flex flex-col group relative overflow-hidden"
            >
              {/* Badge Status */}
              <div className={`absolute top-6 right-6 px-3 py-1 rounded-full text-[8px] font-black uppercase border ${getStatusBadge(ev.status)}`}>
                {ev.status}
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-accent">
                   <Calendar size={24} />
                </div>
                <div>
                   <h3 className="text-xl font-black text-white group-hover:text-accent transition-colors">{ev.nome}</h3>
                   <p className="text-[8px] font-black uppercase text-muted tracking-widest">{ev.id}</p>
                </div>
              </div>

              <p className="text-xs text-muted font-medium mb-8 leading-relaxed italic line-clamp-3">
                {ev.descricao}
              </p>

              <div className="space-y-4 mb-8">
                 <div className="flex items-center gap-3 text-white/60">
                    <Calendar size={14} className="text-accent" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{ev.data}</span>
                 </div>
                 <div className="flex items-center gap-3 text-white/60">
                    <Clock size={14} className="text-accent" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{ev.horario}</span>
                 </div>
                 <div className="flex items-center gap-3 text-white/60">
                    <MapPin size={14} className="text-accent" />
                    <span className="text-[10px] font-black uppercase tracking-widest truncate">{ev.local}</span>
                 </div>
              </div>

              <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-6">
                 <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                       <span className="text-[7px] font-black uppercase text-white/20">Vagas</span>
                       <span className="text-sm font-black text-white">{ev.vagas}</span>
                    </div>
                    <div className="flex flex-col text-right">
                       <span className="text-[7px] font-black uppercase text-white/20">Interessados</span>
                       <span className="text-sm font-black text-accent">{ev.interessados}</span>
                    </div>
                 </div>

                 <div className="flex gap-2">
                    {isAdm(user.roles) ? (
                      <>
                        <button onClick={() => openModal(ev)} className="flex-1 bg-white/5 p-4 rounded-xl flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all">
                           <Edit2 size={16} />
                        </button>
                        <button onClick={() => toggleStatus(ev.id)} className="flex-1 bg-white/5 p-4 rounded-xl flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-accent transition-all">
                           <Share2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(ev.id)} className="flex-1 bg-white/5 p-4 rounded-xl flex items-center justify-center text-white/40 hover:bg-red-500/10 hover:text-red-500 transition-all">
                           <Trash2 size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => handleInterest(ev.id)}
                          className="flex-[2] bg-accent text-primary p-4 rounded-xl flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px]"
                        >
                           <Heart size={16} /> Tenho Interesse
                        </button>
                        {user.roles.diretor && (
                          <button 
                            onClick={() => copyPromotion(ev)}
                            className="flex-1 bg-white/5 p-4 rounded-xl flex items-center justify-center text-white/40 hover:bg-white/10 transition-all"
                          >
                             <Copy size={16} />
                          </button>
                        )}
                      </>
                    )}
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Admin Modal */}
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
              <h3 className="text-2xl font-black mb-1 uppercase italic">{editingEvent ? "Editar" : "Criar"} Evento</h3>
              <p className="text-muted text-xs mb-8 font-bold">As alterações serão aplicadas instantaneamente no ecossistema GOAT.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Nome do Evento</label>
                  <input 
                    type="text"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                  />
                </div>

                <ImageUpload 
                  label="Banner do Evento"
                  onImageSelect={(file) => console.log('Banner selecionado:', file)}
                  className="mb-2"
                />

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Descrição</label>
                  <textarea 
                    rows={3}
                    required
                    value={formData.descricao}
                    onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Data</label>
                    <input 
                      type="date"
                      required
                      value={formData.data}
                      onChange={(e) => setFormData({...formData, data: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Horário</label>
                    <input 
                      type="time"
                      required
                      value={formData.horario}
                      onChange={(e) => setFormData({...formData, horario: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Local</label>
                    <input 
                      type="text"
                      required
                      value={formData.local}
                      onChange={(e) => setFormData({...formData, local: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Vagas</label>
                    <input 
                      type="number"
                      required
                      value={formData.vagas}
                      onChange={(e) => setFormData({...formData, vagas: parseInt(e.target.value)})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Status Inicial</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                  >
                    <option value="ativo">Ativo</option>
                    <option value="rascunho">Rascunho</option>
                    <option value="encerrado">Encerrado</option>
                  </select>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <button 
                    type="submit"
                    className="w-full py-5 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all"
                  >
                    {editingEvent ? "Salvar Alterações" : "Criar Evento"}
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
