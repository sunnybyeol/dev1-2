import { BookOpen, LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AppLayout() {
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('reading-theme') === 'dark');
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('reading-theme', next ? 'dark' : 'light');
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
  };
  const closeMenu = () => setMenuOpen(false);

  return <div className="app-shell">
    <header className="topbar"><div className="topbar-inner">
      <NavLink className="brand" to="/" onClick={closeMenu}><span className="brand-mark"><BookOpen size={19} /></span><span>페이지 사이<small>MY READING LOG</small></span></NavLink>
      <button className="menu-button" type="button" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="주요 메뉴">
        <NavLink to="/books" onClick={closeMenu}>내 서재</NavLink>
        <NavLink to="/books/new" onClick={closeMenu}>기록 추가</NavLink>
        {user ? <NavLink to="/profile" onClick={closeMenu}>프로필</NavLink> : <NavLink to="/login" onClick={closeMenu}>로그인</NavLink>}
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label="테마 전환">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
        {user && <button className="signout-button" type="button" onClick={() => signOut()}><LogOut size={16} /> 로그아웃</button>}
      </nav>
    </div></header>
    <main id="main-content"><Outlet /></main>
    <footer className="site-footer"><span>한 장씩 넘기며, 나만의 속도로.</span><span>PAGE BY PAGE · 2026</span></footer>
  </div>;
}
