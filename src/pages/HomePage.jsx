import React from 'react';
import { useEffect, useState } from 'react';
import { fetchMovies } from '../api';
import { MovieCard } from '../components/MovieCard';
import { Status } from '../components/Status';

export const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const data = await fetchMovies('Marvel');
        setMovies(data.Search);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadPopular();
  }, []);

  return (
    <div className="container">
      <h1>Популярные фильмы</h1>
      <Status isLoading={isLoading} error={error} />
      {!isLoading && !error && (
        <div className="movies-grid">
          {movies?.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};