// Page du catalogue des livres.
import { Link } from 'react-router-dom';
import BookList from '../features/books/BookList';

function BooksPage() {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">Catalogue des livres</h2>
        <Link to="/books/new" className="btn btn-primary">
          + Ajouter un livre
        </Link>
      </div>
      <BookList />
    </>
  );
}

export default BooksPage;
