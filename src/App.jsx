import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import { MovieDetailsPage } from './pages/MovieDetailsPage';

const NotFoundPage = () => (
  <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
    <h1 style={{ fontSize: '4rem', color: 'var(--primary-color)' }}>404</h1>
    <h2>Страница не найдена</h2>
    <p style={{ marginTop: '20px' }}>
      <Link to="/" className="btn">Вернуться на главную</Link>
    </p>
  </div>
);

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;