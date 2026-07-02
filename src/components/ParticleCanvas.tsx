import React, { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  intensity?: 'low' | 'medium' | 'high' | 'celebration';
  enableTrail?: boolean;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  maxOpacity: number;
  type: 'star' | 'heart' | 'petal' | 'sparkle';
  color: string;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  intensity = 'medium',
  enableTrail = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles: Particle[] = [];
    let particleCount = 45;
    if (intensity === 'low') particleCount = 25;
    if (intensity === 'high') particleCount = 75;
    if (intensity === 'celebration') particleCount = 140;

    const colors = [
      '#F43F5E', // Rose 500
      '#FB7185', // Rose 400
      '#FDA4AF', // Rose 300
      '#FFF0F5', // Lavender blush
      '#D4AF37', // Gold
      '#F5D77F', // Light Gold
    ];

    const createParticle = (typeOverride?: 'star' | 'heart' | 'petal' | 'sparkle', customX?: number, customY?: number): Particle => {
      const types: ('star' | 'heart' | 'petal' | 'sparkle')[] = ['star', 'heart', 'petal', 'sparkle'];
      const type = typeOverride || types[Math.floor(Math.random() * types.length)];
      
      return {
        x: customX !== undefined ? customX : Math.random() * width,
        y: customY !== undefined ? customY : Math.random() * height,
        size: type === 'heart' ? Math.random() * 12 + 8 : type === 'petal' ? Math.random() * 10 + 6 : Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * (type === 'petal' ? 1.2 : 0.8),
        speedY: type === 'petal' ? Math.random() * 1.5 + 0.5 : type === 'heart' ? -Math.random() * 1.2 - 0.3 : (Math.random() - 0.5) * 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        opacity: Math.random() * 0.5 + 0.3,
        maxOpacity: Math.random() * 0.7 + 0.3,
        type,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    // Interactive mouse trail
    const handleMouseMove = (e: MouseEvent) => {
      if (!enableTrail) return;
      if (Math.random() < 0.3) {
        particles.push(createParticle('sparkle', e.clientX, e.clientY));
        if (particles.length > particleCount + 40) {
          particles.shift();
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!enableTrail || !e.touches[0]) return;
      if (Math.random() < 0.4) {
        particles.push(createParticle('sparkle', e.touches[0].clientX, e.touches[0].clientY));
        if (particles.length > particleCount + 40) {
          particles.shift();
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    const drawHeart = (x: number, y: number, size: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      // top left curve
      ctx.bezierCurveTo(
        -size / 2, -topCurveHeight,
        -size, size / 3,
        0, size
      );
      // top right curve
      ctx.bezierCurveTo(
        size, size / 3,
        size / 2, -topCurveHeight,
        0, topCurveHeight
      );
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (x: number, y: number, size: number, rotation: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.ellipse(0, 0, size * 0.5, size * 1.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (x: number, y: number, size: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(Math.cos(((18 + i * 72) * Math.PI) / 180) * size, -Math.sin(((18 + i * 72) * Math.PI) / 180) * size);
        ctx.lineTo(Math.cos(((54 + i * 72) * Math.PI) / 180) * (size / 2), -Math.sin(((54 + i * 72) * Math.PI) / 180) * (size / 2));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (x: number, y: number, size: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        // Reset positions if out of bounds
        if (p.type === 'petal' && p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.type === 'heart' && p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        } else if (p.x < -20 || p.x > width + 20) {
          p.x = Math.random() * width;
        }

        if (p.type === 'star') {
          drawStar(p.x, p.y, p.size, p.color, p.opacity);
        } else if (p.type === 'heart') {
          drawHeart(p.x, p.y, p.size, p.color, p.opacity);
        } else if (p.type === 'petal') {
          drawPetal(p.x, p.y, p.size, p.rotation, p.color, p.opacity);
        } else {
          drawSparkle(p.x, p.y, p.size, p.color, p.opacity);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity, enableTrail]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-80"
    />
  );
};
