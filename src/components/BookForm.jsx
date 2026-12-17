import { useState } from 'react';
import { Button, Field, TextAreaField } from './UI.jsx';

const blank = { title: '', author: '', status: 'reading', rating: 0, note: '', started_on: '' };

export default function BookForm({ initialValues = blank, onSubmit, submitLabel = '기록 저장' }) {
  const [values, setValues] = useState({ ...blank, ...initialValues });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: name === 'rating' ? Number(value) : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!values.title.trim()) nextErrors.title = '책 제목을 입력해 주세요.';
    if (values.rating < 0 || values.rating > 5) nextErrors.rating = '별점은 0점부터 5점까지예요.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    setSubmitError('');
    const { error } = await onSubmit({ ...values, title: values.title.trim(), author: values.author.trim(), note: values.note.trim(), started_on: values.started_on || null });
    if (error) setSubmitError(error.message || '저장하지 못했습니다. 다시 시도해 주세요.');
    setSaving(false);
  };

  return <form className="book-form" onSubmit={submit} noValidate>
    <Field label="책 제목 *" name="title" value={values.title} onChange={update} placeholder="예: 해리포터 마법사의 돌" error={errors.title} maxLength={120} required />
    <Field label="작가" name="author" value={values.author} onChange={update} placeholder="작가 이름" maxLength={100} />
    <div className="form-row">
      <label className="field"><span>읽기 상태</span><select name="status" value={values.status} onChange={update}><option value="reading">읽는 중</option><option value="finished">완독</option><option value="wishlist">읽고 싶어요</option></select></label>
      <Field label="별점 (0–5)" name="rating" type="number" min="0" max="5" value={values.rating} onChange={update} error={errors.rating} />
    </div>
    <Field label="시작한 날" name="started_on" type="date" value={values.started_on ?? ''} onChange={update} />
    <TextAreaField label="나의 메모" name="note" rows="6" value={values.note} onChange={update} placeholder="기억하고 싶은 문장이나 느낌을 적어두세요." maxLength={3000} />
    {submitError && <p className="form-error" role="alert">{submitError}</p>}
    <div className="form-actions"><Button type="submit" disabled={saving}>{saving ? '저장 중…' : submitLabel}</Button></div>
  </form>;
}
