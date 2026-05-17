import { 
  collection, 
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';

interface LogData {
  usuarioId: string;
  usuarioNome: string;
  acao: string;
  modulo: string;
  detalhes: string;
}

export const createLog = async (log: LogData) => {
  // Console log as requested for now
  console.log("LOG:", log);

  /* 
  // Future Firestore implementation:
  try {
    await addDoc(collection(db, "logs"), {
      ...log,
      data: serverTimestamp()
    });
  } catch (error) {
    console.error("Failed to create log:", error);
  }
  */
};
