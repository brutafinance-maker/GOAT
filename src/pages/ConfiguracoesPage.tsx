import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Settings, 
  ArrowLeft, 
  Save, 
  Power, 
  Globe, 
  Instagram, 
  AlertTriangle,
  Layout,
  Trophy,
  ShoppingBag,
  Calendar,
  ClipboardCheck,
  UserPlus
} from "lucide-react";
import { User, SystemConfig } from "../types";
import { isAdm } from "../constants";

interface ConfiguracoesPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_CONFIG: SystemConfig = {
  siteAtivo: true,
  inscricoesAtivas: true,
  lojaAtiva: true,
  eventosAtivos: true,
  rankingAtivo: true,
  frequenciaAtiva: true,
  nomePlataforma: "GOAT",
  nomeAtletica: "BrutaMed",
  instagram: "@atleticabrutamed",
  avisoGlobal: "Bem-vindo ao novo ecossistema BrutaMed!"
};

export default function ConfiguracoesPage({ user, onBack }: ConfiguracoesPageProps) {
  const [config, setConfig] = useState<SystemConfig>(MOCK_CONFIG);
  const [isSaving, setIsSaving] = useState(false);

  if (!isAdm(user.roles)) {
    return (
      <div className="pt-32 px-8 text-center max-w-2xl mx-auto h-screen flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center text-red-500 mb-8 border border-red-500/20">
           <AlertTriangle size={40} />
        </div>
        <h2 className="text-3xl font-black text-white uppercase italic mb-4">Acesso Restrito</h2>
        <p className="text-white/40 font-bold uppercase tracking-widest text-xs leading-relaxed">
          Esta área é reservada exclusivamente para administradores master do sistema GOAT.
        </p>
        <button 
          onClick={onBack}
          className="mt-12 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black uppercase text-[10px] tracking-widest hover:bg-white/10 transition-all"
        >
          Voltar ao Início
        </button>
      </div>
    );
  }

  const handleToggle = (key: keyof SystemConfig) => {
    setConfig(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Configurações salvas localmente. Firebase será conectado depois.");
    }, 1500);
  };

  const ConfigSwitch = ({ active, onToggle, label, icon: Icon }: { active: boolean, onToggle: () => void, label: string, icon: any }) => (
    <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
       <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${active ? 'bg-accent/20 text-accent' : 'bg-white/5 text-white/20'}`}>
             <Icon size={18} />
          </div>
          <span className="text-[10px] font-black uppercase text-white/80 tracking-widest">{label}</span>
       </div>
       <button 
         onClick={onToggle}
         className={`w-12 h-6 rounded-full relative transition-all duration-300 ${active ? 'bg-accent' : 'bg-white/10'}`}
       >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${active ? 'left-7' : 'left-1'}`} />
       </button>
    </div>
  );

  return (
    <div className="pb-32 px-4 md:px-8 max-w-5xl mx-auto">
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
            Configurações <span className="text-accent italic">Sistema</span>
          </motion.h2>
          <p className="text-muted text-xs font-bold uppercase tracking-widest mt-2 italic">Painel de controle central BrutaMed.</p>
        </div>
        
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-accent text-primary px-10 py-5 rounded-2xl flex items-center gap-3 font-black uppercase tracking-widest text-xs hover-glow transition-all"
        >
          <Save size={18} className={isSaving ? "animate-pulse" : ""} />
          {isSaving ? "Salvando..." : "Salvar Configurações"}
        </button>
      </header>

      {!config.siteAtivo && (
        <div className="mb-12 bg-red-500/20 border border-red-500/40 p-6 rounded-[2rem] flex items-center gap-6 animate-pulse">
           <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white shrink-0">
              <Power size={24} />
           </div>
           <div>
              <h4 className="text-lg font-black text-white uppercase italic">Modo Manutenção Ativo</h4>
              <p className="text-red-200 text-[10px] font-bold uppercase tracking-widest">A plataforma está invisível para membros comuns.</p>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         {/* Seção 1: Módulos */}
         <section className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
               <div className="w-1 h-4 bg-accent rounded-full" />
               <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Módulos Ativos</h4>
            </div>
            <div className="grid grid-cols-1 gap-3">
               <ConfigSwitch active={config.lojaAtiva} onToggle={() => handleToggle('lojaAtiva')} label="Loja Virtual" icon={ShoppingBag} />
               <ConfigSwitch active={config.eventosAtivos} onToggle={() => handleToggle('eventosAtivos')} label="Eventos & Inscrições" icon={Calendar} />
               <ConfigSwitch active={config.rankingAtivo} onToggle={() => handleToggle('rankingAtivo')} label="Ranking GOAT" icon={Trophy} />
               <ConfigSwitch active={config.frequenciaAtiva} onToggle={() => handleToggle('frequenciaAtiva')} label="Controle Frequência" icon={ClipboardCheck} />
               <ConfigSwitch active={config.inscricoesAtivas} onToggle={() => handleToggle('inscricoesAtivas')} label="Novos Atletas" icon={UserPlus} />
            </div>

            <div className="pt-8 flex items-center gap-3 mb-4">
               <div className="w-1 h-4 bg-red-500 rounded-full" />
               <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Status Geral</h4>
            </div>
            <ConfigSwitch active={config.siteAtivo} onToggle={() => handleToggle('siteAtivo')} label="Site Ativo" icon={Power} />
         </section>

         {/* Seção 2: Identidade & Avisos */}
         <section className="space-y-8">
            <div className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 space-y-6">
               <div className="flex items-center gap-3 mb-2">
                  <Globe size={18} className="text-accent" />
                  <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Identidade Visual</h4>
               </div>
               
               <div className="space-y-4">
                  <div>
                    <label className="text-[9px] font-black uppercase text-white/20 mb-2 block ml-1">Nome da Plataforma</label>
                    <input 
                      type="text" 
                      value={config.nomePlataforma} 
                      onChange={e => setConfig({...config, nomePlataforma: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-black uppercase text-white/20 mb-2 block ml-1">Nome da Atlética</label>
                    <input 
                      type="text" 
                      value={config.nomeAtletica} 
                      onChange={e => setConfig({...config, nomeAtletica: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input 
                      type="text" 
                      value={config.instagram} 
                      onChange={e => setConfig({...config, instagram: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 outline-none text-white font-black text-xs uppercase tracking-widest"
                      placeholder="@instagram"
                    />
                  </div>
               </div>
            </div>

            <div className="bg-secondary/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 space-y-6">
               <div className="flex items-center gap-3 mb-2">
                  <Layout size={18} className="text-accent" />
                  <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Aviso Global</h4>
               </div>
               
               <div>
                  <label className="text-[9px] font-black uppercase text-white/20 mb-2 block ml-1">Banner de Comunicado</label>
                  <textarea 
                    rows={4}
                    value={config.avisoGlobal} 
                    onChange={e => setConfig({...config, avisoGlobal: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-medium italic text-sm resize-none"
                    placeholder="Digite um aviso que aparecerá para todos os usuários..."
                  />
               </div>
            </div>

            <div className="p-6 bg-accent/5 border border-accent/10 rounded-2xl flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                  <AlertTriangle size={20} />
               </div>
               <div>
                  <p className="text-[8px] font-black uppercase text-accent tracking-[0.2em] mb-1">Atenção</p>
                  <p className="text-[10px] font-bold text-white/40 uppercase leading-relaxed">Alterações aqui impactam todos os módulos em tempo real para todos os usuários logados.</p>
               </div>
            </div>
         </section>
      </div>

      <p className="mt-16 text-[7px] font-bold text-white/10 uppercase tracking-[0.4em] text-center italic">Kernel System Config · build.v170526 · BrutaMed GOAT</p>
    </div>
  );
}
