// Tableau de bord : chiffres clés de la bibliothèque.
import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import useLibraryData from '../../hooks/useLibraryData';
import { selectLateLoans, selectOngoingLoans } from '../loans/loansSlice';
import LateLoansAlert from '../loans/LateLoansAlert';
import LoanStatusBadge from '../loans/LoanStatusBadge';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';
import { formatDate } from '../../utils/dates';

function Dashboard() {
  const { books, members, loans, booksById, membersById, loading, error } = useLibraryData();

  // Sélecteurs mémorisés (createSelector) définis dans loansSlice
  const ongoingLoans = useSelector(selectOngoingLoans);
  const lateLoans = useSelector(selectLateLoans);

  // useMemo : ces calculs ne sont refaits que si les données changent
  const availableCount = useMemo(() => books.filter((b) => b.disponible).length, [books]);

  // Nombre de livres par catégorie, triés du plus grand au plus petit
  const booksByCategory = useMemo(() => {
    const counts = {};
    books.forEach((b) => {
      counts[b.categorie] = (counts[b.categorie] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [books]);

  // Les 5 emprunts les plus récents
  const recentLoans = useMemo(
    () => [...loans].sort((a, b) => b.dateEmprunt.localeCompare(a.dateEmprunt)).slice(0, 5),
    [loans]
  );

  if (error) {
    return (
      <div className="alert alert-danger">
        Erreur : {error}. Vérifie que le serveur est lancé (npm run server).
      </div>
    );
  }
  if (loading) return <Loader />;

  return (
    <>
      <h2 className="mb-4">Tableau de bord</h2>

      {/* Les 4 chiffres clés */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <StatCard
            icon="📚"
            title="Livres"
            value={books.length}
            subtitle={`${availableCount} disponible(s)`}
            to="/books"
          />
        </div>
        <div className="col-6 col-lg-3">
          <StatCard icon="👥" title="Adhérents" value={members.length} color="info" to="/members" />
        </div>
        <div className="col-6 col-lg-3">
          <StatCard
            icon="📖"
            title="Emprunts en cours"
            value={ongoingLoans.length}
            subtitle={`${loans.length} emprunt(s) au total`}
            color="success"
            to="/loans"
          />
        </div>
        <div className="col-6 col-lg-3">
          <StatCard
            icon="⚠️"
            title="Retards"
            value={lateLoans.length}
            subtitle={lateLoans.length > 0 ? 'À relancer' : 'Aucun retard'}
            color={lateLoans.length > 0 ? 'danger' : 'secondary'}
            to="/loans"
          />
        </div>
      </div>

      <LateLoansAlert booksById={booksById} membersById={membersById} />

      <div className="row g-3">
        {/* Derniers emprunts */}
        <div className="col-lg-8">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-white fw-semibold d-flex justify-content-between">
              Derniers emprunts
              <Link to="/loans" className="small">Tout voir</Link>
            </div>
            <ul className="list-group list-group-flush">
              {recentLoans.map((loan) => (
                <li
                  key={loan.id}
                  className="list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2"
                >
                  <div>
                    <strong>{booksById[loan.bookId]?.titre ?? 'Livre supprimé'}</strong>
                    <div className="small text-muted">
                      {membersById[loan.memberId]
                        ? `${membersById[loan.memberId].prenom} ${membersById[loan.memberId].nom}`
                        : 'Adhérent supprimé'}{' '}
                      — le {formatDate(loan.dateEmprunt)}
                    </div>
                  </div>
                  <LoanStatusBadge loan={loan} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Livres par catégorie */}
        <div className="col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-white fw-semibold">Livres par catégorie</div>
            <table className="table mb-0">
              <tbody>
                {booksByCategory.map(([categorie, count]) => (
                  <tr key={categorie}>
                    <td>{categorie}</td>
                    <td className="text-end fw-semibold">{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
