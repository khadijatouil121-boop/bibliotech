// Hook personnalisé : filtre une liste selon un texte de recherche.
// Exemple : useSearch(books, 'camus', ['titre', 'auteur', 'categorie'])
import { useMemo } from 'react';

function useSearch(items, query, fields) {
  // useMemo : le filtrage n'est recalculé que si items, query ou fields changent
  return useMemo(() => {
    const text = query.trim().toLowerCase();
    if (text === '') return items; // pas de recherche → toute la liste

    return items.filter((item) =>
      // on garde l'élément si AU MOINS un des champs contient le texte
      fields.some((field) =>
        String(item[field] ?? '').toLowerCase().includes(text)
      )
    );
  }, [items, query, fields]);
}

export default useSearch;
