import { motion } from "motion/react";
import { Trophy, Calendar } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <img
              src="https://raw.githubusercontent.com/brutafinance-maker/brt1/main/04%20NOVA%20LOGO%20BRUTAMED%20COMPLETO_03%20LOGOTIPO.png"
              alt="BrutaMed Mascot"
              className="w-32 h-auto md:w-48 opacity-90 drop-shadow-[0_0_15px_rgba(88,241,166,0.3)]"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-7xl md:text-9xl font-black mb-2 tracking-tighter leading-none"
          >
            GOAT
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-accent font-bold text-sm md:text-base uppercase tracking-[0.3em] mb-6"
          >
            Plataforma Oficial BrutaMed
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-muted mb-10 max-w-xl leading-relaxed font-medium"
          >
            Acompanhe treinos, eventos, adquira produtos exclusivos e suba no ranking da maior atlética do Oeste.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#modalidades"
              className="bg-accent text-primary px-10 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover-glow transition-all"
            >
              Ver Modalidades
            </a>
            <a
              href="#eventos"
              className="bg-white/5 hover:bg-white/10 text-white font-black px-10 py-4 rounded-xl border border-white/10 uppercase tracking-widest text-sm transition-all"
            >
              Calendário
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
