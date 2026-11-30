// Fiche d'un adhérent : /members/:id — avec son historique d'emprunts.
import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useLibraryData from '../../hooks/useLibraryData';
import LoanTable from '../loans/LoanTable';
import Loader from '../../components/Loader';
import { formatDate } from '../../utils/dates';

function MemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loans, booksById, membersById, loading, error } = useLibraryData();

  const member = membersById[id];

  // Historique : uniquement les emprunts de cet adhérent
  const memberLoans = useMemo(() => loans.filter((l) => l.memberId === id), [loans, id]);
  const ongoingCount = memberLoans.filter((l) => !l.dateRetour).length;

  if (error) return <div className="alert alert-danger">Erreur : {error}</div>;
  if (loading) return <Loader />;
  if (!member) return <div className="alert alert-warning">Cet adhérent n'existe pas.</div>;

  return (
    <>
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="card-title">
            {member.prenom} {member.nom}
          </h2>

          <table className="table w-auto">
            <tbody>
              <tr>
                <th>Email</th>
                <td>{member.email}</td>
              </tr>
              <tr>
                <th>Téléphone</th>
                <td>{member.telephone}</td>
              </tr>
              <tr>
                <th>Inscrit le</th>
                <td>{formatDate(member.dateInscription)}</td>
              </tr>
              <tr>
                <th>Emprunts</th>
                <td>
                  {memberLoans.length} au total, {ongoingCount} en cours
                </td>
              </tr>
            </tbody>
          </table>

          <div className="d-flex gap-2">
            <button className="btn btn-secondary" onClick={() => navigate(-1)}>
              ← Retour
            </button>
            <Link to={`/members/${member.id}/edit`} className="btn btn-warning">
              Modifier
            </Link>
          </div>
        </div>
      </div>

      <h4 className="mb-3">Historique des emprunts</h4>
      <LoanTable
        loans={memberLoans}
        booksById={booksById}
        membersById={membersById}
        showMember={false}
      />
    </>
  );
}

export default MemberDetails;
