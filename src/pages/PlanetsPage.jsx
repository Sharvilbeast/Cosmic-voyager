import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { planets } from '../data/planets';
import Starfield from '../components/Starfield';
import Footer from '../components/Footer';
import PlanetCard from '../components/PlanetCard';
import PlanetModal from '../components/PlanetModal';
import './PlanetsPage.css';

const PlanetsPage = () => {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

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
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5 },
    },
    exit: {
      opacity: 0,
      y: 30,
      scale: 0.8,
      transition: { duration: 0.3 },
    },
  };

  const filteredPlanets = filter === 'all' ? planets : planets.filter(p => p.type === filter);

  return (
    <>
      <Starfield />
      <main className="planets-main">
        <section className="planets-header">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="neon-text"
          >
            Planetary Explorer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="planets-subtitle"
          >
            Discover the celestial bodies of our solar system
          </motion.p>

          <motion.div
            className="filter-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {['all', 'Terrestrial', 'Gas Giant'].map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat === 'all' ? 'All Planets' : cat}
              </button>
            ))}
          </motion.div>
        </section>

        <section className="planets-grid-section container">
          <motion.div
            className="planets-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={filter}
          >
            <AnimatePresence mode="wait">
              {filteredPlanets.map((planet) => (
                <motion.div
                  key={planet.id}
                  variants={itemVariants}
                  exit="exit"
                  layout
                >
                  <PlanetCard
                    planet={planet}
                    onClick={() => setSelected(planet)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="space-facts container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
          >
            Did You Know?
          </motion.h2>

          <motion.div
            className="facts-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              '🌍 Mercury is the closest planet to the Sun',
              '🪐 Saturn has over 80 moons, more than any other planet',
              '🌊 Venus has the hottest surface of all planets',
              '⚡ Jupiter is the largest planet in our solar system',
              '❄️ Neptune is the windiest planet',
              '🔴 Mars is known as the Red Planet due to iron oxide',
            ].map((fact, idx) => (
              <motion.div
                key={idx}
                className="fact-box"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                whileHover={{ x: 10, boxShadow: '0 0 30px rgba(0, 242, 255, 0.2)' }}
              >
                {fact}
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>

      <AnimatePresence mode="wait">
        {selected && <PlanetModal planet={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
      <Footer />
    </>
  );
};

export default PlanetsPage;
