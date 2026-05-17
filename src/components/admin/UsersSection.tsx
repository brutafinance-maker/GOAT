import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  UserPlus, 
  Shield, 
  ShieldCheck, 
  User as UserIcon, 
  CheckCircle2, 
  XCircle,
  Eye,
  ArrowLeft,
  Settings2,
  Lock,
  Trophy
} from "lucide-react";
import { UserRoles, Diretoria } from "../../types";
import { MOCK_MODALITIES } from "../../constants";

interface ManagedUser {
  id: string;
  nome: string;
  email: string;
  roles: UserRoles;
  ativo: boolean;
  modalidade: string;
  diretoriasModalidades?: Diretoria[];
}

const MOCK_USERS: ManagedUser[] = [
  {
    id: "1",
    nome: "Enge",
    email: "enge@email.com",
    roles: { atleta: true, diretor: true, adm: true, financeiro: true },
    ativo: true,
    modalidade: "Geral",
    diretoriasModalidades: []
  },
  {
    id: "2",
    nome: "Maria",
    email: "maria@email.com",
    roles: { atleta: true, diretor: true, adm: false, financeiro: false },
    ativo: true,
    modalidade: "Vôlei",
    diretoriasModalidades: [{ modalidadeId: "volei", categoria: "feminino" }]
  },
  {
    id: "3",
    nome: "João",
    email: "joao@email.com",
    roles: { atleta: true, diretor: true, adm: false, financeiro: false },
    ativo: true,
    modalidade: "Futsal",
    diretoriasModalidades: [{ modalidadeId: "futsal", categoria: "masculino" }]
  },
  {
    id: "4",
    nome: "Lucas",
    email: "lucas@email.com",
    roles: { atleta: true, diretor: false, adm: false, financeiro: false },
    ativo: false,
    modalidade: "Nenhuma"
  }
];

interface UsersSectionProps {
  onBack: () => void;
}

