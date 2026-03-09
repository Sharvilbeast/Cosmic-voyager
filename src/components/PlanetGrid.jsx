import React from 'react';
import PlanetCard from './PlanetCard';
import './PlanetGrid.css';

const PlanetGrid = ({planets, onCardClick}) => (
  <section className="planet-section container" id="planets">
    <h2 className="section-title">Celestial Bodies</h2>
    <div className="grid">
      {planets.map(p=> <PlanetCard key={p.id} planet={p} onClick={()=>onCardClick(p)} />)}
    </div>
    <p style={{textAlign:'center', color:'#9ad', marginTop:'1rem', fontSize:'.9rem'}}>Tap a planet to learn more facts like radius, day length, temperature and more.</p>
  </section>
);
export default PlanetGrid;