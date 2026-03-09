import React, { useEffect, useRef } from 'react';
import './Starfield.css';

// Advanced starfield with parallax, twinkling, and shooting stars
const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.max(1, window.devicePixelRatio || 1);

    // Stars and shooting stars containers
    const stars = [];
    const shootingStars = [];

    const LAYERS = [
      { count: 160, depth: 0.5, size: [0.6, 1.2], speed: 0.02 }, // far, slow, small
      { count: 120, depth: 1.0, size: [0.8, 1.8], speed: 0.05 }, // mid
      { count: 80, depth: 1.8, size: [1.0, 2.2], speed: 0.08 },  // near, fast, bright
    ];

    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset before scaling
      ctx.scale(dpr, dpr);
    }

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    function initStars() {
      stars.length = 0;
      LAYERS.forEach(layer => {
        for (let i = 0; i < layer.count; i++) {
          stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: rand(layer.size[0], layer.size[1]),
            depth: layer.depth,
            speed: layer.speed * (0.8 + Math.random() * 0.4),
            twinkle: Math.random() * Math.PI * 2,
            twinkleSpeed: rand(0.002, 0.01),
          });
        }
      });
    }

    function spawnShootingStar() {
      // Low probability per frame to spawn a shooting star
      const probability = 0.005; // ~0.5% chance per frame
      if (Math.random() > probability) return;

      // Spawn from random edge (top-left quadrant) heading down-right
      const fromTop = Math.random() < 0.6;
      const startX = fromTop ? rand(-width * 0.2, width * 0.8) : rand(-width * 0.2, -20);
      const startY = fromTop ? rand(-20, height * 0.2) : rand(0, height * 0.6);

      const speed = rand(8, 14);
      const angle = rand(Math.PI * 0.1, Math.PI * 0.35); // down-right angle
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;

      shootingStars.push({
        x: startX,
        y: startY,
        vx,
        vy,
        life: 0,
        maxLife: rand(30, 80),
        length: rand(80, 160),
        brightness: rand(0.7, 1),
      });
    }

    function drawShootingStars() {
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        // Trail
        const nx = -s.vx / Math.hypot(s.vx, s.vy);
        const ny = -s.vy / Math.hypot(s.vx, s.vy);
        const tx = s.x + nx * s.length;
        const ty = s.y + ny * s.length;

        const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * s.brightness})`);
        grad.addColorStop(1, 'rgba(0, 242, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        // Glow head
        ctx.fillStyle = `rgba(255,255,255,${0.8 * s.brightness})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2);
        ctx.fill();

        // Remove when out of bounds or finished life
        if (
          s.life > s.maxLife ||
          s.x > width + 200 || s.y > height + 200 || s.x < -200 || s.y < -200
        ) {
          shootingStars.splice(i, 1);
        }
      }
    }

    function drawStars() {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Twinkling opacity
        const opacity = 0.5 + 0.5 * Math.sin(s.twinkle);
        s.twinkle += s.twinkleSpeed;

        // Parallax render offset based on mouse
        const px = s.x + mouse.x * s.depth * 10;
        const py = s.y + mouse.y * s.depth * 10;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        // Drift motion
        s.x += s.speed * (0.5 + s.depth * 0.5);

        // Wrap horizontally
        if (s.x > width + 5) s.x = -5;
        if (s.y > height + 5) s.y = -5;
        if (s.x < -5) s.x = width + 5;
        if (s.y < -5) s.y = height + 5;
      }
    }

    function drawBackgroundGlow() {
      // Subtle radial glow behind content for depth
      const gradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        0,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.8
      );
      gradient.addColorStop(0, 'rgba(0, 242, 255, 0.06)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }

    function clear() {
      // Clear with slight alpha to allow very subtle persistence
      ctx.clearRect(0, 0, width, height);
    }

    let raf;
    function loop() {
      clear();
      drawBackgroundGlow();
      drawStars();
      spawnShootingStar();
      drawShootingStars();
      raf = requestAnimationFrame(loop);
    }

    function onMouseMove(e) {
      const nx = (e.clientX / width - 0.5) * 2; // -1..1
      const ny = (e.clientY / height - 0.5) * 2; // -1..1
      targetMouse.x = nx;
      targetMouse.y = ny;
    }

    function onTickMouse() {
      // Smooth follow
      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;
    }

    resize();
    initStars();

    let mouseInterval = setInterval(onTickMouse, 16);
    loop();

    window.addEventListener('resize', () => {
      resize();
      initStars();
    });
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      clearInterval(mouseInterval);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
};

export default Starfield;
