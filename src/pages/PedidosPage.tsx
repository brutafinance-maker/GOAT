import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  ArrowLeft,
  Clock,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  MoreVertical,
  ChevronRight,
  AlertCircle,
  Trash2,
  CreditCard,
  User as UserIcon,
  Info
} from "lucide-react";
import { User, GoatOrder } from "../types";
import { isAdm } from "../constants";

interface PedidosPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_ORDERS: GoatOrder[] = [
  {
    id: "1",
    userId: "1", // Same as mockUser in App.tsx
    usuarioNome: "Enge",
    produto: "Camisa BrutaMed",
    quantidade: 1,
    valorTotal: 59.90,
    status: "pendente",
    data: "2026-05-17"
  },
  {
    id: "2",
    userId: "u2",
    usuarioNome: "Maria",
    produto: "Combo Bruta",
    quantidade: 1,
    valorTotal: 99.90,
    status: "em produção",
    data: "2026-05-16"
  },
  {
    id: "3",
    userId: "u3",
    usuarioNome: "João",
    produto: "Tirante BrutaMed",
    quantidade: 2,
    valorTotal: 39.80,
    status: "entregue",
    data: "2026-05-15"
  }
];

export default function PedidosPage({ user, onBack }: PedidosPageProps) {
  const [orders, setOrders] = useState<GoatOrder[]>(MOCK_ORDERS);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [selectedOrder, setSelectedOrder] = useState<GoatOrder | null>(null);

  const statuses = ["Todos", "Pendente", "Pago", "Em produção", "Entregue", "Cancelado"];

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      // Access control: Non-admins see only their own
      if (!isAdm(user.roles) && order.userId !== user.id) return false;

      const matchesSearch = order.produto.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           order.usuarioNome.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "Todos" || order.status === statusFilter.toLowerCase();
      
      return matchesSearch && matchesStatus;
    }).sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
  }, [orders, searchTerm, statusFilter, user]);

  const updateStatus = (id: string, status: GoatOrder["status"]) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    alert(`Status atualizado localmente para "${status}". Firebase será conectado depois.`);
  };

  const deleteOrder = (id: string) => {
    if (confirm("Deseja excluir este pedido permanentemente?")) {
      setOrders(prev => prev.filter(o => o.id !== id));
      setSelectedOrder(null);
    }
  };

  const cancelOrder = (id: string) => {
    if (confirm("Deseja cancelar seu pedido?")) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'cancelado' } : o));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pendente": return <Clock size={16} className="text-yellow-400" />;
      case "pago": return <CreditCard size={16} className="text-blue-400" />;
      case "em produção": return <Package size={16} className="text-orange-400" />;
      case "entregue": return <CheckCircle2 size={16} className="text-emerald-400" />;
      case "cancelado": return <XCircle size={16} className="text-red-400" />;
      default: return <AlertCircle size={16} />;
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "pendente": return "border-yellow-500/20 text-yellow-400 bg-yellow-500/5";
      case "pago": return "border-blue-500/20 text-blue-400 bg-blue-500/5";
      case "em produção": return "border-orange-500/20 text-orange-400 bg-orange-500/5";
      case "entregue": return "border-emerald-500/20 text-emerald-400 bg-emerald-500/5";
      case "cancelado": return "border-red-500/20 text-red-400 bg-red-500/5";
      default: return "border-white/10 text-white/40 bg-white/5";
    }
  };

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
              Meus <span className="text-accent italic">Pedidos</span>
            </motion.h2>
            <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Acompanhe suas aquisições BrutaMed.</p>
          </div>
          
          <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1">
             {statuses.slice(0, 3).map(s => (
               <button 
                 key={s}
                 onClick={() => setStatusFilter(s)}
                 className={`px-6 py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all ${statusFilter === s ? 'bg-accent text-primary' : 'text-white/40 hover:text-white'}`}
               >
                 {s}
               </button>
             ))}
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar por produto ou usuário..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-3xl px-14 py-5 outline-none focus:border-accent/20 transition-all text-sm font-medium"
          />
        </div>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-secondary/40 border border-white/5 rounded-3xl px-6 py-5 outline-none text-white/60 font-black text-[10px] uppercase tracking-widest cursor-pointer"
        >
          {statuses.map(s => <option key={s} value={s}>Status: {s}</option>)}
        </select>
      </div>

      {/* Orders List */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredOrders.map((order) => (
            <motion.div
              layout
              key={order.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-6 md:p-8 flex flex-col md:grid md:grid-cols-12 items-center gap-6 group hover:border-accent/10 transition-all"
            >
              <div className="md:col-span-1 flex justify-center">
                 <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-accent/40 group-hover:bg-accent/10 group-hover:text-accent transition-all">
                    <ShoppingBag size={28} />
                 </div>
              </div>

              <div className="md:col-span-4 space-y-1 text-center md:text-left">
                 <h4 className="text-xl font-black text-white uppercase tracking-tight leading-tight">{order.produto}</h4>
                 <div className="flex items-center justify-center md:justify-start gap-4">
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest flex items-center gap-2">
                       <UserIcon size={12} /> {order.usuarioNome}
                    </span>
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest italic">{order.data}</span>
                 </div>
              </div>

              <div className="md:col-span-2 text-center">
                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Quantidade</p>
                 <p className="text-xl font-black text-white italic">{order.quantidade}x</p>
              </div>

              <div className="md:col-span-2 flex flex-col items-center">
                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-2">Status</p>
                 <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase border flex items-center gap-2 ${getStatusStyles(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                 </span>
              </div>

              <div className="md:col-span-2 text-center md:text-right">
                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Total</p>
                 <p className="text-2xl font-black text-white tracking-tighter">R$ {order.valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              </div>

              <div className="md:col-span-1 flex justify-center md:justify-end">
                 <button 
                  onClick={() => setSelectedOrder(order)}
                  className="p-4 bg-white/5 text-white/20 rounded-2xl hover:bg-white/10 hover:text-white transition-all shadow-xl"
                 >
                    <MoreVertical size={20} />
                 </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredOrders.length === 0 && (
          <div className="py-24 text-center bg-white/5 border border-dashed border-white/10 rounded-[4rem]">
             <Package size={64} className="mx-auto text-white/5 mb-6" />
             <p className="text-xl font-black text-white/20 uppercase tracking-[0.2em] italic">Nenhum pedido encontrado</p>
          </div>
        )}
      </div>

      {/* Details/Action Overlay */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedOrder(null)} className="absolute inset-0 bg-primary/95 backdrop-blur-2xl" />
             <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 30 }}
               className="relative w-full max-w-xl bg-secondary border border-white/10 rounded-[4rem] p-10 md:p-14 shadow-3xl flex flex-col"
             >
                <div className="flex items-center justify-between mb-12">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-3xl bg-accent/20 flex items-center justify-center text-accent">
                         <Info size={32} />
                      </div>
                      <div>
                         <h3 className="text-3xl font-black text-white uppercase tracking-tight leading-none mb-2">Gestão de <span className="text-accent italic">Pedido</span></h3>
                         <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Ref: #{selectedOrder.id}</p>
                      </div>
                   </div>
                   <button onClick={() => setSelectedOrder(null)} className="p-3 bg-white/5 rounded-full text-white/20 hover:text-white transition-all">
                      <XCircle size={28} />
                   </button>
                </div>

                <div className="space-y-10">
                   <div className="bg-white/5 rounded-3xl p-8 border border-white/5">
                      <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em] mb-4">Informações do Checklist</p>
                      <div className="space-y-4">
                         <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                            <span className="text-[10px] font-bold text-white/40 uppercase">Comprador</span>
                            <span className="text-sm font-black text-white uppercase italic">{selectedOrder.usuarioNome}</span>
                         </div>
                         <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                            <span className="text-[10px] font-bold text-white/40 uppercase">Produto</span>
                            <span className="text-sm font-black text-accent uppercase">{selectedOrder.produto} ({selectedOrder.quantidade}x)</span>
                         </div>
                         <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                            <span className="text-[10px] font-bold text-white/40 uppercase">Data do Pedido</span>
                            <span className="text-sm font-black text-white">{selectedOrder.data}</span>
                         </div>
                      </div>
                   </div>

                   {/* Admin Controls */}
                   {isAdm(user.roles) ? (
                      <div className="space-y-6">
                         <p className="text-[9px] font-black text-accent uppercase tracking-[0.3em] ml-1">Painel Administrativo: Alterar Status</p>
                         <div className="grid grid-cols-2 gap-3">
                            {statuses.filter(s => s !== 'Todos').map(s => {
                               const statusVal = s.toLowerCase() as GoatOrder["status"];
                               return (
                                 <button
                                   key={s}
                                   onClick={() => updateStatus(selectedOrder.id, statusVal)}
                                   className={`py-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${selectedOrder.status === statusVal ? 'bg-accent/10 border-accent text-accent shadow-xl shadow-accent/5' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                                 >
                                    {s}
                                 </button>
                               );
                            })}
                         </div>
                         <button 
                           onClick={() => deleteOrder(selectedOrder.id)}
                           className="w-full py-5 flex items-center justify-center gap-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-red-500 hover:text-primary transition-all mt-6"
                         >
                            <Trash2 size={16} /> Excluir Registro Definitivamente
                         </button>
                      </div>
                   ) : selectedOrder.status === 'pendente' ? (
                      <button 
                        onClick={() => {
                          cancelOrder(selectedOrder.id);
                          setSelectedOrder(null);
                        }}
                        className="w-full py-6 flex items-center justify-center gap-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-3xl font-black uppercase text-xs tracking-widest hover:bg-red-500 hover:text-primary transition-all"
                      >
                         <XCircle size={20} /> Cancelar Solicitação de Compra
                      </button>
                   ) : (
                      <div className="p-8 bg-white/5 border border-dashed border-white/20 rounded-3xl text-center">
                         <Package size={32} className="mx-auto text-white/10 mb-4" />
                         <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Este pedido já está sendo processado e não pode ser cancelado pelo usuário.</p>
                      </div>
                   )}
                </div>

                <p className="mt-14 text-[7px] font-bold text-white/10 uppercase tracking-[0.5em] text-center italic leading-relaxed">
                  Sistema de Logística BrutaMed · Cloud Kernel 2.0 · GOAT Ecosystem
                </p>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <p className="mt-16 text-[7px] font-bold text-white/10 uppercase tracking-[0.4em] text-center italic">Logistics Terminal · v3.1.2 · BrutaMed 2026</p>
    </div>
  );
}
