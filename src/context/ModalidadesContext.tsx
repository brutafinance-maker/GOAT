import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Modality, GoatSolicitacao, ModalityRanking, AthleteRanking } from '../types';
import { MOCK_MODALITIES } from '../constants';
import { getSolicitacoes, updateSolicitacaoStatus } from '../services/solicitacaoService';
import { isFirebaseConfigured } from '../firebase';

interface ModalidadesContextType {
  modalidades: Modality[];
  solicitacoes: GoatSolicitacao[];
  loading: boolean;
  approveSolicitacao: (id: string, admId: string) => Promise<void>;
  rejectSolicitacao: (id: string, admId: string, motivo: string) => Promise<void>;
  refreshSolicitacoes: () => Promise<void>;
  rankings: {
    modalidades: ModalityRanking[];
    atletas: AthleteRanking[];
  };
}

const ModalidadesContext = createContext<ModalidadesContextType | undefined>(undefined);

const MOCK_SOLICITACOES: GoatSolicitacao[] = [
  {
    id: "s1",
    usuarioId: "u123",
    usuarioNome: "Lucas Oliveira",
    modalidadeId: "futsal",
    modalidadeNome: "Futsal",
    categoria: "masculino",
    status: "pendente",
    data: "2026-05-17"
  }
];

const MOCK_MODALITY_RANKING: ModalityRanking[] = [
  { posicao: 1, nome: "Futsal", pontos: 1250, presencaMedia: "92%" },
  { posicao: 2, nome: "Vôlei", pontos: 1100, presencaMedia: "88%" },
  { posicao: 3, nome: "Natação", pontos: 950, presencaMedia: "85%" },
];

const MOCK_ATHLETE_RANKING: AthleteRanking[] = [
  { posicao: 1, nome: "Carlos Esporte", modalidade: "Futsal", categoria: "Masculino", pontos: 450, presenca: "100%" },
  { posicao: 2, nome: "Ana Vôlei", modalidade: "Vôlei", categoria: "Feminino", pontos: 420, presenca: "98%" },
  { posicao: 3, nome: "Pedro Silva", modalidade: "Futsal", categoria: "Masculino", pontos: 410, presenca: "95%" },
];

export const ModalidadesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [modalidades, setModalidades] = useState<Modality[]>(MOCK_MODALITIES);
  const [solicitacoes, setSolicitacoes] = useState<GoatSolicitacao[]>(MOCK_SOLICITACOES);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isFirebaseConfigured) {
      refreshSolicitacoes();
    }
  }, []);

  const refreshSolicitacoes = async () => {
    if (!isFirebaseConfigured) return;
    setLoading(true);
    try {
      const data = await getSolicitacoes();
      setSolicitacoes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const approveSolicitacao = async (id: string, admId: string) => {
    // FUTURE: updateSolicitacaoStatus logic with user profile update
    setSolicitacoes(prev => prev.map(s => s.id === id ? { ...s, status: 'aprovado' } : s));
    if (isFirebaseConfigured) {
      await updateSolicitacaoStatus(id, 'aprovado');
      // Additional logic here for athlete linking
    }
  };

  const rejectSolicitacao = async (id: string, admId: string, motivo: string) => {
    setSolicitacoes(prev => prev.map(s => s.id === id ? { ...s, status: 'recusado' } : s));
    if (isFirebaseConfigured) {
      await updateSolicitacaoStatus(id, 'recusado');
    }
  };

  const value = {
    modalidades,
    solicitacoes,
    loading,
    approveSolicitacao,
    rejectSolicitacao,
    refreshSolicitacoes,
    rankings: {
      modalidades: MOCK_MODALITY_RANKING,
      atletas: MOCK_ATHLETE_RANKING,
    }
  };

  return (
    <ModalidadesContext.Provider value={value}>
      {children}
    </ModalidadesContext.Provider>
  );
};

export const useModalidades = () => {
  const context = useContext(ModalidadesContext);
  if (context === undefined) {
    throw new Error('useModalidades must be used within a ModalidadesProvider');
  }
  return context;
};
