// Alerte rouge qui liste les emprunts en retard, avec export CSV.
// Utilise le sélecteur selectLateLoans demandé par le prof.
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectLateLoans } from './loansSlice';
import { daysBetween, formatDate, today } from '../../utils/dates';
import { downloadCSV } from '../../utils/csv';

function LateLoansAlert({ booksById, membersById }) {
  const lateLoans = useSelector(selectLateLoans);

  // Bonus : export de la liste des retards en fichier CSV (ouvrable avec Excel)
  const handleExport = () => {
    const headers = ['Livre', 'Auteur', 'Adhérent', 'Email', 'Téléphone', "Date d'emprunt", 'Date limite', 'Jours de retard'];
    const rows = lateLoans.map((loan) => {
      const book = booksById[loan.bookId];
      const member = membersById[loan.memberId];
      return [
        book?.titre ?? 'Livre supprimé',
        book?.auteur ?? '',
        member ? `${member.prenom} ${member.nom}` : 'Adhérent supprimé',
        member?.email ?? '',
        member?.telephone ?? '',
        formatDate(loan.dateEmprunt),
        formatDate(loan.dateRetourPrevue),
        daysBetween(loan.dateRetourPrevue, today()),
      ];
    });
    downloadCSV(`retards-${today()}.csv`, headers, rows);
  };

  // Rendu conditionnel : message vert s'il n'y a pas de retard
  if (lateLoans.length === 0) {
    return <div className="alert alert-success">✅ Aucun emprunt en retard.</div>;
  }

  return (
    <div className="alert alert-danger">
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
        <h5 className="alert-heading">⚠️ {lateLoans.length} emprunt(s) en retard</h5>
        <button className="btn btn-sm btn-outline-danger" onClick={handleExport}>
          ⬇ Exporter en CSV
        </button>
      </div>
      <ul className="mb-0">
        {lateLoans.map((loan) => {
          const book = booksById[loan.bookId];
          const member = membersById[loan.memberId];
          return (
            <li key={loan.id}>
              <strong>{book ? book.titre : 'Livre supprimé'}</strong> —{' '}
              {member ? (
                <Link to={`/members/${member.id}`} className="alert-link">
                  {member.prenom} {member.nom}
                </Link>
              ) : (
                'Adhérent supprimé'
              )}{' '}
              — à rendre le {formatDate(loan.dateRetourPrevue)} (
              {daysBetween(loan.dateRetourPrevue, today())} jour(s) de retard)
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default LateLoansAlert;
