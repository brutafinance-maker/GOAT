import { motion } from "motion/react";
import { User, Shield, Key } from "lucide-react";

export default function Directorate() {
  const visions = [
    {
      role: "Membro Comum",
      icon: User,
      desc: "Visualização padrão do site. Acesso a eventos, loja, modalidades e rankings.",
      features: ["Ver calendário", "Comprar na loja", "Acompanhar ranking"]
    },
    {
      role: "Diretor",
      icon: Shield,
      desc: "Visão gerencial da modalidade. Controle de frequência, atletas e relatórios.",
      features: ["Controle de presença", "Gestão de atletas", "Relatórios técnicos"]
    },
    {
      role: "Administrador",
      icon: Key,
      desc: "Controle total da plataforma GOAT sem necessidade de código ou Firebase direto.",
      features: ["Gestão de usuários", "Módulos da loja", "Configurações globais"]
    }
  ];

  return (
    <section id="diretoria" className="py-20 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mb-16">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Ecossistema</span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">Área da Diretoria</h2>
          <p className="text-muted text-lg">
            Em breve, a GOAT será uma ferramenta completa de gestão. Estamos preparando diferentes níveis de acesso para garantir a melhor organização da BrutaMed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visions.map((vision, idx) => (
            <motion.div
              key={vision.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-[3rem] border border-white/5 flex flex-col hover-glow transition-all ${
                idx === 2 ? "bg-accent/10 border-accent/20" : "bg-secondary"
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                idx === 2 ? "bg-accent text-primary" : "bg-white/5 text-accent"
              }`}>
                <vision.icon size={24} />
              </div>
              <h3 className="text-xl font-black mb-4">{vision.role}</h3>
              <p className="text-muted text-xs font-medium mb-8 leading-relaxed italic">{vision.desc}</p>
              
              <div className="mt-auto">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 mb-4">Módulos</p>
                <div className="space-y-3">
                  {vision.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                      <div className="w-1 h-1 rounded-full bg-accent" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder for Login Call to Action */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-12 glass-card rounded-[3rem] text-center border-accent/20"
        >
          <h3 className="text-2xl font-bold mb-4">Membro da Gestão?</h3>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            A área de autenticação será implementada em breve. Fique atento aos comunicados da diretoria para receber seu acesso oficial.
          </p>
          <button disabled className="bg-white/5 border border-white/10 px-8 py-4 rounded-xl font-bold opacity-50 cursor-not-allowed">
            Entrar (Disponível em breve)
          </button>
        </motion.div>
      </div>
    </section>
  );
}
