import { Trophy, Star, BarChart3, Clock } from "lucide-react";
import { User } from "../types";
import { ROUTES_CONFIG } from "../config/routesConfig";
import { SectionHeader, Card, Badge } from "../components/ui";
import { getMockUserGamification } from "../services/gamificationService";

interface DashboardPageProps {
  user: User;
  onNavigate: (path: string) => void;
}

export default function DashboardPage({ user, onNavigate }: DashboardPageProps) {
  const stats = user.gamification || getMockUserGamification(user.id);
  
  // Filter cards based on user roles and sidebar visibility
  const visibleCards = ROUTES_CONFIG.filter(route => 
    route.sidebar && route.path !== "/" && route.permissions.some(p => user.roles[p as keyof typeof user.roles] === true)
  );

  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case 'Elite': return 'elite';
      case 'Ouro': return 'ouro';
      case 'Prata': return 'prata';
      case 'Bronze': return 'bronze';
      default: return 'neutral';
    }
  };

  return (
    <div className="px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeader 
        title={<>E aí, <span className="text-accent italic uppercase">{user.nome}</span></> as unknown as string}
        subtitle={`${stats.badge} Dashboard`}
      />

      {/* Gamification Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
         <Card onClick={() => onNavigate('/perfil')} className="bg-gradient-to-br from-accent/10 to-secondary/40 border-accent/20 group cursor-pointer">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                  <Star size={24} />
               </div>
               <div>
                  <p className="text-[24px] font-black leading-none">{stats.pontos} <span className="text-[10px] text-white/20 uppercase tracking-widest">pts</span></p>
                  <p className="text-[8px] font-black text-accent uppercase tracking-widest mt-1">Meus Pontos GOAT</p>
               </div>
            </div>
         </Card>

         <Card onClick={() => onNavigate('/perfil')} className="bg-gradient-to-br from-white/5 to-secondary/40 group cursor-pointer">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <BarChart3 size={24} />
               </div>
               <div>
                  <p className="text-[24px] font-black leading-none">{stats.frequenciaPercentual}%</p>
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mt-1">Minha Frequência</p>
               </div>
            </div>
         </Card>

         <Card onClick={() => onNavigate('/perfil')} className="bg-gradient-to-br from-white/5 to-secondary/40 group cursor-pointer">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:scale-110 transition-transform">
                  <Trophy size={24} />
               </div>
               <div>
                  <Badge variant={getBadgeVariant(stats.badge)} className="mb-1">{stats.badge}</Badge>
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Sua Patente Atual</p>
               </div>
            </div>
         </Card>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
        {visibleCards.map((card) => (
          <Card
            key={card.path}
            onClick={() => onNavigate(card.path)}
            className="group"
          >
            <div className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-2xl bg-white/5 text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300 mb-6">
              <card.icon size={22} className="md:w-7 md:h-7" />
            </div>

            <div>
              <h3 className="text-sm md:text-xl font-black text-white mb-0.5 group-hover:text-accent transition-colors leading-tight">{card.label}</h3>
              <p className="text-[8px] md:text-[10px] font-bold text-muted uppercase tracking-[0.1em] line-clamp-1">Acessar módulo</p>
            </div>
          </Card>
        ))}
      </div>


      <section className="mt-12">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Destaques da Semana</h3>
          <div className="h-px flex-grow mx-4 bg-white/5" />
        </div>
        
        <Card variant="accent" className="p-0 lg:p-0">
          <div className="bg-gradient-to-br from-accent/20 to-secondary/50 p-6 md:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
              <Trophy size={120} />
            </div>
            <div className="relative z-10">
              <p className="text-accent text-[10px] font-black uppercase tracking-widest mb-2">Arquitetura GOAT v1</p>
              <h4 className="text-xl font-black mb-3 italic uppercase">Pronto para a Integração</h4>
              <p className="text-white/60 text-sm font-medium leading-relaxed max-w-lg">
                A estrutura de rotas e permissões está validada. O próximo passo é conectar o Firebase para persistência de dados real.
              </p>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
