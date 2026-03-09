import React from 'react';
import './PlanetCard.css';

const PlanetCard = ({planet, onClick}) => (
  <div className="planet-card" tabIndex={0} role="button" onClick={onClick} onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')onClick();}}>
    <img src={planet.image} alt={planet.name} />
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