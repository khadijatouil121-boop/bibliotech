// Barre de navigation affichée en haut de toutes les pages.
// NavLink est comme un lien <a>, mais sans recharger la page.
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-primary mb-4">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          📚 BiblioTech
        </NavLink>
        {/* flex-wrap : les liens passent à la ligne sur petit écran (responsive) */}
        <div className="navbar-nav flex-wrap">
          <NavLink className="nav-link" to="/" end>
            Accueil
          </NavLink>
          <NavLink className="nav-link" to="/books">
            Livres
          </NavLink>
          <NavLink className="nav-link" to="/members">
            Adhérents
          </NavLink>
          <NavLink className="nav-link" to="/loans">
            Emprunts
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
