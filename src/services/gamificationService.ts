import { GoatGamificationStats, User } from "../types";

export const POINT_SYSTEM = {
  PRESENÇA: 10,
  JUSTIFICADA: 5,
  FALTA: 0
};

export const BADGE_TIERS = [
  { label: "Elite", minPoints: 251, color: "text-amber-400", bg: "bg-amber-400/20" },
  { label: "Ouro", minPoints: 121, color: "text-yellow-500", bg: "bg-yellow-500/20" },
  { label: "Prata", minPoints: 51, color: "text-slate-300", bg: "bg-slate-300/20" },
  { label: "Bronze", minPoints: 0, color: "text-orange-400", bg: "bg-orange-400/20" },
];

export function getBadgeByPoints(points: number): GoatGamificationStats['badge'] {
  if (points >= 251) return "Elite";
  if (points >= 121) return "Ouro";
  if (points >= 51) return "Prata";
  return "Bronze";
}

export function calculateUserStats(
  presencas: number, 
  faltas: number, 
  justificadas: number
): GoatGamificationStats {
  const total = presencas + faltas + justificadas;
  const pontos = (presencas * POINT_SYSTEM.PRESENÇA) + (justificadas * POINT_SYSTEM.JUSTIFICADA);
  const frequenciaPercentual = total > 0 ? Math.round((presencas / total) * 100) : 0;
  
  return {
    pontos,
    presencas,
    faltas,
    justificadas,
    frequenciaPercentual,
    badge: getBadgeByPoints(pontos)
  };
}

export function getMockUserGamification(userId: string): GoatGamificationStats {
  // Mock logic based on userId or just some random meaningful numbers
  // This keeps the UI lively without real data yet
  const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const presencas = (hash % 20) + 5;
  const faltas = hash % 5;
  const justificadas = hash % 3;
  
  return calculateUserStats(presencas, faltas, justificadas);
}

/**
 * FUTURE FIREBASE INTEGRATION:
 * 
 * export async function syncUserGamification(userId: string) {
 *   const attendancesRef = collection(db, "frequencias");
 *   const q = query(attendancesRef, where("atletaId", "==", userId));
 *   const snapshot = await getDocs(q);
 *   
 *   let presencas = 0;
 *   let faltas = 0;
 *   let justificadas = 0;
 *   
 *   snapshot.forEach(doc => {
 *     const data = doc.data();
 *     if (data.status === 'presente') presencas++;
 *     else if (data.status === 'falta') faltas++;
 *     else if (data.status === 'justificado') justificadas++;
 *   });
 *   
 *   const stats = calculateUserStats(presencas, faltas, justificadas);
 *   
 *   await updateDoc(doc(db, "users", userId), {
 *     gamification: stats,
 *     updatedAt: serverTimestamp()
 *   });
 *   
 *   return stats;
 * }
 */
