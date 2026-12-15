import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import BookForm from '../components/BookForm.jsx';
import { PageHeading, SetupNotice, StatePanel } from '../components/UI.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useBooks, useBook } from '../hooks/useBooks.js';

export function NewBookPage() {
  const { configured } = useAuth();
  const { createBook } = useBooks();
  const navigate = useNavigate();
  if (!configured) return <div className="content-wrap"><SetupNotice /></div>;
  return <div className="content-wrap page-content form-page"><Link to="/books" className="back-link"><ArrowLeft size={16} /> 나의 서재</Link><PageHeading eyebrow="ADD A NEW MEMORY" title="새 기록" description="책 한 권과 함께한 시간을 남겨보세요." /><BookForm onSubmit={async (values) => { const result = await createBook(values); if (!result.error) navigate(`/books/${result.data.id}`); return result; }} /></div>;
}

export function EditBookPage() {
  const { id } = useParams();
  const { configured } = useAuth();
  const { book, loading, error } = useBook(id);
  const { updateBook } = useBooks();
  const navigate = useNavigate();
  if (!configured) return <div className="content-wrap"><SetupNotice /></div>;
  if (loading) return <div className="content-wrap page-content"><StatePanel title="기록을 불러오는 중" message="수정할 내용을 준비하고 있어요." /></div>;
  if (error || !book) return <div className="content-wrap page-content"><StatePanel kind={error ? 'error' : 'empty'} title={error ? '기록을 불러오지 못했어요' : '기록이 없어요'} message={error || '서재에서 기록을 확인해 주세요.'} action={<Link className="button button-quiet" to="/books">서재로 돌아가기</Link>} /></div>;
  return <div className="content-wrap page-content form-page"><Link to={`/books/${id}`} className="back-link"><ArrowLeft size={16} /> 기록으로 돌아가기</Link><PageHeading eyebrow="EDIT YOUR NOTE" title="기록 수정" description="책에 대한 기억을 다듬어 보세요." /><BookForm initialValues={book} submitLabel="수정 저장" onSubmit={async (values) => { const result = await updateBook(id, values); if (!result.error) navigate(`/books/${id}`); return result; }} /></div>;
}
