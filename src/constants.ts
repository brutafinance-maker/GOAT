import { Trophy, Calendar, ShoppingBag, BarChart3, Users, Settings, ClipboardCheck, Bell, UserCircle, DollarSign, Power, History, UserPlus, Package, LayoutDashboard, PieChart, ShieldCheck, MessageSquare } from "lucide-react";
import { UserRoles, User, Modality } from "./types";

export interface ModuleDefinition {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  requiredRoles: (keyof UserRoles)[];
}

export const MODULES: ModuleDefinition[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    description: "Visão geral da sua conta e da BrutaMed.",
    icon: LayoutDashboard,
    color: "text-accent",
    requiredRoles: ["atleta"]
  },
  {
    id: "perfil",
    title: "Meu Perfil",
    description: "Seus dados, funções e vínculos na Atlética.",
    icon: UserCircle,
    color: "text-white",
    requiredRoles: ["atleta"]
  },
  {
    id: "calendario",
    title: "Calendário",
    description: "Agenda completa de treinos, eventos, reuniões e jogos.",
    icon: Calendar,
    color: "text-accent",
    requiredRoles: ["atleta"]
  },
  {
    id: "comunicacao",
    title: "Comunicação",
    description: "Chat interno, avisos de modalidade e diretoria.",
    icon: MessageSquare,
    color: "text-accent",
    requiredRoles: ["atleta"]
  },
  {
    id: "modalidades",
    title: "Modalidades",
    description: "Veja e acompanhe as modalidades da BrutaMed.",
    icon: Trophy,
    color: "text-accent",
    requiredRoles: ["atleta"]
  },
  {
    id: "solicitacoes",
    title: "Solicitações",
    description: "Inscrições em modalidades e categorias esportivas.",
    icon: UserPlus,
    color: "text-accent",
    requiredRoles: ["atleta"]
  },
  {
    id: "frequencia",
    title: "Frequência",
    description: "Controle de presença em treinos e atividades.",
    icon: ClipboardCheck,
    color: "text-emerald-400",
    requiredRoles: ["diretor", "adm"]
  },
  {
    id: "eventos",
    title: "Eventos",
    description: "Acompanhe eventos, inscrições e ações da atlética.",
    icon: Calendar,
    color: "text-blue-400",
    requiredRoles: ["atleta"]
  },
  {
    id: "loja",
    title: "Loja",
    description: "Produtos oficiais, combos e pedidos da BrutaMed.",
    icon: ShoppingBag,
    color: "text-purple-400",
    requiredRoles: ["atleta"]
  },
  {
    id: "pedidos",
    title: "Meus Pedidos",
    description: "Acompanhe seus pedidos e compras da Loja BrutaMed.",
    icon: Package,
    color: "text-orange-400",
    requiredRoles: ["atleta"]
  },
  {
    id: "ranking",
    title: "Ranking GOAT",
    description: "Ranking de presença, pontos e participação.",
    icon: BarChart3,
    color: "text-yellow-400",
    requiredRoles: ["atleta"]
  },
  {
    id: "avisos",
    title: "Avisos",
    description: "Fique por dentro das notícias e avisos oficiais.",
    icon: Bell,
    color: "text-cyan-400",
    requiredRoles: ["atleta"]
  },
  {
    id: "notificacoes",
    title: "Notificações",
    description: "Central de mensagens, alertas e comunicados do sistema.",
    icon: Bell,
    color: "text-accent",
    requiredRoles: ["atleta"]
  },
  {
    id: "diretoria",
    title: "Diretoria",
    description: "Área de gestão das diretorias e modalidades.",
    icon: Users,
    color: "text-orange-400",
    requiredRoles: ["diretor", "adm"]
  },
  {
    id: "financeiro",
    title: "Financeiro",
    description: "Controle financeiro, entradas e saídas da BrutaMed.",
    icon: DollarSign,
    color: "text-emerald-400",
    requiredRoles: ["financeiro", "adm"]
  },
  {
    id: "relatorios",
    title: "Relatórios",
    description: "Análise visual de frequência, eventos, loja e financeiro.",
    icon: PieChart,
    color: "text-accent",
    requiredRoles: ["diretor", "financeiro", "adm"]
  },
  {
    id: "centralAprovacoes",
    title: "Central de Aprovações",
    description: "Gestão unificada de solicitações, pedidos e finanças.",
    icon: ShieldCheck,
    color: "text-yellow-400",
    requiredRoles: ["adm"]
  },
  {
    id: "painelAdm",
    title: "Painel ADM",
    description: "Controle de usuários, permissões e base de dados.",
    icon: ShieldCheck, // Changed from Settings for clarity
    color: "text-red-400",
    requiredRoles: ["adm"]
  },
  {
    id: "configuracoes",
    title: "Configurações",
    description: "Controle global do sistema, módulos e identidade.",
    icon: Settings,
    color: "text-red-500",
    requiredRoles: ["adm"]
  },
  {
    id: "logs",
    title: "Logs/Auditoria",
    description: "Histórico completo de ações e auditoria do sistema.",
    icon: History,
    color: "text-white",
    requiredRoles: ["adm"]
  }
];

