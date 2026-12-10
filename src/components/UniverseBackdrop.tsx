import { useEffect, useState } from 'react';

const particles = [
  { left: '8%', top: '18%', size: 2, delay: '0s' },
  { left: '16%', top: '72%', size: 3, delay: '1.8s' },
  { left: '27%', top: '11%', size: 1, delay: '2.6s' },
  { left: '39%', top: '28%', size: 2, delay: '0.7s' },
  { left: '48%', top: '76%', size: 1, delay: '3s' },
  { left: '55%', top: '13%', size: 3, delay: '1.2s' },
  { left: '63%', top: '42%', size: 2, delay: '2.1s' },
  { left: '72%', top: '19%', size: 1, delay: '0.4s' },
  { left: '79%', top: '68%', size: 3, delay: '2.8s' },
  { left: '88%', top: '35%', size: 2, delay: '1.4s' },
  { left: '94%', top: '82%', size: 1, delay: '3.4s' },
  { left: '4%', top: '92%', size: 1, delay: '2.3s' },
];

export default function UniverseBackdrop() {
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setParallax(Math.min(window.scrollY * 0.035, 28)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="universe-backdrop" aria-hidden="true">
      <div className="cosmic-parallax" style={{ transform: `translate3d(0, ${parallax}px, 0)` }}>
        <div className="cosmic-orb cosmic-orb-one" />
        <div className="cosmic-orb cosmic-orb-two" />
        <div className="cosmic-orb cosmic-orb-three" />
        <div className="cosmic-ring cosmic-ring-one" />
        <div className="cosmic-ring cosmic-ring-two" />
      </div>
      <div className="cosmic-haze" />
      <div className="cosmic-grid" />
      {particles.map((particle, index) => (
        <span
          key={index}
          className="cosmic-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
