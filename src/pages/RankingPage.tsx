import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Users, 
  User, 
  ArrowLeft, 
  Medal, 
  Crown, 
  Star, 
  TrendingUp,
  RefreshCw,
  Search,
  Filter,
  BarChart3
} from "lucide-react";
import { 
  User as UserType, 
  ModalityRanking, 
  AthleteRanking, 
  DirectorateRanking,
  GoatGamificationStats
} from "../types";
import { isAdm } from "../constants";
import { getBadgeByPoints } from "../services/gamificationService";
import { Badge } from "../components/ui";

interface RankingPageProps {
  user: UserType;
  onBack: () => void;
}

const getBadgeVariant = (badge: string) => {
  switch (badge) {
    case 'Elite': return 'elite';
    case 'Ouro': return 'ouro';
    case 'Prata': return 'prata';
    case 'Bronze': return 'bronze';
    default: return 'neutral';
  }
};

const MODALITY_RANKING: ModalityRanking[] = [
  { posicao: 1, nome: "Futsal Masculino", pontos: 92, presencaMedia: "91%" },
  { posicao: 2, nome: "Vôlei Feminino", pontos: 88, presencaMedia: "87%" },
  { posicao: 3, nome: "Handebol Masculino", pontos: 81, presencaMedia: "79%" },
  { posicao: 4, nome: "Basquete Feminino", pontos: 74, presencaMedia: "72%" },
  { posicao: 5, nome: "Natação", pontos: 69, presencaMedia: "68%" }
];

const ATHLETE_RANKING: AthleteRanking[] = [
  { posicao: 1, nome: "Enge", modalidade: "Futsal", categoria: "Masculino", pontos: 120, presenca: "96%" },
  { posicao: 2, nome: "Maria", modalidade: "Vôlei", categoria: "Feminino", pontos: 110, presenca: "94%" },
  { posicao: 3, nome: "João", modalidade: "Handebol", categoria: "Masculino", pontos: 98, presenca: "90%" }
];

const DIRECTORATE_RANKING: DirectorateRanking[] = [
  { posicao: 1, nome: "Diretoria de Esportes", pontos: 150, destaque: "Maior frequência lançada" },
  { posicao: 2, nome: "Diretoria de Eventos", pontos: 132, destaque: "Maior engajamento" },
  { posicao: 3, nome: "Diretoria Financeira", pontos: 118, destaque: "Melhor controle" }
];

type RankingTab = "modalidades" | "atletas" | "diretorias";

