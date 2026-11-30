// Affiche la liste de tous les livres, avec recherche et filtre par catégorie.
import { useEffect, useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBooks } from './booksSlice';
import BookCard from './BookCard';
import Loader from '../../components/Loader';
import SearchBar from '../../components/SearchBar';
import useSearch from '../../hooks/useSearch';
import usePagination from '../../hooks/usePagination';
import Pagination from '../../components/Pagination';

// Nombre de livres affichés par page
const BOOKS_PER_PAGE = 6;

// Champs dans lesquels on cherche (défini hors du composant pour ne pas
// recréer le tableau à chaque affichage)
const SEARCH_FIELDS = ['titre', 'auteur', 'categorie'];

function BookList() {
  const dispatch = useDispatch();

  // Données du store Redux
  const books = useSelector((state) => state.books.list);
  const status = useSelector((state) => state.books.status);
  const error = useSelector((state) => state.books.error);

  // État local : texte recherché et catégorie choisie
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  // Au premier affichage, on charge les livres depuis l'API
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchBooks());
    }
  }, [status, dispatch]);

  // Liste des catégories sans doublons, pour le menu déroulant
  const categories = useMemo(
    () => [...new Set(books.map((b) => b.categorie))].sort(),
    [books]
  );

  // 1) filtre par texte (hook personnalisé)  2) filtre par catégorie
  const searched = useSearch(books, query, SEARCH_FIELDS);
  const filtered = category
    ? searched.filter((b) => b.categorie === category)
    : searched;

  // 3) pagination (hook personnalisé)
  const { pageItems, page, totalPages, setPage } = usePagination(filtered, BOOKS_PER_PAGE);

  // Quand on change la recherche ou la catégorie, on revient à la page 1
  const handleQueryChange = (value) => {
    setQuery(value);
    setPage(1);
  };
  const handleCategoryChange = (value) => {
    setCategory(value);
    setPage(1);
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
      {/* Zone de recherche */}
      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <SearchBar
            value={query}
            onChange={handleQueryChange}
            placeholder="Rechercher par titre, auteur ou catégorie..."
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-muted">{filtered.length} livre(s) trouvé(s)</p>

      {/* Rendu conditionnel : message si aucun résultat */}
      {filtered.length === 0 ? (
        <div className="alert alert-info">Aucun livre ne correspond à la recherche.</div>
      ) : (
        <>
          <div className="row g-3">
            {pageItems.map((book) => (
              <div className="col-12 col-sm-6 col-lg-4" key={book.id}>
                <BookCard book={book} />
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </>
  );
}

export default BookList;
