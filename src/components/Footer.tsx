import { Instagram, Send, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contato" className="bg-primary pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="https://raw.githubusercontent.com/brutafinance-maker/brt1/main/04%20NOVA%20LOGO%20BRUTAMED%20COMPLETO_03%20LOGOTIPO.png"
                alt="BrutaMed Logo"
                className="h-12 w-auto"
              />
              <span className="text-3xl font-black text-white">GOAT</span>
            </div>
            <p className="text-muted text-lg max-w-md leading-relaxed mb-8">
              Associação Atlética Acadêmica de Medicina do Oeste do Pará. Onde o talento encontra a força bruta.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Instagram size={24} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                <Send size={24} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navegação</h4>
            <ul className="space-y-4">
              {["Início", "Modalidades", "Eventos", "Loja", "Ranking"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-muted hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Informações</h4>
            <div className="space-y-6">
              <div className="flex gap-3">
                <MapPin className="text-accent shrink-0" size={20} />
                <p className="text-sm text-muted">Santarém, Pará - Brasil</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-xs text-muted leading-relaxed">
                Este é um ambiente institucional. Para parcerias e patrocínios, entre em contato via direct.
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-white/30 font-bold">
            © 2026 ATLÉTICA BRUTAMED
          </p>
          <div className="flex items-center gap-4 uppercase tracking-[0.2em] font-black text-[10px]">
            <span className="flex items-center gap-1.5 text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span> SERVIDOR ATIVO
            </span>
            <span className="text-white/30">v1.0.0-BETA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
