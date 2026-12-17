import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { supabase } from '../lib/supabase.js';

export function useBooks() {
  const { user, configured } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    if (!configured || !user) {
      setBooks([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    const { data, error: requestError } = await supabase
      .from('books')
      .select('*')
      .order('created_at', { ascending: false });
    if (requestError) setError(requestError.message);
    else setBooks(data ?? []);
    setLoading(false);
  }, [configured, user]);

  // 실행 조건: 최초 렌더 후와 refresh 함수가 바뀔 때 실행됩니다. refresh는 configured 또는 user가 바뀔 때 새 함수가 되어 로그인·로그아웃·설정 변화에 맞춰 목록을 다시 불러옵니다.
  useEffect(() => { refresh(); }, [refresh]);

  const createBook = useCallback(async (values) => {
    const { data, error: requestError } = await supabase
      .from('books').insert({ ...values, user_id: user.id }).select().single();
    if (requestError) return { error: requestError };
    await refresh();
    return { data };
  }, [refresh, user]);

  const updateBook = useCallback(async (id, values) => {
    const { data, error: requestError } = await supabase
      .from('books').update(values).eq('id', id).select().single();
    if (requestError) return { error: requestError };
    await refresh();
    return { data };
  }, [refresh]);

  const deleteBook = useCallback(async (id) => {
    const { error: requestError } = await supabase.from('books').delete().eq('id', id);
    if (!requestError) await refresh();
    return { error: requestError };
  }, [refresh]);

  return { books, loading, error, refresh, createBook, updateBook, deleteBook };
}

export function useBook(id) {
  const { configured, user } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    if (!configured || !user || !id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    const { data, error: requestError } = await supabase.from('books').select('*').eq('id', id).maybeSingle();
    if (requestError) setError(requestError.message);
    else setBook(data);
    setLoading(false);
  }, [configured, id, user]);

  // 실행 조건: 최초 렌더 후와 refresh 함수가 바뀔 때 실행됩니다. 여기서 refresh는 configured, id 또는 user 변경에 따라 달라져 선택한 책을 다시 조회합니다.
  useEffect(() => { refresh(); }, [refresh]);
  return { book, loading, error, refresh };
}
