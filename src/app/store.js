// Le store Redux : l'endroit central où sont gardées toutes les données.
import { configureStore } from '@reduxjs/toolkit';
import booksReducer from '../features/books/booksSlice';
import membersReducer from '../features/members/membersSlice';
import loansReducer from '../features/loans/loansSlice';

export const store = configureStore({
  reducer: {
    books: booksReducer,     // state.books
    members: membersReducer, // state.members
    loans: loansReducer,     // state.loans
  },
});
