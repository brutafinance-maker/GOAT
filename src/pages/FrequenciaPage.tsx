import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ClipboardCheck, 
  ArrowLeft, 
  UserCheck, 
  UserX, 
  UserMinus, 
  Save, 
  Calendar as CalendarIcon,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { User, AttendanceStatus, AttendanceRecord, Modality } from "../types";
import { MOCK_MODALITIES, isDiretorDaCategoria, isAdm } from "../constants";

interface FrequenciaPageProps {
  user: User;
  onBack: () => void;
}

export default function FrequenciaPage({ user, onBack }: FrequenciaPageProps) {
  const [selectedModality, setSelectedModality] = useState<string>(MOCK_MODALITIES[0]?.id || "");
  const [selectedCategory, setSelectedCategory] = useState<"masculino" | "feminino">("masculino");
  const [trainingDate, setTrainingDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  // Filter accessible modalities based on role
  const accessibleOptions = useMemo(() => {
    if (isAdm(user.roles)) return MOCK_MODALITIES;
    
    // For directors, filter only their modalities
    return MOCK_MODALITIES.filter(mod => 
      user.diretoriasModalidades?.some(d => d.modalidadeId === mod.id)
    );
  }, [user]);

  const currentModality = MOCK_MODALITIES.find(m => m.id === selectedModality);

  const loadAthletes = () => {
    if (!currentModality) return;
    
    // Check permission again for the specific load
    if (!isDiretorDaCategoria(user, selectedModality, selectedCategory)) {
      alert("Você não tem permissão para gerenciar esta categoria.");
      return;
    }

    const athletes = currentModality.categorias[selectedCategory].atletas;
    setAttendanceList(athletes.map(ath => ({
      atletaId: ath.id,
      nome: ath.nome,
      status: "presente" // Default to presente for convenience
    })));
    setIsSaved(false);
  };

  const updateStatus = (atletaId: string, status: AttendanceStatus) => {
    setAttendanceList(prev => prev.map(item => 
      item.atletaId === atletaId ? { ...item, status } : item
    ));
    setIsSaved(false);
  };

  const handleSave = () => {
    // FUTURE: 
    // const sessionRef = doc(collection(db, "frequencias"))
    // await setDoc(sessionRef, { modalidadeId, categoria, data, criadoPor: user.id })
    // attendanceList.forEach(ath => {
    //   await setDoc(doc(sessionRef, "registros", ath.atletaId), { status: ath.status })
    // })

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
    alert("Frequência salva localmente. Firebase será conectado depois.");
  };

  const stats = useMemo(() => {
    const total = attendanceList.length;
    const presentes = attendanceList.filter(a => a.status === "presente").length;
    const faltas = attendanceList.filter(a => a.status === "falta").length;
    const justificados = attendanceList.filter(a => a.status === "justificado").length;
    const percentual = total > 0 ? Math.round((presentes / total) * 100) : 0;

    return { total, presentes, faltas, justificados, percentual };
  }, [attendanceList]);

  // Restriction check
  const hasManagerRole = isAdm(user.roles) || (user.roles.diretor && (user.diretoriasModalidades?.length || 0) > 0);

  if (!hasManagerRole) {
    return (
      <div className="pb-32 px-4 flex items-center justify-center min-h-[60vh] text-center">
        <div className="max-w-xs">
          <AlertTriangle size={48} className="text-red-500 mx-auto mb-6" />
          <h2 className="text-2xl font-black uppercase mb-4">Acesso Restrito</h2>
          <p className="text-muted text-sm font-bold uppercase tracking-widest leading-relaxed">
            Você não tem permissão para registrar frequência. Entre em contato com a diretoria.
          </p>
          <button 
            onClick={onBack}
            className="mt-8 text-accent font-black uppercase text-[10px] tracking-widest flex items-center gap-2 mx-auto"
          >
            <ArrowLeft size={14} /> Voltar para Home
          </button>
        </div>
      </div>
    );
  }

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
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-6xl font-black text-white leading-tight uppercase"
        >
          Controle de <span className="text-accent italic">Presença</span>
        </motion.h2>
      </header>

      {/* Filters Card */}
      <div className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-6 md:p-10 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-white/20 ml-1">Modalidade</label>
            <select 
              value={selectedModality}
              onChange={(e) => setSelectedModality(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
            >
              {accessibleOptions.map(mod => (
                <option key={mod.id} value={mod.id}>{mod.nome}</option>
              ))}
              {accessibleOptions.length === 0 && <option value="">Nenhuma atribuída</option>}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-white/20 ml-1">Categoria</label>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
            >
              <option value="masculino">Masculino</option>
              <option value="feminino">Feminino</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-white/20 ml-1">Data do Treino</label>
            <input 
              type="date"
              value={trainingDate}
              onChange={(e) => setTrainingDate(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold"
            />
          </div>

          <button 
            onClick={loadAthletes}
            className="bg-white text-primary py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-accent transition-all flex items-center justify-center gap-2"
          >
            <Search size={16} /> Carregar Atletas
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {attendanceList.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: "Total", val: stats.total, color: "text-white" },
                { label: "Presentes", val: stats.presentes, color: "text-accent" },
                { label: "Faltas", val: stats.faltas, color: "text-red-500" },
                { label: "Justificados", val: stats.justificados, color: "text-blue-400" },
                { label: "Aproveitamento", val: `${stats.percentual}%`, color: "text-accent" },
              ].map((s, i) => (
                <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                  <p className="text-[8px] font-black uppercase text-white/20 mb-1">{s.label}</p>
                  <p className={`text-xl font-black ${s.color}`}>{s.val}</p>
                </div>
              ))}
            </div>

            {/* Attendance List */}
            <div className="bg-secondary/20 border border-white/5 rounded-[2.5rem] overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-6 bg-white/5 text-[10px] font-black uppercase tracking-widest text-white/40">
                <div className="col-span-5">Atleta</div>
                <div className="col-span-2 text-center">Falta</div>
                <div className="col-span-2 text-center">Justificado</div>
                <div className="col-span-3 text-center">Presente</div>
              </div>

              <div className="divide-y divide-white/5">
                {attendanceList.map((ath) => (
                  <div key={ath.atletaId} className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 px-6 md:px-8 py-5 hover:bg-white/5 transition-all">
                    <div className="col-span-1 md:col-span-5 flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-[10px] ${ath.status === "presente" ? "bg-accent/20 text-accent" : "bg-white/5 text-white"}`}>
                        {ath.nome.substring(0, 1)}
                      </div>
                      <span className="text-sm font-bold text-white uppercase">{ath.nome}</span>
                    </div>

                    <div className="col-span-1 md:col-span-7 grid grid-cols-3 gap-2 md:gap-4 h-full">
                       <button 
                        onClick={() => updateStatus(ath.atletaId, "falta")}
                        className={`flex flex-col md:flex-row items-center justify-center gap-2 p-3 md:p-2 rounded-xl border transition-all ${ath.status === "falta" ? "bg-red-500/20 border-red-500 text-red-500" : "bg-white/5 border-transparent text-white/20 hover:border-white/10"}`}
                       >
                         <UserX size={16} />
                         <span className="text-[8px] font-black uppercase">Falta</span>
                       </button>
                       <button 
                        onClick={() => updateStatus(ath.atletaId, "justificado")}
                        className={`flex flex-col md:flex-row items-center justify-center gap-2 p-3 md:p-2 rounded-xl border transition-all ${ath.status === "justificado" ? "bg-blue-500/20 border-blue-500 text-blue-400" : "bg-white/5 border-transparent text-white/20 hover:border-white/10"}`}
                       >
                         <UserMinus size={16} />
                         <span className="text-[8px] font-black uppercase">Justif.</span>
                       </button>
                       <button 
                        onClick={() => updateStatus(ath.atletaId, "presente")}
                        className={`flex flex-col md:flex-row items-center justify-center gap-2 p-3 md:p-2 rounded-xl border transition-all ${ath.status === "presente" ? "bg-accent/20 border-accent text-accent" : "bg-white/5 border-transparent text-white/20 hover:border-white/10"}`}
                       >
                         <UserCheck size={16} />
                         <span className="text-[8px] font-black uppercase">Presen.</span>
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
               <div className="text-center md:text-left">
                  <p className="text-[10px] font-black text-accent uppercase mb-1 italic">Gamificação Ativada</p>
                  <p className="text-[8px] font-bold text-white/20 italic tracking-widest uppercase">
                    Presença (+10 pts) • Justificada (+5 pts) • Falta (0 pts)
                  </p>
               </div>
               <button 
                 onClick={handleSave}
                 disabled={isSaved}
                 className={`w-full md:w-auto px-12 py-5 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs transition-all shadow-xl ${isSaved ? "bg-emerald-500 text-primary" : "bg-accent text-primary hover-glow"}`}
               >
                 {isSaved ? (
                   <>
                     <CheckCircle2 size={18} /> Salvo com Sucesso
                   </>
                 ) : (
                   <>
                     <Save size={18} /> Salvar Frequência
                   </>
                 )}
               </button>
            </div>
          </motion.div>
        ) : (
          <div className="py-32 flex flex-col items-center justify-center opacity-40">
             <ClipboardCheck size={48} className="mb-4" />
             <p className="text-xs font-black uppercase tracking-[0.2em]">Selecione os filtros e carregue a lista</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
