import React from 'react';
import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return <section className="not-found"><span className="eyebrow">ПОХОЖЕ, ЭТО НЕ ТОТ КАДР</span><div className="error-code">404</div><h1>Страница потерялась.</h1><p>Но хорошую историю ещё можно найти.</p><Link to="/" className="button button-primary">На главную <span>↗</span></Link></section>;
}
