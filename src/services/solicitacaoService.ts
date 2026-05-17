import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  doc, 
  updateDoc, 
  serverTimestamp,
  orderBy,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import { GoatSolicitacao } from '../types';

export const createSolicitacao = async (data: Omit<GoatSolicitacao, 'id' | 'data'>) => {
  try {
    const docRef = await addDoc(collection(db, "solicitacoes"), {
      ...data,
      data: new Date().toISOString().split('T')[0],
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error creating solicitation:", error);
    throw error;
  }
};

export const getSolicitacoes = async () => {
  try {
    const q = query(collection(db, "solicitacoes"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as GoatSolicitacao[];
  } catch (error) {
    console.error("Error getting solicitations:", error);
    return [];
  }
};

export const getSolicitacoesByUser = async (userId: string) => {
  try {
    const q = query(
      collection(db, "solicitacoes"), 
      where("usuarioId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as GoatSolicitacao[];
  } catch (error) {
    console.error("Error getting user solicitations:", error);
    return [];
  }
};

export const updateSolicitacaoStatus = async (id: string, status: "aprovado" | "recusado") => {
  try {
    const docRef = doc(db, "solicitacoes", id);
    await updateDoc(docRef, {
      status,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error updating solicitation status:", error);
    throw error;
  }
};

export const deleteSolicitacao = async (id: string) => {
  try {
    await deleteDoc(doc(db, "solicitacoes", id));
  } catch (error) {
    console.error("Error deleting solicitation:", error);
    throw error;
  }
};
