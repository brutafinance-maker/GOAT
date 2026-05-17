import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bell, 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Trash2, 
  Calendar, 
  ShoppingBag, 
  UserPlus, 
  ClipboardCheck, 
  Info,
  ChevronRight,
  Search,
  Filter,
  CheckCircle,
  Clock,
  DollarSign
} from "lucide-react";
import { User, GoatNotification } from "../types";

interface NotificacoesPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_NOTIFICATIONS: GoatNotification[] = [
  {
    id: "1",
    titulo: "Solicitação aprovada",
    mensagem: "Sua entrada no Futsal Masculino foi aprovada.",
    tipo: "solicitacao",
    lida: false,
    data: "2026-05-17"
  },
  {
    id: "2",
    titulo: "Novo evento",
    mensagem: "O MedChurras foi publicado.",
    tipo: "evento",
    lida: false,
    data: "2026-05-16"
  },
  {
    id: "3",
    titulo: "Pedido atualizado",
    mensagem: "Seu pedido Combo Bruta está em produção.",
    tipo: "pedido",
    lida: true,
    data: "2026-05-15"
  },
  {
    id: "4",
    titulo: "Frequência registrada",
    mensagem: "Sua presença no treino de ontem foi confirmada.",
    tipo: "frequencia",
    lida: false,
    data: "2026-05-17"
  },
  {
    id: "5",
    titulo: "Mensalidade pendente",
    mensagem: "Lembrete: sua mensalidade de Maio vence em 3 dias.",
    tipo: "financeiro",
    lida: true,
    data: "2026-05-14"
  }
];

export default function NotificacoesPage({ onBack }: NotificacoesPageProps) {
  const [notifications, setNotifications] = useState<GoatNotification[]>(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState<string>("Todas");

  const unreadCount = notifications.filter(n => !n.lida).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      if (filter === "Todas") return true;
      if (filter === "Não lidas") return !n.lida;
      if (filter === "Lidas") return n.lida;
      return n.tipo === filter.toLowerCase() || (filter === "Eventos" && n.tipo === "evento") || 
             (filter === "Pedidos" && n.tipo === "pedido") || (filter === "Solicitações" && n.tipo === "solicitacao") ||
             (filter === "Frequência" && n.tipo === "frequencia");
    }).sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
  }, [notifications, filter]);

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, lida: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, lida: true })));
    alert("Todas as notificações foram marcadas como lidas localmente.");
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (tipo: string) => {
    switch (tipo) {
      case "solicitacao": return <UserPlus size={16} />;
      case "evento": return <Calendar size={16} />;
      case "pedido": return <ShoppingBag size={16} />;
      case "frequencia": return <ClipboardCheck size={16} />;
      case "financeiro": return <DollarSign size={16} />;
      default: return <Bell size={16} />;
    }
  };

  const getTypeColor = (tipo: string) => {
    switch (tipo) {
      case "solicitacao": return "bg-blue-500/10 text-blue-400";
      case "evento": return "bg-purple-500/10 text-purple-400";
      case "pedido": return "bg-orange-500/10 text-orange-400";
      case "frequencia": return "bg-accent/10 text-accent";
      case "financeiro": return "bg-emerald-500/10 text-emerald-400";
      default: return "bg-white/5 text-white/40";
    }
  };

  const categories = ["Todas", "Não lidas", "Lidas", "Eventos", "Pedidos", "Solicitações", "Frequência"];

  return (
    <div className="pb-32 px-4 md:px-8 max-w-4xl mx-auto">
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
            Notifi<span className="text-accent italic">cações</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Central de alertas e comunicados GOAT.</p>
        </div>
        
        {unreadCount > 0 && (
          <button 
            onClick={markAllAsRead}
            className="text-accent text-[10px] font-black uppercase tracking-widest border-b border-accent/20 pb-1 hover:border-accent transition-all"
          >
            Marcar todas como lidas
          </button>
        )}
      </header>

      {/* Filter Tabs */}
      <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1 mb-8 overflow-x-auto no-scrollbar">
         {categories.map(cat => (
           <button 
             key={cat}
             onClick={() => setFilter(cat)}
             className={`px-6 py-3 rounded-xl whitespace-nowrap text-[8px] font-black uppercase tracking-widest transition-all ${filter === cat ? 'bg-accent text-primary' : 'text-white/40 hover:text-white'}`}
           >
             {cat} {cat === "Não lidas" && unreadCount > 0 && `(${unreadCount})`}
           </button>
         ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredNotifications.map((notif) => (
            <motion.div
              layout
              key={notif.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2rem] p-6 md:p-8 flex items-start gap-6 group transition-all ${!notif.lida ? 'ring-1 ring-accent/20 border-accent/10' : ''}`}
            >
              {!notif.lida && (
                <div className="absolute top-8 right-8 w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_rgba(var(--accent-rgb),0.5)]" />
              )}

              <div className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center ${getTypeColor(notif.tipo)}`}>
                 {getIcon(notif.tipo)}
              </div>

              <div className="flex-grow space-y-2">
                 <div className="flex items-center gap-2">
                    <span className="text-[7px] font-black uppercase text-white/20 tracking-[0.2em]">{notif.tipo}</span>
                    <span className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="text-[7px] font-black text-white/20 uppercase tracking-[0.2em]">{notif.data}</span>
                 </div>
                 <h4 className={`text-lg font-black uppercase tracking-tight transition-all ${notif.lida ? 'text-white/60' : 'text-white'}`}>{notif.titulo}</h4>
                 <p className={`text-sm font-medium leading-relaxed italic transition-all ${notif.lida ? 'text-white/30' : 'text-white/60'}`}>{notif.mensagem}</p>
                 
                 <div className="pt-4 flex items-center gap-4">
                    {!notif.lida && (
                       <button 
                         onClick={() => markAsRead(notif.id)}
                         className="flex items-center gap-2 text-[8px] font-black uppercase text-accent tracking-widest hover:brightness-125 transition-all"
                       >
                          <CheckCircle2 size={12} /> Marcar como lida
                       </button>
                    )}
                    <button 
                      onClick={() => deleteNotification(notif.id)}
                      className="flex items-center gap-2 text-[8px] font-black uppercase text-white/20 tracking-widest hover:text-red-400 transition-all"
                    >
                       <Trash2 size={12} /> Excluir
                    </button>
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredNotifications.length === 0 && (
          <div className="py-24 text-center bg-white/5 border border-dashed border-white/10 rounded-[3rem]">
             <Bell size={48} className="mx-auto text-white/5 mb-6" />
             <p className="text-lg font-black text-white/20 uppercase tracking-widest italic">Nenhuma notificação por aqui</p>
          </div>
        )}
      </div>

      <p className="mt-16 text-[7px] font-bold text-white/10 uppercase tracking-[0.5em] text-center italic">Notification Broadcast · 2026 · BrutaMed</p>
    </div>
  );
}
