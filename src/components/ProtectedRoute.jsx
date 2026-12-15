import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { SetupNotice, StatePanel } from './UI.jsx';

export default function ProtectedRoute() {
  const { user, loading, configured } = useAuth();
  const location = useLocation();
  if (!configured) return <div className="content-wrap"><SetupNotice /></div>;
  if (loading) return <div className="content-wrap"><StatePanel title="로그인 상태 확인 중" message="안전하게 서재를 준비하고 있어요." /></div>;
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
