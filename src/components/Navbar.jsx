import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Главная</NavLink>
      <NavLink to="/search">Поиск фильмов</NavLink>
    </nav>
  );
};