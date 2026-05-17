import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

const sports = [
  { name: "Futsal", desc: "A modalidade que respira glória e suor na BrutaMed.", status: "Inscrições em breve" },
  { name: "Vôlei", desc: "Força, trabalho em equipe e ataques avassaladores.", status: "Inscrições em breve" },
  { name: "Basquete", desc: "Agilidade e precisão no garrafão oficial.", status: "Inscrições em breve" },
  { name: "Handebol", desc: "A raça bruta em quadra com muita estratégia.", status: "Inscrições em breve" },
  { name: "Natação", desc: "Velocidade e técnica nas piscinas da região.", status: "Em breve" },
  { name: "Atletismo", desc: "Superando limites a cada centímetro conquistado.", status: "Interesse" },
];

export default function Sports() {
  return (
    <section id="modalidades" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Performance</span>
            <h2 className="text-4xl md:text-5xl font-black">Nossas Modalidades</h2>
          </div>
          <p className="text-muted max-w-md">
            Mantenha-se em movimento com a BrutaMed. Treinos semanais e preparação para os maiores torneios universitários.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sports.map((sport, idx) => (
            <motion.div
              key={sport.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-secondary border border-white/5 rounded-[2.5rem] p-8 hover-glow transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <span className="text-8xl font-black italic">{idx + 1}</span>
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-black">{sport.name}</h3>
                <span className="text-[10px] px-2 py-1 bg-accent/10 text-accent rounded-full border border-accent/20 font-black uppercase tracking-widest">
                  {sport.status}
                </span>
              </div>
              <p className="text-muted text-[10px] font-bold uppercase tracking-wider mb-6 leading-relaxed max-w-[80%]">{sport.desc}</p>
              
              <button className="w-full py-3 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] group-hover:bg-accent group-hover:text-primary transition-all">
                Ver Horários
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
