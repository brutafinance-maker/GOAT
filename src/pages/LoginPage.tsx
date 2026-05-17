import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LogIn, AlertCircle, UserPlus, Check, User as UserIcon, Trophy } from "lucide-react";
import { loginUser, registerUser } from "../services/authService";
import { createUserProfile } from "../services/userService";
import { createSolicitacao } from "../services/solicitacaoService";
import { isFirebaseConfigured } from "../firebase";
import { Button, Input, Select, Tabs, Badge } from "../components/ui";
import { User } from "../types";

interface LoginPageProps {
  onLogin: () => void;
}

const MODALITIES_MAPPING = {
  masculino: [
    { modalidadeId: "futsal", nome: "Futsal Masculino", categoria: "masculino" },
    { modalidadeId: "volei", nome: "Vôlei Masculino", categoria: "masculino" },
    { modalidadeId: "handebol", nome: "Handebol Masculino", categoria: "masculino" },
    { modalidadeId: "basquete", nome: "Basquete Masculino", categoria: "masculino" },
    { modalidadeId: "natacao", nome: "Natação Masculino", categoria: "masculino" },
  ],
  feminino: [
    { modalidadeId: "futsal", nome: "Futsal Feminino", categoria: "feminino" },
    { modalidadeId: "volei", nome: "Vôlei Feminino", categoria: "feminino" },
    { modalidadeId: "handebol", nome: "Handebol Feminino", categoria: "feminino" },
    { modalidadeId: "basquete", nome: "Basquete Feminino", categoria: "feminino" },
    { modalidadeId: "natacao", nome: "Natação Feminino", categoria: "feminino" },
  ]
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [activeTab, setActiveTab] = useState("login");
  const isRegister = activeTab === "register";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register fields
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [telefone, setTelefone] = useState("");
  const [matricula, setMatricula] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [categoria, setCategoria] = useState<"masculino" | "feminino" | "">("");
  const [modalidadesInteresse, setModalidadesInteresse] = useState<any[]>([]);

  // Clear modalities when category changes
  useEffect(() => {
    setModalidadesInteresse([]);
  }, [categoria]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await loginUser(loginEmail, loginPassword);
      // AuthContext will automatically detect the state change and redirect
    } catch (err: any) {
      if (err.code === "auth/operation-not-allowed") {
        setError("Cadastro por email e senha ainda não está ativado no Firebase. Vá em Firebase Console > Authentication > Sign-in method > Email/Password e ative.");
      } else {
        setError(`Erro ${err.code}: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validations
    if (password.length < 6) {
      setError("A senha deve ter no mínimo 6 caracteres.");
      return;
    }
    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }
    if (!categoria) {
      setError("Selecione sua categoria esportiva.");
      return;
    }
    if (modalidadesInteresse.length === 0) {
      setError("Selecione pelo menos uma modalidade de interesse.");
      return;
    }

    setLoading(true);
    try {
      const profileData: Partial<User> = {
        nome,
        telefone,
        matricula,
        curso: "Medicina",
        periodo,
        categoriaEsportiva: categoria,
        modalidadesInteresse: modalidadesInteresse.map(m => m.modalidadeId),
        onboardingCompleto: false
      };

      const user = await registerUser(email, password, profileData);
      
      // Create separate solicitations for each selected modality
      for (const mod of modalidadesInteresse) {
        try {
          await createSolicitacao({
            usuarioId: user.id,
            usuarioNome: nome,
            modalidadeId: mod.modalidadeId,
            modalidadeNome: mod.nome,
            categoria: categoria as "masculino" | "feminino",
            status: "pendente",
            origem: "cadastro",
            data: new Date().toISOString()
          } as any);
        } catch (solError) {
          console.error("Error creating solicitation for", mod.nome, solError);
        }
      }
      
      // AuthContext will handle the profile loading and redirect
    } catch (err: any) {
      if (err.code === "auth/operation-not-allowed") {
        setError("Cadastro por email e senha ainda não está ativado no Firebase. Vá em Firebase Console > Authentication > Sign-in method > Email/Password e ative.");
      } else {
        setError(`Erro ${err.code}: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

// Necessário ativar Email/Password em:
// Firebase Console > Authentication > Sign-in method

  const toggleModality = (mod: any) => {
    setModalidadesInteresse(prev => 
      prev.find(m => m.modalidadeId === mod.modalidadeId)
        ? prev.filter(m => m.modalidadeId !== mod.modalidadeId)
        : [...prev, mod]
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[100px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-secondary/80 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-12 relative z-10 shadow-[0_22px_70px_8px_rgba(0,0,0,0.56)]"
      >
        <div className="text-center mb-8">
           <img
             src="https://raw.githubusercontent.com/brutafinance-maker/brt1/main/04%20NOVA%20LOGO%20BRUTAMED%20COMPLETO_03%20LOGOTIPO.png"
             alt="Logo"
             className="h-16 w-auto mx-auto mb-4"
           />
           <h1 className="text-4xl font-black text-white tracking-tighter mb-1 italic uppercase">BRUTAMED <span className="text-accent underline underline-offset-4 decoration-accent/30 decoration-2">GOAT</span></h1>
           <p className="text-white/20 text-[8px] font-black uppercase tracking-[0.6em]">Plataforma Atlética BrutaMed</p>
        </div>

        <Tabs 
          activeTab={activeTab} 
          onChange={setActiveTab} 
          tabs={[
            { id: "login", label: "Entrar" },
            { id: "register", label: "Cadastrar" }
          ]} 
          className="mb-8"
        />

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-[10px] font-black uppercase tracking-widest leading-relaxed">
            <AlertCircle size={14} className="inline mr-2 mb-0.5" />
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!isRegister ? (
            <motion.form
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleLogin}
              className="space-y-4"
            >
              <Input
                label="Credential Email"
                required
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="contato@brutamed.com"
                leftIcon={<UserIcon size={18} />}
              />

              <Input
                label="Access Secret"
                required
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                leftIcon={<span className="font-black italic">!</span>}
              />

              <Button
                type="submit"
                loading={loading}
                className="w-full mt-8"
                size="lg"
              >
                <LogIn size={18} className="mr-2" /> Iniciar Operação
              </Button>
            </motion.form>
          ) : (
            <motion.form
              key="register"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleRegister}
              className="space-y-8"
            >
              {/* Personal Data */}
              <div className="space-y-4">
                <div className="text-[10px] font-black text-accent uppercase tracking-[0.3em] flex items-center gap-2 italic">
                  <span className="w-1 h-3 bg-accent rounded-full" /> <span>01. Seus Dados</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="col-span-full">
                     <Input
                       label="Nome Completo"
                       required
                       value={nome}
                       onChange={(e) => setNome(e.target.value)}
                       placeholder="Nome Completo"
                     />
                   </div>
                   <div className="col-span-full">
                     <Input
                       label="E-mail Corporativo"
                       type="email"
                       required
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       placeholder="email@escola.com"
                     />
                   </div>
                   <Input
                     label="Telefone (WhatsApp)"
                     required
                     value={telefone}
                     onChange={(e) => setTelefone(e.target.value)}
                     placeholder="(93) 99999-9999"
                   />
                   <Input
                     label="Matrícula"
                     required
                     value={matricula}
                     onChange={(e) => setMatricula(e.target.value)}
                     placeholder="202X0001"
                   />
                </div>
              </div>

              {/* Academic Data */}
              <div className="space-y-4">
                <div className="text-[10px] font-black text-accent uppercase tracking-[0.3em] flex items-center gap-2 italic">
                  <span className="w-1 h-3 bg-accent rounded-full" /> <span>02. Dados Acadêmicos</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <Input
                     label="Curso"
                     disabled
                     value="Medicina"
                     className="text-accent font-black italic"
                   />
                   <Select
                     label="Período / Semestre"
                     required
                     value={periodo}
                     onChange={(e) => setPeriodo(e.target.value)}
                     options={[
                       { value: "", label: "Selecionar..." },
                       ...[...Array(12)].map((_, i) => ({
                         value: `${i+1}º Período`,
                         label: `${i+1}º Período`
                       }))
                     ]}
                   />
                </div>
              </div>

              {/* Sports Category */}
              <div className="space-y-4">
                <div className="text-[10px] font-black text-accent uppercase tracking-[0.3em] flex items-center gap-2 italic">
                  <span className="w-1 h-3 bg-accent rounded-full" /> <span>03. Categoria Esportiva</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <Button
                     type="button"
                     variant={categoria === "masculino" ? "primary" : "secondary"}
                     onClick={() => setCategoria("masculino")}
                     className="flex flex-col items-center gap-2 h-auto py-6"
                   >
                     <Trophy size={20} />
                     <span className="text-[8px] font-black uppercase tracking-widest text-center">Masculino</span>
                   </Button>
                   <Button
                     type="button"
                     variant={categoria === "feminino" ? "primary" : "secondary"}
                     onClick={() => setCategoria("feminino")}
                     className="flex flex-col items-center gap-2 h-auto py-6"
                   >
                     <Trophy size={20} />
                     <span className="text-[8px] font-black uppercase tracking-widest text-center">Feminino</span>
                   </Button>
                </div>
              </div>

              {/* Modalidades */}
              {categoria && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-4 overflow-hidden"
                >
                  <div className="text-[10px] font-black text-accent uppercase tracking-[0.3em] flex items-center gap-2 italic mb-4">
                    <span className="w-1 h-3 bg-accent rounded-full" /> <span>04. Interesse Esportivo</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {MODALITIES_MAPPING[categoria].map((mod) => {
                      const isSelected = modalidadesInteresse.find(m => m.modalidadeId === mod.modalidadeId);
                      return (
                        <button
                          key={mod.modalidadeId}
                          type="button"
                          onClick={() => toggleModality(mod)}
                          className={`flex items-center justify-between px-6 py-4 rounded-2xl border transition-all ${isSelected ? "bg-accent text-primary border-accent" : "bg-white/5 border-white/5 text-white/40 hover:border-white/10"}`}
                        >
                          <span className="text-[9px] font-black uppercase tracking-widest">{mod.nome}</span>
                          {isSelected ? <Check size={14} /> : <div className="w-3.5 h-3.5 rounded-md border border-white/10" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Security */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] flex items-center gap-2 italic">
                  <span className="w-1 h-3 bg-white/10 rounded-full" /> <span>05. Credenciais de Acesso</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <Input
                     label="Nova Senha"
                     type="password"
                     required
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     placeholder="••••••••"
                   />
                   <Input
                     label="Confirmar Senha"
                     type="password"
                     required
                     value={confirmPassword}
                     onChange={(e) => setConfirmPassword(e.target.value)}
                     placeholder="••••••••"
                   />
                </div>
              </div>

              <Button
                type="submit"
                loading={loading}
                className="w-full mt-12"
                size="lg"
              >
                <UserPlus size={18} className="mr-2" /> Finalizar Cadastro
              </Button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="mt-12 pt-10 border-t border-white/5 text-center">
          <div className="text-[10px] text-white/20 uppercase tracking-widest font-black flex items-center justify-center gap-3 italic">
            <span className="w-8 h-px bg-white/5" />
            <span>BrutaMed GOAT · 2026</span>
            <span className="w-8 h-px bg-white/5" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
