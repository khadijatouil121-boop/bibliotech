// Slice Redux des emprunts.
// Règles métier :
//   - un emprunt rend le livre "Emprunté" (disponible = false)
//   - un retour rend le livre "Disponible" (disponible = true)
import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { setBookAvailability } from '../books/booksSlice';
import { today } from '../../utils/dates';

// Durée d'un emprunt en jours (pour calculer la date limite)
export const LOAN_DURATION = 14;

// READ (GET)
export const fetchLoans = createAsyncThunk('loans/fetch', async () => {
  const response = await api.get('/loans');
  return response.data;
});

// CREATE : enregistrer un emprunt
// Deux appels Axios enchaînés : 1) POST de l'emprunt  2) PATCH du livre
export const addLoan = createAsyncThunk('loans/add', async (loan, { dispatch }) => {
  const response = await api.post('/loans', loan);
  await dispatch(setBookAvailability({ id: loan.bookId, disponible: false })).unwrap();
  return response.data;
});

// UPDATE : enregistrer le retour d'un livre
// 1) PATCH de l'emprunt (date de retour = aujourd'hui)  2) PATCH du livre
export const returnLoan = createAsyncThunk('loans/return', async (loan, { dispatch }) => {
  const response = await api.patch(`/loans/${loan.id}`, { dateRetour: today() });
  await dispatch(setBookAvailability({ id: loan.bookId, disponible: true })).unwrap();
  return response.data;
});

// DELETE : supprimer un emprunt
// Si l'emprunt était en cours, le livre redevient disponible.
export const deleteLoan = createAsyncThunk('loans/delete', async (loan, { dispatch }) => {
  await api.delete(`/loans/${loan.id}`);
  if (!loan.dateRetour) {
    await dispatch(setBookAvailability({ id: loan.bookId, disponible: true })).unwrap();
  }
  return loan.id;
});

const loansSlice = createSlice({
  name: 'loans',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLoans.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchLoans.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchLoans.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addLoan.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(returnLoan.fulfilled, (state, action) => {
        state.list = state.list.map((l) =>
          l.id === action.payload.id ? action.payload : l
        );
      })
      .addCase(deleteLoan.fulfilled, (state, action) => {
        state.list = state.list.filter((l) => l.id !== action.payload);
      });
  },
});

export default loansSlice.reducer;

// ---------- Sélecteurs ----------
// createSelector mémorise le résultat : le filtre n'est recalculé
// que si la liste des emprunts change.
const selectLoans = (state) => state.loans.list;

// Emprunts en cours (pas encore rendus)
export const selectOngoingLoans = createSelector([selectLoans], (loans) =>
  loans.filter((l) => !l.dateRetour)
);

// Emprunts en retard : pas rendus ET date limite dépassée
export const selectLateLoans = createSelector([selectLoans], (loans) => {
  const now = today();
  return loans.filter((l) => !l.dateRetour && l.dateRetourPrevue < now);
});
