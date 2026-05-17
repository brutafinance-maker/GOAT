import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  Hash, 
  Shield, 
  Trophy, 
  Users, 
  ArrowLeft, 
  Edit3, 
  Check, 
  X, 
  LogOut, 
  ShoppingBag, 
  BarChart3,
  Calendar,
  AlertCircle,
  PlusCircle,
  Clock
} from "lucide-react";
import { User, UserModality, GoatSolicitacao, GoatGamificationStats } from "../types";
import { getSolicitacoesByUser } from "../services/solicitacaoService";
import { isFirebaseConfigured } from "../firebase";
import { AvatarUpload, Badge, Card } from "../components/ui";
import { getMockUserGamification } from "../services/gamificationService";

interface PerfilPageProps {
  user: User;
  onBack: () => void;
}

export default function PerfilPage({ user: initialUser, onBack }: PerfilPageProps) {
  const [user, setUser] = useState<User>({
    ...initialUser,
    gamification: initialUser.gamification || getMockUserGamification(initialUser.id)
  });
  const [pendingSolicitations, setPendingSolicitations] = useState<GoatSolicitacao[]>([]);
  const [loading, setLoading] = useState(false);

  const stats = user.gamification!;

  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case 'Elite': return 'elite';
      case 'Ouro': return 'ouro';
      case 'Prata': return 'prata';
      case 'Bronze': return 'bronze';
      default: return 'neutral';
    }
  };

  useEffect(() => {
    if (isFirebaseConfigured && initialUser.id) {
      fetchUserSolicitations();
    }
  }, [initialUser.id]);

  const fetchUserSolicitations = async () => {
    setLoading(true);
    const data = await getSolicitacoesByUser(initialUser.id);
    setPendingSolicitations(data.filter(s => s.status === 'pendente'));
    setLoading(false);
  };

  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [newPhone, setNewPhone] = useState(user.telefone || "");

  const handleSavePhone = () => {
    setUser({ ...user, telefone: newPhone });
    setIsEditingPhone(false);
  };

  const leaveModality = (id: string) => {
    if (window.confirm("Deseja realmente sair desta modalidade?")) {
      setUser({
        ...user,
        modalidades: user.modalidades?.filter(m => m.modalidadeId !== id)
      });
    }
  };

  const requestModality = () => {
    const mod = prompt("Qual modalidade deseja solicitar entrada?");
    if (mod) {
      const newMod: UserModality = {
        modalidadeId: mod.toLowerCase().replace(/\s/g, '-'),
        nome: mod,
        categoria: "Masculino",
        status: "pendente"
      };
      setUser({
        ...user,
        modalidades: [...(user.modalidades || []), newMod]
      });
      alert("Solicitação enviada para a diretoria!");
    }
  };

  return (
    <div className="pb-32 px-4 md:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white/5 rounded-full text-white/40 hover:text-white transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
              Meu <span className="text-accent">Perfil</span>
            </h2>
            <p className="text-muted text-xs font-bold uppercase tracking-widest mt-1">Sua identidade BrutaMed</p>
          </div>
        </div>
        
        <button className="flex items-center gap-2 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 px-6 py-3 rounded-xl border border-red-500/10 transition-all">
          <LogOut size={14} /> Sair do Sistema
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Main Info */}
        <div className="lg:col-span-4 space-y-8">
          {/* Profile Card */}
          <section className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-accent/20" />
            
            <AvatarUpload 
              onImageSelect={(file) => console.log('Novo avatar selecionado:', file)}
              className="mb-6"
            />

            <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-1">{user.nome}</h3>
            <div className="flex items-center justify-center gap-2 mb-6">
              <p className="text-[10px] font-black text-accent uppercase tracking-widest">Membro Ativo</p>
              <Badge variant={getBadgeVariant(stats.badge)} className="px-3 py-1">
                {stats.badge}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
               <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[20px] font-black text-white leading-none">{stats.pontos}</p>
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mt-1">Pontos GOAT</p>
               </div>
               <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[20px] font-black text-accent leading-none">{stats.frequenciaPercentual}%</p>
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mt-1">Frequência</p>
               </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
               {user.roles.adm && <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-500 text-[8px] font-black uppercase rounded-lg">ADM</span>}
               {user.roles.diretor && <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[8px] font-black uppercase rounded-lg">Diretor</span>}
               {user.roles.atleta && <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-black uppercase rounded-lg">Atleta</span>}
            </div>
          </section>

          {/* Contact & Personal */}
          <section className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 space-y-6">
            <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-4">Dados Pessoais</h4>
            
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-accent/10 group-hover:text-accent transition-all">
                  <Mail size={16} />
               </div>
               <div className="flex-grow">
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-0.5">E-mail</p>
                  <p className="text-sm font-bold text-white/80">{user.email}</p>
               </div>
            </div>

            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-accent/10 group-hover:text-accent transition-all">
                  <Phone size={16} />
               </div>
               <div className="flex-grow">
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-0.5">Telefone</p>
                  {isEditingPhone ? (
                    <div className="flex items-center gap-2">
                       <input 
                         title="telefone"
                         type="text" 
                         value={newPhone} 
                         onChange={(e) => setNewPhone(e.target.value)}
                         className="flex-grow bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-sm text-white font-bold outline-none border-accent/40"
                       />
                       <button onClick={handleSavePhone} className="p-1.5 bg-accent text-primary rounded-lg hover:scale-105 transition-all">
                         <Check size={14} />
                       </button>
                       <button onClick={() => setIsEditingPhone(false)} className="p-1.5 bg-white/10 text-white rounded-lg hover:bg-white/20">
                         <X size={14} />
                       </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                       <p className="text-sm font-bold text-white/80">{user.telefone}</p>
                       <button onClick={() => setIsEditingPhone(true)} className="text-white/20 hover:text-accent transition-colors">
                          <Edit3 size={14} />
                       </button>
                    </div>
                  )}
               </div>
            </div>

            <div className="flex items-center gap-4 group border-t border-white/5 pt-6">
               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40">
                  <Hash size={16} />
               </div>
               <div className="flex-grow">
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-0.5">Matrícula</p>
                  <p className="text-sm font-bold text-white/80">{user.matricula}</p>
               </div>
            </div>
          </section>
        </div>

        {/* Right Column - Vinculos & Activity */}
        <div className="lg:col-span-8 space-y-8">
           {/* Modalities */}
           <section className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[3rem] p-8 md:p-10">
              <div className="flex items-center justify-between mb-8">
                 <h4 className="text-[10px] font-black text-accent uppercase tracking-[0.3em] flex items-center gap-2">
                    <Trophy size={14} /> Minhas Modalidades
                 </h4>
                 <button 
                  onClick={requestModality}
                  className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-white/40 hover:text-accent transition-all"
                 >
                    <PlusCircle size={14} /> Solicitar Nova
                 </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {user.modalidades?.map((mod) => (
                   <div key={mod.modalidadeId} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                            <Shield size={24} />
                         </div>
                         <div>
                            <h5 className="text-sm font-black text-white uppercase">{mod.nome}</h5>
                            <div className="flex items-center gap-2">
                               <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">{mod.categoria}</span>
                               <span className={`w-1 h-1 rounded-full ${mod.status === 'ativo' ? 'bg-emerald-400' : 'bg-yellow-400'}`} />
                               <span className={`text-[8px] font-black uppercase ${mod.status === 'ativo' ? 'text-emerald-400' : 'text-yellow-400'}`}>{mod.status}</span>
                            </div>
                         </div>
                      </div>
                      <button 
                        onClick={() => leaveModality(mod.modalidadeId)}
                        className="p-2 text-white/10 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"
                      >
                         <Trash2Icon size={16} />
                      </button>
                   </div>
                 ))}
                 {(!user.modalidades || user.modalidades.length === 0) && (
                    <div className="col-span-full py-12 text-center bg-white/5 border border-dashed border-white/10 rounded-2xl">
                       <AlertCircle className="mx-auto text-white/10 mb-4" size={32} />
                       <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Nenhuma modalidade vinculada</p>
                    </div>
                 )}
              </div>

              {/* Pending Solicitations */}
              {pendingSolicitations.length > 0 && (
                <div className="mt-12 space-y-6">
                   <h5 className="text-[10px] font-black text-yellow-500 uppercase tracking-[0.3em] flex items-center gap-2">
                      <Clock size={14} /> Aguardando Aprovação
                   </h5>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {pendingSolicitations.map(sol => (
                        <div key={sol.id} className="bg-yellow-500/5 border border-yellow-500/10 rounded-2xl p-6 flex flex-col gap-3">
                           <div className="flex items-center justify-between">
                              <span className="text-sm font-black text-white uppercase italic">{sol.modalidadeNome}</span>
                              <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-[7px] font-black uppercase rounded tracking-widest">Pendente</span>
                           </div>
                           <div className="text-[8px] font-bold text-white/40 uppercase tracking-widest italic">{sol.categoria}</div>
                        </div>
                      ))}
                   </div>
                </div>
              )}
           </section>

            {/* Directorates */}
            <section className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[3rem] p-8 md:p-10">
               <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
                  <Users size={14} /> Minhas Diretorias
               </h4>

               <div className="space-y-4">
                  {user.diretorias_vinculadas?.map((dir) => (
                     <div key={dir.id} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center justify-between hover:bg-white/10 transition-all">
                        <div className="flex items-center gap-6">
                           <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                              <Shield size={24} />
                           </div>
                           <div>
                              <h5 className="text-base font-black text-white uppercase mb-1">{dir.nome}</h5>
                              <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[8px] font-black uppercase rounded-md tracking-widest">
                                 Cargo: {dir.cargo}
                              </span>
                           </div>
                        </div>
                        <ChevronRightIcon className="text-white/20" size={20} />
                     </div>
                  ))}

                  {user.diretoriasModalidades?.map((dir, idx) => (
                    <div key={`mod-${idx}`} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center justify-between hover:bg-white/10 transition-all">
                      <div className="flex items-center gap-6">
                         <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                            <Trophy size={24} />
                         </div>
                         <div>
                            <h5 className="text-base font-black text-white uppercase mb-1">Diretoria de Modalidade</h5>
                            <span className="px-3 py-1 bg-accent/10 text-accent text-[8px] font-black uppercase rounded-md tracking-widest leading-none">
                               {dir.modalidadeId} • {dir.categoria}
                            </span>
                         </div>
                      </div>
                      <ChevronRightIcon className="text-white/20" size={20} />
                    </div>
                  ))}

                  {(!user.diretorias_vinculadas?.length && !user.diretoriasModalidades?.length) && (
                     <p className="text-muted text-[10px] uppercase font-black tracking-widest italic opacity-20 py-4 text-center">Nenhum cargo de diretoria vinculado</p>
                  )}
               </div>
            </section>

           {/* Future Sections Placeholders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                       <BarChart3 size={20} />
                    </div>
                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Estatísticas de Presença</h5>
                 </div>
                 
                 <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                       <p className="text-lg font-black text-white">{stats.presencas}</p>
                       <p className="text-[7px] font-black text-white/20 uppercase tracking-widest">Presenças</p>
                    </div>
                    <div className="text-center">
                       <p className="text-lg font-black text-red-500">{stats.faltas}</p>
                       <p className="text-[7px] font-black text-white/20 uppercase tracking-widest">Faltas</p>
                    </div>
                    <div className="text-center">
                       <p className="text-lg font-black text-blue-400">{stats.justificadas}</p>
                       <p className="text-[7px] font-black text-white/20 uppercase tracking-widest">Justific.</p>
                    </div>
                 </div>

                 <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                    <div 
                      className="h-full bg-accent transition-all duration-1000" 
                      style={{ width: `${stats.frequenciaPercentual}%` }} 
                    />
                 </div>
                 <div className="flex justify-between items-center text-[8px] font-black uppercase text-white/40 tracking-widest">
                    <span>Performance: {stats.frequenciaPercentual}%</span>
                    <span className={stats.frequenciaPercentual >= 75 ? "text-emerald-400" : "text-yellow-500"}>
                      {stats.frequenciaPercentual >= 75 ? "Acima da média" : "Abaixo da meta"}
                    </span>
                 </div>
              </section>

              <section className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                       <Trophy size={20} />
                    </div>
                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Progresso Goat</h5>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Próxima Badge</p>
                       <p className="text-[9px] font-black text-accent uppercase tracking-widest">
                         {stats.badge === "Elite" ? "Nível Máximo" : "Próximo Nível"}
                       </p>
                    </div>
                    
                    {stats.badge !== "Elite" && (
                      <>
                        <div className="flex justify-between items-end mb-1">
                           <Badge variant={getBadgeVariant(stats.badge)}>{stats.badge}</Badge>
                           <span className="text-[8px] font-black text-white/20">
                             {stats.pontos} / {stats.badge === "Bronze" ? 51 : stats.badge === "Prata" ? 121 : 251} PTS
                           </span>
                        </div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                           <div 
                             className="h-full bg-accent" 
                             style={{ width: `${(stats.pontos / (stats.badge === "Bronze" ? 51 : stats.badge === "Prata" ? 121 : 251)) * 100}%` }} 
                           />
                        </div>
                      </>
                    )}
                    
                    <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest leading-relaxed pt-2">
                       {stats.badge === "Elite" 
                         ? "Você atingiu o topo! Continue mantendo sua performance impecável."
                         : `Faltam ${Math.max(0, (stats.badge === "Bronze" ? 51 : stats.badge === "Prata" ? 121 : 251) - stats.pontos)} pontos para subir de categoria.`}
                    </p>
                 </div>
              </section>
           </div>
        </div>
      </div>
    </div>
  );
}

// Minimal Icons component for local use if not imported
function Trash2Icon({ size }: { size: number }) {
  return <X size={size} />;
}

function ChevronRightIcon({ className, size }: { className?: string, size: number }) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
