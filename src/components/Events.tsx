import { motion } from "motion/react";
import { MapPin, Clock } from "lucide-react";

const events = [
  { name: "Interclasse BrutaMed", date: "24 de Março, 2026", loc: "Ginásio Municipal", type: "Competição" },
  { name: "MedChurras", date: "10 de Abril, 2026", loc: "Sede Campestre", type: "Social" },
  { name: "Treino Aberto", date: "Toda Terça e Quinta", loc: "Quadra Poliesportiva", type: "Treino" },
  { name: "Reunião Geral", date: "05 de Junho, 2026", loc: "Auditório Central", type: "Administrativo" },
];

export default function Events() {
  return (
    <section id="eventos" className="py-20 bg-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Calendário</span>
          <h2 className="text-4xl md:text-5xl font-black">Próximos Eventos</h2>
        </div>

        <div className="space-y-4">
          {events.map((event, idx) => (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-secondary border border-white/5 group flex flex-col md:flex-row md:items-center justify-between p-6 md:p-8 rounded-[2.5rem] hover-glow transition-all gap-6"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="h-16 w-16 bg-accent rounded-2xl flex flex-col items-center justify-center text-primary leading-none shrink-0 group-hover:scale-110 transition-transform">
                  <span className="text-xl font-black">{15 + idx}</span>
                  <span className="text-[10px] font-bold uppercase">OUT</span>
                </div>
                <div>
                  <h3 className="text-xl font-black mb-1">{event.name}</h3>
                  <div className="flex flex-wrap gap-4 text-xs text-muted font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Clock size={14} className="text-accent" />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} className="text-accent" />
                      {event.loc}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between md:justify-end gap-6">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">{event.type}</span>
                <button className="bg-accent/10 border border-accent/30 text-accent px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-accent hover:text-primary transition-all">
                  Detalhes
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
