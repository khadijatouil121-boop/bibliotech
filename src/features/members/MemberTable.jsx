// Tableau des adhérents avec recherche et suppression.
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMembers, deleteMember } from './membersSlice';
import Loader from '../../components/Loader';
import SearchBar from '../../components/SearchBar';
import useSearch from '../../hooks/useSearch';
import { formatDate } from '../../utils/dates';

const SEARCH_FIELDS = ['nom', 'prenom', 'email', 'telephone'];

function MemberTable() {
  const dispatch = useDispatch();
  const members = useSelector((state) => state.members.list);
  const status = useSelector((state) => state.members.status);
  const error = useSelector((state) => state.members.error);

  const [query, setQuery] = useState('');
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchMembers());
  }, [status, dispatch]);

  // On réutilise le même hook personnalisé que pour les livres !
  const filtered = useSearch(members, query, SEARCH_FIELDS);

  const handleDelete = async (member) => {
    if (!window.confirm(`Supprimer l'adhérent ${member.prenom} ${member.nom} ?`)) return;
    try {
      await dispatch(deleteMember(member.id)).unwrap();
      setDeleteError(null);
    } catch (err) {
      setDeleteError(err.message || 'Erreur lors de la suppression.');
    }
  };

  if (status === 'loading') return <Loader />;

  if (status === 'failed') {
    return (
      <div className="alert alert-danger">
        Erreur : {error}. Vérifie que le serveur est lancé (npm run server).
      </div>
    );
  }

  return (
    <>
      <div className="mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Rechercher par nom, prénom, email ou téléphone..."
        />
      </div>

      {deleteError && <div className="alert alert-danger">{deleteError}</div>}

      {filtered.length === 0 ? (
        <div className="alert alert-info">Aucun adhérent trouvé.</div>
      ) : (
        // table-responsive : le tableau défile horizontalement sur petit écran
        <div className="table-responsive">
          <table className="table table-hover align-middle bg-white shadow-sm">
            <thead className="table-light">
              <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Inscription</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td>{m.nom}</td>
                  <td>{m.prenom}</td>
                  <td>{m.email}</td>
                  <td>{m.telephone}</td>
                  <td>{formatDate(m.dateInscription)}</td>
                  <td className="text-end text-nowrap">
                    <Link to={`/members/${m.id}`} className="btn btn-sm btn-outline-primary me-1">
                      Voir
                    </Link>
                    <Link to={`/members/${m.id}/edit`} className="btn btn-sm btn-outline-warning me-1">
                      Modifier
                    </Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(m)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default MemberTable;
