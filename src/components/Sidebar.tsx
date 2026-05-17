import React from "react";
import { LogOut, ChevronRight } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context";
import { ROUTES_CONFIG } from "../config/routesConfig";

export default function Sidebar() {
  const { userProfile, logout } = useAuth();
  const navigate = useNavigate();

  if (!userProfile) return null;

  const sidebarModules = ROUTES_CONFIG.filter(m => 
    m.sidebar && m.permissions.some(p => userProfile.roles[p as keyof typeof userProfile.roles] === true)
  );

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen fixed left-0 top-0 bg-secondary/20 border-r border-white/5 backdrop-blur-xl z-50">
      <div className="p-8 pb-4">
        <div 
          className="flex items-center gap-3 cursor-pointer mb-10 group"
          onClick={() => navigate("/")}
        >
          <img
            src="https://raw.githubusercontent.com/brutafinance-maker/brt1/main/04%20NOVA%20LOGO%20BRUTAMED%20COMPLETO_03%20LOGOTIPO.png"
            alt="BrutaMed"
            className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
          />
          <div className="flex flex-col">
             <span className="text-xl font-black tracking-tighter text-white leading-none">BRUTAMED</span>
             <span className="text-xs font-black tracking-[0.3em] text-accent leading-none">GOAT</span>
          </div>
        </div>

        <nav className="space-y-1">
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-4 ml-4">Navegação</p>
          {sidebarModules.map((module) => {
            const Icon = module.icon;

            return (
              <NavLink
                key={module.path}
                to={module.path}
                className={({ isActive }) => `
                  w-full flex items-center justify-between px-4 py-4 rounded-2xl transition-all group
                  ${isActive 
                    ? "bg-accent text-primary shadow-lg shadow-accent/10" 
                    : "text-white/40 hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-4">
                       <Icon size={18} className={isActive ? "text-primary" : "text-white/20 group-hover:text-accent transition-colors"} />
                       <span className="text-[10px] font-black uppercase tracking-widest">{module.label}</span>
                    </div>
                    {isActive && <ChevronRight size={14} />}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-8 border-t border-white/5">
         <div className="flex items-center gap-3 mb-8 px-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent font-black">
               {userProfile.nome.charAt(0)}
            </div>
            <div className="flex flex-col">
               <span className="text-[10px] font-black text-white uppercase truncate w-32">{userProfile.nome}</span>
               <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">
                  {userProfile.roles.adm ? "Administrador" : userProfile.roles.diretor ? "Diretor" : "Membro"}
               </span>
            </div>
         </div>
         <button 
           onClick={() => {
             logout();
             navigate("/login");
           }}
           className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all text-[10px] font-black uppercase tracking-widest"
         >
            <LogOut size={18} />
            Sair da Conta
         </button>
      </div>
    </aside>
  );
}

