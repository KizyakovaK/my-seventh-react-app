import React from 'react';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { fetchMovieById, getPosterUrl } from '../api';
import { Status } from '../components/Status';

export const MovieDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Берем данные из state для мгновенного показа
  const [movie, setMovie] = useState(location.state?.movie || null);
  const [isLoading, setIsLoading] = useState(!location.state?.movie);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDetails = async () => {
      // Если мы пришли по прямой ссылке (F5), то запрашиваем данные
      if (!location.state?.movie) {
        setIsLoading(true);
      }
      try {
        const data = await fetchMovieById(id);
        setMovie(data);
        setError('');
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadDetails();
  }, [id, location.state]);

  if (isLoading) return <div className="container"><Status isLoading={true} /></div>;
  if (error) return <div className="container"><Status error={error} /></div>;
  if (!movie) return null;

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '20px' }}>
        ← Назад
      </button>
      
      <div className="movie-details">
        <img src={getPosterUrl(movie.Poster)} alt={movie.Title} />
        <div className="movie-info">
          <h1>{movie.Title} ({movie.Year})</h1>
          <p><strong>Рейтинг IMDb:</strong> ⭐ {movie.imdbRating}</p>
          <p><strong>Жанр:</strong> {movie.Genre}</p>
          <p><strong>Режиссер:</strong> {movie.Director}</p>
          <p><strong>Актеры:</strong> {movie.Actors}</p>
          <p><strong>Продолжительность:</strong> {movie.Runtime}</p>
          <hr style={{ margin: '20px 0', borderColor: '#333' }} />
          <p style={{ lineHeight: '1.8', color: '#e0e0e0' }}>{movie.Plot}</p>
        </div>
      </div>
    </div>
  );
};