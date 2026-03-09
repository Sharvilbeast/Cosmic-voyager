import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={() => setOpen(false)}>
        ⭐ Cosmic Voyager
      </Link>
      <button aria-label="Toggle navigation" onClick={() => setOpen(!open)} className="hamburger">
        ☰
      </button>
      <nav className={open ? 'nav open' : 'nav'}>
        <Link to="/" className={isActive('/') ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Home</Link>
        <Link to="/planets" className={isActive('/planets') ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Planets</Link>
        <Link to="/galaxy-map" className={isActive('/galaxy-map') ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Galaxy Map</Link>
        <Link to="/timeline" className={isActive('/timeline') ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Timeline</Link>
        <Link to="/asteroid-field" className={isActive('/asteroid-field') ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Asteroids</Link>
        <Link to="/mission" className={isActive('/mission') ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Mission</Link>
      </nav>
    </header>
  );
};

export default Header;