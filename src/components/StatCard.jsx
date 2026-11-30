// Carte de statistique réutilisable : un titre, un grand chiffre, un petit texte.
// Le texte reste en couleur neutre ; seule la bordure gauche porte la couleur.
import { Link } from 'react-router-dom';

function StatCard({ title, value, subtitle, color = 'primary', icon, to }) {
  const content = (
    <div className={`card h-100 shadow-sm border-0 border-start border-4 border-${color}`}>
      <div className="card-body">
        <div className="text-muted small text-uppercase fw-semibold">
          {icon} {title}
        </div>
        <div className="display-6 fw-bold text-body">{value}</div>
        {subtitle && <div className="text-muted small">{subtitle}</div>}
      </div>
    </div>
  );

  // Si "to" est donné, toute la carte devient un lien
  return to ? (
    <Link to={to} className="text-decoration-none">
      {content}
    </Link>
  ) : (
    content
  );
}

export default StatCard;
