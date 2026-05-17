import { useState } from "react";
import { motion } from "motion/react";
import { 
  Users, 
  ShieldCheck, 
  Trophy, 
  Calendar, 
  ShoppingBag, 
  TrendingUp, 
  Settings, 
  History,
  Lock,
  ArrowLeft,
  ChevronRight,
  UserPlus,
  Edit2,
  Trash2,
  CheckCircle2,
  Activity
} from "lucide-react";
import { User } from "../types";
import UsersSection from "../components/admin/UsersSection";
import { isAdm } from "../constants";

interface AdminPanelPageProps {
  user: User;
  onBack: () => void;
}

type AdminSubView = "main" | "usuarios" | "permissoes" | "modalidades" | "eventos" | "loja" | "financeiro" | "config" | "logs";

const MOCK_STATS = [
  { label: "Total Usuários", value: 32, icon: Users, color: "text-blue-400" },
  { label: "Diretores", value: 8, icon: ShieldCheck, color: "text-accent" },
  { label: "Modalidades", value: 5, icon: Trophy, color: "text-yellow-400" },
  { label: "Eventos Ativos", value: 3, icon: Calendar, color: "text-emerald-400" },
  { label: "Loja / Itens", value: 12, icon: ShoppingBag, color: "text-purple-400" },
  { label: "Pendências", value: 4, icon: Lock, color: "text-red-400" },
];

const ADMIN_SECTIONS = [
  {
    id: "usuarios" as AdminSubView,
    title: "Usuários",
    desc: "Gerenciar membros, diretores e administradores.",
    icon: Users,
    actions: ["Ver usuários", "Alterar cargo", "Bloquear", "Ativar"],
    color: "text-blue-400"
  },
  {
    id: "permissoes" as AdminSubView,
    title: "Permissões",
    desc: "Controlar o que cada tipo de usuário pode ver ou editar.",
    icon: ShieldCheck,
    actions: ["Membros", "Diretores", "Admins"],
    color: "text-accent"
  },
  {
    id: "modalidades" as AdminSubView,
    title: "Modalidades",
    desc: "Criar, editar, ativar ou desativar modalidades.",
    icon: Trophy,
    actions: ["Criar", "Definir Diretor", "Ver Atletas"],
    color: "text-yellow-400"
  },
  {
    id: "eventos" as AdminSubView,
    title: "Eventos",
    desc: "Gerenciar eventos da Atlética.",
    icon: Calendar,
    actions: ["Criar", "Editar", "Inscrições"],
    color: "text-emerald-400"
  },
  {
    id: "loja" as AdminSubView,
    title: "Loja",
    desc: "Gerenciar produtos, combos e pedidos.",
    icon: ShoppingBag,
    actions: ["Add Produto", "Editar", "Pedidos"],
    color: "text-purple-400"
  },
  {
    id: "financeiro" as AdminSubView,
    title: "Financeiro",
    desc: "Área futura para controle financeiro.",
    icon: TrendingUp,
    actions: ["Fluxo", "Aprovar", "Relatórios"],
    color: "text-orange-400"
  },
  {
    id: "config" as AdminSubView,
    title: "Sistema",
    desc: "Módulos ativos, identidade e regras.",
    icon: Settings,
    actions: ["Ativar Módulos", "Avisos", "Institucional"],
    color: "text-white/40"
  },
  {
    id: "logs" as AdminSubView,
    title: "Logs",
    desc: "Histórico das ações feitas no sistema.",
    icon: History,
    actions: ["Ver Últimos", "Filtrar User", "Data"],
    color: "text-white/20"
  }
];

