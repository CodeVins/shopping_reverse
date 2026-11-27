import { PALETTES } from '@/lib/data';

// Drawn placeholder picture: soft gradient with one simple shape.
export default function Art({ pal = 0, shape = 'circle', className = '', children, style }) {
  const [a, b, c] = PALETTES[pal % PALETTES.length];
  let bg;
  switch (shape) {
    case 'arch':
      bg = `radial-gradient(ellipse 34% 46% at 50% 100%, ${c} 0 98%, transparent 100%), linear-gradient(165deg, ${a}, ${b})`;
      break;
    case 'sun':
      bg = `radial-gradient(circle at 70% 28%, ${c} 0 15%, transparent 15.5%), linear-gradient(180deg, ${a} 0 62%, ${b} 62%)`;
      break;
    case 'stripe':
      bg = `repeating-linear-gradient(90deg, transparent 0 22px, rgba(255,255,255,.14) 22px 24px), radial-gradient(circle at 40% 60%, ${c} 0 20%, transparent 20.5%), linear-gradient(200deg, ${a}, ${b})`;
      break;
    default:
      bg = `radial-gradient(circle at 50% 46%, ${c} 0 22%, transparent 22.5%), linear-gradient(150deg, ${a}, ${b})`;
  }
  return (
    <div className={`art ${className}`} style={{ background: bg, ...style }} role="img" aria-label="sample picture">
      {children}
    </div>
  );
}
