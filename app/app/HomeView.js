'use client';
import { useEffect, useRef, useState } from 'react';
import Art from '@/components/Art';
import { Module } from '@/components/Product';
import { HEROES, MODULES, BRAND_CARDS } from '@/lib/data';

function HeroCard({ h, className = '' }) {
  return (
    <a href="#" className={`hero ${className}`}>
      <Art pal={h.pal} shape={h.shape} className="hero-art">
        <div className="hero-copy">
          <strong>{h.title}</strong>
          <span>{h.sub}</span>
        </div>
      </Art>
    </a>
  );
}

function Carousel() {
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.firstElementChild ? el.firstElementChild.offsetWidth + 8 : 1;
      setIdx(Math.round(el.scrollLeft / w));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    const t = setInterval(() => {
      const w = el.firstElementChild ? el.firstElementChild.offsetWidth + 8 : 0;
      const next = (Math.round(el.scrollLeft / (w || 1)) + 1) % HEROES.length;
      el.scrollTo({ left: next * w, behavior: 'smooth' });
    }, 4500);
    return () => {
      el.removeEventListener('scroll', onScroll);
      clearInterval(t);
    };
  }, []);
  return (
    <div className="carousel">
      <div className="carousel-track" ref={ref}>
        {HEROES.map((h) => <HeroCard key={h.title} h={h} className="hero-slide" />)}
      </div>
      <div className="carousel-bar" aria-hidden="true">
        <span>{String(idx + 1).padStart(2, '0')}</span>
        <i><b style={{ width: `${((idx + 1) / HEROES.length) * 100}%` }} /></i>
        <span>{String(HEROES.length).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

export default function HomeView() {
  const [count, setCount] = useState(18);
  const mid = MODULES.slice(0, 8).filter((_, i) => i % 2 === 0);
  const right = MODULES.slice(0, 8).filter((_, i) => i % 2 === 1);
  return (
    <main className="home">
      <Carousel />

      <div className="home-grid">
        <ul className="col-l">
          <li><HeroCard h={HEROES[0]} className="hero-l" /></li>
          {BRAND_CARDS.map((b) => (
            <li key={b.id}>
              <a href="#" className="bcard">
                <Art pal={b.pal} shape={b.shape} className="bcard-art">
                  <div className="bcard-copy">
                    <strong>{b.en}</strong>
                    <span>{b.ko}</span>
                  </div>
                </Art>
              </a>
            </li>
          ))}
        </ul>
        <section className="home-right">
          <HeroCard h={HEROES[1]} className="hero-m" />
          <HeroCard h={HEROES[2]} className="hero-r" />
          <div className="col-m">{mid.map((m) => <Module key={m.id} m={m} />)}</div>
          <div className="col-r">{right.map((m) => <Module key={m.id} m={m} />)}</div>
        </section>
      </div>

      <div className="home-mlist">
        {MODULES.slice(0, count).map((m) => <Module key={m.id} m={m} />)}
        {count < MODULES.length && (
          <div className="more-wrap">
            <button type="button" className="more-btn" onClick={() => setCount(MODULES.length)}>
              더 보기 <span aria-hidden="true">↓</span>
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
