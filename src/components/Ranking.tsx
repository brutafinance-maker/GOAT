import { motion } from "motion/react";
import { Award, TrendingUp, Users, BarChart3 } from "lucide-react";

export default function Ranking() {
  const modalRanking = [
    { name: "Futsal", points: 92, rank: 1 },
    { name: "Vôlei", points: 84, rank: 2 },
    { name: "Basquete", points: 76, rank: 3 },
  ];

  return (
    <section id="ranking" className="py-20 bg-primary overflow-hidden relative">
      <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none">
        <Award size={600} />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Performance em tempo real</span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">Ranking GOAT</h2>
          <p className="text-muted">Acompanhe a pontuação das modalidades baseada em vitórias, presença e engajamento.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Top Modalidades */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[3rem] p-10"
          >
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="text-accent" />
              <h3 className="text-2xl font-bold">Top Modalidades</h3>
            </div>
            <div className="space-y-4">
              {modalRanking.map((item) => (
                <div key={item.name} className={`flex items-center justify-between p-4 bg-white/5 rounded-2xl border-white/5 transition-all group ${item.rank === 1 ? "border-l-4 border-accent" : ""}`}>
                  <div className="flex items-center gap-4">
                    <span className={`text-2xl font-black italic w-8 ${
                      item.rank === 1 ? "text-accent" : "text-white/20"
                    }`}>
                      0{item.rank}
                    </span>
                    <div>
                      <p className="text-sm font-black uppercase tracking-wider group-hover:text-accent transition-colors">{item.name}</p>
                      <p className="text-[10px] text-muted font-bold uppercase tracking-widest">{item.points} Pontos • Ativo</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-accent text-lg">{item.points}</span>
                    <span className="text-[10px] font-black text-accent/50 ml-1">PTS</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-accent text-primary rounded-[2.5rem] p-8 flex flex-col justify-end"
            >
              <Users size={40} className="mb-4" />
              <h4 className="text-sm font-bold uppercase tracking-widest opacity-60">Top Atletas</h4>
              <p className="text-3xl font-black mt-2">Veja os destaques da semana</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-secondary p-8 rounded-[2.5rem] border border-white/10 flex flex-col justify-end"
            >
              <BarChart3 size={40} className="mb-4 text-accent" />
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted">Presença</h4>
              <p className="text-3xl font-black mt-2 text-white">92% de adesão nos treinos</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
