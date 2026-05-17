import { 
  LayoutDashboard, 
  Trophy, 
  UserPlus, 
  Calendar, 
  ShoppingBag, 
  TrendingUp, 
  Users, 
  Bell, 
  UserCircle, 
  DollarSign, 
  ShieldCheck, 
  Settings, 
  History, 
  FileText,
  Package,
  ClipboardList,
  Layout,
  MessageSquare
} from "lucide-react";
import React from 'react';

// Lazy loading pages to improve performance
const DashboardPage = React.lazy(() => import('../pages/DashboardPage'));
const PerfilPage = React.lazy(() => import('../pages/PerfilPage'));
const ModalidadesPage = React.lazy(() => import('../pages/ModalidadesPage'));
const SolicitacoesPage = React.lazy(() => import('../pages/SolicitacoesPage'));
const FrequenciaPage = React.lazy(() => import('../pages/FrequenciaPage'));
const EventosPage = React.lazy(() => import('../pages/EventosPage'));
const LojaPage = React.lazy(() => import('../pages/LojaPage'));
const PedidosPage = React.lazy(() => import('../pages/PedidosPage'));
const RankingPage = React.lazy(() => import('../pages/RankingPage'));
const AvisosPage = React.lazy(() => import('../pages/AvisosPage'));
const NotificacoesPage = React.lazy(() => import('../pages/NotificacoesPage'));
const DiretoriaPage = React.lazy(() => import('../pages/DiretoriaPage'));
const FinanceiroPage = React.lazy(() => import('../pages/FinanceiroPage'));
const RelatoriosPage = React.lazy(() => import('../pages/RelatoriosPage'));
const AdminPanelPage = React.lazy(() => import('../pages/AdminPanelPage'));
const ConfiguracoesPage = React.lazy(() => import('../pages/ConfiguracoesPage'));
const LogsPage = React.lazy(() => import('../pages/LogsPage'));
const ApprovalsPage = React.lazy(() => import('../pages/ApprovalsPage'));
const CalendarioPage = React.lazy(() => import('../pages/CalendarioPage'));
const ComunicacaoPage = React.lazy(() => import('../pages/ComunicacaoPage'));

export interface RouteConfig {
  path: string;
  label: string;
  icon: any;
  component: React.ComponentType<any>;
  permissions: string[]; // ['atleta', 'diretor', 'adm', 'financeiro']
  sidebar: boolean;
  mobile: boolean;
}

export const ROUTES_CONFIG: RouteConfig[] = [
  {
    path: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    component: DashboardPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: true
  },
  {
    path: "/calendario",
    label: "Calendário",
    icon: Calendar,
    component: CalendarioPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: true
  },
  {
    path: "/comunicacao",
    label: "Comunicação",
    icon: MessageSquare,
    component: ComunicacaoPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: true
  },
  {
    path: "/modalidades",
    label: "Modalidades",
    icon: Trophy,
    component: ModalidadesPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: true
  },
  {
    path: "/solicitacoes",
    label: "Inscrições",
    icon: UserPlus,
    component: SolicitacoesPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: true
  },
  {
    path: "/frequencia",
    label: "Frequência",
    icon: ClipboardList,
    component: FrequenciaPage,
    permissions: ["diretor", "adm"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/eventos",
    label: "Eventos",
    icon: Calendar,
    component: EventosPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/loja",
    label: "Loja GOAT",
    icon: ShoppingBag,
    component: LojaPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: true
  },
  {
    path: "/pedidos",
    label: "Meus Pedidos",
    icon: Package,
    component: PedidosPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/ranking",
    label: "Ranking",
    icon: TrendingUp,
    component: RankingPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/diretoria",
    label: "Gestão",
    icon: Users,
    component: DiretoriaPage,
    permissions: ["diretor", "adm"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/financeiro",
    label: "Financeiro",
    icon: DollarSign,
    component: FinanceiroPage,
    permissions: ["financeiro", "adm"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/aprovacoes",
    label: "Aprovações",
    icon: ShieldCheck,
    component: ApprovalsPage,
    permissions: ["adm"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/relatorios",
    label: "Relatórios",
    icon: FileText,
    component: RelatoriosPage,
    permissions: ["diretor", "financeiro", "adm"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/avisos",
    label: "Avisos",
    icon: Bell,
    component: AvisosPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: false,
    mobile: false
  },
  {
    path: "/notificacoes",
    label: "Notificações",
    icon: Bell,
    component: NotificacoesPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: false,
    mobile: true
  },
  {
    path: "/perfil",
    label: "Meu Perfil",
    icon: UserCircle,
    component: PerfilPage,
    permissions: ["atleta", "diretor", "adm", "financeiro"],
    sidebar: false,
    mobile: true
  },
  {
    path: "/painel-adm",
    label: "Painel ADM",
    icon: Layout,
    component: AdminPanelPage,
    permissions: ["adm"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/configuracoes",
    label: "Configurações",
    icon: Settings,
    component: ConfiguracoesPage,
    permissions: ["adm"],
    sidebar: true,
    mobile: false
  },
  {
    path: "/logs",
    label: "Logs do Sistema",
    icon: History,
    component: LogsPage,
    permissions: ["adm"],
    sidebar: true,
    mobile: false
  }
];
