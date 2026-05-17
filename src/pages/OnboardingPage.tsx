import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  MapPin, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Camera, 
  Phone, 
  Hash, 
  Star,
  GraduationCap
} from "lucide-react";
import { User, UserModality } from "../types";
import { MOCK_MODALITIES } from "../constants";
import { 
  Button, 
  Card, 
  Badge, 
  AvatarUpload 
} from "../components/ui";

interface OnboardingPageProps {
  user: User;
  onComplete: (updatedUser: User) => void;
}

type OnboardingStep = 'welcome' | 'profile' | 'modalities' | 'gamification' | 'roles' | 'finish';

const STEPS: OnboardingStep[] = ['welcome', 'profile', 'modalities', 'gamification', 'roles', 'finish'];

export default function OnboardingPage({ user, onComplete }: OnboardingPageProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [formData, setFormData] = useState({
    nome: user.nome,
    avatar: user.avatar || '',
    telefone: user.telefone || '',
    matricula: user.matricula || '',
    periodo: user.periodo || '',
    modalidades: user.modalidades || []
  });

  const currentStep = STEPS[currentStepIdx];
  const progress = ((currentStepIdx + 1) / STEPS.length) * 100;

  const nextStep = () => {
    if (currentStepIdx < STEPS.length - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
    } else {
      handleFinish();
    }
  };

  const prevStep = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx(currentStepIdx - 1);
    }
  };

  const handleFinish = () => {
    onComplete({
      ...user,
      ...formData,
      onboardingCompleto: true
    });
  };

  const toggleModality = (modId: string, modNome: string) => {
    const exists = formData.modalidades.find(m => m.modalidadeId === modId);
    if (exists) {
      setFormData({
        ...formData,
        modalidades: formData.modalidades.filter(m => m.modalidadeId !== modId)
      });
    } else {
      setFormData({
        ...formData,
        modalidades: [...formData.modalidades, {
          modalidadeId: modId,
          nome: modNome,
          categoria: 'Masculino', // Default
          status: 'pendente'
        }]
      });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'welcome':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8"
          >
            <div className="w-32 h-32 bg-accent/20 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(var(--accent-rgb),0.1)]">
              <Trophy size={64} className="text-accent" />
            </div>
            <div>
              <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">
                Bem-vindo ao <span className="text-outline text-transparent">GOAT</span>
              </h2>
              <p className="text-muted text-sm uppercase font-black tracking-[0.2em] leading-relaxed max-w-sm mx-auto">
                A plataforma oficial de elite da BrutaMed. Prepare-se para elevar seu nível como atleta e membro.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-8">
               {[
                 { icon: Users, label: "Comunidade" },
                 { icon: Star, label: "Pontuação" },
                 { icon: MapPin, label: "Treinos" }
               ].map((item, i) => (
                 <div key={i} className="space-y-2 opacity-40">
                    <item.icon size={20} className="mx-auto text-accent" />
                    <p className="text-[8px] font-black uppercase tracking-widest">{item.label}</p>
                 </div>
               ))}
            </div>
          </motion.div>
        );

      case 'profile':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Completar Perfil</h3>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Isso ajuda na identificação nas chamadas</p>
            </div>

            <AvatarUpload 
              size="lg"
              onImageSelect={(file) => console.log("Avatar upado:", file)}
              className="mb-8"
            />

            <div className="space-y-4">
               <div>
                  <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Telefone (WhatsApp)</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" />
                    <input 
                      type="text" 
                      value={formData.telefone}
                      onChange={e => setFormData({...formData, telefone: e.target.value})}
                      placeholder="(00) 00000-0000" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none text-white font-bold"
                    />
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Matrícula</label>
                    <div className="relative">
                      <Hash size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" />
                      <input 
                        type="text" 
                        value={formData.matricula}
                        onChange={e => setFormData({...formData, matricula: e.target.value})}
                        placeholder="ID..." 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none text-white font-bold"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-accent uppercase tracking-widest mb-2 block ml-2">Período</label>
                    <div className="relative">
                      <GraduationCap size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" />
                      <select 
                        value={formData.periodo}
                        onChange={e => setFormData({...formData, periodo: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none text-white font-bold appearance-none"
                      >
                        <option value="">Selecione...</option>
                        {Array.from({length: 12}).map((_, i) => (
                           <option key={i} value={`${i+1}º Período`}>{i+1}º Período</option>
                        ))}
                      </select>
                    </div>
                  </div>
               </div>
            </div>
          </motion.div>
        );

      case 'modalities':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Suas Modalidades</h3>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Quais esportes você pretende jogar?</p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-h-[350px] overflow-y-auto no-scrollbar pr-2 pt-2">
               {MOCK_MODALITIES.map((mod) => {
                 const isSelected = formData.modalidades.some(m => m.modalidadeId === mod.id);
                 return (
                   <Card 
                     key={mod.id}
                     onClick={() => toggleModality(mod.id, mod.nome)}
                     className={`
                       p-4 border-2 transition-all cursor-pointer text-center
                       ${isSelected ? 'border-accent bg-accent/5' : 'border-white/5 hover:border-white/20'}
                     `}
                   >
                     <div className={`w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center ${isSelected ? 'bg-accent text-primary' : 'bg-white/5 text-white/20'}`}>
                        <Trophy size={18} />
                     </div>
                     <p className="text-[10px] font-black uppercase tracking-widest">{mod.nome}</p>
                     {isSelected && (
                       <div className="absolute top-2 right-2 text-accent">
                          <CheckCircle2 size={12} />
                       </div>
                     )}
                   </Card>
                 );
               })}
            </div>
            <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest text-center mt-4">
              Sua participação oficial será aprovada pelos diretores após o onboarding.
            </p>
          </motion.div>
        );

      case 'gamification':
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Presença é Ponto</h3>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Como funciona o Ranking GOAT</p>
            </div>

            <div className="space-y-4">
               {[
                 { label: "Presente", points: "+10", color: "text-emerald-400" },
                 { label: "Justificado", points: "+5", color: "text-blue-400" },
                 { label: "Falta", points: "0", color: "text-red-500" }
               ].map((item, i) => (
                 <div key={i} className="p-5 bg-white/5 border border-white/5 rounded-[2rem] flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                    <span className={`text-xl font-black ${item.color}`}>{item.points} PTS</span>
                 </div>
               ))}
            </div>

            <div className="p-8 bg-gradient-to-br from-accent/20 to-secondary border border-accent/30 rounded-[2.5rem] text-center">
                 <Badge variant="elite" className="mb-4">SISTEMA INTEGRADO</Badge>
                 <p className="text-sm font-black italic uppercase leading-none mb-2">Mantenha sua frequência alta!</p>
                 <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest">
                   Atletas com 100% de frequência recebem bônus de pontos no final do semestre.
                 </p>
            </div>
          </motion.div>
        );

      case 'roles':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Sua Patente</h3>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Quais são seus acessos no sistema</p>
            </div>

            <div className="space-y-4">
               {[
                 { role: 'Atleta', icon: Trophy, active: user.roles.atleta, desc: "Participa de treinos, vê calendário e ranking." },
                 { role: 'Diretor', icon: ShieldCheck, active: user.roles.diretor, desc: "Gerencia sua modalidade e aprova atletas." },
                 { role: 'ADM', icon: Star, active: user.roles.adm, desc: "Controle total da atlética e sistema." }
               ].map((item, i) => (
                 <div 
                   key={i} 
                   className={`
                    p-6 rounded-[2.5rem] border flex items-center gap-6 transition-all
                    ${item.active ? 'bg-secondary border-accent/40 shadow-[0_0_20px_rgba(var(--accent-rgb),0.05)]' : 'bg-secondary/40 border-white/5 opacity-40'}
                   `}
                 >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.active ? 'bg-accent text-primary' : 'bg-white/5 text-white/20'}`}>
                       <item.icon size={22} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-black uppercase italic">{item.role}</span>
                        {item.active && <Badge variant="accent">ATIVO</Badge>}
                      </div>
                      <p className="text-[8px] font-bold text-white/40 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </motion.div>
        );

      case 'finish':
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-8 py-10"
          >
            <div className="relative">
               <div className="w-32 h-32 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-500/20 animate-pulse">
                  <CheckCircle2 size={64} className="text-emerald-400" />
               </div>
               <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 rotate-12">
                  <Star size={18} className="text-accent" />
               </div>
            </div>
            
            <div>
              <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">
                Tudo <span className="text-accent italic">PRONTO</span>
              </h2>
              <p className="text-muted text-sm uppercase font-black tracking-[0.2em] leading-relaxed max-w-sm mx-auto">
                Seu perfil foi configurado com sucesso. Agora você faz parte da elite da BrutaMed.
              </p>
            </div>

            <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 max-w-xs mx-auto">
               <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">Primeira Recompensas</p>
               <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-accent text-primary flex items-center justify-center">
                     <Star size={24} />
                  </div>
                  <div>
                     <p className="text-xl font-black">+50 PTS</p>
                     <p className="text-[8px] font-bold text-accent uppercase tracking-widest">BÔNUS DE ONBOARDING</p>
                  </div>
               </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center px-6 py-12">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-white/5 z-50">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-accent shadow-[0_0_15px_rgba(var(--accent-rgb),0.5)]"
        />
      </div>

      {/* Floating Header info */}
      <div className="fixed top-8 left-0 w-full px-8 flex items-center justify-between pointer-events-none">
         <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-accent tracking-tighter italic">BRUTAMED GOAT</span>
         </div>
         <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">ETAPA {currentStepIdx + 1} / {STEPS.length}</span>
      </div>

      <main className="w-full max-w-lg mb-20">
        {renderStep()}
      </main>

      {/* Footer Controls */}
      <footer className="fixed bottom-0 left-0 w-full p-8 bg-gradient-to-t from-primary via-primary/95 to-transparent">
        <div className="max-w-lg mx-auto flex items-center gap-4">
          {currentStepIdx > 0 && (
            <Button 
              variant="secondary" 
              onClick={prevStep}
              className="px-6 rounded-3xl"
            >
              <ChevronLeft size={20} />
            </Button>
          )}
          
          <Button 
            variant={currentStep === 'finish' ? 'accent' : 'accent'}
            className="flex-1 py-6 rounded-3xl shadow-xl shadow-accent/20"
            onClick={nextStep}
          >
            {currentStep === 'finish' ? 'ENTRAR NO GOAT' : 'CONTINUAR'}
            {currentStep !== 'finish' && <ChevronRight size={20} className="ml-2" />}
          </Button>

          {currentStepIdx < STEPS.length - 1 && (
            <button 
              onClick={handleFinish}
              className="px-4 text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-white"
            >
              Pular
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
