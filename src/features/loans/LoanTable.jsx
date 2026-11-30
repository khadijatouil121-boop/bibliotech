// Tableau des emprunts avec filtre par statut, bouton "Retour" et suppression.
import { useCallback, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { returnLoan, deleteLoan } from './loansSlice';
import { getLoanStatus } from './loanStatus';
import LoanStatusBadge from './LoanStatusBadge';
import { formatDate } from '../../utils/dates';

const FILTERS = [
  { value: 'tous', label: 'Tous' },
  { value: 'en-cours', label: 'En cours' },
  { value: 'retard', label: 'En retard' },
  { value: 'rendus', label: 'Rendus' },
];

// Props :
//   loans       : la liste des emprunts à afficher
//   booksById   : { id: livre }   membersById : { id: adhérent }
//   showMember  : afficher la colonne Adhérent (false dans la fiche adhérent)
function LoanTable({ loans, booksById, membersById, showMember = true }) {
  const dispatch = useDispatch();
  const [filter, setFilter] = useState('tous');
  const [actionError, setActionError] = useState(null);

  // Filtrage selon le bouton choisi, du plus récent au plus ancien
  const visibleLoans = useMemo(() => {
    const filtered = loans.filter((l) => {
      const status = getLoanStatus(l);
      if (filter === 'en-cours') return status === 'en-cours' || status === 'retard';
      if (filter === 'retard') return status === 'retard';
      if (filter === 'rendus') return status === 'rendu' || status === 'rendu-retard';
      return true;
    });
    return [...filtered].sort((a, b) => b.dateEmprunt.localeCompare(a.dateEmprunt));
  }, [loans, filter]);

  // useCallback : la fonction n'est pas recréée à chaque affichage
  const handleReturn = useCallback(
    async (loan) => {
      try {
        await dispatch(returnLoan(loan)).unwrap();
        setActionError(null);
      } catch (err) {
        setActionError(err.message || 'Erreur lors du retour.');
      }
    },
    [dispatch]
  );

  const handleDelete = useCallback(
    async (loan) => {
      if (!window.confirm('Supprimer cet emprunt ?')) return;
      try {
        await dispatch(deleteLoan(loan)).unwrap();
        setActionError(null);
      } catch (err) {
        setActionError(err.message || 'Erreur lors de la suppression.');
      }
    },
    [dispatch]
  );

  return (
    <>
      {/* Boutons de filtre */}
      <div className="btn-group mb-3 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`btn btn-sm ${filter === f.value ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {actionError && <div className="alert alert-danger">{actionError}</div>}

      {visibleLoans.length === 0 ? (
        <div className="alert alert-info">Aucun emprunt.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle bg-white shadow-sm">
            <thead className="table-light">
              <tr>
                <th>Livre</th>
                {showMember && <th>Adhérent</th>}
                <th>Emprunté le</th>
                <th>À rendre le</th>
                <th>Rendu le</th>
                <th>Statut</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleLoans.map((loan) => {
                const book = booksById[loan.bookId];
                const member = membersById[loan.memberId];
                const isLate = getLoanStatus(loan) === 'retard';
                return (
                  // Mise en évidence des retards : ligne rouge
                  <tr key={loan.id} className={isLate ? 'table-danger' : ''}>
                    <td>
                      {book ? <Link to={`/books/${book.id}`}>{book.titre}</Link> : <em>Livre supprimé</em>}
                    </td>
                    {showMember && (
                      <td>
                        {member ? (
                          <Link to={`/members/${member.id}`}>
                            {member.prenom} {member.nom}
                          </Link>
                        ) : (
                          <em>Adhérent supprimé</em>
                        )}
                      </td>
                    )}
                    <td>{formatDate(loan.dateEmprunt)}</td>
                    <td>{formatDate(loan.dateRetourPrevue)}</td>
                    <td>{formatDate(loan.dateRetour)}</td>
                    <td>
                      <LoanStatusBadge loan={loan} />
                    </td>
                    <td className="text-end text-nowrap">
                      {!loan.dateRetour && (
                        <button className="btn btn-sm btn-success me-1" onClick={() => handleReturn(loan)}>
                          Retour
                        </button>
                      )}
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(loan)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default LoanTable;
