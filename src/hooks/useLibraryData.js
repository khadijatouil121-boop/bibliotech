// Hook personnalisé : charge les livres, les adhérents et les emprunts
// (seulement s'ils ne sont pas déjà chargés) et renvoie tout.
// Utile pour les pages qui ont besoin des trois (emprunts, tableau de bord...).
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks } from '../features/books/booksSlice';
import { fetchMembers } from '../features/members/membersSlice';
import { fetchLoans } from '../features/loans/loansSlice';

function useLibraryData() {
  const dispatch = useDispatch();
  const books = useSelector((state) => state.books);
  const members = useSelector((state) => state.members);
  const loans = useSelector((state) => state.loans);

  useEffect(() => {
    if (books.status === 'idle') dispatch(fetchBooks());
    if (members.status === 'idle') dispatch(fetchMembers());
    if (loans.status === 'idle') dispatch(fetchLoans());
  }, [books.status, members.status, loans.status, dispatch]);

  // "Dictionnaires" id → objet, pour retrouver vite un livre ou un adhérent
  const booksById = useMemo(
    () => Object.fromEntries(books.list.map((b) => [b.id, b])),
    [books.list]
  );
  const membersById = useMemo(
    () => Object.fromEntries(members.list.map((m) => [m.id, m])),
    [members.list]
  );

  const statuses = [books.status, members.status, loans.status];

  return {
    books: books.list,
    members: members.list,
    loans: loans.list,
    booksById,
    membersById,
    loading: statuses.some((s) => s === 'idle' || s === 'loading'),
    error: books.error || members.error || loans.error,
  };
}

export default useLibraryData;
