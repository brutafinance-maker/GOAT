import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  ArrowLeft, 
  Users, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  XCircle,
  ChevronRight,
  UserPlus
} from "lucide-react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { User, Modality, CategoryData, Athlete, GoatSolicitacao } from "../types";
import { MOCK_MODALITIES, isDiretorDaCategoria, isAdm } from "../constants";
import { isFirebaseConfigured } from "../firebase";
import { createSolicitacao } from "../services/solicitacaoService";
import { getAthletesByModality } from "../services/userService";

interface ModalidadesPageProps {
  user: User;
  onBack: () => void;
}

export default function ModalidadesPage({ user, onBack }: ModalidadesPageProps) {
  const [modalities, setModalities] = useState<Modality[]>(MOCK_MODALITIES);
  const [selectedModality, setSelectedModality] = useState<Modality | null>(null);
  const [athletesMap, setAthletesMap] = useState<Record<string, any[]>>({});
  const [countsMap, setCountsMap] = useState<Record<string, number>>({});
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Fetch counts on mount
  useEffect(() => {
    if (isFirebaseConfigured) {
      fetchAllAthleteCounts();
    }
  }, []);

  const fetchAllAthleteCounts = async () => {
    try {
      const q = query(collection(db, "users"), where("roles.atleta", "==", true));
      const querySnapshot = await getDocs(q);
      const counts: Record<string, number> = {};
      querySnapshot.docs.forEach(docSnap => {
        const data = docSnap.data();
        if (data.modalidadeAtivaIds && Array.isArray(data.modalidadeAtivaIds)) {
          data.modalidadeAtivaIds.forEach((key: string) => {
            counts[key] = (counts[key] || 0) + 1;
          });
        }
      });
      setCountsMap(counts);
    } catch (err) {
      console.error("Error fetching athlete counts:", err);
    }
  };

  // Fetch athletes when a modality is selected
  useEffect(() => {
    if (selectedModality && isFirebaseConfigured) {
      fetchAthletesForSelected();
    }
  }, [selectedModality]);

  const fetchAthletesForSelected = async () => {
    if (!selectedModality) return;
    setLoading(true);
    
    const masAthletes = await getAthletesByModality(selectedModality.id, "masculino");
    const femAthletes = await getAthletesByModality(selectedModality.id, "feminino");
    
    setAthletesMap(prev => ({
      ...prev,
      [`${selectedModality.id}_masculino`]: masAthletes,
      [`${selectedModality.id}_feminino`]: femAthletes
    }));
    setLoading(false);
  };

  // Registration Form State
  const [regForm, setRegForm] = useState({
    modalidadeId: "",
    categoria: "masculino" as "masculino" | "feminino"
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.modalidadeId) return;

    setLoading(true);
    try {
      if (isFirebaseConfigured) {
        const mod = modalities.find(m => m.id === regForm.modalidadeId);
        await createSolicitacao({
          usuarioId: user.id,
          usuarioNome: user.nome,
          modalidadeId: regForm.modalidadeId,
          modalidadeNome: mod?.nome || "Modalidade",
          categoria: regForm.categoria,
          status: "pendente",
          origem: "inscricao_manual"
        } as any);
        alert("Solicitação enviada com sucesso! Aguarde a aprovação da diretoria.");
      } else {
        // Mock fallback
        setModalities(prev => prev.map(mod => {
          if (mod.id === regForm.modalidadeId) {
            const cat = regForm.categoria;
            const newAthlete: Athlete = { id: user.id, nome: user.nome, email: user.email };
            if (mod.categorias[cat].atletas.some(a => a.id === user.id)) return mod;
            return {
              ...mod,
              categorias: {
                ...mod.categorias,
                [cat]: {
                  ...mod.categorias[cat],
                  atletas: [...mod.categorias[cat].atletas, newAthlete]
                }
              }
            };
          }
          return mod;
        }));
        alert(`[MOCK] Solicitação de inscrição enviada para ${regForm.modalidadeId} (${regForm.categoria})!`);
      }
    } catch (err) {
      alert("Erro ao enviar solicitação.");
    } finally {
      setLoading(false);
      setIsRegisterModalOpen(false);
    }
  };

  const CategoryBlock = ({ modId, category, data }: { modId: string, category: "masculino" | "feminino", data: CategoryData }) => {
    const hasAccess = isDiretorDaCategoria(user, modId, category);
    
    if (!isAdm(user.roles) && !hasAccess && !user.roles.atleta) {
      // If user is just an athlete, they can see, but if they are directors and don't manage this, they see restricted?
      // Actually, standard is athletes see training info, directors see details of their own.
    }

    return (
      <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col justify-between h-full group hover:border-accent/20 transition-all">
        <div>
          <div className="flex items-center justify-between mb-3">
             <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase border ${category === "masculino" ? "border-blue-500/20 text-blue-400 bg-blue-500/5" : "border-pink-500/20 text-pink-400 bg-pink-500/5"}`}>
               {category}
             </span>
             {data.ativa ? (
               <div className="flex items-center gap-1">
                 <div className="w-1 h-1 rounded-full bg-accent animate-pulse" />
                 <span className="text-[7px] font-black uppercase text-accent">Ativa</span>
               </div>
             ) : (
               <span className="text-[7px] font-black uppercase text-red-500">Inativa</span>
             )}
          </div>
          
          <div className="space-y-2 mb-4">
             <div className="flex items-center gap-2 text-white/40">
                <Users size={12} />
                <span className="text-[9px] font-bold uppercase tracking-widest">{data.diretorResponsavel}</span>
             </div>
             <div className="flex items-center gap-2 text-white/40">
                <Calendar size={12} />
                <span className="text-[9px] font-bold uppercase tracking-widest">{data.diasTreino.join(", ")}</span>
             </div>
             <div className="flex items-center gap-2 text-white/40">
                <MapPin size={12} />
                <span className="text-[9px] font-bold uppercase tracking-widest truncate">{data.localTreino}</span>
             </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-auto">
          <div className="flex flex-col">
            <span className="text-[7px] font-black uppercase text-white/20">Atletas</span>
            <span className="text-sm font-black text-white">
              {isFirebaseConfigured 
                ? (countsMap[`${modId}_${category}`] || 0) 
                : data.atletas.length}
            </span>
          </div>
          <button 
            onClick={() => setSelectedModality(modalities.find(m => m.id === modId) || null)}
            className="p-2 bg-white/5 rounded-lg text-white/40 group-hover:text-accent group-hover:bg-accent/10 transition-all"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="pb-32 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-accent text-[10px] font-black uppercase tracking-widest mb-4 hover:gap-3 transition-all"
          >
            <ArrowLeft size={14} /> Back to dashboard
          </button>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-black text-white leading-tight uppercase"
          >
            Modalidades <span className="text-accent italic">GOAT</span>
          </motion.h2>
        </div>
        
        <button 
          onClick={() => {
            setRegForm({ modalidadeId: modalities[0]?.id || "", categoria: "masculino" });
            setIsRegisterModalOpen(true);
          }}
          className="bg-accent text-primary px-6 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
        >
          <UserPlus size={18} /> Solicitar Inscrição
        </button>
      </header>

      {/* Modalities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {modalities.map((mod, idx) => (
          <motion.div
            key={mod.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[3rem] p-6 md:p-8 flex flex-col gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                <Trophy size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white">{mod.nome}</h3>
                <p className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">Competição & Treinos</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <CategoryBlock modId={mod.id} category="masculino" data={mod.categorias.masculino} />
               <CategoryBlock modId={mod.id} category="feminino" data={mod.categorias.feminino} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Registration Modal */}
      <AnimatePresence>
        {isRegisterModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRegisterModalOpen(false)}
              className="absolute inset-0 bg-primary/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-secondary border border-white/10 rounded-[2.5rem] p-8 shadow-2xl"
            >
              <h3 className="text-xl font-black mb-1 uppercase italic">Inscrição Atleta</h3>
              <p className="text-muted text-xs mb-8 font-bold">Solicite seu lugar em uma modalidade GOAT.</p>
              
              <form onSubmit={handleRegister} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Modalidade</label>
                  <select 
                    value={regForm.modalidadeId}
                    onChange={(e) => setRegForm({...regForm, modalidadeId: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
                  >
                    {modalities.map(m => (
                      <option key={m.id} value={m.id}>{m.nome}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Categoria</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRegForm({ ...regForm, categoria: "masculino" })}
                      className={`py-4 rounded-xl border font-black uppercase text-[10px] tracking-widest transition-all ${regForm.categoria === "masculino" ? "bg-blue-500/10 border-blue-500 text-blue-400" : "bg-white/5 border-white/5 text-white/20"}`}
                    >
                      Masculino
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegForm({ ...regForm, categoria: "feminino" })}
                      className={`py-4 rounded-xl border font-black uppercase text-[10px] tracking-widest transition-all ${regForm.categoria === "feminino" ? "bg-pink-500/10 border-pink-500 text-pink-400" : "bg-white/5 border-white/5 text-white/20"}`}
                    >
                      Feminino
                    </button>
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  <button 
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-xs hover-glow transition-all"
                  >
                    Solicitar Inscrição
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsRegisterModalOpen(false)}
                    className="w-full py-2 text-[8px] font-black uppercase text-muted hover:text-white transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Details Modal (Athlete Listing) */}
      <AnimatePresence>
        {selectedModality && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModality(null)}
              className="absolute inset-0 bg-primary/95 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="relative w-full max-w-4xl bg-secondary border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[80vh]"
            >
               <div className="w-full md:w-80 bg-white/5 p-8 flex flex-col">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-primary shadow-lg shadow-accent/20">
                      <Trophy size={24} />
                    </div>
                    <h3 className="text-2xl font-black">{selectedModality.nome}</h3>
                  </div>

                  <div className="space-y-6 flex-grow overflow-y-auto">
                    {["masculino", "feminino"].map((cat) => {
                       const c = cat as "masculino" | "feminino";
                       const data = selectedModality.categorias[c];
                       const athletes = athletesMap[`${selectedModality.id}_${c}`] || data.atletas;
                       const hasManagerAccess = isDiretorDaCategoria(user, selectedModality.id, c);

                       return (
                         <div key={cat} className="space-y-3 p-4 rounded-2xl border border-white/5 bg-white/5">
                            <div className="flex items-center justify-between">
                              <span className={`text-[10px] font-black uppercase tracking-widest ${cat === "masculino" ? "text-blue-400" : "text-pink-400"}`}>
                                {cat}
                              </span>
                              {hasManagerAccess && <span className="text-[8px] font-black bg-accent text-primary px-2 py-0.5 rounded uppercase">Diretoria</span>}
                            </div>
                            <div>
                               <p className="text-[8px] font-black text-white/20 uppercase mb-1">Responsável</p>
                               <p className="text-xs font-bold text-white">{data.diretorResponsavel}</p>
                            </div>
                            <div>
                               <p className="text-[8px] font-black text-white/20 uppercase mb-1">Status do Elenco</p>
                               <p className="text-[10px] font-black text-accent uppercase">{athletes.length} Atletas Inscritos</p>
                            </div>
                         </div>
                       );
                    })}
                  </div>

                  <button 
                    onClick={() => setSelectedModality(null)}
                    className="mt-6 w-full py-4 rounded-xl bg-white/5 border border-white/10 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                  >
                    Fechar Detalhes
                  </button>
               </div>

               <div className="flex-grow p-8 overflow-y-auto bg-primary/20">
                  <h4 className="text-xl font-black mb-8 uppercase italic border-b border-white/5 pb-4 flex items-center justify-between">
                    Lista de Atletas
                    {loading && <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />}
                    <span className="text-accent text-xs">Acesso {isAdm(user.roles) ? "Admin" : "Específico"}</span>
                  </h4>

                  <div className="space-y-8">
                    {["masculino", "feminino"].map((cat) => {
                       const c = cat as "masculino" | "feminino";
                       const data = selectedModality.categorias[c];
                       const athletes = athletesMap[`${selectedModality.id}_${c}`] || data.atletas;
                       const hasManagerAccess = isDiretorDaCategoria(user, selectedModality.id, c);

                       // Rules: 
                       // 1. Adm sees all.
                       // 2. Director sees only their specific category athletes.
                       // 3. Athlete (non-director) might see nothing or just a summary? 
                       // User request: "Diretor vê apenas os atletas da categoria/modalidade que dirige. ADM vê todas."
                       
                       if (!isAdm(user.roles) && !hasManagerAccess) return null;

                       return (
                         <div key={cat}>
                            <h5 className={`text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2 ${cat === "masculino" ? "text-blue-400" : "text-pink-400"}`}>
                               <div className={`w-1.5 h-1.5 rounded-full ${cat === "masculino" ? "bg-blue-400" : "bg-pink-400"}`} />
                               {cat} Elenco
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                               {athletes.length === 0 ? (
                                 <p className="text-muted text-[10px] uppercase font-bold italic col-span-2 py-4">Nenhum atleta inscrito nesta categoria.</p>
                               ) : (
                                 athletes.map(ath => (
                                   <div key={ath.id} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center font-black text-accent text-[10px]">
                                        {ath.nome.substring(0, 1)}
                                      </div>
                                      <div>
                                        <p className="text-xs font-black text-white">{ath.nome}</p>
                                        <p className="text-[8px] text-muted font-bold">{ath.email}</p>
                                      </div>
                                   </div>
                                 ))
                               )}
                            </div>
                         </div>
                       );
                    })}
                    
                    {!isAdm(user.roles) && !isDiretorDaCategoria(user, selectedModality.id, "masculino") && !isDiretorDaCategoria(user, selectedModality.id, "feminino") && (
                      <div className="flex flex-col items-center justify-center py-20 text-center">
                         <Lock size={40} className="text-white/10 mb-4" />
                         <p className="text-xs font-bold text-muted uppercase tracking-widest max-w-xs">
                           Apenas diretores desta modalidade podem visualizar a lista completa de atletas.
                         </p>
                      </div>
                    )}
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Lock({ size, className }: { size: number, className: string }) {
  return (
    <div className={className}>
      <XCircle size={size} />
    </div>
  );
}
