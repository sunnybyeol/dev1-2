import { useAuth } from '../context/AuthContext.jsx';
import { Button, PageHeading, SetupNotice } from '../components/UI.jsx';
import { useBooks } from '../hooks/useBooks.js';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const { user, signOut, configured } = useAuth();
  const { books } = useBooks();
  if (!configured) return <div className="content-wrap"><SetupNotice /></div>;
  return <div className="content-wrap page-content"><PageHeading eyebrow="YOUR READING SPACE" title="프로필" description="나만의 독서 기록 공간이에요." /><section className="profile-card"><div className="profile-avatar">{user?.email?.slice(0, 1).toUpperCase()}</div><div><p className="eyebrow">SIGNED IN AS</p><h2>{user?.email}</h2><p className="muted">기록 {books.length}권을 보관하고 있어요.</p></div><div className="profile-actions"><Link to="/books" className="button button-quiet">서재 보기</Link><Button variant="quiet" onClick={() => signOut()}>로그아웃</Button></div></section><p className="privacy-note">독서 기록은 로그인한 계정에 연결되어 있어요. 정화의 Supabase Row Level Security 정책이 각 사용자의 데이터 접근을 분리합니다.</p></div>;
}
