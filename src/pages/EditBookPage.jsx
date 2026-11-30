// Page de modification d'un livre : /books/:id/edit
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchBooks, updateBook } from '../features/books/booksSlice';
import BookForm from '../features/books/BookForm';
import Loader from '../components/Loader';

function EditBookPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const status = useSelector((state) => state.books.status);
  const book = useSelector((state) => state.books.list.find((b) => b.id === id));

  // Si on arrive directement sur cette page, on charge les livres
  useEffect(() => {
    if (status === 'idle') dispatch(fetchBooks());
  }, [status, dispatch]);

  const handleUpdate = async (values) => {
    await dispatch(updateBook({ ...values, id })).unwrap();
    navigate(`/books/${id}`);
  };

  if (status === 'idle' || status === 'loading') return <Loader />;
  if (!book) return <div className="alert alert-warning">Ce livre n'existe pas.</div>;

  return (
    <>
      <h2 className="mb-4">Modifier « {book.titre} »</h2>
      {/* Le formulaire est affiché seulement quand le livre est chargé,
          pour qu'il démarre avec les bonnes valeurs */}
      <BookForm initialValues={book} onSubmit={handleUpdate} submitLabel="Enregistrer les modifications" />
    </>
  );
}

export default EditBookPage;
