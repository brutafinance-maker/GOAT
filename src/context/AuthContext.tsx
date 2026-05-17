import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRoles } from '../types';
import { auth, db } from '../firebase/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, onSnapshot, getDoc } from 'firebase/firestore';
import { logoutUser } from '../services/authService';

interface AuthContextType {
  currentUser: FirebaseUser | null;
  userProfile: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: () => void;
  logout: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => void;
  isAdm: () => boolean;
  isDiretor: () => boolean;
  isFinanceiro: () => boolean;
  isAtleta: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// MOCK USER FOR DEVELOPMENT FALLBACK
const mockUser: User = {
  id: "mock-1",
  nome: "Enge (Mock)",
  email: "enge@email.com",
  roles: { atleta: true, diretor: true, adm: true, financeiro: true },
  isLoggedIn: false,
  onboardingCompleto: true
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      console.log("Auth state changed:", firebaseUser?.email);
      setLoading(true);
      
      if (firebaseUser) {
        setCurrentUser(firebaseUser);
        
        // Listen to User Profile changes in real-time
        const unsubscribeProfile = onSnapshot(doc(db, "users", firebaseUser.uid), (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUserProfile({
              ...data,
              id: firebaseUser.uid,
              isLoggedIn: true
            } as User);
          } else {
            // Profile doesn't exist yet, wait for registration or handle error
            setUserProfile(null);
          }
          setLoading(false);
        }, (error) => {
          console.error("Profile listener error:", error);
          setLoading(false);
        });

        return () => unsubscribeProfile();
      } else {
        setCurrentUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const login = () => {
    // Manual login toggle no longer needed for real Firebase
    // But we keep it empty or routing to login page
  };

  const logout = async () => {
    setLoading(true);
    await logoutUser();
    setCurrentUser(null);
    setUserProfile(null);
    setLoading(false);
  };

  const updateUserProfileLocal = (updates: Partial<User>) => {
    setUserProfile(prev => prev ? ({ ...prev, ...updates }) : null);
  };

  const hasRole = (roleKey: keyof UserRoles) => {
    return userProfile?.roles?.[roleKey] === true;
  };

  const value = {
    currentUser,
    userProfile,
    isAuthenticated: !!currentUser && !!userProfile,
    loading,
    login,
    logout,
    updateUserProfile: updateUserProfileLocal,
    isAdm: () => hasRole('adm'),
    isDiretor: () => hasRole('diretor'),
    isFinanceiro: () => hasRole('financeiro'),
    isAtleta: () => hasRole('atleta'),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
