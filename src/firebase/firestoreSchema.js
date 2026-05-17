/**
 * FIRESTORE SCHEMA REFERENCE - GOAT / BRUTAMED
 * 
 * Este arquivo serve como documentação da estrutura de dados para o Firebase Firestore.
 * 
 * REGRAS CRÍTICAS:
 * 1. Coleção 'users': O ID do documento DEVE ser o UID do Firebase Auth. Nunca use addDoc para criar usuários.
 *    Use: setDoc(doc(db, "users", uid), userData).
 * 2. Solicitações: Um usuário não ganha acesso a uma modalidade até que a solicitação seja aprovada.
 * 3. Diretores: Vinculados por modalidadeId e categoria (masculino/feminino).
 * 4. Permissões: 
 *    - ADM: Leitura e escrita em tudo.
 *    - Diretor: Limitado às suas modalidades/categorias.
 *    - Financeiro: Limitado ao módulo financeiro e pedidos.
 *    - Atleta: Leitura dos próprios dados e áreas públicas (Avisos, Eventos, Loja).
 */

// 1. users/{uid}
const UserDoc = {
  uid: "ID_DO_AUTH",
  nome: "João Silva",
  email: "joao@email.com",
  telefone: "(11) 99999-9999",
  matricula: "2024001",
  curso: "Medicina",
  periodo: "4º",
  categoriaEsportiva: "atleta", // ou "diretoria"
  roles: {
    atleta: true,
    diretor: false,
    adm: false,
    financeiro: false
  },
  modalidadesInteresse: ["futsal", "basquete"],
  modalidades: [
    { modalidadeId: "futsal", nome: "Futsal", categoria: "masculino", status: "ativo" }
  ],
  diretoriasModalidades: [
    // Se for diretor de alguma modalidade específica
    { modalidadeId: "futsal", categoria: "masculino" }
  ],
  diretoriasAdministrativas: [
    // Se for diretor de uma área (Financeiro, Marketing, etc)
    { id: "marketing", nome: "Marketing", cargo: "Coordenador" }
  ],
  ativo: true,
  criadoEm: "serverTimestamp()",
  atualizadoEm: "serverTimestamp()"
};

// 2. modalidades/{modalidadeId}
const ModalityDoc = {
  id: "futsal",
  nome: "Futsal",
  ativa: true,
  criadoEm: "serverTimestamp()",
  atualizadoEm: "serverTimestamp()"
};

// 3. modalidades/{modalidadeId}/categorias/{categoria}
// categoria: "masculino" ou "feminino"
const CategoryDoc = {
  categoria: "masculino",
  diretorIds: ["uid1", "uid2"],
  diasTreino: "Segundas e Quartas",
  localTreino: "Ginásio Principal",
  ativa: true
};

// 4. modalidades/{modalidadeId}/categorias/{categoria}/atletas/{userId}
const AthleteInModalityDoc = {
  userId: "uid_do_usuario",
  nome: "João Silva",
  status: "ativo",
  entrouEm: "serverTimestamp()"
};

// 5. solicitacoes/{solicitacaoId}
const SolicitacaoDoc = {
  usuarioId: "uid_do_atleta",
  usuarioNome: "João Silva",
  modalidadeId: "futsal",
  modalidadeNome: "Futsal",
  categoria: "masculino",
  status: "pendente", // "pendente", "aprovado", "recusado"
  origem: "cadastro", // "cadastro" ou "inscricao_manual"
  criadoEm: "serverTimestamp()",
  avaliadoPor: "uid_do_adm_ou_diretor",
  avaliadoEm: "serverTimestamp()",
  motivoRecusa: "Documentação pendente"
};

// 6. frequencias/{frequenciaId}
const FrequenciaDoc = {
  modalidadeId: "futsal",
  categoria: "masculino",
  data: "2026-05-17",
  criadoPor: "uid_do_diretor",
  criadoEm: "serverTimestamp()"
};

