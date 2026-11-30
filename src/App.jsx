// App : définit les routes (quelle page afficher pour quelle adresse).
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import NotFound from './pages/NotFound';
import BookDetails from './features/books/BookDetails';
import AddBookPage from './pages/AddBookPage';
import EditBookPage from './pages/EditBookPage';
import MembersPage from './pages/MembersPage';
import AddMemberPage from './pages/AddMemberPage';
import EditMemberPage from './pages/EditMemberPage';
import MemberDetails from './features/members/MemberDetails';
import LoansPage from './pages/LoansPage';
import AddLoanPage from './pages/AddLoanPage';

function App() {
  return (
    <>
      <Navbar />
      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books" element={<BooksPage />} />
          {/* :id est un paramètre : /books/1, /books/2, ... */}
          <Route path="/books/new" element={<AddBookPage />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/books/:id/edit" element={<EditBookPage />} />

          {/* Adhérents */}
          <Route path="/members" element={<MembersPage />} />
          <Route path="/members/new" element={<AddMemberPage />} />
          <Route path="/members/:id" element={<MemberDetails />} />
          <Route path="/members/:id/edit" element={<EditMemberPage />} />

          {/* Emprunts */}
          <Route path="/loans" element={<LoansPage />} />
          <Route path="/loans/new" element={<AddLoanPage />} />
          {/* "*" = toutes les autres adresses → page 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
