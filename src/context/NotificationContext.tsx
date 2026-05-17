import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { GoatNotification } from '../types';

interface NotificationContextType {
  notifications: GoatNotification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<GoatNotification, 'id' | 'data' | 'lida'>) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const MOCK_NOTIFICATIONS: GoatNotification[] = [
  {
    id: "1",
    titulo: "Sua inscrição foi aprovada!",
    mensagem: "Agora você faz parte do time de Futsal Masculino. Confira os horários de treino.",
    tipo: "solicitacao",
    lida: false,
    data: "2026-05-17"
  },
  {
    id: "2",
    titulo: "Novo Evento Publicado",
    mensagem: "O Intermed 2026 já tem data marcada! Confira na seção de eventos.",
    tipo: "evento",
    lida: true,
    data: "2026-05-16"
  },
  {
    id: "3",
    titulo: "Aviso da Diretoria",
    mensagem: "Reunião geral amanhã às 18h no auditório principal.",
    tipo: "aviso",
    lida: false,
    data: "2026-05-15"
  }
];

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<GoatNotification[]>(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.lida).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, lida: true } : n
    ));
    // FUTURE: updateDoc(doc(db, "notifications", id), { lida: true })
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, lida: true })));
    // FUTURE: Batch update in Firestore
  };

  const addNotification = (n: Omit<GoatNotification, 'id' | 'data' | 'lida'>) => {
    const newNotif: GoatNotification = {
      ...n,
      id: Math.random().toString(36).substr(2, 9),
      data: new Date().toISOString().split('T')[0],
      lida: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    // FUTURE: addDoc(collection(db, "notifications"), newNotif)
  };

  const value = {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
