// Page des emprunts : /loans
import { Link } from 'react-router-dom';
import useLibraryData from '../hooks/useLibraryData';
import LateLoansAlert from '../features/loans/LateLoansAlert';
import LoanTable from '../features/loans/LoanTable';
import Loader from '../components/Loader';

function LoansPage() {
  const { loans, booksById, membersById, loading, error } = useLibraryData();

  if (error) {
    return (
      <div className="alert alert-danger">
        Erreur : {error}. Vérifie que le serveur est lancé (npm run server).
      </div>
    );
  }
  if (loading) return <Loader />;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">Emprunts</h2>
        <Link to="/loans/new" className="btn btn-primary">
          + Nouvel emprunt
        </Link>
      </div>

      <LateLoansAlert booksById={booksById} membersById={membersById} />
      <LoanTable loans={loans} booksById={booksById} membersById={membersById} />
    </>
  );
}

export default LoansPage;
