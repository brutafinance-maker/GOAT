import React, { ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { AppProvider } from './AppContext';
import { NotificationProvider } from './NotificationContext';
import { ModalidadesProvider } from './ModalidadesContext';
import { FinanceiroProvider } from './FinanceiroContext';

export const CombinedProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <AuthProvider>
      <AppProvider>
        <NotificationProvider>
          <ModalidadesProvider>
            <FinanceiroProvider>
              {children}
            </FinanceiroProvider>
          </ModalidadesProvider>
        </NotificationProvider>
      </AppProvider>
    </AuthProvider>
  );
};

export * from './AuthContext';
export * from './AppContext';
export * from './NotificationContext';
export * from './ModalidadesContext';
export * from './FinanceiroContext';
