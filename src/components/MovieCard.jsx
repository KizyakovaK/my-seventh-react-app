import React from 'react';

import { Link } from 'react-router-dom';
import { getPosterUrl } from '../api';

export const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.imdbID}`} state={{ movie }} className="movie-card">
      <img src={getPosterUrl(movie.Poster)} alt={movie.Title} loading="lazy" />
      <h3>{movie.Title}</h3>
    </Link>
  );
};