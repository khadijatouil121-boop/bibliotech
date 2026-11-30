// Affiche UN livre sous forme de carte.
// Il reçoit le livre par les props : <BookCard book={...} />
import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{book.titre}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{book.auteur}</h6>
        <p className="card-text mb-2">
          <span className="badge bg-secondary">{book.categorie}</span>{' '}
          <small className="text-muted">{book.annee}</small>
        </p>
        {/* Rendu conditionnel : vert si disponible, rouge sinon */}
        <div className="mb-3">
          {book.disponible ? (
            <span className="badge bg-success">Disponible</span>
          ) : (
            <span className="badge bg-danger">Emprunté</span>
          )}
        </div>
        {/* mt-auto pousse le bouton en bas de la carte */}
        <Link to={`/books/${book.id}`} className="btn btn-outline-primary btn-sm mt-auto">
          Voir la fiche
        </Link>
      </div>
    </div>
  );
}

export default BookCard;