// 7. frequencias/{frequenciaId}/registros/{userId}
const AttendanceRecordDoc = {
  userId: "uid_do_atleta",
  nome: "João Silva",
  status: "presente", // "presente", "falta", "justificado"
  atualizadoEm: "serverTimestamp()"
};

// 8. eventos/{eventoId}
const EventDoc = {
  nome: "Intermed 2026",
  descricao: "Maior evento esportivo universitário.",
  data: "2026-10-15",
  horario: "08:00",
  local: "São Paulo - SP",
  status: "rascunho", // "rascunho", "publicado", "encerrado"
  vagas: 200,
  interessados: 154,
  criadoPor: "uid_do_adm",
  criadoEm: "serverTimestamp()",
  atualizadoEm: "serverTimestamp()"
};

// 9. produtos/{produtoId}
const ProductDoc = {
  nome: "Camiseta BrutaMed 2026",
  descricao: "Camiseta oficial da atlética.",
  preco: 89.90,
  categoria: "Vestuário",
  status: "disponivel", // "disponivel", "esgotado", "oculto"
  estoque: 50,
  criadoPor: "uid_do_financeiro",
  criadoEm: "serverTimestamp()",
  atualizadoEm: "serverTimestamp()"
};

// 10. pedidos/{pedidoId}
const OrderDoc = {
  userId: "uid_do_usuario",
  usuarioNome: "Julia Amorim",
  produtoId: "id_do_produto",
  produtoNome: "Camiseta BrutaMed 2026",
  quantidade: 1,
  valorTotal: 89.90,
  status: "pendente", // "pendente", "pago", "entregue", "cancelado"
  criadoEm: "serverTimestamp()",
  atualizadoEm: "serverTimestamp()"
};

// 11. avisos/{avisoId}
const NoticeDoc = {
  titulo: "Manutenção do Ginásio",
  mensagem: "O ginásio passará por reformas na próxima semana.",
  publico: "Todos", // "Todos", "Diretoria", "Futsal Masculino", etc
  prioridade: "alta", // "baixa", "media", "alta"
  fixado: true,
  autorId: "uid_do_autor",
  autorNome: "Presidência",
  criadoEm: "serverTimestamp()",
  atualizadoEm: "serverTimestamp()"
};

// 12. notificacoes/{notificacaoId}
const NotificationDoc = {
  userId: "uid_do_usuario",
  titulo: "Sua inscrição foi aprovada!",
  mensagem: "Bem-vindo ao time de Futsal Masculino.",
  tipo: "sistema", // "sistema", "loja", "esporte"
  lida: false,
  criadoEm: "serverTimestamp()"
};

// 13. financeiro/movimentacoes/{movimentacaoId}
const TransactionDoc = {
  tipo: "saida", // "entrada" ou "saida"
  descricao: "Compra de bolas de basquete",
  valor: 350.00,
  data: "2026-05-17",
  categoria: "Material Esportivo",
  status: "pendente", // "pendente" ou "aprovado"
  criadoPor: "uid_do_usuario",
  aprovadoPor: "uid_do_adm",
  criadoEm: "serverTimestamp()",
  atualizadoEm: "serverTimestamp()"
};

// 14. configuracoes/sistema
const SystemConfigDoc = {
  siteAtivo: true,
  inscricoesAtivas: true,
  lojaAtiva: true,
  eventosAtivos: true,
  rankingAtivo: true,
  frequenciaAtiva: true,
  nomePlataforma: "GOAT",
  nomeAtletica: "BrutaMed",
  instagram: "@atletica_brutamed",
  avisoGlobal: "Preparem-se para o Intermed!",
  atualizadoPor: "uid_do_adm",
  atualizadoEm: "serverTimestamp()"
};

// 15. logs/{logId}
const LogDoc = {
  usuarioId: "uid_do_usuario",
  usuarioNome: "João Silva",
  acao: "Aprovação de Atleta",
  modulo: "Central de Aprovações",
  detalhes: "Aprovou Lucas Oliveira em Futsal Masculino",
  criadoEm: "serverTimestamp()"
};
