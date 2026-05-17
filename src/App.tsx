/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.tsx";
import MainLayout from "./routes/MainLayout.tsx";
import ProtectedRoute from "./routes/ProtectedRoute.tsx";
import OnboardingPage from "./pages/OnboardingPage.tsx";
import { useAuth } from "./context";
import { ROUTES_CONFIG } from "./config/routesConfig";

function AppRoutes() {
  const { userProfile, isAuthenticated, login, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  // Redirect to onboarding if not complete
  if (isAuthenticated && userProfile && !userProfile.onboardingCompleto) {
    return (
      <Routes>
        <Route 
          path="*" 
          element={<OnboardingPage user={userProfile} onComplete={(updatedUser) => updateUserProfile(updatedUser)} />} 
        />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/login" 
        element={!isAuthenticated ? <LoginPage onLogin={login} /> : <Navigate to="/" replace />} 
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          {ROUTES_CONFIG.map((route) => (
            <React.Fragment key={route.path}>
              <Route 
                path={route.path}
                element={
                  <ProtectedRoute permissions={route.permissions}>
                    <Suspense fallback={
                      <div className="flex items-center justify-center py-20">
                        <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                      </div>
                    }>
                      <route.component 
                        user={userProfile} 
                        onBack={() => navigate(-1)} 
                        onNavigate={(path: string) => navigate(path)} 
                      />
                    </Suspense>
                  </ProtectedRoute>
                } 
              />
            </React.Fragment>
          ))}
        </Route>
      </Route>

      {/* Redirects */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const { loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary">
         <div className="flex flex-col items-center gap-6">
            <img
              src="https://raw.githubusercontent.com/brutafinance-maker/brt1/main/04%20NOVA%20LOGO%20BRUTAMED%20COMPLETO_03%20LOGOTIPO.png"
              alt="Logo"
              className="w-16 h-16 object-contain animate-pulse"
            />
            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden relative">
               <div className="absolute inset-0 bg-accent animate-loading-bar" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 animate-pulse">Iniciando Sistema...</span>
         </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-primary text-white font-sans selection:bg-accent selection:text-primary overflow-x-hidden">
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}
