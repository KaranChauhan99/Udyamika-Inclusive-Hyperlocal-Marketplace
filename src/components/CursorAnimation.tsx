import React, {useEffect, useRef} from 'react';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  warm: boolean;
}

interface ClickPulse {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Lightweight, accessible cursor-movement trail & trailing ring animation.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export const CursorAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastEmitX = -100;
    let lastEmitY = -100;
    let ringScale = 1;
    let targetScale = 1;
    let visible = false;
    let isHoveringInteractive = false;

    const particles: TrailParticle[] = [];
    const pulses: ClickPulse[] = [];

    const isInteractiveTarget = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest('button, a, input, select, textarea, label, [role="button"], [tabindex]'),
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const x = e.clientX;
      const y = e.clientY;

      if (!visible) {
        ringX = x;
        ringY = y;
        lastEmitX = x;
        lastEmitY = y;
        visible = true;
      }

      targetX = x;
      targetY = y;
      isHoveringInteractive = isInteractiveTarget(e.target);
      targetScale = isHoveringInteractive ? 1.45 : 1;

      const dx = x - lastEmitX;
      const dy = y - lastEmitY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 7) {
        const count = Math.min(3, Math.floor(dist / 10) + 1);
        for (let i = 0; i < count; i += 1) {
          const jitterAngle = Math.random() * Math.PI * 2;
          const speed = 0.25 + Math.random() * 0.65;
          particles.push({
            x: x - dx * (i / count) * 0.5 + (Math.random() - 0.5) * 4,
            y: y - dy * (i / count) * 0.5 + (Math.random() - 0.5) * 4,
            vx: Math.cos(jitterAngle) * speed - dx * 0.015,
            vy: Math.sin(jitterAngle) * speed - dy * 0.015 - 0.15,
            radius: 2.1 + Math.random() * 2.4,
            life: 0,
            maxLife: 24 + Math.random() * 14,
            warm: Math.random() < 0.35,
          });
        }
        if (particles.length > 72) {
          particles.splice(0, particles.length - 72);
        }
        lastEmitX = x;
        lastEmitY = y;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pulses.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        alpha: 0.45,
      });
      targetScale = 0.82;
    };

    const onPointerUp = () => {
      targetScale = isHoveringInteractive ? 1.45 : 1;
    };

    const onPointerLeave = () => {
      visible = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, {passive: true});
    window.addEventListener('pointerdown', onPointerDown, {passive: true});
    window.addEventListener('pointerup', onPointerUp, {passive: true});
    document.addEventListener('mouseleave', onPointerLeave);

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const isHighContrast = document.documentElement.classList.contains('high-contrast');
      const isDark = document.documentElement.classList.contains('dark') && !isHighContrast;
      const primaryRgb = isHighContrast ? '0, 51, 102' : isDark ? '52, 211, 153' : '15, 81, 50';
      const warmRgb = isHighContrast ? '124, 45, 18' : isDark ? '245, 158, 11' : '180, 95, 20';

      // Smoothly interpolate trailing ring & scale
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      ringScale += (targetScale - ringScale) * 0.18;

      // Update & draw trailing particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * 0.52;
        const r = p.radius * (1 - progress * 0.45);
        const rgb = p.warm ? warmRgb : primaryRgb;

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Update & draw click ripple pulses
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const pulse = pulses[i];
        pulse.radius += 2.2;
        pulse.alpha *= 0.9;
        if (pulse.alpha < 0.02) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${pulse.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Draw soft radial glow & trailing cursor ring
      if (visible) {
        const glowRadius = 26 * ringScale;
        const grad = ctx.createRadialGradient(ringX, ringY, 0, ringX, ringY, glowRadius);
        grad.addColorStop(0, `rgba(${primaryRgb}, 0.12)`);
        grad.addColorStop(1, `rgba(${primaryRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ringX, ringY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        const ringRadius = 12 * ringScale;
        ctx.beginPath();
        ctx.arc(ringX, ringY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${isHoveringInteractive ? 0.55 : 0.35})`;
        ctx.lineWidth = isHoveringInteractive ? 2 : 1.5;
        ctx.stroke();

        // Crisp center dot near real pointer
        ctx.beginPath();
        ctx.arc(targetX, targetY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${warmRgb}, 0.7)`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
};
