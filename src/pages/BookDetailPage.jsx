import { ArrowLeft, CalendarDays, Pencil, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, ConfirmDialog, PageHeading, SetupNotice, StatePanel, StatusPill } from '../components/UI.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useBooks, useBook } from '../hooks/useBooks.js';

export default function BookDetailPage() {
  const { id } = useParams();
  const { configured } = useAuth();
  const { book, loading, error } = useBook(id);
  const { deleteBook } = useBooks();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  if (!configured) return <div className="content-wrap"><SetupNotice /></div>;
  if (loading) return <div className="content-wrap page-content"><StatePanel title="책 기록을 불러오는 중" message="잠시만 기다려 주세요." /></div>;
  if (error) return <div className="content-wrap page-content"><StatePanel kind="error" title="기록을 불러오지 못했어요" message={error} /></div>;
  if (!book) return <div className="content-wrap page-content"><StatePanel kind="empty" title="기록을 찾을 수 없어요" message="삭제되었거나 주소가 올바르지 않습니다." action={<Link className="button button-primary" to="/books">서재로 돌아가기</Link>} /></div>;
  const remove = async () => {
    setBusy(true); setDeleteError(''); const { error: requestError } = await deleteBook(id); setBusy(false);
    if (!requestError) navigate('/books', { replace: true });
    else setDeleteError(requestError.message);
  };
  return <div className="content-wrap page-content"><Link to="/books" className="back-link"><ArrowLeft size={16} /> 나의 서재</Link><article className="detail-card"><div className="detail-cover"><span className="cover-spark">✳</span><span className="cover-title">{book.title}</span><BookOpenIcon /></div><div className="detail-body"><PageHeading eyebrow="A BOOK IN YOUR STORY" title={book.title} description={book.author || '작가를 기록하지 않았어요.'} action={<StatusPill status={book.status} />} /><div className="detail-rating" aria-label={`별점 ${book.rating}점`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill={i < book.rating ? 'currentColor' : 'none'} />)}<span>{book.rating || 0} / 5</span></div>{book.started_on && <p className="date-line"><CalendarDays size={16} /> {new Date(`${book.started_on}T00:00:00`).toLocaleDateString('ko-KR')} 시작</p>}<div className="note-card"><p className="eyebrow">MY NOTE</p><p>{book.note || '아직 남긴 메모가 없어요. 이 책에서 기억하고 싶은 것을 기록해 보세요.'}</p></div><div className="detail-actions"><Link to={`/books/${id}/edit`} className="button button-primary"><Pencil size={16} /> 기록 수정</Link><Button variant="quiet" onClick={() => { setDeleteError(''); setConfirm(true); }}><Trash2 size={16} /> 삭제</Button></div></div></article>{confirm && <ConfirmDialog title="기록을 삭제할까요?" message={`“${book.title}” 기록은 삭제 후 되돌릴 수 없습니다.`} onConfirm={remove} onCancel={() => { setConfirm(false); setDeleteError(''); }} busy={busy} error={deleteError} />}</div>;
}

function BookOpenIcon() { return <span className="cover-lines" aria-hidden="true">PAGE<br />BY<br />PAGE</span>; }
