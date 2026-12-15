import { Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import BookDetailPage from './pages/BookDetailPage.jsx';
import BooksPage from './pages/BooksPage.jsx';
import { EditBookPage, NewBookPage } from './pages/BookFormPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

export default function App() {
  return <Routes><Route element={<AppLayout />}>
    <Route index element={<HomePage />} /><Route path="login" element={<LoginPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="books" element={<BooksPage />} /><Route path="books/new" element={<NewBookPage />} />
      <Route path="books/:id" element={<BookDetailPage />} /><Route path="books/:id/edit" element={<EditBookPage />} /><Route path="profile" element={<ProfilePage />} />
    </Route><Route path="*" element={<NotFoundPage />} />
  </Route></Routes>;
}
