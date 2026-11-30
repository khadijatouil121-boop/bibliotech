// Hook personnalisé : découpe une liste en pages.
// Exemple : const { pageItems, page, totalPages, setPage } = usePagination(books, 6);
import { useMemo, useState } from 'react';

function usePagination(items, perPage) {
  const [page, setPage] = useState(1);

  // Nombre total de pages (au moins 1)
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  // Si la liste rétrécit (recherche), on ne reste pas sur une page qui n'existe plus
  const currentPage = Math.min(page, totalPages);

  // Les éléments de la page actuelle
  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * perPage;
    return items.slice(start, start + perPage);
  }, [items, currentPage, perPage]);

  return { pageItems, page: currentPage, totalPages, setPage };
}

export default usePagination;
