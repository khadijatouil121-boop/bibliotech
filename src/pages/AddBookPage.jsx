// Page d'ajout d'un livre : /books/new
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../features/books/booksSlice';
import BookForm from '../features/books/BookForm';

function AddBookPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdd = async (values) => {
    // unwrap() : renvoie le résultat, ou lance une erreur si la requête échoue
    const created = await dispatch(addBook(values)).unwrap();
    navigate(`/books/${created.id}`); // redirection vers la fiche du nouveau livre
  };

  return (
    <>
      <h2 className="mb-4">Ajouter un livre</h2>
      <BookForm onSubmit={handleAdd} submitLabel="Ajouter" />
    </>
  );
}

export default AddBookPage;
