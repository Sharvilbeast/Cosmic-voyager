import React from 'react';
import './PlanetCard.css';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<?xml version="1.0" encoding="UTF-8"?>\n<svg width="320" height="320" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">\n  <defs>\n    <radialGradient id="g" cx="50%" cy="50%" r="60%">\n      <stop offset="0%" stop-color="#7df9ff" stop-opacity="0.35"/>\n      <stop offset="100%" stop-color="#000207" stop-opacity="1"/>\n    </radialGradient>\n  </defs>\n  <rect width="160" height="160" fill="url(#g)"/>\n  <g fill="#ffffff" opacity="0.85">\n    <path d="M80 22l10.4 27.2 28.6 2.2-22 17.4 7 27-24-15.2-24 15.2 7-27-22-17.4 28.6-2.2z"/>\n  </g>\n</svg>`);

function handleCardImgError(e) {
  const img = e.currentTarget;
  if (!img.dataset.altApplied && img.dataset.alt) {
    img.dataset.altApplied = '1';
    img.src = img.dataset.alt;
    return;
  }
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = FALLBACK_SVG;
}

const PlanetCard = ({planet, onClick}) => (
  <div className="planet-card" tabIndex={0} role="button" onClick={onClick} onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')onClick();}}>
    <img src={planet.image} alt={planet.name} onError={handleCardImgError} data-alt={planet.altImage || ''} />
    <h3>{planet.name}</h3>
    <p>{planet.description}</p>
    <button
      className="view-btn"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
    >
      View Details
    </button>
  </div>
);

export default PlanetCard;