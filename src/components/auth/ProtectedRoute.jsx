import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import PageShell from '../layout/PageShell';
import Spinner from '../ui/Spinner';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <PageShell className="flex items-center justify-center">
        <Spinner />
      </PageShell>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
