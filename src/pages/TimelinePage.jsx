import React from 'react';
import { motion } from 'framer-motion';
import Starfield from '../components/Starfield';
import Footer from '../components/Footer';
import './TimelinePage.css';

const TimelinePage = () => {
  const timelineEvents = [
    {
      year: '13.8B',
      title: 'Big Bang',
      description: 'The universe begins with an infinitely hot and dense point',
      icon: '💥',
    },
    {
      year: '13.8B - 13.7B',
      title: 'Cosmic Inflation',
      description: 'Space expands exponentially in the first fraction of a second',
      icon: '📈',
    },
    {
      year: '13.6B',
      title: 'First Stars',
      description: 'The universe cools enough for atoms to form and first stars ignite',
      icon: '⭐',
    },
    {
      year: '13.4B',
      title: 'Galaxies Form',
      description: 'Stars group together forming the first galaxies',
      icon: '🌌',
    },
    {
      year: '4.6B',
      title: 'Solar System Birth',
      description: 'Our sun and planets form from a collapsing nebula',
      icon: '☀️',
    },
    {
      year: '4.54B',
      title: 'Earth Forms',
      description: 'Our planet solidifies and begins to cool',
      icon: '🌍',
    },
    {
      year: '4B',
      title: 'Life Emerges',
      description: 'Simple single-celled organisms appear in Earth\'s oceans',
      icon: '🧬',
    },
    {
      year: '500M',
      title: 'Life on Land',
      description: 'Complex life begins to colonize Earth\'s continents',
      icon: '🌱',
    },
    {
      year: '66M',
      title: 'Dinosaurs Extinct',
      description: 'A massive asteroid strikes Earth, ending the dinosaur era',
      icon: '🦖',
    },
    {
      year: '200k',
      title: 'Humans Emerge',
      description: 'Modern humans (Homo sapiens) evolve in Africa',
      icon: '👨',
    },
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
    hidden: { opacity: 0, x: (index) => (index % 2 === 0 ? -50 : 50) },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      <Starfield />
      <main className="timeline-main">
        <section className="timeline-header">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="neon-text"
          >
            Universe Timeline
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="timeline-subtitle"
          >
            Journey through 13.8 billion years of cosmic history
          </motion.p>
        </section>

        <section className="timeline-section container">
          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="timeline-line" />

            {timelineEvents.map((event, idx) => (
              <motion.div
                key={idx}
                className={`timeline-event ${idx % 2 === 0 ? 'left' : 'right'}`}
                variants={itemVariants}
                custom={idx}
              >
                <div className="event-marker">
                  <div className="marker-dot" />
                </div>

                <motion.div
                  className="event-card"
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 242, 255, 0.3)' }}
                >
                  <div className="event-icon">{event.icon}</div>
                  <div className="event-year">{event.year} years ago</div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="cosmic-facts container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="section-title"
          >
            Cosmic Milestones
          </motion.h2>

          <motion.div
            className="milestones-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { label: 'Age of Universe', value: '13.8 Billion Years' },
              { label: 'Observable Universe Diameter', value: '93 Billion Light-years' },
              { label: 'Estimated Galaxies', value: '2 Trillion+' },
              { label: 'Stars in Universe', value: '10^24+' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="milestone-box"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
              >
                <div className="milestone-label">{item.label}</div>
                <div className="milestone-value">{item.value}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default TimelinePage;
