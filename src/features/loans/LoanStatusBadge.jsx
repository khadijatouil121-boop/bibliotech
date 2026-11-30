// Petit badge coloré qui affiche le statut d'un emprunt.
import { getLoanStatus, STATUS_LABELS } from './loanStatus';

function LoanStatusBadge({ loan }) {
  const { text, color } = STATUS_LABELS[getLoanStatus(loan)];
  return <span className={`badge bg-${color}`}>{text}</span>;
}

export default LoanStatusBadge;
