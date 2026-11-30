// Calcule le statut d'un emprunt pour l'affichage.
import { today } from '../../utils/dates';

export function getLoanStatus(loan) {
  if (loan.dateRetour) {
    // Rendu : à l'heure ou en retard ?
    return loan.dateRetour > loan.dateRetourPrevue ? 'rendu-retard' : 'rendu';
  }
  return loan.dateRetourPrevue < today() ? 'retard' : 'en-cours';
}

// Texte et couleur Bootstrap pour chaque statut
export const STATUS_LABELS = {
  'en-cours': { text: 'En cours', color: 'primary' },
  retard: { text: 'En retard', color: 'danger' },
  rendu: { text: 'Rendu', color: 'success' },
  'rendu-retard': { text: 'Rendu en retard', color: 'warning' },
};
