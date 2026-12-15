import { AlertCircle, ArrowRight, BookOpen, LoaderCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>;
}

export function LinkButton({ to, children, variant = 'primary', className = '' }) {
  return <Link className={`button button-${variant} ${className}`} to={to}>{children}</Link>;
}

export function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="page-description">{description}</p>}</div>{action}</div>;
}

export function StatePanel({ kind = 'loading', title, message, action }) {
  const Icon = kind === 'loading' ? LoaderCircle : kind === 'error' ? AlertCircle : BookOpen;
  return <section className={`state-panel state-${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
    <span className="state-icon"><Icon size={22} className={kind === 'loading' ? 'spin' : ''} /></span>
    <h2>{title}</h2><p>{message}</p>{action}
  </section>;
}

export function Field({ label, error, hint, ...props }) {
  return <label className="field"><span>{label}</span><input {...props} aria-invalid={Boolean(error)} />{hint && <small>{hint}</small>}{error && <small className="field-error">{error}</small>}</label>;
}

export function TextAreaField({ label, error, ...props }) {
  return <label className="field"><span>{label}</span><textarea {...props} aria-invalid={Boolean(error)} />{error && <small className="field-error">{error}</small>}</label>;
}

export function StatusPill({ status }) {
  const names = { reading: '읽는 중', finished: '완독', wishlist: '읽고 싶어요' };
  return <span className={`status-pill status-${status}`}>{names[status] ?? status}</span>;
}

export function BookCard({ book, onDelete }) {
  return <article className="book-card">
    <Link to={`/books/${book.id}`} className="book-card-main">
      <div className="book-cover" aria-hidden="true"><BookOpen size={27} /><span>{book.title.slice(0, 1)}</span></div>
      <div className="book-info"><StatusPill status={book.status} /><h2>{book.title}</h2><p>{book.author || '작가 미입력'}</p><div className="book-rating">{'★'.repeat(book.rating || 0)}<span>{'★'.repeat(5 - (book.rating || 0))}</span></div></div>
      <ArrowRight className="card-arrow" size={18} />
    </Link>
    {onDelete && <button className="card-delete" type="button" onClick={() => onDelete(book)} aria-label={`${book.title} 삭제`}>삭제</button>}
  </article>;
}

export function StatCard({ label, value, tone = 'mint' }) {
  return <article className={`stat-card tone-${tone}`}><span>{label}</span><strong>{value}</strong></article>;
}

export function FeatureCard({ icon: Icon = Sparkles, title, children }) {
  return <article className="feature-card"><span className="feature-icon"><Icon size={20} /></span><h3>{title}</h3><p>{children}</p></article>;
}

export function ConfirmDialog({ title, message, onConfirm, onCancel, busy = false, error = '' }) {
  return <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
    <section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title">
      <h2 id="dialog-title">{title}</h2><p>{message}</p>{error && <p className="form-error" role="alert">삭제하지 못했어요: {error}</p>}<div className="dialog-actions"><Button variant="quiet" onClick={onCancel} disabled={busy}>취소</Button><Button variant="danger" onClick={onConfirm} disabled={busy}>{busy ? '삭제 중…' : '삭제하기'}</Button></div>
    </section>
  </div>;
}

export function SetupNotice() {
  return <StatePanel kind="error" title="데이터 연결을 준비해 주세요" message=".env 파일에 Supabase 프로젝트 URL과 anon key를 설정한 뒤 README의 schema.sql을 실행하면 로그인과 원격 독서 기록이 활성화됩니다." />;
}
