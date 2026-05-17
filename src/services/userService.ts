import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp,
  type FirestoreError,
  query,
  collection,
  where,
  getDocs
} from 'firebase/firestore';
import { db, auth } from '../firebase';
import { UserRoles, User as AppUser } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const getUserProfile = async (uid: string): Promise<any> => {
  const docRef = doc(db, "users", uid);
  try {
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }
};

export const createUserProfile = async (uid: string, data: any) => {
  const docRef = doc(db, "users", uid);
  try {
    const profile = {
      ...data,
      uid,
      roles: data.roles || {
        atleta: true,
        diretor: false,
        adm: false,
        financeiro: false
      },
      modalidades: data.modalidades || [],
      diretorias: data.diretorias || [],
      ativo: data.ativo !== undefined ? data.ativo : true,
      criadoEm: serverTimestamp(),
      atualizadoEm: serverTimestamp(),
    };
    await setDoc(docRef, profile);
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
  }
};

export const approveUserModality = async (uid: string, modality: any) => {
  const docRef = doc(db, "users", uid);
  try {
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) return;
    
    const userData = docSnap.data();
    const existingModalities = userData.modalidades || [];
    
    // Avoid duplicates
    if (existingModalities.some((m: any) => m.modalidadeId === modality.modalidadeId && m.categoria === modality.categoria)) {
      return;
    }

    const newModality = {
      ...modality,
      status: "ativo",
      aprovadoEm: new Date().toISOString(),
      aprovadoPor: auth.currentUser?.uid || "system"
    };

    const modalityKey = `${modality.modalidadeId}_${modality.categoria}`;
    const existingKeys = userData.modalidadeAtivaIds || [];
    const newKeys = existingKeys.includes(modalityKey) ? existingKeys : [...existingKeys, modalityKey];

    await updateDoc(docRef, {
      modalidades: [...existingModalities, newModality],
      modalidadeAtivaIds: newKeys,
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
};

export const getAthletesByModality = async (modalityId: string, category: string) => {
  const modalityKey = `${modalityId}_${category}`;
  try {
    const q = query(
      collection(db, "users"),
      where("modalidadeAtivaIds", "array-contains", modalityKey)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error getting athletes:", error);
    return [];
  }
};

export const ensureUserProfile = async (firebaseUser: any): Promise<any> => {
  const { uid, email, displayName } = firebaseUser;
  
  try {
    const existingProfile = await getUserProfile(uid);
    if (existingProfile) return existingProfile;

    // Create new profile
    const newProfile = {
      nome: displayName || (email ? email.split('@')[0] : 'Usuário GOAT'),
      email: email || '',
      telefone: "",
      matricula: "",
      onboardingCompleto: false,
      roles: {
        atleta: true,
        diretor: false,
        adm: false,
        financeiro: false
      },
      modalidades: [],
      diretorias: []
    };

    return await createUserProfile(uid, newProfile);
  } catch (error) {
    console.error("Error ensuring user profile:", error);
    throw error;
  }
};

export const updateUserProfile = async (uid: string, data: Partial<AppUser>) => {
  const docRef = doc(db, "users", uid);
  try {
    const updateData = {
      ...data,
      atualizadoEm: serverTimestamp()
    };
    await updateDoc(docRef, updateData);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
};

export const updateUserRoles = async (uid: string, roles: UserRoles) => {
  const docRef = doc(db, "users", uid);
  try {
    await updateDoc(docRef, {
      roles,
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
};
