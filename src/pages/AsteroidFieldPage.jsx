import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Starfield from '../components/Starfield';
import Footer from '../components/Footer';
import './AsteroidFieldPage.css';

const AsteroidFieldPage = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [asteroidCount, setAsteroidCount] = useState(0);
  const asteroidsRef = useRef([]);
  const animationIdRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    class Asteroid {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 3;
        this.vy = (Math.random() - 0.5) * 3;
        this.size = Math.random() * 20 + 5;
        this.rotation = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += 0.02;

        if (this.x - this.size > canvas.width) this.x = -this.size;
        if (this.x + this.size < 0) this.x = canvas.width + this.size;
        if (this.y - this.size > canvas.height) this.y = -this.size;
        if (this.y + this.size < 0) this.y = canvas.height + this.size;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        ctx.strokeStyle = 'rgba(0, 242, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const x = Math.cos(angle) * this.size;
          const y = Math.sin(angle) * this.size;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(0, 242, 255, 0.1)';
        ctx.fill();

        ctx.restore();
      }

      isClicked(mx, my) {
        const dx = mx - this.x;
        const dy = my - this.y;
        return Math.sqrt(dx * dx + dy * dy) < this.size;
      }
    }

    // Initialize asteroids
    asteroidsRef.current = Array.from({ length: 15 }, () => new Asteroid());

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 2, 7, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      asteroidsRef.current.forEach((asteroid) => {
        asteroid.update();
        asteroid.draw();
      });

      // Draw connecting lines
      ctx.strokeStyle = 'rgba(0, 242, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < asteroidsRef.current.length; i++) {
        for (let j = i + 1; j < asteroidsRef.current.length; j++) {
          const dx = asteroidsRef.current[i].x - asteroidsRef.current[j].x;
          const dy = asteroidsRef.current[i].y - asteroidsRef.current[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150) {
            ctx.globalAlpha = 1 - distance / 150;
            ctx.beginPath();
            ctx.moveTo(asteroidsRef.current[i].x, asteroidsRef.current[i].y);
            ctx.lineTo(asteroidsRef.current[j].x, asteroidsRef.current[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      setAsteroidCount(asteroidsRef.current.length);
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleCanvasClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      asteroidsRef.current = asteroidsRef.current.filter((asteroid) => {
        if (asteroid.isClicked(x, y)) {
          setScore((prev) => prev + Math.round(asteroid.size));
          // Create explosion effect
          return false;
        }
        return true;
      });

      // Add new asteroid
      if (asteroidsRef.current.length < 20) {
        asteroidsRef.current.push(new Asteroid());
      }
    };

    canvas.addEventListener('click', handleCanvasClick);

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      canvas.removeEventListener('click', handleCanvasClick);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationIdRef.current);
    };
  }, []);

  return (
    <>
      <Starfield />
      <main className="asteroid-main">
        <section className="asteroid-header">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="neon-text"
          >
            Asteroid Field
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="asteroid-subtitle"
          >
            Navigate through the cosmic field of asteroids - click to destroy them!
          </motion.p>
        </section>

        <section className="asteroid-canvas-section container">
          <div className="game-info">
            <motion.div
              className="info-box"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="info-label">Score</div>
              <div className="info-value">{score}</div>
            </motion.div>
            <motion.div
              className="info-box"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="info-label">Asteroids</div>
              <div className="info-value">{asteroidCount}</div>
            </motion.div>
          </div>

          <canvas ref={canvasRef} className="asteroid-canvas" />

          <div className="instructions">
            <p>🖱️ Click on asteroids to destroy them and earn points!</p>
            <p>⚡ Destroy more to keep them coming</p>
          </div>
        </section>

        <section className="asteroid-facts container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="section-title"
          >
            Asteroid Facts
          </motion.h2>

          <motion.div
            className="facts-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              {
                title: 'Asteroid Belt',
                desc: 'Located between Mars and Jupiter, contains millions of asteroids',
              },
              {
                title: 'Composition',
                desc: 'Made of rock, metal, and ice from the early solar system',
              },
              {
                title: 'Size Variation',
                desc: 'Range from dust-sized particles to over 1000km wide',
              },
              {
                title: 'Orbit Patterns',
                desc: 'Most asteroids follow predictable orbital paths around the Sun',
              },
              {
                title: 'Collision Risk',
                desc: 'Earth occasionally intersects asteroid orbits (rare but studied)',
              },
              {
                title: 'Mining Potential',
                desc: 'Future space missions may mine asteroids for resources',
              },
            ].map((fact, idx) => (
              <motion.div
                key={idx}
                className="fact-item"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
              >
                <h3>{fact.title}</h3>
                <p>{fact.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AsteroidFieldPage;
