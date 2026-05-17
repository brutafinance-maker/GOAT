import { motion } from "motion/react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context";
import { ROUTES_CONFIG } from "../config/routesConfig";

export default function BottomNav() {
  const { userProfile } = useAuth();

  if (!userProfile) return null;

  const mobileItems = ROUTES_CONFIG.filter(m => 
    m.mobile && m.permissions.some(p => userProfile.roles[p as keyof typeof userProfile.roles] === true)
  ).slice(0, 5);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[92%] lg:hidden z-50">
      <motion.nav 
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-primary/60 backdrop-blur-3xl border border-white/10 p-2.5 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-around"
      >
        {mobileItems.map((item) => {
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex flex-col items-center gap-1.5 px-3 py-3 rounded-2xl transition-all relative
                ${isActive ? "text-accent" : "text-white/30"}
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div 
                      layoutId="active-nav"
                      className="absolute inset-0 bg-accent/10 border border-accent/20 rounded-2xl shadow-[0_0_15px_rgba(var(--accent-rgb),0.1)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <item.icon size={20} className="relative z-10" />
                  <span className="text-[7px] font-black uppercase tracking-[0.2em] relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </motion.nav>
    </div>
  );
}

