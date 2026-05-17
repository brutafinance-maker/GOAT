import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  CheckCircle, 
  XCircle, 
  Eye, 
  ArrowLeft,
  Trophy,
  ShoppingBag,
  DollarSign,
  Calendar,
  Bell,
  Clock,
  User,
  AlertCircle
} from "lucide-react";
import { User as UserType, GoatApprovalItem, ApprovalType } from "../types";
import { isAdm } from "../constants";
import { updateSolicitacaoStatus, getSolicitacoes } from "../services/solicitacaoService";
import { approveUserModality } from "../services/userService";
import { createLog } from "../services/logService";
import { isFirebaseConfigured } from "../firebase";
import { 
  Button, 
  Card, 
  Badge, 
  Modal, 
  SectionHeader, 
  StatsCard, 
  SearchBar, 
  FilterBar,
  LoadingSpinner
} from "../components/ui";

interface ApprovalsPageProps {
  user: UserType;
  onBack: () => void;
}

const MOCK_APPROVALS: GoatApprovalItem[] = [
  {
    id: "ap1",
    tipo: "modalidade",
    titulo: "Inscrição Futsal",
    solicitante: "Lucas Oliveira",
    data: "2026-05-17",
    status: "pendente",
    originalId: "sol1",
    detalhes: "Solicitação para ingressar no Futsal Masculino.",
    metadata: { categoria: "masculino", modalidadeId: "futsal", usuarioId: "u123" }
  },
  {
    id: "ap2",
    tipo: "loja",
    titulo: "Pedido #4521 - Camiseta",
    solicitante: "Juliana Santos",
    data: "2026-05-16",
    status: "pendente",
    originalId: "ord1",
    detalhes: "1x Camiseta BrutaMed G",
    valor: 89.90
  },
  {
    id: "ap3",
    tipo: "financeiro",
    titulo: "Reembolso Materiais",
    solicitante: "Diretoria Esportes",
    data: "2026-05-15",
    status: "pendente",
    originalId: "fin1",
    detalhes: "Compra de bolas para treinamento.",
    valor: 450.00
  },
  {
    id: "ap4",
    tipo: "evento",
    titulo: "Intermed 2026",
    solicitante: "Marketing",
    data: "2026-05-14",
    status: "pendente",
    originalId: "ev1",
    detalhes: "Publicação do evento principal do ano.",
  },
  {
    id: "ap5",
    tipo: "aviso",
    titulo: "Novo Regulamento",
    solicitante: "Presidência",
    data: "2026-05-13",
    status: "pendente",
    originalId: "adv1",
    detalhes: "Aviso importante sobre o uso do ginásio.",
  }
];

