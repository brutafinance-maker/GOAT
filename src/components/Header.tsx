import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Bell, LogOut, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context";
import { ROUTES_CONFIG } from "../config/routesConfig";
import { Button } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getPageTitle = () => {
    const currentRoute = ROUTES_CONFIG.find(r => r.path === location.pathname);
    return currentRoute ? currentRoute.label : "BrutaMed GOAT";
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 lg:left-72 z-40 transition-all duration-500 border-b ${
        scrolled ? "bg-primary/80 backdrop-blur-3xl py-3 border-white/10" : "bg-transparent py-5 border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
           {/* Logo on mobile only */}
           <motion.div 
             onClick={() => navigate("/")}
             className="flex lg:hidden items-center gap-2 cursor-pointer"
           >
              <img
                src="https://raw.githubusercontent.com/brutafinance-maker/brt1/main/04%20NOVA%20LOGO%20BRUTAMED%20COMPLETO_03%20LOGOTIPO.png"
                alt="Logo"
                className="w-8 h-8 object-contain"
              />
              <span className="text-xl font-black tracking-tighter text-accent italic">GOAT</span>
           </motion.div>

           <div className="hidden md:flex flex-col">
              <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-0.5 italic">BrutaMed GOAT</span>
              <h1 className="text-xl font-black text-white uppercase tracking-tight italic flex items-center gap-2">
                 {getPageTitle()}
                 <span className="w-1 h-1 rounded-full bg-accent" />
              </h1>
           </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search size={18} />
          </Button>
          
          <Button 
            variant="secondary"
            size="icon"
            onClick={() => navigate("/notificacoes")}
            className="relative"
          >
             <Bell size={20} className="text-white/40 group-hover:text-accent transition-colors" />
             <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(244,255,0,0.5)]"></div>
          </Button>

          <Button 
            variant="danger"
            size="icon"
            onClick={logout}
            className="lg:hidden"
          >
             <LogOut size={18} />
          </Button>
        </div>
      </div>
    </header>
  );
}

