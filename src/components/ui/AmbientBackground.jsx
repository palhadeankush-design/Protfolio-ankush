import { useEffect, useRef } from 'react';

export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const pointer = { x: width / 2, y: height / 2, active: false };

    const particleCount = Math.min(54, Math.max(24, Math.floor((width * height) / 28000)));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      radius: Math.random() * 1.6 + 0.7,
      hue: Math.random() > 0.45 ? '244, 63, 94' : '239, 68, 68',
      alpha: Math.random() * 0.48 + 0.16,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          // Gentle pointer repulsion/parallax for tactile Antigravity feel
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < 140) {
              const force = ((140 - dist) / 140) * 0.04;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Clamp velocity so motion remains calm and fluid
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 0.65) {
            p.vx = (p.vx / speed) * 0.65;
            p.vy = (p.vy / speed) * 0.65;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(244, 63, 94, ${0.09 * (1 - dist / 135)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070508]">
      {/* Subtle architectural grid */}
      <div className="bg-grid-subtle absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Crimson / Scarlet radial gradient orbs */}
      <div className="animate-float-slow absolute -top-44 left-[-10%] h-[540px] w-[540px] rounded-full bg-rose-600/18 blur-[150px]" />
      <div
        className="animate-float-slow absolute top-[18%] right-[-8%] h-[480px] w-[480px] rounded-full bg-red-600/14 blur-[145px]"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="animate-float-slow absolute bottom-[-12%] left-[25%] h-[440px] w-[440px] rounded-full bg-orange-600/10 blur-[150px]"
        style={{ animationDelay: '4s' }}
      />

      {/* Constellation particle field */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-85" />
    </div>
  );
}
