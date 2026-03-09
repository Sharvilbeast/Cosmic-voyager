import React from 'react';
import { motion } from 'framer-motion';
import Starfield from '../components/Starfield';
import Footer from '../components/Footer';
import './MissionControlPage.css';

const MissionControlPage = () => {
  const missions = [
    {
      name: 'Apollo 11',
      year: '1969',
      status: '✓ Completed',
      description: 'First manned moon landing',
      icon: '🌕',
      crew: 3,
    },
    {
      name: 'Hubble Space Telescope',
      year: '1990',
      status: '✓ Active',
      description: 'Revolutionary space observatory',
      icon: '🔭',
      crew: 0,
    },
    {
      name: 'International Space Station',
      year: '1998',
      status: '✓ Active',
      description: 'Orbital research laboratory',
      icon: '🛸',
      crew: 7,
    },
    {
      name: 'Curiosity Rover',
      year: '2012',
      status: '✓ Active',
      description: 'Mars surface exploration',
      icon: '🚗',
      crew: 0,
    },
    {
      name: 'James Webb Space Telescope',
      year: '2021',
      status: '✓ Active',
      description: 'Advanced infrared observatory',
      icon: '🌌',
      crew: 0,
    },
    {
      name: 'Artemis Program',
      year: '2025',
      status: '⏳ In Progress',
      description: 'Return to the Moon',
      icon: '🚀',
      crew: 4,
    },
  ];

  const stats = [
    { label: 'Astronauts in Space', value: '7+', icon: '👨‍🚀' },
    { label: 'Satellites Orbiting', value: '8,000+', icon: '🛰️' },
    { label: 'Space Missions', value: '500+', icon: '🚀' },
    { label: 'Years in Space', value: '60+', icon: '⏰' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <>
      <Starfield />
      <main className="mission-main">
        <section className="mission-header">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="neon-text"
          >
            Mission Control
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mission-subtitle"
          >
            Track humanity's greatest space exploration missions
          </motion.p>
        </section>

        <section className="stats-section container">
          <motion.div
            className="stats-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="stat-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.value}</div>
                <div className="stat-name">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="missions-section container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="section-title"
          >
            Active & Historic Missions
          </motion.h2>

          <motion.div
            className="missions-list"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {missions.map((mission, idx) => (
              <motion.div
                key={idx}
                className="mission-card"
                variants={itemVariants}
              >
                <div className="mission-icon">{mission.icon}</div>

                <div className="mission-content">
                  <div className="mission-header-info">
                    <h3>{mission.name}</h3>
                    <span className={`mission-status ${mission.status.includes('Active') ? 'active' : 'completed'}`}>
                      {mission.status}
                    </span>
                  </div>
                  <p className="mission-year">Launched: {mission.year}</p>
                  <p className="mission-desc">{mission.description}</p>
                  {mission.crew > 0 && (
                    <p className="mission-crew">👥 Crew: {mission.crew} astronauts</p>
                  )}
                </div>

                <div className="mission-arrow">→</div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="space-agencies container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="section-title"
          >
            Space Agencies
          </motion.h2>

          <motion.div
            className="agencies-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { name: 'NASA', icon: '🇺🇸', desc: 'National Aeronautics and Space Administration' },
              { name: 'ESA', icon: '🇪🇺', desc: 'European Space Agency' },
              { name: 'Roscosmos', icon: '🇷🇺', desc: 'Russian State Space Corporation' },
              { name: 'JAXA', icon: '🇯🇵', desc: 'Japan Aerospace Exploration Agency' },
              { name: 'CNSA', icon: '🇨🇳', desc: 'China National Space Administration' },
              { name: 'ISRO', icon: '🇮🇳', desc: 'Indian Space Research Organisation' },
            ].map((agency, idx) => (
              <motion.div
                key={idx}
                className="agency-box"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                whileHover={{ scale: 1.05, y: -8 }}
              >
                <div className="agency-icon">{agency.icon}</div>
                <h3>{agency.name}</h3>
                <p>{agency.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default MissionControlPage;