export const isAtleta = (roles: UserRoles) => roles.atleta;
export const isDiretor = (roles: UserRoles) => roles.diretor;
export const isAdm = (roles: UserRoles) => roles.adm;
export const isFinanceiro = (roles: UserRoles) => roles.financeiro;

export const isDiretorDaCategoria = (user: User, modalidadeId: string, categoria: "masculino" | "feminino"): boolean => {
  if (isAdm(user.roles)) return true;
  return user.diretoriasModalidades?.some(d => d.modalidadeId === modalidadeId && d.categoria === categoria) || false;
};

export const MOCK_MODALITIES: Modality[] = [
  {
    id: "futsal",
    nome: "Futsal",
    ativa: true,
    categorias: {
      masculino: {
        diretorResponsavel: "João Silva",
        diretorId: "101",
        atletas: [{ id: "1", nome: "Carlos", email: "carlos@email.com" }],
        diasTreino: ["Segunda", "Quarta"],
        localTreino: "Ginásio A",
        ativa: true
      },
      feminino: {
        diretorResponsavel: "Maria Souza",
        diretorId: "102",
        atletas: [{ id: "2", nome: "Ana", email: "ana@email.com" }],
        diasTreino: ["Terça", "Quinta"],
        localTreino: "Ginásio A",
        ativa: true
      }
    }
  },
  {
    id: "volei",
    nome: "Vôlei",
    ativa: true,
    categorias: {
      masculino: {
        diretorResponsavel: "Roberto Lima",
        diretorId: "103",
        atletas: [],
        diasTreino: ["Segunda", "Sexta"],
        localTreino: "Quadra Central",
        ativa: true
      },
      feminino: {
        diretorResponsavel: "Fernanda Dias",
        diretorId: "104",
        atletas: [],
        diasTreino: ["Quarta", "Sexta"],
        localTreino: "Quadra Central",
        ativa: true
      }
    }
  },
  {
    id: "handebol",
    nome: "Handebol",
    ativa: true,
    categorias: {
      masculino: {
        diretorResponsavel: "A definir",
        diretorId: "105",
        atletas: [],
        diasTreino: ["A definir"],
        localTreino: "A definir",
        ativa: true
      },
      feminino: {
        diretorResponsavel: "A definir",
        diretorId: "106",
        atletas: [],
        diasTreino: ["A definir"],
        localTreino: "A definir",
        ativa: true
      }
    }
  },
  {
    id: "basquete",
    nome: "Basquete",
    ativa: true,
    categorias: {
      masculino: {
        diretorResponsavel: "A definir",
        diretorId: "107",
        atletas: [],
        diasTreino: ["A definir"],
        localTreino: "A definir",
        ativa: true
      },
      feminino: {
        diretorResponsavel: "A definir",
        diretorId: "108",
        atletas: [],
        diasTreino: ["A definir"],
        localTreino: "A definir",
        ativa: true
      }
    }
  },
  {
    id: "natacao",
    nome: "Natação",
    ativa: true,
    categorias: {
      masculino: {
        diretorResponsavel: "A definir",
        diretorId: "109",
        atletas: [],
        diasTreino: ["A definir"],
        localTreino: "A definir",
        ativa: true
      },
      feminino: {
        diretorResponsavel: "A definir",
        diretorId: "110",
        atletas: [],
        diasTreino: ["A definir"],
        localTreino: "A definir",
        ativa: true
      }
    }
  }
];

export const canAccess = (roles: UserRoles, moduleId: string): boolean => {
  if (roles.adm) return true; // Master access
  
  const module = MODULES.find(m => m.id === moduleId);
  if (!module) return true; 

  return module.requiredRoles.some(role => roles[role] === true);
};