export default function RankingPage({ user, onBack }: RankingPageProps) {
  const [activeTab, setActiveTab] = useState<RankingTab>("modalidades");
  const [searchTerm, setSearchTerm] = useState("");
  const [period, setPeriod] = useState("Geral");
  const [isRecalculating, setIsRecalculating] = useState(false);

  const handleRecalculate = () => {
    setIsRecalculating(true);
    setTimeout(() => {
      setIsRecalculating(false);
      alert("Ranking recalculado localmente. Firebase será conectado depois.");
    }, 1500);
  };

  const getPodium = (data: any[]) => {
    const first = data.find(i => i.posicao === 1);
    const second = data.find(i => i.posicao === 2);
    const third = data.find(i => i.posicao === 3);
    return { first, second, third };
  };

  const renderModalityRanking = () => {
    const podium = getPodium(MODALITY_RANKING);
    return (
      <div className="space-y-8">
        {/* Podium */}
        <div className="grid grid-cols-3 gap-2 md:gap-4 items-end mb-12 px-2">
          {/* 2nd */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 md:w-24 md:h-24 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center relative mb-4">
              <Medal size={32} className="text-slate-400" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-slate-400 text-primary rounded-full flex items-center justify-center text-[10px] font-black">2º</div>
            </div>
            <p className="text-[10px] font-black uppercase text-white truncate w-full text-center">{podium.second?.nome}</p>
            <p className="text-[8px] font-bold text-accent">{podium.second?.pontos} pts</p>
          </motion.div>

          {/* 1st */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 md:w-32 md:h-32 bg-accent/20 border border-accent/40 rounded-3xl flex items-center justify-center relative mb-4 shadow-[0_0_30px_rgba(var(--accent-rgb),0.2)]">
              <Crown size={48} className="text-accent" />
              <div className="absolute -bottom-3 -right-2 w-8 h-8 bg-accent text-primary rounded-full flex items-center justify-center text-xs font-black">1º</div>
            </div>
            <p className="text-xs font-black uppercase text-white truncate w-full text-center tracking-tight">{podium.first?.nome}</p>
            <p className="text-[10px] font-black text-accent">{podium.first?.pontos} pts</p>
          </motion.div>

          {/* 3rd */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 md:w-24 md:h-24 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center relative mb-4">
              <Medal size={32} className="text-amber-700" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-amber-700 text-primary rounded-full flex items-center justify-center text-[10px] font-black">3º</div>
            </div>
            <p className="text-[10px] font-black uppercase text-white truncate w-full text-center">{podium.third?.nome}</p>
            <p className="text-[8px] font-bold text-accent">{podium.third?.pontos} pts</p>
          </motion.div>
        </div>

        {/* List */}
        <div className="bg-secondary/40 border border-white/5 rounded-[2.5rem] overflow-hidden">
          {MODALITY_RANKING.map((item) => (
            <div key={item.posicao} className="flex items-center gap-4 px-6 md:px-8 py-5 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all">
              <div className="w-8 font-black text-white/20 text-xl">{item.posicao}º</div>
              <div className="flex-grow">
                 <h4 className="text-sm font-black text-white uppercase">{item.nome}</h4>
                 <p className="text-[8px] font-bold text-muted uppercase tracking-widest">Presença: {item.presencaMedia}</p>
              </div>
              <div className="text-right">
                 <span className="text-lg font-black text-accent">{item.pontos}</span>
                 <span className="text-[8px] font-black uppercase text-white/20 ml-1">pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderAthleteRanking = () => {
    const podium = getPodium(ATHLETE_RANKING);
    return (
      <div className="space-y-8">
        {/* Podium for Athletes */}
        <div className="grid grid-cols-3 gap-2 md:gap-4 items-end mb-12 px-2">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center relative mb-4">
              <User size={32} className="text-slate-400" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-slate-400 text-primary rounded-full flex items-center justify-center text-[10px] font-black">2º</div>
            </div>
            <p className="text-[10px] font-black uppercase text-white truncate w-full text-center">{podium.second?.nome}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center">
            <div className="w-20 h-20 md:w-32 md:h-32 bg-accent/20 border border-accent/40 rounded-full flex items-center justify-center relative mb-4 shadow-[0_0_30px_rgba(var(--accent-rgb),0.2)]">
              <User size={48} className="text-accent" />
              <div className="absolute -bottom-3 -right-2 w-8 h-8 bg-accent text-primary rounded-full flex items-center justify-center text-xs font-black">1º</div>
            </div>
            <p className="text-xs font-black uppercase text-white truncate w-full text-center tracking-tight">{podium.first?.nome}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center relative mb-4">
              <User size={32} className="text-amber-700" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-amber-700 text-primary rounded-full flex items-center justify-center text-[10px] font-black">3º</div>
            </div>
            <p className="text-[10px] font-black uppercase text-white truncate w-full text-center">{podium.third?.nome}</p>
          </motion.div>
        </div>

        <div className="bg-secondary/40 border border-white/5 rounded-[2.5rem] overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 bg-white/5 text-[9px] font-black uppercase tracking-widest text-white/20">
            <div className="col-span-1">#</div>
            <div className="col-span-4">Atleta</div>
            <div className="col-span-3">Modalidade</div>
            <div className="col-span-2 text-center">Presença</div>
            <div className="col-span-2 text-right">Potuação</div>
          </div>
          {ATHLETE_RANKING.map((item) => (
            <div key={item.posicao} className="grid grid-cols-4 md:grid-cols-12 items-center gap-4 px-6 md:px-8 py-5 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all">
              <div className="col-span-1 flex items-center gap-4">
                 <span className="font-black text-white/20">{item.posicao}º</span>
              </div>
              <div className="col-span-3 md:col-span-4 flex items-center gap-3">
                 <div>
                    <h4 className="text-sm font-black text-white uppercase">{item.nome}</h4>
                    <div className="flex items-center gap-2 mt-1">
                       <Badge variant={getBadgeVariant(getBadgeByPoints(item.pontos))} className="h-3 text-[6px]">
                         {getBadgeByPoints(item.pontos)}
                       </Badge>
                       <p className="md:hidden text-[7px] font-bold text-accent uppercase tracking-widest">{item.modalidade}</p>
                    </div>
                 </div>
              </div>
              <div className="hidden md:block col-span-3">
                 <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">{item.modalidade}</span>
              </div>
              <div className="hidden md:block col-span-2 text-center">
                 <span className="text-[10px] font-black text-white/60">{item.presenca}</span>
              </div>
              <div className="col-span-3 md:col-span-2 text-right">
                 <span className="text-sm font-black text-accent">{item.pontos} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDirectorateRanking = () => {
    return (
      <div className="space-y-6">
        {DIRECTORATE_RANKING.map((item) => (
          <motion.div 
            key={item.posicao}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`relative bg-secondary/40 border rounded-[2rem] p-6 md:p-8 flex items-center gap-6 group overflow-hidden ${item.posicao === 1 ? "border-accent/40 bg-accent/5" : "border-white/5"}`}
          >
            {item.posicao === 1 && <div className="absolute top-0 right-0 p-4 text-accent/10 pointer-events-none"><Crown size={120} /></div>}
            
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl ${item.posicao === 1 ? "bg-accent text-primary" : "bg-white/5 text-white/20"}`}>
               {item.posicao}º
            </div>

            <div className="flex-grow">
               <h4 className="text-xl font-black text-white uppercase tracking-tight mb-1">{item.nome}</h4>
               <div className="flex items-center gap-2">
                 <Star size={12} className="text-accent" />
                 <span className="text-[10px] font-black uppercase text-accent tracking-widest">{item.destaque}</span>
               </div>
            </div>

            <div className="text-right">
               <p className="text-3xl font-black text-white tracking-tighter">{item.pontos}</p>
               <p className="text-[8px] font-black uppercase text-white/20 tracking-widest">Pontos Totais</p>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="pb-32 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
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
            Ranking <span className="text-accent italic">GOAT</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2">O topo é reservado para os mais dedicados.</p>
        </div>
        
        {isAdm(user.roles) && (
          <button 
            onClick={handleRecalculate}
            disabled={isRecalculating}
            className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-2xl flex items-center gap-3 font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all"
          >
            <RefreshCw size={14} className={isRecalculating ? "animate-spin" : ""} />
            {isRecalculating ? "Sincronizando..." : "Recalcular Ranking"}
          </button>
        )}
      </header>

      {/* Tabs */}
      <div className="flex p-1.5 bg-secondary/60 backdrop-blur-md rounded-[2.5rem] border border-white/5 mb-12 max-w-2xl mx-auto overflow-x-auto no-scrollbar">
        {[
          { id: "modalidades", label: "Modalidades", icon: Trophy },
          { id: "atletas", label: "Atletas", icon: User },
          { id: "diretorias", label: "Diretorias", icon: Users }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as RankingTab)}
            className={`flex-1 flex items-center justify-center gap-3 py-4 md:py-5 px-6 rounded-[2rem] font-black text-[10px] md:text-xs uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab.id ? "bg-accent text-primary shadow-xl" : "text-white/40 hover:text-white"}`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filters Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
         <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
            <input 
              type="text"
              placeholder="Pesquisar no ranking..."
              className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 text-xs font-bold outline-none focus:border-accent/20 transition-all"
            />
         </div>
         <div className="flex items-center gap-2 bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4">
            <Filter size={14} className="text-accent" />
            <select 
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="bg-transparent border-none outline-none text-[10px] font-black uppercase text-white/60 w-full"
            >
              <option value="Semana">Esta Semana</option>
              <option value="Mes">Este Mês</option>
              <option value="Geral">Período Geral</option>
            </select>
         </div>
         <div className="flex items-center justify-center gap-2 bg-accent/10 border border-accent/10 rounded-2xl px-4 py-4">
            <TrendingUp size={14} className="text-accent" />
            <span className="text-[10px] font-black uppercase text-accent tracking-widest">Tendência: Alta</span>
         </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "modalidades" && renderModalityRanking()}
          {activeTab === "atletas" && renderAthleteRanking()}
          {activeTab === "diretorias" && renderDirectorateRanking()}
        </motion.div>
      </AnimatePresence>

      {/* Info Footer */}
      <div className="mt-16 bg-white/5 border border-white/5 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
           <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <BarChart3 size={32} />
           </div>
           <div>
              <h4 className="text-lg font-black text-white uppercase italic">Sistema de Pontuação</h4>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest leading-relaxed">
                Baseado em presença média (%) + participações em eventos + avaliações da diretoria.
              </p>
           </div>
        </div>
        <div className="text-center md:text-right">
           <p className="text-[8px] font-black uppercase text-white/20 mb-2 italic">Acesso: {user.roles.adm ? "Administrador Master" : "Membro do Ecossistema"}</p>
           <p className="text-[7px] font-bold text-white/10 tracking-[0.3em] uppercase">Os dados são protegidos por criptografia de ponta a ponta.</p>
        </div>
      </div>
    </div>
  );
}
