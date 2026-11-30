// Boutons de pagination : « Précédent  1  2  3  Suivant »
function Pagination({ page, totalPages, onPageChange }) {
  // Rien à afficher s'il n'y a qu'une seule page
  if (totalPages <= 1) return null;

  // Tableau [1, 2, ..., totalPages]
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="mt-4" aria-label="Pagination">
      <ul className="pagination justify-content-center flex-wrap">
        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(page - 1)}>
            Précédent
          </button>
        </li>
        {pages.map((p) => (
          <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
            <button className="page-link" onClick={() => onPageChange(p)}>
              {p}
            </button>
          </li>
        ))}
        <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(page + 1)}>
            Suivant
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
