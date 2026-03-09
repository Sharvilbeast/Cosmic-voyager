import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Starfield from '../components/Starfield';
import Footer from '../components/Footer';
import './GalaxyMapPage.css';

const GalaxyMapPage = () => {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 0.5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const solarSystemData = [
    { name: 'Sun', distance: 0, size: 60, color: '#FDB813', speed: 0, icon: '☀️' },
    { name: 'Mercury', distance: 100, size: 8, color: '#8C7853', speed: 4.1, icon: '🔘' },
    { name: 'Venus', distance: 150, size: 14, color: '#FFC649', speed: 1.6, icon: '🟡' },
    { name: 'Earth', distance: 200, size: 15, color: '#4A90E2', speed: 1, icon: '🌍' },
    { name: 'Mars', distance: 250, size: 10, color: '#E27B58', speed: 0.8, icon: '🔴' },
    { name: 'Jupiter', distance: 350, size: 35, color: '#C88B3A', speed: 0.4, icon: '🪐' },
    { name: 'Saturn', distance: 450, size: 32, color: '#D4A574', speed: 0.3, icon: '💫' },
    { name: 'Uranus', distance: 530, size: 18, color: '#4FD0E7', speed: 0.2, icon: '🔷' },
    { name: 'Neptune', distance: 600, size: 17, color: '#4166F5', speed: 0.1, icon: '🔵' },
  ];

  return (
    <>
      <Starfield />
      <main className="galaxy-map-main">
        <section className="map-header">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="neon-text"
          >
            Solar System Map
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="map-subtitle"
          >
            An interactive visualization of our solar system
          </motion.p>
        </section>

        <section className="map-container container">
          <div className="galaxy-view">
            <div className="orbit-system">
              {solarSystemData.map((planet, idx) => {
                const angle = (rotation * planet.speed) * (Math.PI / 180);
                const x = Math.cos(angle) * planet.distance;
                const y = Math.sin(angle) * planet.distance;

                return (
                  <div key={planet.name}>
                    {planet.distance > 0 && (
                      <svg
                        className="orbit-path"
                        style={{
                          width: planet.distance * 2 + 20,
                          height: planet.distance * 2 + 20,
                        }}
                      >
                        <circle
                          cx={planet.distance + 10}
                          cy={planet.distance + 10}
                          r={planet.distance}
                          fill="none"
                          stroke="rgba(0, 242, 255, 0.1)"
                          strokeWidth="1"
                          strokeDasharray="5,5"
                        />
                      </svg>
                    )}

                    <motion.div
                      className="planet-body"
                      style={{
                        width: planet.size,
                        height: planet.size,
                        background: planet.color,
                        borderRadius: '50%',
                        position: 'absolute',
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        transform: 'translate(-50%, -50%)',
                        cursor: 'pointer',
                        boxShadow: `0 0 ${planet.size / 2}px ${planet.color}`,
                      }}
                      onClick={() => setSelectedPlanet(planet)}
                      whileHover={{ scale: 1.3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="planet-icon">{planet.icon}</div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {selectedPlanet && (
            <motion.div
              className="planet-info-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
            >
              <button
                className="close-btn"
                onClick={() => setSelectedPlanet(null)}
              >
                ✕
              </button>
              <div className="info-content">
                <div className="info-icon" style={{ color: selectedPlanet.color }}>
                  {selectedPlanet.icon}
                </div>
                <h2>{selectedPlanet.name}</h2>
                <div className="info-details">
                  <p><strong>Distance from Sun:</strong> {selectedPlanet.distance > 0 ? `${selectedPlanet.distance * 1.5}M km` : 'Center'}</p>
                  <p><strong>Orbital Speed:</strong> {selectedPlanet.speed > 0 ? `${selectedPlanet.speed}x` : 'N/A'}</p>
                  <p><strong>Relative Size:</strong> {selectedPlanet.size}</p>
                </div>
              </div>
            </motion.div>
          )}
        </section>

        <section className="map-info container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="section-title"
          >
            Celestial Bodies
          </motion.h2>
          <motion.div
            className="bodies-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
          >
            {solarSystemData.map((body, idx) => (
              <motion.div
                key={idx}
                className="body-card"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                onClick={() => setSelectedPlanet(body)}
              >
                <div className="body-icon">{body.icon}</div>
                <h3>{body.name}</h3>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default GalaxyMapPage;
