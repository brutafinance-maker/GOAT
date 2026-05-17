import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp 
} from "firebase/firestore";
import { auth, db } from "../firebase/firebase";
import { User, UserRoles } from "../types";

export async function loginUser(email: string, pass: string): Promise<User> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    const firebaseUser = userCredential.user;
    
    // Get profile from Firestore
    const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
    
    if (!userDoc.exists()) {
      throw new Error("Perfil de usuário não encontrado no Firestore.");
    }
    
    const profileData = userDoc.data() as any;
    
    return {
      ...profileData,
      id: firebaseUser.uid,
      isLoggedIn: true
    } as User;
  } catch (error: any) {
    console.error("Login error:", error.code, error.message);
    throw error;
  }
}

export async function registerUser(email: string, pass: string, userData: Partial<User>): Promise<User> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const firebaseUser = userCredential.user;
    
    const newUser: any = {
      uid: firebaseUser.uid,
      nome: userData.nome || "Novo Atleta",
      email: email,
      telefone: userData.telefone || "",
      matricula: userData.matricula || "",
      curso: userData.curso || "Medicina",
      periodo: userData.periodo || "1º Período",
      categoriaEsportiva: userData.categoriaEsportiva || "Geral",
      roles: {
        atleta: true,
        diretor: false,
        adm: false,
        financeiro: false
      },
      modalidadesInteresse: userData.modalidadesInteresse || [],
      modalidades: userData.modalidades || [],
      diretoriasModalidades: [],
      diretoriasAdministrativas: [],
      onboardingCompleto: false,
      pontos: 0,
      presencas: 0,
      faltas: 0,
      justificadas: 0,
      badge: "Bronze",
      ativo: true,
      criadoEm: new Date().toISOString(), // Fallback for client view
      atualizadoEm: new Date().toISOString()
    };

    // Use serverTimestamp for Firestore
    const firestoreData = {
      ...newUser,
      criadoEm: serverTimestamp(),
      atualizadoEm: serverTimestamp()
    };

    await setDoc(doc(db, "users", firebaseUser.uid), firestoreData);
    
    return {
      ...newUser,
      id: firebaseUser.uid,
      isLoggedIn: true
    } as User;
  } catch (error: any) {
    console.error("Register error:", error.code, error.message);
    throw error;
  }
}

export async function logoutUser() {
  await signOut(auth);
}

export async function updateUserProfile(uid: string, updates: Partial<User>) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    ...updates,
    atualizadoEm: serverTimestamp()
  });
}