export default function UsersSection({ onBack }: UsersSectionProps) {
  const [users, setUsers] = useState<ManagedUser[]>(MOCK_USERS);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("Todos");
  const [statusFilter, setStatusFilter] = useState<string>("Todos");
  
  const [selectedUser, setSelectedUser] = useState<ManagedUser | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);

  // Modality Selection for Directors
  const [selectedModId, setSelectedModId] = useState("futsal");
  const [selectedCat, setSelectedCat] = useState<"masculino" | "feminino">("masculino");

  // Filter Logic
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           user.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesRole = true;
      if (roleFilter !== "Todos") {
        const flag = roleFilter.toLowerCase() as keyof UserRoles;
        matchesRole = user.roles[flag] === true;
      }

      const matchesStatus = statusFilter === "Todos" || 
                           (statusFilter === "Ativo" && user.ativo) || 
                           (statusFilter === "Bloqueado" && !user.ativo);
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  const toggleUserStatus = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ativo: !u.ativo } : u));
  };

  const toggleRole = (userId: string, roleKey: keyof UserRoles) => {
    setUsers(prev => prev.map(u => u.id === userId ? { 
      ...u, 
      roles: { ...u.roles, [roleKey]: !u.roles[roleKey] } 
    } : u));
    
    if (selectedUser?.id === userId) {
      setSelectedUser(prev => prev ? {
        ...prev,
        roles: { ...prev.roles, [roleKey]: !prev.roles[roleKey] }
      } : null);
    }
  };

  const addDirectorship = (userId: string, modId: string, cat: "masculino" | "feminino") => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const existing = u.diretoriasModalidades || [];
        if (existing.some(d => d.modalidadeId === modId && d.categoria === cat)) return u;
        return { ...u, diretoriasModalidades: [...existing, { modalidadeId: modId, categoria: cat }] };
      }
      return u;
    }));

    if (selectedUser?.id === userId) {
      setSelectedUser(prev => {
        if (!prev) return null;
        const existing = prev.diretoriasModalidades || [];
        if (existing.some(d => d.modalidadeId === modId && d.categoria === cat)) return prev;
        return { ...prev, diretoriasModalidades: [...existing, { modalidadeId: modId, categoria: cat }] };
      });
    }
  };

  const removeDirectorship = (userId: string, modId: string, cat: "masculino" | "feminino") => {
    setUsers(prev => prev.map(u => u.id === userId ? {
      ...u,
      diretoriasModalidades: u.diretoriasModalidades?.filter(d => !(d.modalidadeId === modId && d.categoria === cat))
    } : u));

    if (selectedUser?.id === userId) {
      setSelectedUser(prev => prev ? {
        ...prev,
        diretoriasModalidades: prev.diretoriasModalidades?.filter(d => !(d.modalidadeId === modId && d.categoria === cat))
      } : null);
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "adm": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "diretor": return "bg-accent/10 text-accent border-accent/20";
      case "atleta": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      default: return "bg-white/5 text-muted border-white/10";
    }
  };

  const UserBadges = ({ roles }: { roles: UserRoles }) => (
    <div className="flex flex-wrap gap-1">
      {roles.atleta && <span className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase border ${getRoleBadge("atleta")}`}>Atleta</span>}
      {roles.diretor && <span className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase border ${getRoleBadge("diretor")}`}>Diretor</span>}
      {roles.adm && <span className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase border ${getRoleBadge("adm")}`}>Adm</span>}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Sub Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-muted text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors"
        >
          <ArrowLeft size={14} /> Voltar ao Painel
        </button>
        <div className="flex items-center gap-3">
          <button className="bg-accent text-primary p-3 rounded-xl flex items-center gap-2 font-black uppercase tracking-widest text-[10px] hover-glow transition-all">
            <UserPlus size={16} /> Novo Usuário
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-accent transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Buscar por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/50 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/30 transition-all text-sm"
          />
        </div>
        
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <select 
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full bg-secondary/50 border border-white/5 rounded-2xl px-4 py-4 outline-none appearance-none text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              <option>Todos</option>
              <option>Atleta</option>
              <option>Diretor</option>
              <option>Adm</option>
            </select>
          </div>
          <div className="flex-1 relative">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-secondary/50 border border-white/5 rounded-2xl px-4 py-4 outline-none appearance-none text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              <option>Todos</option>
              <option>Ativo</option>
              <option>Bloqueado</option>
            </select>
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-secondary/30 rounded-[2.5rem] border border-white/5 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-white/40">Usuário</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-white/40">Cargos</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-white/40">Modalidade</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-white/40">Status</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-white/40 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-secondary flex items-center justify-center font-black text-accent text-sm">
                      {u.nome.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-black text-sm text-white">{u.nome}</p>
                      <p className="text-[10px] text-muted font-bold">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <UserBadges roles={u.roles} />
                </td>
                <td className="px-8 py-6">
                  <span className="text-xs font-bold text-white/60">{u.modalidade}</span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${u.ativo ? "bg-accent" : "bg-red-500"}`} />
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {u.ativo ? "Ativo" : "Bloqueado"}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => { setSelectedUser(u); setIsRoleModalOpen(true); }}
                      className="p-2 hover:bg-accent/10 hover:text-accent rounded-lg transition-all text-white/30" title="Gerenciar Roles">
                      <Settings2 size={16} />
                    </button>
                    <button 
                      onClick={() => toggleUserStatus(u.id)}
                      className={`p-2 rounded-lg transition-all ${u.ativo ? "hover:bg-red-500/10 hover:text-red-500 text-white/30" : "hover:bg-accent/10 hover:text-accent text-red-500"}`}
                      title={u.ativo ? "Bloquear" : "Ativar"}
                    >
                      {u.ativo ? <Lock size={16} /> : <CheckCircle2 size={16} />}
                    </button>
                    <button 
                      onClick={() => { setSelectedUser(u); setIsDetailsOpen(true); }}
                      className="p-2 hover:bg-blue-500/10 hover:text-blue-400 rounded-lg transition-all text-white/30" title="Ver Detalhes">
                      <Eye size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-4 lg:hidden">
        {filteredUsers.map((u) => (
          <div key={u.id} className="bg-secondary/40 border border-white/5 rounded-3xl p-6 relative overflow-hidden">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center font-black text-accent">
                  {u.nome.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-black text-white">{u.nome}</h4>
                  <p className="text-[10px] text-muted font-bold uppercase tracking-wider">{u.email}</p>
                </div>
             </div>
             
             <div className="grid grid-cols-1 gap-4 mb-6 pt-4 border-t border-white/5">
                <div>
                  <p className="text-[8px] font-black uppercase text-white/20 mb-2">Cargos</p>
                  <UserBadges roles={u.roles} />
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-[8px] font-black uppercase text-white/20 mb-1">Status</p>
                    <span className={`text-[10px] font-black uppercase ${u.ativo ? "text-accent" : "text-red-500"}`}>
                      {u.ativo ? "• Ativo" : "• Bloqueado"}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] font-black uppercase text-white/20 mb-1">Modalidade</p>
                    <span className="text-[10px] font-black uppercase text-white/60">{u.modalidade}</span>
                  </div>
                </div>
             </div>

             <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => { setSelectedUser(u); setIsDetailsOpen(true); }}
                  className="bg-white/5 py-3 rounded-xl flex flex-col items-center justify-center gap-1 hover:bg-white/10 transition-all">
                  <Eye size={14} className="text-blue-400" />
                  <span className="text-[7px] font-black uppercase">Detalhes</span>
                </button>
                <button 
                  onClick={() => { setSelectedUser(u); setIsRoleModalOpen(true); }}
                  className="bg-white/5 py-3 rounded-xl flex flex-col items-center justify-center gap-1 hover:bg-white/10 transition-all">
                  <Settings2 size={14} className="text-accent" />
                  <span className="text-[7px] font-black uppercase">Cargos</span>
                </button>
                <button 
                  onClick={() => toggleUserStatus(u.id)}
                  className="bg-white/5 py-3 rounded-xl flex flex-col items-center justify-center gap-1 hover:bg-white/10 transition-all">
                  {u.ativo ? <Lock size={14} className="text-red-400" /> : <CheckCircle2 size={14} className="text-accent" />}
                  <span className="text-[7px] font-black uppercase">{u.ativo ? "Bloquear" : "Ativar"}</span>
                </button>
             </div>
          </div>
        ))}
      </div>

      {/* Role Management Modal (Multi-Select) */}
      <AnimatePresence>
        {isRoleModalOpen && selectedUser && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsRoleModalOpen(false); setSelectedUser(null); }}
              className="absolute inset-0 bg-primary/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-secondary border border-white/10 rounded-[2.5rem] p-8 shadow-2xl"
            >
              <h3 className="text-xl font-black mb-1">Cargos & Permissões</h3>
              <p className="text-muted text-xs mb-8">Gerencie as múltiplas funções de <span className="text-white font-bold">{selectedUser.nome}</span></p>
              
              <div className="space-y-3 mb-10">
                {[
                  { key: "atleta" as keyof UserRoles, label: "Atleta", icon: Trophy, color: "text-emerald-400" },
                  { key: "diretor" as keyof UserRoles, label: "Diretor", icon: ShieldCheck, color: "text-accent" },
                  { key: "adm" as keyof UserRoles, label: "Administrador", icon: Shield, color: "text-red-400" },
                ].map((role) => (
                  <button
                    key={role.key}
                    onClick={() => toggleRole(selectedUser.id, role.key)}
                    className={`w-full p-5 rounded-2xl border text-left flex items-center justify-between group transition-all ${
                      selectedUser.roles[role.key]
                        ? "bg-white/10 border-white/20 text-white font-black" 
                        : "bg-white/5 border-white/5 text-white/20 hover:border-white/10 hover:text-white/40"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <role.icon size={20} className={selectedUser.roles[role.key] ? role.color : "text-white/20"} />
                      <span className="uppercase tracking-widest text-xs">{role.label}</span>
                    </div>
                    <div className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                      selectedUser.roles[role.key] 
                        ? "bg-accent border-accent text-primary" 
                        : "bg-transparent border-white/10"
                    }`}>
                      {selectedUser.roles[role.key] && <CheckCircle2 size={14} />}
                    </div>
                  </button>
                ))}
              </div>

              {/* Modality Directorship Management */}
              {selectedUser.roles.diretor && (
                <div className="mb-10 space-y-4 pt-4 border-t border-white/5">
                   <div>
                      <label className="text-[9px] font-black uppercase text-white/20 mb-2 block tracking-widest">Atribuir Diretoria de Modalidade</label>
                      <div className="space-y-2">
                         <select 
                            value={selectedModId} 
                            onChange={e => setSelectedModId(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none text-[10px] font-bold text-white uppercase"
                         >
                            {MOCK_MODALITIES.map(m => <option key={m.id} value={m.id}>{m.nome}</option>)}
                         </select>
                         <div className="flex gap-2">
                            <button 
                               onClick={() => setSelectedCat("masculino")}
                               className={`flex-1 py-3 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all ${selectedCat === "masculino" ? "bg-blue-500/10 border-blue-500/30 text-blue-400" : "bg-white/5 border-white/5 text-white/20"}`}
                            >
                               Masculino
                            </button>
                            <button 
                               onClick={() => setSelectedCat("feminino")}
                               className={`flex-1 py-3 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all ${selectedCat === "feminino" ? "bg-pink-500/10 border-pink-500/30 text-pink-400" : "bg-white/5 border-white/5 text-white/20"}`}
                            >
                               Feminino
                            </button>
                         </div>
                         <button 
                            onClick={() => addDirectorship(selectedUser.id, selectedModId, selectedCat)}
                            className="w-full py-3 bg-white/10 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest text-accent hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                         >
                            <UserPlus size={14} /> Atribuir Categoria
                         </button>
                      </div>
                   </div>

                   <div className="space-y-2 max-h-32 overflow-y-auto no-scrollbar">
                      {selectedUser.diretoriasModalidades?.map((d, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl">
                           <div className="flex flex-col">
                              <span className="text-[9px] font-black text-white uppercase italic">{MOCK_MODALITIES.find(m => m.id === d.modalidadeId)?.nome}</span>
                              <span className="text-[7px] font-bold text-white/40 uppercase">{d.categoria}</span>
                           </div>
                           <button 
                            onClick={() => removeDirectorship(selectedUser.id, d.modalidadeId, d.categoria)}
                            className="p-2 text-white/20 hover:text-red-500 transition-colors"
                           >
                              <XCircle size={14} />
                           </button>
                        </div>
                      ))}
                      {(!selectedUser.diretoriasModalidades || selectedUser.diretoriasModalidades.length === 0) && (
                        <p className="text-[8px] text-center text-white/20 uppercase font-black py-2">Nenhuma diretoria atribuída</p>
                      )}
                   </div>
                   <p className="text-[7px] font-medium text-white/20 italic leading-relaxed">
                      * Em sistemas reais, esta alteração será persistida em: <br/> 
                      <span className="text-accent/40 font-mono">users/&#123;uid&#125;.diretoriasModalidades</span>
                   </p>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => { setIsRoleModalOpen(false); setSelectedUser(null); }}
                  className="w-full py-4 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all"
                >
                  Salvar Alterações
                  {/* FUTURE: Real save would be updateDoc logic here */}
                </button>
                <button 
                  onClick={() => { setIsRoleModalOpen(false); setSelectedUser(null); }}
                  className="w-full py-2 rounded-xl text-[8px] font-black uppercase tracking-widest text-muted hover:text-white transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Details Modal */}
      <AnimatePresence>
        {isDetailsOpen && selectedUser && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDetailsOpen(false)}
              className="absolute inset-0 bg-primary/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="relative w-full max-w-md bg-secondary border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <div className="h-32 bg-gradient-to-br from-accent to-accent/60 p-8 flex items-center justify-end">
                 <button onClick={() => setIsDetailsOpen(false)} className="bg-primary/20 p-2 rounded-full text-white hover:scale-110 transition-transform">
                   <ArrowLeft size={20} className="rotate-180" />
                 </button>
              </div>
              
              <div className="px-8 pb-10 -mt-10">
                <div className="w-24 h-24 rounded-3xl bg-secondary border-4 border-primary flex items-center justify-center text-3xl font-black text-accent mb-6 shadow-xl">
                  {selectedUser.nome.substring(0, 2).toUpperCase()}
                </div>
                
                <h3 className="text-2xl font-black mb-1">{selectedUser.nome}</h3>
                <p className="text-muted font-bold text-sm mb-8">{selectedUser.email}</p>
                
                <div className="grid grid-cols-2 gap-6 mb-10">
                   <div className="col-span-2">
                      <p className="text-[10px] font-black uppercase text-white/20 mb-2">Cargos Ativos</p>
                      <UserBadges roles={selectedUser.roles} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase text-white/20 mb-2">Modalidade</p>
                      <span className="text-sm font-black text-white">{selectedUser.modalidade}</span>
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase text-white/20 mb-2">Status da Conta</p>
                      <span className={`text-sm font-black ${selectedUser.ativo ? "text-accent" : "text-red-500"}`}>
                        {selectedUser.ativo ? "Ativo" : "Bloqueado"}
                      </span>
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase text-white/20 mb-2">ID Sistema</p>
                      <span className="text-[10px] font-mono text-muted">#USR-{selectedUser.id}</span>
                   </div>
                </div>

                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                   <p className="text-[10px] font-black uppercase text-white/30 mb-4">Acessos Habilitados</p>
                   <div className="space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-black uppercase">
                        <span>Painel Administrativo</span>
                        {selectedUser.roles.adm ? <CheckCircle2 className="text-accent" size={14} /> : <XCircle className="text-red-500" size={14} />}
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-black uppercase">
                        <span>Gestão de Diretoria</span>
                        {selectedUser.roles.diretor ? <CheckCircle2 className="text-accent" size={14} /> : <XCircle className="text-red-500" size={14} />}
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-black uppercase">
                        <span>Módulos de Atleta</span>
                        {selectedUser.roles.atleta ? <CheckCircle2 className="text-accent" size={14} /> : <XCircle className="text-red-500" size={14} />}
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
