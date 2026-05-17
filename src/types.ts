export type AttendanceStatus = "presente" | "falta" | "justificado";

export interface AttendanceRecord {
  atletaId: string;
  nome: string;
  status: AttendanceStatus;
}

export interface AttendanceSession {
  id: string;
  modalidadeId: string;
  categoria: "masculino" | "feminino";
  data: string;
  registros: AttendanceRecord[];
}

export interface UserRoles {
  atleta: boolean;
  diretor: boolean;
  adm: boolean;
  financeiro: boolean;
}

export interface Diretoria {
  modalidadeId: string;
  categoria: "masculino" | "feminino";
}

export interface GoatGamificationStats {
  pontos: number;
  presencas: number;
  faltas: number;
  justificadas: number;
  frequenciaPercentual: number;
  badge: "Bronze" | "Prata" | "Ouro" | "Elite";
}

export interface User {
  id: string; // Map to uid
  nome: string;
  email: string;
  telefone?: string;
  matricula?: string;
  curso?: string;
  periodo?: string;
  categoriaEsportiva?: string;
  roles: UserRoles;
  modalidadesInteresse?: string[];
  modalidades?: UserModality[];
  diretoriasModalidades?: Diretoria[];
  diretoriasAdministrativas?: UserDirectorate[];
  onboardingCompleto?: boolean;
  avatar?: string;
  pontos?: number;
  presencas?: number;
  faltas?: number;
  justificadas?: number;
  badge?: "Bronze" | "Prata" | "Ouro" | "Elite";
  ativo?: boolean;
  isLoggedIn: boolean;
  gamification?: GoatGamificationStats;
  criadoEm?: string;
  atualizadoEm?: string;
}

export interface UserModality {
  modalidadeId: string;
  nome: string;
  categoria: "Masculino" | "Feminino";
  status: "ativo" | "pendente" | "inativo";
}

export interface UserDirectorate {
  id: string;
  nome: string;
  cargo: string;
}


export interface Athlete {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
  matricula?: string;
}

export interface GoatEvent {
  id: string;
  nome: string;
  descricao: string;
  data: string;
  horario: string;
  local: string;
  status: "ativo" | "rascunho" | "encerrado";
  vagas: number;
  interessados: number;
}

export interface GoatProduct {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  status: "ativo" | "inativo";
  estoque: number;
}

export interface GoatNotice {
  id: string;
  titulo: string;
  mensagem: string;
  publico: string;
  prioridade: "alta" | "media" | "baixa";
  fixado: boolean;
  autor: string;
  autorId?: string;
  data: string;
}

export interface GoatMovement {
  id: string;
  tipo: "entrada" | "saida";
  descricao: string;
  valor: number;
  data: string;
  status: "aprovado" | "pendente" | "rejeitado";
  categoria: string;
}

export interface SystemConfig {
  siteAtivo: boolean;
  inscricoesAtivas: boolean;
  lojaAtiva: boolean;
  eventosAtivos: boolean;
  rankingAtivo: boolean;
  frequenciaAtiva: boolean;
  nomePlataforma: string;
  nomeAtletica: string;
  instagram: string;
  avisoGlobal: string;
}

export interface GoatLog {
  id: string;
  usuario: string;
  acao: string;
  modulo: string;
  data: string;
  hora: string;
  detalhes: string;
}

export interface GoatNotification {
  id: string;
  userId?: string;
  titulo: string;
  mensagem: string;
  tipo: "solicitacao" | "evento" | "pedido" | "frequencia" | "financeiro" | "aviso";
  lida: boolean;
  data: string;
}

export interface GoatOrder {
  id: string;
  userId: string;
  usuarioNome: string;
  produto: string;
  quantidade: number;
  valorTotal: number;
  status: "pendente" | "pago" | "em produção" | "entregue" | "cancelado";
  data: string;
}

export interface GoatSolicitacao {
  id: string;
  usuarioId: string;
  usuarioNome: string;
  modalidadeId: string;
  modalidadeNome: string;
  categoria: "masculino" | "feminino";
  status: "pendente" | "aprovado" | "recusado";
  data: string;
  origem?: string;
}

export interface GoatActivity {
  id: string;
  tipo: "treino" | "evento" | "reunião" | "jogo" | "aviso";
  titulo: string;
  modalidadeId?: string;
  categoria?: "masculino" | "feminino" | "geral";
  data: string;
  horarioInicio: string;
  horarioFim: string;
  local: string;
  descricao?: string;
  criadoPor?: string;
}

export interface GoatMessage {
  id: string;
  usuario: string;
  usuarioId: string;
  avatar?: string;
  mensagem: string;
  data: string;
  horario: string;
}

export interface GoatChat {
  id: string;
  nome: string;
  tipo: "geral" | "modalidade" | "diretoria" | "adm";
  modalidadeId?: string;
  categoria?: "masculino" | "feminino";
  membros: number;
  ultimaMensagem?: string;
  horarioUltimaMensagem?: string;
  naoLidas: number;
  online?: boolean;
}

export type ApprovalType = "modalidade" | "loja" | "financeiro" | "evento" | "aviso";

export interface GoatApprovalItem {
  id: string;
  tipo: ApprovalType;
  titulo: string;
  solicitante: string;
  data: string;
  status: "pendente" | "aprovado" | "recusado";
  originalId: string; // The ID of the original object (Solicitacao, Pedido, etc)
  detalhes: string;
  valor?: number; // Optional for finance/store
  metadata?: any; // Extra info like modality category, etc
}

export interface GoatReportSummary {
  frequenciaMedia: string;
  atletasAtivos: number;
  eventosAtivos: number;
  produtosVendidos: number;
  receitaEstimada: number;
  pendencias: number;
}

export interface GoatReportItem {
  id: string;
  tipo: "frequencia" | "evento" | "loja" | "financeiro";
  label: string;
  valor1: string | number;
  valor2: string | number;
  status?: string;
  detalhes?: string;
}

export interface GoatDirectorate {
  id: string;
  nome: string;
  descricao: string;
  status: "ativa" | "inativa";
  responsaveis: string[];
  membros: number;
}

export interface CategoryData {
  diretorResponsavel: string;
  diretorId: string;
  atletas: Athlete[];
  diasTreino: string[];
  localTreino: string;
  ativa: boolean;
}

export interface Modality {
  id: string;
  nome: string;
  ativa: boolean;
  categorias: {
    masculino: CategoryData;
    feminino: CategoryData;
  };
}

export interface ModalityRanking {
  posicao: number;
  nome: string;
  pontos: number;
  presencaMedia: string;
}

export interface AthleteRanking {
  posicao: number;
  nome: string;
  modalidade: string;
  categoria: string;
  pontos: number;
  presenca: string;
}

export interface DirectorateRanking {
  posicao: number;
  nome: string;
  pontos: number;
  destaque: string;
}

export interface DashboardCard {
  id: string;
  title: string;
  icon: string;
  roles: string[]; // This will now represent which role flags are needed
  description: string;
  path: string;
}
