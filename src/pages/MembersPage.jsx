// Page de la liste des adhérents : /members
import { Link } from 'react-router-dom';
import MemberTable from '../features/members/MemberTable';

function MembersPage() {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">Adhérents</h2>
        <Link to="/members/new" className="btn btn-primary">
          + Inscrire un adhérent
        </Link>
      </div>
      <MemberTable />
    </>
  );
}

export default MembersPage;
