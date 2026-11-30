// Page 404 : affichée quand l'adresse n'existe pas.
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold text-primary">404</h1>
      <p className="lead">Oups ! Cette page n'existe pas.</p>
      <Link to="/" className="btn btn-outline-primary">
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default NotFound;
