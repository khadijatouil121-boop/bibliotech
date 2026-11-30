// Page de modification d'un adhérent : /members/:id/edit
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchMembers, updateMember } from '../features/members/membersSlice';
import MemberForm from '../features/members/MemberForm';
import Loader from '../components/Loader';

function EditMemberPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const status = useSelector((state) => state.members.status);
  const member = useSelector((state) => state.members.list.find((m) => m.id === id));

  useEffect(() => {
    if (status === 'idle') dispatch(fetchMembers());
  }, [status, dispatch]);

  const handleUpdate = async (values) => {
    await dispatch(updateMember({ ...values, id })).unwrap();
    navigate(`/members/${id}`);
  };

  if (status === 'idle' || status === 'loading') return <Loader />;
  if (!member) return <div className="alert alert-warning">Cet adhérent n'existe pas.</div>;

  return (
    <>
      <h2 className="mb-4">
        Modifier {member.prenom} {member.nom}
      </h2>
      <MemberForm initialValues={member} onSubmit={handleUpdate} submitLabel="Enregistrer les modifications" />
    </>
  );
}

export default EditMemberPage;
