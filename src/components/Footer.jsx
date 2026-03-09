import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-logo">Cosmic Voyager</div>
      <div className="footer-links">
        <a href="#planets">Planets</a>
        <a href="#stars">Stars</a>
        <a href="#missions">Missions</a>
        <a href="#privacy">Privacy Policy</a>
      </div>
      <div className="copyright">© 2026 Cosmic Voyager. Made by Sharvil Patil</div>
    </div>
  </footer>
);
export default Footer;