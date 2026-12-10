import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const INVADER = [
  '00100000100',
  '00010001000',
  '00111111100',
  '01101110110',
  '11111111111',
  '10111111101',
  '10100000101',
  '00011011000',
];

function PixelIcon() {
  return (
    <svg className="pixel-icon" viewBox="0 0 11 8" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      {INVADER.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null
        )
      )}
    </svg>
  );
}

export default function Layout() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const isDark = theme === 'dark';

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <span className="brand">
            <PixelIcon />
            <span>Wyatt Arcade</span>
          </span>

          <nav aria-label="Main navigation">
            <ul className="tabs">
              <li><NavLink to="/" end>Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/gallery">Gallery</NavLink></li>
              <li><NavLink to="/guestbook">Guestbook</NavLink></li>
              <li><NavLink to="/resources">Resources</NavLink></li>
            </ul>
          </nav>

          <button type="button" className="theme-btn" onClick={() => setTheme(isDark ? 'light' : 'dark')}>
            <span className="theme-icon" aria-hidden="true">{isDark ? '☼' : '☾'}</span>
            {isDark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; 2026 Yisrael Wyatt Castañares. Built with React for MOBPROG.</p>
          <p>Made in Makati City, PH</p>
        </div>
      </footer>
    </>
  );
}