export default function AdminPanelPage({ user, onBack }: AdminPanelPageProps) {
  const [activeSubView, setActiveSubView] = useState<AdminSubView>("main");

  // Protection logic: Only 'adm' can access
  if (!isAdm(user.roles)) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 text-center bg-primary">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md"
        >
          <div className="w-20 h-20 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="text-red-500" size={32} />
          </div>
          <h2 className="text-2xl font-black mb-2 uppercase">Acesso Restrito</h2>
          <p className="text-muted text-sm font-medium mb-8">Esta área é reservada apenas para administradores da plataforma GOAT.</p>
          <button 
            onClick={onBack}
            className="bg-white/5 border border-white/10 px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
          >
            Voltar ao Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pb-32 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div>
          <button 
            onClick={activeSubView === "main" ? onBack : () => setActiveSubView("main")}
            className="flex items-center gap-2 text-accent text-[10px] font-black uppercase tracking-widest mb-4 hover:gap-3 transition-all"
          >
            <ArrowLeft size={14} /> {activeSubView === "main" ? "Back to dashboard" : "Back to Admin Panel"}
          </button>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-black text-white leading-tight"
          >
            {activeSubView === "main" ? (
              <>Painel <span className="text-accent italic uppercase">ADM</span></>
            ) : activeSubView === "usuarios" ? (
              <>Gestão de <span className="text-accent italic uppercase">Usuários</span></>
            ) : (
              <span className="uppercase">{activeSubView}</span>
            )}
          </motion.h2>
        </div>
        
        <div className="hidden md:flex items-center gap-3 bg-secondary/50 border border-white/5 p-4 rounded-3xl backdrop-blur-sm">
          <Activity className="text-accent animate-pulse" size={18} />
          <div className="text-right">
            <p className="text-[10px] font-black uppercase tracking-widest leading-none">Sistema Online</p>
            <p className="text-[8px] font-bold text-muted uppercase">Conectado / v1.0.0</p>
          </div>
        </div>
      </header>

      {activeSubView === "main" ? (
        <>
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-12">
            {MOCK_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-secondary/40 border border-white/5 p-5 rounded-[2rem] hover:bg-secondary/60 transition-colors group"
              >
                <stat.icon className={`${stat.color} mb-3 group-hover:scale-110 transition-transform`} size={20} />
                <p className="text-2xl font-black text-white mb-0.5">{stat.value}</p>
                <p className="text-[8px] font-black uppercase tracking-widest text-muted">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {ADMIN_SECTIONS.map((section, idx) => (
              <motion.button
                key={section.id}
                onClick={() => setActiveSubView(section.id)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 + 0.3 }}
                className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-6 hover-glow transition-all flex flex-col group h-full text-left"
              >
                <div className={`w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 ${section.color} mb-6 group-hover:bg-accent group-hover:text-primary transition-all`}>
                  <section.icon size={24} />
                </div>
                
                <h3 className="text-xl font-black mb-2 text-white group-hover:text-accent transition-colors">{section.title}</h3>
                <p className="text-xs text-muted font-medium mb-8 leading-relaxed italic">{section.desc}</p>
                
                <div className="mt-auto w-full">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 mb-4">Ações Rápidas</p>
                  <div className="grid grid-cols-2 gap-2">
                    {section.actions.map(action => (
                      <div 
                        key={action}
                        className="bg-white/5 border border-white/5 p-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-white/40 group-hover:text-accent transition-all truncate"
                      >
                        {action}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </>
      ) : activeSubView === "usuarios" ? (
        <UsersSection onBack={() => setActiveSubView("main")} />
      ) : (
        <div className="bg-secondary/30 border border-white/5 rounded-[3rem] p-20 text-center">
           <h3 className="text-2xl font-black uppercase">Módulo {activeSubView}</h3>
           <p className="text-muted mt-2">Em fase de implementação na arquitetura GOAT.</p>
           <button 
              onClick={() => setActiveSubView("main")}
              className="mt-8 bg-accent text-primary px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs"
           >
             Voltar ao Início do Painel
           </button>
        </div>
      )}

      {activeSubView === "main" && (
        <section className="mt-16 bg-accent border border-accent/20 p-8 rounded-[3rem] text-primary relative overflow-hidden shadow-[0_20px_50px_rgba(255,204,41,0.2)]">
          <div className="absolute -right-10 -bottom-10 opacity-10">
            <Settings size={220} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 size={24} />
              <h4 className="text-xl font-black uppercase italic">Setup de Governança</h4>
            </div>
            <div className="space-y-4 max-w-2xl">
              <p className="text-sm font-bold leading-relaxed">
                Este painel centralizará toda a gestão do ecossistema GOAT. Futuramente, as ações acima dispararão:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                <li className="flex items-center gap-2 text-[10px] font-black uppercase"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Modificação de roles no Firestore</li>
                <li className="flex items-center gap-2 text-[10px] font-black uppercase"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Ativação/Desativação de módulos real-time</li>
                <li className="flex items-center gap-2 text-[10px] font-black uppercase"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Auditoria detalhada de logs de sistema</li>
                <li className="flex items-center gap-2 text-[10px] font-black uppercase"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Gestão de assets e produtos</li>
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
