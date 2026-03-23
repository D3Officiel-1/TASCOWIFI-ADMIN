/**
 * Utilitaires pour la gestion des vouchers TASCOWIFI.
 */

/**
 * Génère un code alphanumérique aléatoire.
 * @param length Longueur du code (défaut 6).
 * @returns Un code en majuscules (0-9, A-Z).
 */
export function generateVoucherCode(length: number = 6): string {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Mappe les valeurs de durée vers les types de forfaits.
 */
export const PLAN_MAPPING: Record<string, string> = {
  '1h': '1 Heure',
  '3h': '3 Heures',
  '24h': '24 Heures',
  '7d': '7 Jours',
};

export const TYPE_MAPPING: Record<string, string> = {
  '1h': 'STANDARD',
  '3h': 'PREMIUM',
  '24h': 'FULL ACCESS',
  '7d': 'EXECUTIVE',
};
