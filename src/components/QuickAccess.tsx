import { motion } from "motion/react";
import { Trophy, Calendar, ShoppingBag, BarChart3, Users, Settings } from "lucide-react";

const accessItems = [
  { icon: Trophy, title: "Modalidades", desc: "Nossos esportes e treinos.", href: "#modalidades", color: "text-accent" },
  { icon: Calendar, title: "Eventos", desc: "Datas, festas e competições.", href: "#eventos", color: "text-blue-400" },
  { icon: ShoppingBag, title: "Loja", desc: "Produtos oficiais BrutaMed.", href: "#loja", color: "text-purple-400" },
  { icon: BarChart3, title: "Ranking", desc: "Classificação das modalidades.", href: "#ranking", color: "text-yellow-400" },
  { icon: Users, title: "Diretoria", desc: "Quem faz acontecer.", href: "#diretoria", color: "text-orange-400" },
  { icon: Settings, title: "Painel ADM", desc: "Acesso restrito (Em breve).", href: "#diretoria", color: "text-red-400" },
];

export default function QuickAccess() {
  return (
    <section className="py-20 bg-primary relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessItems.map((item, idx) => (
            <motion.a
              key={item.title}
              href={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-secondary border border-white/5 p-8 rounded-[2.5rem] block group hover-glow transition-all"
            >
              <div className={`mb-4 w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-black mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
              <p className="text-muted text-[10px] font-bold mb-6 uppercase tracking-[0.2em]">{item.desc}</p>
              <span className="text-accent text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-1 group-hover:gap-2 transition-all">
                Acessar agora &rarr;
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