export default function ApprovalsPage({ user, onBack }: ApprovalsPageProps) {
  const [approvals, setApprovals] = useState<GoatApprovalItem[]>(MOCK_APPROVALS);
  const [activeTab, setActiveTab] = useState<"todos" | ApprovalType>("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GoatApprovalItem | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isFirebaseConfigured) {
        fetchRealSolicitations();
    }
  }, []);

  const fetchRealSolicitations = async () => {
    setLoading(true);
    try {
        const sols = await getSolicitacoes();
        const pendingSols = sols.filter(s => s.status === 'pendente').map(s => ({
            id: `real_${s.id}`,
            tipo: "modalidade" as ApprovalType,
            titulo: `Inscrição ${s.modalidadeNome}`,
            solicitante: s.usuarioNome,
            data: s.data,
            status: "pendente" as any,
            originalId: s.id,
            detalhes: `Solicitação para ingressar em ${s.modalidadeNome} (${s.categoria}).`,
            metadata: { 
                categoria: s.categoria, 
                modalidadeId: s.modalidadeId, 
                usuarioId: s.usuarioId,
                nome: s.modalidadeNome 
            }
        }));
        setApprovals(prev => [
            ...pendingSols,
            ...prev.filter(p => !p.id.startsWith('real_'))
        ]);
    } catch (err) {
        console.error(err);
    } finally {
        setLoading(false);
    }
  };

  const dashboardStats = useMemo(() => {
    return {
      total: approvals.filter(a => a.status === "pendente").length,
      modalidades: approvals.filter(a => a.status === "pendente" && a.tipo === "modalidade").length,
      loja: approvals.filter(a => a.status === "pendente" && a.tipo === "loja").length,
      financeiro: approvals.filter(a => a.status === "pendente" && a.tipo === "financeiro").length,
      eventos: approvals.filter(a => a.status === "pendente" && a.tipo === "evento").length,
      avisos: approvals.filter(a => a.status === "pendente" && a.tipo === "aviso").length,
    };
  }, [approvals]);

  const filteredApprovals = useMemo(() => {
    return approvals.filter(a => {
      const matchesTab = activeTab === "todos" || a.tipo === activeTab;
      const matchesSearch = 
        a.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.solicitante.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    }).sort((a, b) => b.data.localeCompare(a.data));
  }, [approvals, activeTab, searchTerm]);

  const handleApprove = async (item: GoatApprovalItem) => {
    if (!confirm(`Deseja aprovar "${item.titulo}"?`)) return;

    setLoading(true);
    try {
      if (item.tipo === "modalidade" && item.metadata) {
          if (isFirebaseConfigured && item.originalId) {
             await updateSolicitacaoStatus(item.originalId, "aprovado");
             await approveUserModality(item.metadata.usuarioId, {
                modalidadeId: item.metadata.modalidadeId,
                nome: item.metadata.nome,
                categoria: item.metadata.categoria
             });
          }
      }

      setApprovals(prev => prev.map(a => 
        a.id === item.id ? { ...a, status: "aprovado" } : a
      ));

      await createLog({
        usuarioId: user.id,
        usuarioNome: user.nome,
        modulo: "Central de Aprovações",
        acao: `Aprovação de ${item.tipo}`,
        detalhes: `Aprovou ${item.titulo} de ${item.solicitante}`
      });

      alert("Solicitação aprovada com sucesso!");
    } catch (err) {
      alert("Erro ao aprovar.");
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectedItem || !rejectionReason) return;

    setLoading(true);
    try {
      if (selectedItem.tipo === "modalidade" && isFirebaseConfigured) {
          await updateSolicitacaoStatus(selectedItem.originalId, "recusado");
      }

      setApprovals(prev => prev.map(a => 
        a.id === selectedItem.id ? { ...a, status: "recusado" } : a
      ));

      await createLog({
        usuarioId: user.id,
        usuarioNome: user.nome,
        modulo: "Central de Aprovações",
        acao: `Rejeição de ${selectedItem.tipo}`,
        detalhes: `Rejeitou ${selectedItem.titulo}. Motivo: ${rejectionReason}`
      });

      setIsRejectModalOpen(false);
      setSelectedItem(null);
      setRejectionReason("");
      alert("Solicitação rejeitada.");
    } catch (err) {
      alert("Erro ao rejeitar.");
    } finally {
      setLoading(false);
    }
  };

  if (!isAdm(user.roles)) {
    return (
      <div className="pt-32 px-8 flex flex-col items-center justify-center text-center">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-black uppercase italic mb-2">Acesso Restrito</h2>
        <p className="text-muted text-sm font-bold uppercase tracking-widest leading-relaxed">
          Acesso restrito a administradores.
        </p>
        <Button onClick={onBack} className="mt-8">
          Voltar
        </Button>
      </div>
    );
  }

  const getTypeIcon = (tipo: ApprovalType) => {
    switch (tipo) {
      case "modalidade": return Trophy;
      case "loja": return ShoppingBag;
      case "financeiro": return DollarSign;
      case "evento": return Calendar;
      case "aviso": return Bell;
    }
  };

  const getStatusVariant = (status: string): any => {
    switch (status) {
      case 'aprovado': return 'success';
      case 'recusado': return 'danger';
      case 'pendente': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div className="px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <Button 
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="flex items-center gap-2 mb-6 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Voltar ao Dashboard
        </Button>
        <SectionHeader 
          title={<>Central de <span className="text-outline text-transparent">Aprovações</span></> as unknown as string}
          subtitle="Administração Superior"
        />
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        <StatsCard label="Pendentes" value={dashboardStats.total} icon={Clock} />
        <StatsCard label="Modalidades" value={dashboardStats.modalidades} icon={Trophy} />
        <StatsCard label="Loja" value={dashboardStats.loja} icon={ShoppingBag} />
        <StatsCard label="Financeiro" value={dashboardStats.financeiro} icon={DollarSign} />
        <StatsCard label="Eventos" value={dashboardStats.eventos} icon={Calendar} />
        <StatsCard label="Avisos" value={dashboardStats.avisos} icon={Bell} />
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-6 mb-10 items-center justify-between">
         <FilterBar 
           activeFilter={activeTab}
           onFilterChange={(id) => setActiveTab(id as any)}
           filters={[
             { id: "todos", label: "Todos os Itens" },
             { id: "modalidade", label: "Modalidades" },
             { id: "loja", label: "Loja" },
             { id: "financeiro", label: "Financeiro" },
             { id: "evento", label: "Eventos" },
             { id: "aviso", label: "Avisos" }
           ]}
           className="w-full md:w-auto"
         />
         <div className="w-full md:w-72">
            <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="BUSCAR SOLICITAÇÃO..." />
         </div>
      </div>

      {/* List */}
      <div className="space-y-4">
         <AnimatePresence mode="popLayout">
            {filteredApprovals.length === 0 ? (
               <div className="w-full">
                 <Card className="py-20 border-dashed">
                   <div className="flex flex-col items-center text-center">
                    <ShieldCheck size={48} className="text-white/10 mb-4" />
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Nenhuma aprovação pendente</p>
                   </div>
                 </Card>
               </div>
            ) : (
               filteredApprovals.map((item, idx) => (
                  <motion.div
                     key={item.id}
                     layout
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     transition={{ delay: idx * 0.05 }}
                  >
                    <Card
                      className={`hover:border-white/20 transition-all ${
                         item.status === 'aprovado' ? 'border-emerald-500/20' : 
                         item.status === 'recusado' ? 'border-red-500/20' : 'border-white/5'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                           <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5 text-accent border border-white/5">
                              {React.createElement(getTypeIcon(item.tipo)!)}
                           </div>
                           <div>
                              <div className="flex items-center gap-3 mb-1">
                                 <h3 className="text-lg font-black text-white uppercase italic">{item.titulo}</h3>
                                 <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                 <div className="flex items-center gap-2">
                                    <User size={12} className="text-white/20" />
                                    <span className="text-[9px] font-bold text-white/40 uppercase">{item.solicitante}</span>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <Clock size={12} className="text-white/20" />
                                    <span className="text-[9px] font-bold text-white/40 uppercase">{item.data}</span>
                                 </div>
                                 {item.valor && (
                                    <div className="flex items-center gap-2">
                                       <DollarSign size={12} className="text-emerald-400/40" />
                                       <span className="text-[10px] font-black text-emerald-400 uppercase">R$ {item.valor.toFixed(2)}</span>
                                    </div>
                                 )}
                              </div>
                           </div>
                        </div>

                        <div className="flex items-center gap-2 bg-white/5 p-2 rounded-2xl self-end md:self-center">
                           <Button variant="ghost" size="icon" title="Ver Detalhes">
                              <Eye size={18} />
                           </Button>
                           {item.status === "pendente" && (
                              <>
                                 <Button 
                                    variant="success"
                                    size="icon"
                                    onClick={() => handleApprove(item)}
                                    title="Aprovar"
                                 >
                                    <CheckCircle size={18} />
                                 </Button>
                                 <Button 
                                    variant="danger"
                                    size="icon"
                                    onClick={() => {
                                       setSelectedItem(item);
                                       setIsRejectModalOpen(true);
                                    }}
                                    title="Rejeitar"
                                 >
                                    <XCircle size={18} />
                                 </Button>
                              </>
                           )}
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/5 font-medium text-white/40 text-[10px] italic leading-relaxed">
                        {item.detalhes}
                      </div>
                    </Card>
                  </motion.div>
               ))
            )}
         </AnimatePresence>
      </div>

      {/* Reject Modal */}
      <Modal
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        title="Rejeitar Solicitação"
        footer={(
          <>
            <Button variant="secondary" onClick={() => setIsRejectModalOpen(false)}>Cancelar</Button>
            <Button 
              variant="danger" 
              onClick={handleReject}
              disabled={!rejectionReason || loading}
            >
              Confirmar Rejeição
            </Button>
          </>
        )}
      >
        <div className="space-y-8">
          <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Item selecionado</p>
            <p className="text-xl font-black text-white uppercase italic">{selectedItem?.titulo}</p>
            <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{selectedItem?.solicitante}</p>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-accent uppercase tracking-widest ml-2">Motivo da Rejeição</label>
             <textarea 
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="DESCRIÇÃO PARA O SOLICITANTE..."
                className="w-full bg-white/[0.03] border border-white/10 rounded-3xl p-6 text-[10px] font-bold text-white uppercase outline-none focus:border-red-500/30 transition-all min-h-[150px] resize-none"
             />
          </div>
        </div>
      </Modal>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-[200] bg-primary/60 backdrop-blur-sm flex items-center justify-center">
           <LoadingSpinner />
        </div>
      )}

      {/* Future Comments */}
      <div className="mt-20">
        <Card variant="outlined" className="bg-white/5">
          <h5 className="text-[10px] font-black text-accent uppercase tracking-[0.3em] mb-4">Notas de Desenvolvimento (Firebase)</h5>
          <ul className="text-[8px] font-bold text-white/30 uppercase tracking-[0.15em] space-y-2 leading-relaxed italic">
             <li>• Ao ler aprovações: centralizar queries de 'solicitacoes', 'pedidos' e 'financeiro' com status == 'pendente'.</li>
             <li>• Ao Aprovar/Recusar: atualizar o documento correspondente pelo 'originalId'.</li>
             <li>• Ao Aprovar Modalidade: disparar a atualização do perfil do usuário e da lista de atletas conforme já implementado.</li>
             <li>• Logs: persistir na coleção 'logs' com usuarioId: {user.id}.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
