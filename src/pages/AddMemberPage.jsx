// Page d'inscription d'un adhérent : /members/new
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addMember } from '../features/members/membersSlice';
import MemberForm from '../features/members/MemberForm';

function AddMemberPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdd = async (values) => {
    await dispatch(addMember(values)).unwrap();
    navigate('/members'); // retour à la liste après l'inscription
  };

  return (
    <>
      <h2 className="mb-4">Inscrire un adhérent</h2>
      <MemberForm onSubmit={handleAdd} submitLabel="Inscrire" />
    </>
  );
}

export default AddMemberPage;
