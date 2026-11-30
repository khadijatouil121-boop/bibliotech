// Page d'enregistrement d'un emprunt : /loans/new
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addLoan } from '../features/loans/loansSlice';
import LoanForm from '../features/loans/LoanForm';
import useLibraryData from '../hooks/useLibraryData';
import Loader from '../components/Loader';

function AddLoanPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { books, members, loading, error } = useLibraryData();

  const handleAdd = async (loan) => {
    await dispatch(addLoan(loan)).unwrap();
    navigate('/loans');
  };

  if (error) return <div className="alert alert-danger">Erreur : {error}</div>;
  if (loading) return <Loader />;

  return (
    <>
      <h2 className="mb-4">Nouvel emprunt</h2>
      <LoanForm books={books} members={members} onSubmit={handleAdd} />
    </>
  );
}

export default AddLoanPage;
