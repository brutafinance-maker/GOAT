import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

const products = [
  { name: "Camisa BrutaMed", price: "R$ 89,90", image: "https://via.placeholder.com/300?text=Camisa+BrutaMed" },
  { name: "Caneca de Alumínio", price: "R$ 45,00", image: "https://via.placeholder.com/300?text=Caneca+BrutaMed" },
  { name: "Tirante Oficial", price: "R$ 25,00", image: "https://via.placeholder.com/300?text=Tirante" },
  { name: "Combo Bruta", price: "R$ 130,00", image: "https://via.placeholder.com/300?text=Combo+Bruta" },
];

export default function Store() {
  return (
    <section id="loja" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Lifestyle</span>
            <h2 className="text-4xl md:text-5xl font-black">Bruta Store</h2>
          </div>
          <button className="text-accent font-bold hover:underline">Ver catálogo completo &xrarr;</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-secondary border border-white/5 p-4 rounded-[2.5rem] group hover-glow transition-all"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-primary mb-4 border border-white/5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-accent/20 backdrop-blur-sm">
                   <button className="bg-accent text-primary p-4 rounded-2xl shadow-xl transform scale-50 group-hover:scale-100 transition-all duration-300">
                    <ShoppingCart size={24} />
                  </button>
                </div>
              </div>
              <h3 className="text-xs font-black uppercase tracking-[0.1em] mb-1 truncate px-2">{product.name}</h3>
              <p className="text-accent text-[10px] font-black uppercase tracking-widest px-2">{product.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
