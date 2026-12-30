import React, { useEffect, useRef } from "react";

const LiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;

    const getColor = (varName: string) => {
      const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
      if (!val) return "#5eead4";
      return `hsl(${val})`;
    };

    const primary = getColor("--primary");
    const secondary = getColor("--secondary");

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      seed: number;
      baseSpeed: number;
      color: string;
      isRed: boolean;
      isAccent: boolean;
      orbitAngle: number;
      orbitRadius: number;
      orbitSpeed: number;
      orbitStrength: number;
      orbitEngaged: boolean;
      orbitReleaseRemaining: number;
    };
    const particles: Particle[] = [];
    const PARTICLE_COUNT = Math.ceil(
      Math.max(20, Math.floor((width * height) / 65000)) * 1.5
    );
    const purple = "#a78bfa"; // Beautiful purple color
    const accent = getColor("--accent");
    const redParticleCount = Math.max(3, Math.floor(PARTICLE_COUNT * 0.16));
    const largeParticleCount = Math.round(PARTICLE_COUNT / 7);
    const largeParticleIndexes = new Set<number>();
    while (largeParticleIndexes.size < largeParticleCount) {
      largeParticleIndexes.add(Math.floor(Math.random() * PARTICLE_COUNT));
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const isRed = i < redParticleCount;
      const isLarge = largeParticleIndexes.has(i);
      const isAccent = !isRed && Math.random() < 0.18;
      const particleColor = isRed
        ? "#ff5a6e"
        : isAccent
          ? accent
          : Math.random() > 0.5
            ? primary
            : purple;
      
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        r: isLarge ? 3.4 + Math.random() * 1.2 : 1.3 + Math.random() * 1.1,
        seed: Math.random() * 1000,
        baseSpeed: 0.2 + Math.random() * 0.9,
        color: particleColor,
        isRed,
        isAccent,
        orbitAngle: 0,
        orbitRadius: 0,
        orbitSpeed: 0,
        orbitStrength: 0,
        orbitEngaged: false,
        orbitReleaseRemaining: 0,
      });
    }

    let blackHole: { x: number; y: number } | null = null;
    let recentClicks: { x: number; y: number; time: number }[] = [];
    const ORBIT_RELEASE_DURATION = 1.8;
    const ORBIT_RANGE = 280;
    const MIN_ORBIT_RADIUS = 70;

    const onClick = (e: MouseEvent) => {
      const target = e.target;
      const isInteractive =
        target instanceof Element &&
        target.closest(
          "a, button, input, textarea, select, [role='button'], .cert-card, .card, .bg-card, .glass"
        );
      const textRange = document.caretRangeFromPoint(e.clientX, e.clientY);
      const textNode = textRange?.startContainer;
      let clickedText = false;
      if (textNode instanceof Text && textNode.length > 0) {
        const offset = Math.min(textRange.startOffset, textNode.length - 1);
        const characterRange = document.createRange();
        characterRange.setStart(textNode, offset);
        characterRange.setEnd(textNode, offset + 1);
        const bounds = characterRange.getBoundingClientRect();
        clickedText =
          bounds.width > 0 &&
          bounds.height > 0 &&
          e.clientX >= bounds.left &&
          e.clientX <= bounds.right &&
          e.clientY >= bounds.top &&
          e.clientY <= bounds.bottom;
      }

      if (isInteractive || clickedText) {
        recentClicks = [];
        return;
      }

      const now = performance.now();
      const previousClick = recentClicks[recentClicks.length - 1];
      if (
        previousClick &&
        (now - previousClick.time > 750 ||
          Math.hypot(e.clientX - previousClick.x, e.clientY - previousClick.y) > 60)
      ) {
        recentClicks = [];
      }

      recentClicks.push({ x: e.clientX, y: e.clientY, time: now });
      if (recentClicks.length < 3) return;

      if (blackHole) {
        blackHole = null;
        for (const p of particles) {
          if (p.orbitStrength > 0.05) {
            const tangentialSpeed = Math.min(3, (p.orbitSpeed * p.orbitRadius) / 60);
            const orbitDirection = p.isAccent ? -1 : 1;
            p.vx =
              p.vx * (1 - p.orbitStrength) -
              orbitDirection * Math.sin(p.orbitAngle) * tangentialSpeed * p.orbitStrength;
            p.vy =
              p.vy * (1 - p.orbitStrength) +
              orbitDirection * Math.cos(p.orbitAngle) * tangentialSpeed * p.orbitStrength;
            p.orbitReleaseRemaining = ORBIT_RELEASE_DURATION;
          }
          p.orbitStrength = 0;
          p.orbitEngaged = false;
        }
      } else {
        blackHole = { x: e.clientX, y: e.clientY };
      }
      recentClicks = [];
    };

    let mouseX: number | null = null;
    let mouseY: number | null = null;

    const onMove = (e: MouseEvent) => {
      // if the pointer is over a 'card' element, ignore to avoid distracting interactions
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el && el.closest('.cert-card, .card, .bg-card, .glass')) {
        mouseX = null;
        mouseY = null;
        return;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onLeave = () => {
      mouseX = null;
      mouseY = null;
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("click", onClick);

    let lastTime = performance.now();
    let lastPulse = performance.now();
    const pulseInterval = 4000 + Math.random() * 6000;

    function step(now = performance.now()) {
      const dt = Math.min(40, now - lastTime) / 1000;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // subtle gradient background overlay (moving slightly)
      const g = ctx.createLinearGradient(0, 0, width, height);
      const shift = Math.sin(now / 5000) * 0.05;
      g.addColorStop(0, `rgba(10,14,25,${0.18 + shift})`);
      g.addColorStop(1, `rgba(30,18,45,${0.08 + shift / 2})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // subtle rotation of particles field center
      const time = now / 1000;

      // particle movement
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // add Perlin-like wobble using sin/cos of time and seed
        const wobbleX = Math.sin(time * (0.6 + (p.seed % 3) * 0.1) + p.seed) * 0.6;
        const wobbleY = Math.cos(time * (0.5 + (p.seed % 2) * 0.12) + p.seed) * 0.6;

        // gently vary velocities for more life
        p.vx += (wobbleX * 0.15 + (Math.random() - 0.5) * 0.04) * dt * 12;
        p.vy += (wobbleY * 0.15 + (Math.random() - 0.5) * 0.04) * dt * 12;

        // attraction/repel to mouse for reactive motion
        if (mouseX !== null && mouseY !== null) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
          if (dist < 260) {
            const force = (1 - dist / 260) * 0.8;
            p.vx += (dx / dist) * force * 0.4;
            p.vy += (dy / dist) * force * 0.4;
          }
        }

        if (blackHole && !p.isRed) {
          const dx = p.x - blackHole.x;
          const dy = p.y - blackHole.y;
          const dist = Math.hypot(dx, dy) + 0.001;
          if (dist < ORBIT_RANGE) {
            const gravity = (1 - dist / ORBIT_RANGE) * 2.8;
            p.vx -= (dx / dist) * gravity * dt * 12;
            p.vy -= (dy / dist) * gravity * dt * 12;
          }
        }

        // velocity damping
        const releaseProgress = p.orbitReleaseRemaining / ORBIT_RELEASE_DURATION;
        const damping = 0.985 - releaseProgress * 0.01;
        p.vx *= damping;
        p.vy *= damping;

        // move
        p.x += p.vx;
        p.y += p.vy;

        // wrap edges
        if (p.x < -60) p.x = width + 60;
        if (p.x > width + 60) p.x = -60;
        if (p.y < -60) p.y = height + 60;
        if (p.y > height + 60) p.y = -60;

        if (blackHole && !p.isRed) {
          let dx = p.x - blackHole.x;
          let dy = p.y - blackHole.y;
          let dist = Math.hypot(dx, dy);
          if (dist < MIN_ORBIT_RADIUS) {
            const angle = dist > 0 ? Math.atan2(dy, dx) : p.orbitAngle;
            p.x = blackHole.x + Math.cos(angle) * MIN_ORBIT_RADIUS;
            p.y = blackHole.y + Math.sin(angle) * MIN_ORBIT_RADIUS;
            dx = p.x - blackHole.x;
            dy = p.y - blackHole.y;
            dist = MIN_ORBIT_RADIUS;
          }

          const proximity = Math.max(
            0,
            Math.min(1, (ORBIT_RANGE - dist) / (ORBIT_RANGE - MIN_ORBIT_RADIUS))
          );
          const targetStrength = proximity * proximity * (3 - 2 * proximity);
          if (!p.orbitEngaged && targetStrength > 0) {
            p.orbitAngle = Math.atan2(dy, dx);
            p.orbitRadius = MIN_ORBIT_RADIUS + 20 + Math.random() * 80;
            const sizeRatio = Math.max(0, Math.min(1, (p.r - 1.4) / 3.8));
            p.orbitSpeed =
              (0.78 - sizeRatio * 0.28 + Math.random() * 0.04) *
              (p.isAccent ? 0.7 : 1);
            p.orbitEngaged = true;
            p.orbitReleaseRemaining = 0;
          }

          if (p.orbitEngaged) {
            p.orbitStrength +=
              (targetStrength - p.orbitStrength) * Math.min(1, dt * 4);
            p.orbitAngle += (p.isAccent ? -1 : 1) * p.orbitSpeed * dt;
            const orbitX = blackHole.x + Math.cos(p.orbitAngle) * p.orbitRadius;
            const orbitY = blackHole.y + Math.sin(p.orbitAngle) * p.orbitRadius;
            p.x += (orbitX - p.x) * p.orbitStrength;
            p.y += (orbitY - p.y) * p.orbitStrength;

            dx = p.x - blackHole.x;
            dy = p.y - blackHole.y;
            dist = Math.hypot(dx, dy);
            if (dist < MIN_ORBIT_RADIUS) {
              const angle = dist > 0 ? Math.atan2(dy, dx) : p.orbitAngle;
              p.x = blackHole.x + Math.cos(angle) * MIN_ORBIT_RADIUS;
              p.y = blackHole.y + Math.sin(angle) * MIN_ORBIT_RADIUS;
            }

            if (targetStrength === 0 && p.orbitStrength < 0.005) {
              p.orbitStrength = 0;
              p.orbitEngaged = false;
            }
          }
        }
        p.orbitReleaseRemaining = Math.max(0, p.orbitReleaseRemaining - dt);

        // draw particle with glow
        ctx.beginPath();
        ctx.shadowBlur = p.isAccent ? 6 : 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        const twinkle = p.isAccent ? 0.78 + (Math.sin(time * 1.2 + p.seed) + 1) * 0.08 : 0.95;
        ctx.globalAlpha = twinkle;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // lines with longer reach and dynamic alpha
      const maxDist = 220;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const orbitingPair = a.orbitStrength > 0.05 || b.orbitStrength > 0.05;
          const connectionDistance = orbitingPair ? 280 : maxDist;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDistance) {
            ctx.beginPath();
            const hasAccent = a.isAccent || b.isAccent;
            ctx.strokeStyle = hasAccent ? accent : a.color === b.color ? a.color : secondary;
            const alpha = hasAccent
              ? 0.02 + (1 - dist / connectionDistance) * 0.12
              : 0.03 + (1 - dist / connectionDistance) * 0.22;
            const orbitBoost = orbitingPair ? 1.4 : 1;
            ctx.globalAlpha =
              alpha * orbitBoost * (0.6 + 0.4 * Math.sin(time + (a.seed + b.seed) % 7));
            ctx.lineWidth = 1.2;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (blackHole) {
        ctx.globalAlpha = 1;
        const horizonRadius = 13.8;
        const eventHorizon = ctx.createRadialGradient(
          blackHole.x,
          blackHole.y,
          horizonRadius * 0.09,
          blackHole.x,
          blackHole.y,
          horizonRadius
        );
        eventHorizon.addColorStop(0, "#000000");
        eventHorizon.addColorStop(0.78, "#020207");
        eventHorizon.addColorStop(1, "rgba(4, 5, 12, 0.9)");
        ctx.beginPath();
        ctx.fillStyle = eventHorizon;
        ctx.shadowColor = "rgba(255, 220, 170, 0.75)";
        ctx.shadowBlur = 8;
        ctx.arc(blackHole.x, blackHole.y, horizonRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.save();
        ctx.translate(blackHole.x, blackHole.y);
        ctx.rotate(-0.12);
        ctx.scale(1, 0.36);
        ctx.beginPath();
        ctx.arc(0, 0, 34, 0, Math.PI * 2);
        ctx.strokeStyle = "#fffdf7";
        ctx.lineWidth = 3;
        ctx.shadowColor = "#fff8e9";
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 42, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 202, 112, 0.9)";
        ctx.lineWidth = 1.5;
        ctx.shadowColor = "#ffd27a";
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();

        for (const p of particles) {
          if (p.orbitStrength <= 0.05) continue;

          ctx.beginPath();
          ctx.shadowBlur = 12;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(
            0.9,
            p.isAccent ? 0.78 + (Math.sin(time * 1.2 + p.seed) + 1) * 0.08 : 0.95
          );
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }

      // occasional pulse/burst to keep motion varied
      if (now - lastPulse > pulseInterval) {
        lastPulse = now;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.vx += (Math.random() - 0.5) * 6 * (0.4 + Math.random() * 0.8);
          p.vy += (Math.random() - 0.5) * 6 * (0.4 + Math.random() * 0.8);
        }
      }

      // restore alpha
      ctx.globalAlpha = 1;

      rafRef.current = requestAnimationFrame(step);
    }

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-10"
      style={{ opacity: 0.85, mixBlendMode: 'screen' }}
    />
  );
};

export default LiveBackground;
