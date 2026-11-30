// Fiche détaillée d'un livre. L'id vient de l'adresse : /books/3 → id = "3"
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBooks, deleteBook } from './booksSlice';
import Loader from '../../components/Loader';

function BookDetails() {
  const { id } = useParams();       // lit le paramètre :id dans l'URL
  const navigate = useNavigate();   // permet de changer de page par le code
  const dispatch = useDispatch();
  const [deleteError, setDeleteError] = useState(null);

  // Suppression avec confirmation
  const handleDelete = async () => {
    if (!window.confirm(`Supprimer « ${book.titre} » ?`)) return;
    try {
      await dispatch(deleteBook(id)).unwrap();
      navigate('/books'); // retour au catalogue après suppression
    } catch (err) {
      setDeleteError(err.message || 'Erreur lors de la suppression.');
    }
  };

  const status = useSelector((state) => state.books.status);
  const error = useSelector((state) => state.books.error);
  // On cherche le livre dont l'id correspond
  const book = useSelector((state) =>
    state.books.list.find((b) => b.id === id)
  );

  // Si on arrive directement sur /books/3 (sans passer par la liste),
  // les livres ne sont pas encore chargés → on les charge.
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchBooks());
    }
  }, [status, dispatch]);

  if (status === 'idle' || status === 'loading') return <Loader />;

  if (status === 'failed') {
    return <div className="alert alert-danger">Erreur : {error}</div>;
  }

  if (!book) {
    return (
      <div className="alert alert-warning">
        Ce livre n'existe pas.{' '}
        <button className="btn btn-link p-0" onClick={() => navigate('/books')}>
          Retour au catalogue
        </button>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{book.titre}</h2>
        <h5 className="text-muted mb-4">{book.auteur}</h5>

        <table className="table w-auto">
          <tbody>
            <tr>
              <th>Catégorie</th>
              <td>{book.categorie}</td>
            </tr>
            <tr>
              <th>Année</th>
              <td>{book.annee}</td>
            </tr>
            <tr>
              <th>ISBN</th>
              <td>{book.isbn}</td>
            </tr>
            <tr>
              <th>Statut</th>
              <td>
                {book.disponible ? (
                  <span className="badge bg-success">Disponible</span>
                ) : (
                  <span className="badge bg-danger">Emprunté</span>
                )}
              </td>
            </tr>
          </tbody>
        </table>

        {deleteError && <div className="alert alert-danger">{deleteError}</div>}

        <div className="d-flex flex-wrap gap-2">
          {/* navigate(-1) = revenir à la page précédente */}
          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            ← Retour
          </button>
          <Link to={`/books/${book.id}/edit`} className="btn btn-warning">
            Modifier
          </Link>
          <button className="btn btn-danger" onClick={handleDelete}>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
