import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BookCard, Button, ConfirmDialog, PageHeading, SetupNotice, StatePanel, StatCard } from '../components/UI.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useBooks } from '../hooks/useBooks.js';

export default function BooksPage() {
  const { configured } = useAuth();
  const { books, loading, error, refresh, deleteBook } = useBooks();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const counts = useMemo(() => ({ all: books.length, reading: books.filter((book) => book.status === 'reading').length, finished: books.filter((book) => book.status === 'finished').length }), [books]);
  const visibleBooks = useMemo(() => books.filter((book) => (filter === 'all' || book.status === filter) && `${book.title} ${book.author}`.toLowerCase().includes(query.toLowerCase())), [books, filter, query]);

  if (!configured) return <div className="content-wrap"><SetupNotice /></div>;
  const remove = async () => {
    setBusy(true);
    setDeleteError('');
    const { error: removeError } = await deleteBook(deleting.id);
    setBusy(false);
    if (!removeError) setDeleting(null);
    else setDeleteError(removeError.message);
  };

  return <div className="content-wrap page-content"><PageHeading eyebrow="YOUR BOOKSHELF" title="나의 서재" description="읽는 중인 책도, 다 읽은 책도 차곡차곡 모아봐요." action={<Link to="/books/new" className="button button-primary"><Plus size={17} /> 기록 추가</Link>} />
    <div className="stats-grid"><StatCard label="전체 기록" value={counts.all} /><StatCard label="읽는 중" value={counts.reading} tone="lavender" /><StatCard label="완독" value={counts.finished} tone="peach" /></div>
    <div className="list-toolbar"><div className="filter-tabs" aria-label="책 상태 필터">{[['all','전체'],['reading','읽는 중'],['finished','완독'],['wishlist','읽고 싶어요']].map(([key,label]) => <button key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{label}{key === 'all' && <span>{counts.all}</span>}</button>)}</div><label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="제목 또는 작가 검색" aria-label="책 검색" /></label></div>
    {loading ? <StatePanel title="서재를 펼치는 중" message="기록을 불러오고 있어요." /> : error ? <StatePanel kind="error" title="서재를 불러오지 못했어요" message={error} action={<Button variant="quiet" onClick={refresh}>다시 시도</Button>} /> : visibleBooks.length ? <div className="book-grid">{visibleBooks.map((book) => <BookCard key={book.id} book={book} onDelete={setDeleting} />)}</div> : <StatePanel kind="empty" title={query ? '검색 결과가 없어요' : '아직 서재가 비어 있어요'} message={query ? '다른 제목이나 작가로 검색해 보세요.' : '첫 책을 기록하고 나만의 서재를 시작해 보세요.'} action={!query && <Link className="button button-primary" to="/books/new">첫 기록 남기기</Link>} />}
    {deleting && <ConfirmDialog title="이 기록을 지울까요?" message={`“${deleting.title}” 기록을 삭제하면 다시 복구할 수 없어요.`} onConfirm={remove} onCancel={() => { setDeleting(null); setDeleteError(''); }} busy={busy} error={deleteError} />}
  </div>;
}
