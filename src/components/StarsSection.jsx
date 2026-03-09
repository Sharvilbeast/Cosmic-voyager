import React, { useMemo, useState } from 'react';
import './StarsSection.css';
import { stars as allStars } from '../data/stars';

const StarsSection = ({ onCardClick }) => {
  const [hidden, setHidden] = useState(() => new Set());

  // Only consider stars with a defined image URL
  const stars = useMemo(() => allStars.filter(s => !!s.image), [allStars]);

  function handleImgError(e) {
    const img = e.currentTarget;
    const id = img.dataset.id;
    // Try alternate source first if provided
    if (!img.dataset.altApplied && img.dataset.alt) {
      img.dataset.altApplied = '1';
      img.src = img.dataset.alt;
      return;
    }
    // If alt also fails, hide this card entirely
    setHidden(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }

  return (
    <section className="stars-section container" id="stars">
      <h2 className="section-title">Brilliant Stars</h2>
      <div className="stars-grid">
        {stars.filter(s => !hidden.has(String(s.id))).map(s => (
          <div key={s.id} className="star-card" role="button" tabIndex={0}
               onClick={() => onCardClick(s)}
               onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onCardClick(s); }}>
            <div className="img-wrap">
              <img src={s.image} alt={s.name} loading="lazy" onError={handleImgError} data-alt={s.altImage || ''} data-id={String(s.id)} />
            </div>
            <h3>{s.name}</h3>
            <p>{s.type}</p>
            <div className="meta">
              <span>{s.distance}</span>
              <span>Mag {s.magnitude}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StarsSection;
