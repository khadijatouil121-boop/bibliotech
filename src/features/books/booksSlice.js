// Slice Redux des livres : il contient les données des livres
// et les actions pour les lire, ajouter, modifier et supprimer (CRUD).
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// ---------- Thunks : actions asynchrones qui appellent l'API avec Axios ----------

// READ : récupérer tous les livres (GET)
export const fetchBooks = createAsyncThunk('books/fetch', async () => {
  const response = await api.get('/books');
  return response.data;
});

// CREATE : ajouter un livre (POST)
export const addBook = createAsyncThunk('books/add', async (book) => {
  const response = await api.post('/books', book);
  return response.data;
});

// UPDATE : modifier un livre (PUT)
export const updateBook = createAsyncThunk('books/update', async (book) => {
  const response = await api.put(`/books/${book.id}`, book);
  return response.data;
});

// UPDATE partiel : changer seulement la disponibilité (PATCH)
// Utilisé automatiquement lors d'un emprunt ou d'un retour.
export const setBookAvailability = createAsyncThunk(
  'books/setAvailability',
  async ({ id, disponible }) => {
    const response = await api.patch(`/books/${id}`, { disponible });
    return response.data;
  }
);

// DELETE : supprimer un livre (DELETE)
export const deleteBook = createAsyncThunk('books/delete', async (id) => {
  await api.delete(`/books/${id}`);
  return id;
});

// ---------- Le slice ----------
const booksSlice = createSlice({
  name: 'books',
  initialState: {
    list: [],        // la liste des livres
    status: 'idle',  // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,     // message d'erreur si la requête échoue
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Pendant le chargement
      .addCase(fetchBooks.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      // Chargement réussi : on enregistre les livres
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      // Chargement échoué : on garde le message d'erreur
      .addCase(fetchBooks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Ajout réussi : on ajoute le nouveau livre à la liste
      .addCase(addBook.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      // Modification réussie : on remplace l'ancien livre par le nouveau
      .addCase(updateBook.fulfilled, (state, action) => {
        state.list = state.list.map((b) =>
          b.id === action.payload.id ? action.payload : b
        );
      })
      // Disponibilité changée : on remplace le livre aussi
      .addCase(setBookAvailability.fulfilled, (state, action) => {
        state.list = state.list.map((b) =>
          b.id === action.payload.id ? action.payload : b
        );
      })
      // Suppression réussie : on retire le livre de la liste
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.list = state.list.filter((b) => b.id !== action.payload);
      });
  },
});

export default booksSlice.reducer;
