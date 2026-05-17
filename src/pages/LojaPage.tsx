import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Plus, 
  Edit2, 
  Trash2, 
  ArrowLeft,
  Tag,
  Package,
  CheckCircle2,
  XCircle,
  Truck,
  ShoppingCart,
  DollarSign
} from "lucide-react";
import { User, GoatProduct } from "../types";
import { isAdm } from "../constants";
import { ImageUpload } from "../components/ui";

interface LojaPageProps {
  user: User;
  onBack: () => void;
}

const MOCK_PRODUCTS: GoatProduct[] = [
  {
    id: "camisa",
    nome: "Camisa BrutaMed",
    descricao: "Camisa oficial da Atlética BrutaMed. Dry-fit de alta performance.",
    preco: 59.90,
    categoria: "Vestuário",
    status: "ativo",
    estoque: 25
  },
  {
    id: "caneca",
    nome: "Caneca BrutaMed",
    descricao: "Caneca personalizada da atlética. Alumínio 500ml.",
    preco: 34.90,
    categoria: "Acessórios",
    status: "ativo",
    estoque: 40
  },
  {
    id: "tirante",
    nome: "Tirante BrutaMed",
    descricao: "Tirante oficial para eventos. 4cm de largura com mosquetão.",
    preco: 19.90,
    categoria: "Acessórios",
    status: "ativo",
    estoque: 60
  },
  {
    id: "combo-bruta",
    nome: "Combo Bruta",
    descricao: "Kit completo de integração: Camisa + caneca + tirante.",
    preco: 99.90,
    categoria: "Combo",
    status: "ativo",
    estoque: 15
  }
];

