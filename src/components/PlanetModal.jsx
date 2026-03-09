import React from 'react';
import { motion } from 'framer-motion';
import './PlanetModal.css';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<?xml version="1.0" encoding="UTF-8"?>\n<svg width="320" height="320" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">\n  <defs>\n    <radialGradient id="g" cx="50%" cy="50%" r="60%">\n      <stop offset="0%" stop-color="#7df9ff" stop-opacity="0.35"/>\n      <stop offset="100%" stop-color="#000207" stop-opacity="1"/>\n    </radialGradient>\n  </defs>\n  <rect width="160" height="160" fill="url(#g)"/>\n  <g fill="#ffffff" opacity="0.85">\n    <path d="M80 22l10.4 27.2 28.6 2.2-22 17.4 7 27-24-15.2-24 15.2 7-27-22-17.4 28.6-2.2z"/>\n  </g>\n</svg>`);

function handleModalImgError(e) {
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

const PlanetModal = ({planet, onClose}) => {
  if (!planet) return null;
  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true">
      <motion.div className="modal" onClick={e=>e.stopPropagation()}
        initial={{opacity:0, scale:0.8}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.8}}
      >
        <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
        
        <div className="modal-image">
          <div className="modal-image-wrap">
            <img src={planet.image} alt={planet.name} loading="lazy" onError={handleModalImgError} data-alt={planet.altImage || ''} />
          </div>
        </div>

        <div className="modal-content">
          <h2>{planet.name}</h2>
          <p className="details">{planet.details || planet.description}</p>
          
          <div className="data-grid">
            {planet.type && (
              <div className="data-item">
                <span className="data-label">Type</span>
                <span className="data-value">{planet.type}</span>
              </div>
            )}
            {planet.radius && (
              <div className="data-item">
                <span className="data-label">Radius</span>
                <span className="data-value">{planet.radius}</span>
              </div>
            )}
            {planet.dayLength && (
              <div className="data-item">
                <span className="data-label">Day Length</span>
                <span className="data-value">{planet.dayLength}</span>
              </div>
            )}
            {planet.yearLength && (
              <div className="data-item">
                <span className="data-label">Year Length</span>
                <span className="data-value">{planet.yearLength}</span>
              </div>
            )}
            {planet.distanceFromSun && (
              <div className="data-item">
                <span className="data-label">Distance from Sun</span>
                <span className="data-value">{planet.distanceFromSun}</span>
              </div>
            )}
            {planet.avgTemp && (
              <div className="data-item">
                <span className="data-label">Avg Temp</span>
                <span className="data-value">{planet.avgTemp}</span>
              </div>
            )}
            {planet.moons !== undefined && (
              <div className="data-item">
                <span className="data-label">Moons</span>
                <span className="data-value">{planet.moons}</span>
              </div>
            )}
            {planet.distance && (
              <div className="data-item">
                <span className="data-label">Distance</span>
                <span className="data-value">{planet.distance}</span>
              </div>
            )}
            {planet.magnitude && (
              <div className="data-item">
                <span className="data-label">Magnitude</span>
                <span className="data-value">{planet.magnitude}</span>
              </div>
            )}
            {planet.temperature && (
              <div className="data-item">
                <span className="data-label">Temperature</span>
                <span className="data-value">{planet.temperature}</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
export default PlanetModal;