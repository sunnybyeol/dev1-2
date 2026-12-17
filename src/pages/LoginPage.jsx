import { useState } from 'react';
import { ArrowLeft, BookOpen, Mail } from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Button, Field, StatePanel } from '../components/UI.jsx';

export default function LoginPage() {
  const { user, configured, signIn, signUp } = useAuth();
  const location = useLocation();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  if (user) return <Navigate to={location.state?.from || '/books'} replace />;
  if (!configured) return <div className="content-wrap narrow-wrap"><StatePanel kind="error" title="로그인을 연결하려면 설정이 필요해요" message="프로젝트 루트에 .env 파일을 만들고 VITE_SUPABASE_URL과 VITE_SUPABASE_ANON_KEY를 채워주세요. 자세한 절차는 README를 참고해 주세요." action={<Link className="text-link" to="/">처음으로 <ArrowLeft size={15} /></Link>} /></div>;

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true); setMessage('');
    const result = mode === 'signin' ? await signIn(email, password) : await signUp(email, password);
    if (result.error) setMessage(result.error.message);
    else if (mode === 'signup' && !result.data.session) setMessage('가입 확인 메일을 보냈어요. 이메일 인증 후 로그인해 주세요.');
    setBusy(false);
  };

  return <section className="auth-layout content-wrap"><div className="auth-aside"><span className="auth-icon"><BookOpen size={25} /></span><p className="eyebrow">A HOME FOR YOUR BOOKS</p><h1>기록은 작게,<br /><em>기억은 오래.</em></h1><p>로그인하면 나만의 독서 기록을 안전하게 보관할 수 있어요.</p><Link to="/" className="text-link"><ArrowLeft size={15} /> 홈으로 돌아가기</Link></div><div className="auth-card"><div className="auth-tabs"><button className={mode === 'signin' ? 'active' : ''} onClick={() => { setMode('signin'); setMessage(''); }}>로그인</button><button className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setMessage(''); }}>회원가입</button></div><h2>{mode === 'signin' ? '다시 만나 반가워요' : '나만의 서재를 시작해요'}</h2><p className="muted">이메일과 비밀번호를 입력해 주세요.</p><form onSubmit={submit}><Field label="이메일" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /><Field label="비밀번호" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="6자 이상 입력" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} minLength="6" required />{message && <p className={message.includes('메일') ? 'form-success' : 'form-error'} role="status">{message}</p>}<Button className="full-button" disabled={busy}>{busy ? '처리 중…' : mode === 'signin' ? <><Mail size={16} /> 로그인</> : '계정 만들기'}</Button></form><small className="auth-footnote">계정 데이터는 정화의 Supabase 에서 관리됩니다.</small></div></section>;
}
