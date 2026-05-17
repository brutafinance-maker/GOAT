import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context';
import { ShieldAlert } from 'lucide-react';

interface ProtectedRouteProps {
  permissions?: string[];
  children?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ permissions, children }) => {
  const { userProfile, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary">
         <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Verificando Acesso...</span>
         </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (permissions && userProfile) {
    const hasPermission = permissions.some(permission => 
        userProfile.roles[permission as keyof typeof userProfile.roles] === true
    );

    if (!hasPermission) {
      return (
        <div className="pt-40 px-8 flex flex-col items-center justify-center text-center max-w-7xl mx-auto">
          <div className="w-20 h-20 rounded-3xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mb-8 blur-glow-red">
            <ShieldAlert size={40} />
          </div>
          <h2 className="text-3xl font-black uppercase italic mb-4">Acesso Negado</h2>
          <p className="text-muted text-[10px] font-black uppercase tracking-[0.2em] max-w-sm mb-8 leading-relaxed">
            Seu nível de permissão não permite acesso a este módulo. Entre em contato com a administração.
          </p>
          <button 
            onClick={() => window.history.back()}
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
          >
            Voltar
          </button>
        </div>
      );
    }
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