export default function LojaPage({ user, onBack }: LojaPageProps) {
  const [products, setProducts] = useState<GoatProduct[]>(MOCK_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Todas");
  const [statusFilter, setStatusFilter] = useState("Todos");
  
  // Modals
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  
  const [editingProduct, setEditingProduct] = useState<GoatProduct | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<GoatProduct | null>(null);
  const [orderQty, setOrderQty] = useState(1);

  // Form State for Admin
  const [formData, setFormData] = useState<Partial<GoatProduct>>({
    nome: "",
    descricao: "",
    preco: 0,
    categoria: "Vestuário",
    status: "ativo",
    estoque: 0
  });

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.descricao.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === "Todas" || p.categoria === categoryFilter;
      const matchesStatus = statusFilter === "Todos" || p.status === statusFilter.toLowerCase();
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, searchTerm, categoryFilter, statusFilter]);

  const categories = ["Todas", ...new Set(products.map(p => p.categoria))];

  const handleSimulateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    
    // FUTURE: addDoc(collection(db, "pedidos"), { userId: user.id, product: selectedProduct.id, qty: orderQty, total: selectedProduct.preco * orderQty })
    alert(`Interesse registrado para ${orderQty}x ${selectedProduct.nome}! Valor total: R$ ${(selectedProduct.preco * orderQty).toFixed(2)}. Em breve entraremos em contato.`);
    setIsOrderModalOpen(false);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...formData } as GoatProduct : p));
    } else {
      const newProduct = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9)
      } as GoatProduct;
      setProducts(prev => [...prev, newProduct]);
    }
    setIsProductModalOpen(false);
  };

  const deleteProduct = (id: string) => {
    if (window.confirm("Deseja realmente excluir este produto?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, status: p.status === "ativo" ? "inativo" : "ativo" } : p
    ));
  };

  const openAdminModal = (p?: GoatProduct) => {
    if (p) {
      setEditingProduct(p);
      setFormData(p);
    } else {
      setEditingProduct(null);
      setFormData({
        nome: "",
        descricao: "",
        preco: 0,
        categoria: "Vestuário",
        status: "ativo",
        estoque: 0
      });
    }
    setIsProductModalOpen(true);
  };

  return (
    <div className="pb-32 px-4 md:px-8 max-w-7xl mx-auto">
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
            Loja <span className="text-accent italic">Oficial</span>
          </motion.h2>
        </div>
        
        {isAdm(user.roles) && (
          <button 
            onClick={() => openAdminModal()}
            className="bg-accent text-primary px-8 py-4 rounded-2xl flex items-center gap-2 font-black uppercase tracking-widest text-xs hover-glow transition-all"
          >
            <Plus size={18} /> Adicionar Produto
          </button>
        )}
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-10">
        <div className="lg:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar produtos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-12 py-4 outline-none focus:border-accent/20 transition-all text-sm"
          />
        </div>
        <div>
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {isAdm(user.roles) && (
          <div>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-secondary/40 border border-white/5 rounded-2xl px-4 py-4 outline-none text-white/60 font-bold text-xs uppercase tracking-widest"
            >
              <option value="Todos">Status: Todos</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-[2.5rem] p-6 flex flex-col group relative overflow-hidden h-full"
            >
              {/* Category Badge */}
              <div className="flex items-center justify-between mb-6">
                 <span className="px-2 py-0.5 bg-white/5 border border-white/5 rounded-full text-[7px] font-black uppercase text-white/40 tracking-widest">
                   {product.categoria}
                 </span>
                 <div className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase border ${product.status === "ativo" ? "border-accent/20 text-accent bg-accent/5" : "border-red-500/20 text-red-500 bg-red-500/5"}`}>
                   {product.status}
                 </div>
              </div>

              <div className="w-full aspect-square mb-6 rounded-3xl bg-white/5 flex items-center justify-center text-white/10 group-hover:bg-accent/5 group-hover:text-accent/20 transition-all">
                 <ShoppingBag size={64} />
              </div>

              <h3 className="text-lg font-black text-white mb-2 leading-tight uppercase group-hover:text-accent transition-colors">
                {product.nome}
              </h3>
              <p className="text-[10px] text-muted font-bold italic line-clamp-2 mb-6">
                {product.descricao}
              </p>

              <div className="mt-auto space-y-4">
                 <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                       <span className="text-[7px] font-black uppercase text-white/20">Estoque</span>
                       <span className={`text-xs font-black ${product.estoque < 5 ? "text-red-500" : "text-white"}`}>
                         {product.estoque} un
                       </span>
                    </div>
                    <div className="text-right">
                       <span className="text-[7px] font-black uppercase text-white/20">Preço</span>
                       <p className="text-lg font-black text-accent tracking-tighter">
                         R$ {product.preco.toFixed(2)}
                       </p>
                    </div>
                 </div>

                 {isAdm(user.roles) ? (
                   <div className="flex gap-2">
                      <button onClick={() => openAdminModal(product)} className="flex-1 bg-white/5 py-3 rounded-xl flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all">
                         <Edit2 size={14} />
                      </button>
                      <button onClick={() => toggleStatus(product.id)} className={`flex-1 py-3 rounded-xl flex items-center justify-center transition-all ${product.status === "ativo" ? "bg-white/5 text-white/40 hover:text-red-500" : "bg-accent/10 text-accent hover:bg-accent/20"}`}>
                         {product.status === "ativo" ? <XCircle size={14} /> : <CheckCircle2 size={14} />}
                      </button>
                      <button onClick={() => deleteProduct(product.id)} className="flex-1 bg-white/5 py-3 rounded-xl flex items-center justify-center text-white/40 hover:bg-red-500/10 hover:text-red-500 transition-all">
                         <Trash2 size={14} />
                      </button>
                   </div>
                 ) : (
                   <button 
                    onClick={() => { setSelectedProduct(product); setOrderQty(1); setIsOrderModalOpen(true); }}
                    className="w-full bg-accent text-primary py-4 rounded-2xl flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px] hover-glow transition-all"
                   >
                     Solicitar Interesse
                   </button>
                 )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Order Simulation Modal */}
      <AnimatePresence>
        {isOrderModalOpen && selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsOrderModalOpen(false)}
              className="absolute inset-0 bg-primary/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-secondary border border-white/10 rounded-[2.5rem] p-8 shadow-2xl"
            >
              <h3 className="text-xl font-black mb-1 uppercase italic">Simular Pedido</h3>
              <p className="text-muted text-xs mb-8 font-bold">Confirme seu interesse no produto.</p>
              
              <div className="space-y-6">
                <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                    <Tag size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white">{selectedProduct.nome}</p>
                    <p className="text-[10px] font-bold text-accent italic">R$ {selectedProduct.preco.toFixed(2)} / un</p>
                  </div>
                </div>

                <div>
                   <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Quantidade</label>
                   <div className="flex items-center gap-4">
                      <button onClick={() => setOrderQty(q => Math.max(1, q - 1))} className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white">-</button>
                      <div className="flex-grow bg-white/5 h-12 rounded-xl flex items-center justify-center font-black text-lg">{orderQty}</div>
                      <button onClick={() => setOrderQty(q => q + 1)} className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white">+</button>
                   </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                   <p className="text-[10px] font-black uppercase text-white/20">Total Estimado</p>
                   <p className="text-2xl font-black text-accent tracking-tighter">R$ {(selectedProduct.preco * orderQty).toFixed(2)}</p>
                </div>

                <div className="flex flex-col gap-3">
                  <button onClick={handleSimulateOrder} className="w-full py-5 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all flex items-center justify-center gap-2">
                    <ShoppingCart size={16} /> Confirmar Interesse
                  </button>
                  <button onClick={() => setIsOrderModalOpen(false)} className="w-full py-2 text-[8px] font-black uppercase text-muted hover:text-white transition-colors">
                    Cancelar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Admin Management Modal */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsProductModalOpen(false)}
              className="absolute inset-0 bg-primary/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-secondary border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-2xl font-black mb-1 uppercase italic">{editingProduct ? "Editar" : "Novo"} Produto</h3>
              <p className="text-muted text-xs mb-8 font-bold">Os produtos são vitrine para os atletas da BrutaMed.</p>
              
              <form onSubmit={handleAdminSubmit} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Nome</label>
                  <input type="text" required value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold" />
                </div>

                <ImageUpload 
                  label="Imagem do Produto"
                  onImageSelect={(file) => console.log('Imagem do produto selecionada:', file)}
                />

                <div>
                  <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Descrição</label>
                  <textarea rows={3} required value={formData.descricao} onChange={e => setFormData({...formData, descricao: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Preço (R$)</label>
                    <input type="number" step="0.01" required value={formData.preco} onChange={e => setFormData({...formData, preco: parseFloat(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Estoque</label>
                    <input type="number" required value={formData.estoque} onChange={e => setFormData({...formData, estoque: parseInt(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Categoria</label>
                    <select value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold">
                      <option value="Vestuário">Vestuário</option>
                      <option value="Acessórios">Acessórios</option>
                      <option value="Combo">Combo</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-white/20 mb-2 block ml-1">Status</label>
                    <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none text-white font-bold">
                      <option value="ativo">Ativo</option>
                      <option value="inativo">Inativo</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <button type="submit" className="w-full py-5 rounded-2xl bg-accent text-primary font-black uppercase tracking-widest text-[10px] hover-glow transition-all">
                    {editingProduct ? "Salvar Alterações" : "Adicionar Produto"}
                  </button>
                  <button type="button" onClick={() => setIsProductModalOpen(false)} className="w-full py-2 text-[8px] font-black uppercase text-muted hover:text-white transition-colors">
                    Cancelar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
