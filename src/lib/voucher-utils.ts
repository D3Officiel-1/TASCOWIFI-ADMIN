/**
 * Utilitaires pour la gestion des vouchers TASCOWIFI.
 */

/**
 * Génère un code alphanumérique aléatoire avec un préfixe optionnel.
 * Un tiret est inséré entre le préfixe et le code si un préfixe est présent.
 * @param length Longueur de la partie aléatoire.
 * @param prefix Préfixe à ajouter au début du code.
 * @param chars Jeu de caractères à utiliser (défaut alphanumérique).
 * @returns Un code généré.
 */
export function generateVoucherCode(
  length: number = 6, 
  prefix: string = '', 
  chars: string = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
): string {
  let randomPart = '';
  for (let i = 0; i < length; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  // Ajoute un tiret si un préfixe est défini
  return prefix ? `${prefix}-${randomPart}` : randomPart;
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
