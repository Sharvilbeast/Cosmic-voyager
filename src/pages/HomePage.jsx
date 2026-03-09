import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Starfield from '../components/Starfield';
import Footer from '../components/Footer';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const st = h.scrollTop || document.body.scrollTop;
      const sh = h.scrollHeight - h.clientHeight;
      const p = (st / sh) * 100;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = `${p}%`;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div id="scroll-progress" style={{position:'fixed',top:0,left:0,height:3,background:'linear-gradient(90deg,var(--accent),var(--secondary))',width:0,zIndex:200,boxShadow:'0 0 12px rgba(0,242,255,0.65)'}} />
      <Starfield />
      <main className="home-main">
        <section className="hero container">
          <motion.div
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 variants={itemVariants} className="neon-text">
              Explore the Cosmos
            </motion.h1>
            <motion.p variants={itemVariants} className="hero-subtitle">
              Embark on an epic journey through our solar system and beyond. Discover the wonders of celestial bodies, explore ancient timelines, and navigate through asteroid fields.
            </motion.p>
            <motion.div variants={itemVariants} className="cta-buttons">
              <button className="cta-btn primary" onClick={() => navigate('/planets')}>
                🚀 Start Journey
              </button>
              <button className="cta-btn secondary" onClick={() => navigate('/galaxy-map')}>
                🌌 View Galaxy Map
              </button>
            </motion.div>
          </motion.div>
        </section>

        <section className="features container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Discover Our Universe
          </motion.h2>

          <motion.div
            className="features-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
          >
            {[
              {
                icon: '🪐',
                title: 'Planets Explorer',
                desc: 'Dive deep into detailed planet information',
                path: '/planets',
              },
              {
                icon: '🗺️',
                title: 'Galaxy Map',
                desc: 'Visualize our solar system in 3D',
                path: '/galaxy-map',
              },
              {
                icon: '⏰',
                title: 'Universe Timeline',
                desc: 'Explore the history of our cosmos',
                path: '/timeline',
              },
              {
                icon: '☄️',
                title: 'Asteroid Field',
                desc: 'Interactive asteroid navigation',
                path: '/asteroid-field',
              },
              {
                icon: '📡',
                title: 'Mission Control',
                desc: 'Track space missions and stats',
                path: '/mission',
              },
              {
                icon: '⭐',
                title: 'Star Database',
                desc: 'Browse stars and constellations',
                path: '/planets',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="feature-card"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                whileHover={{ y: -8, boxShadow: '0 30px 60px rgba(0, 242, 255, 0.2)' }}
                onClick={() => navigate(feature.path)}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <div className="feature-arrow">→</div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="stats container">
          <h2 className="section-title">By The Numbers</h2>
          <motion.div
            className="stats-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.15 }}
          >
            {[
              { number: '8', label: 'Planets' },
              { number: '200B+', label: 'Stars' },
              { number: '4.5B', label: 'Years Old' },
              { number: '∞', label: 'Possibilities' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="stat-box"
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 },
                }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
