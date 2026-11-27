'use client';
import Art from './Art';
import { IconHeart } from './Icons';
import { useHearts } from '@/lib/store';
import { won, salePrice, likeLabel } from '@/lib/data';

export function HeartButton({ id, likes }) {
  const [hearts, setHearts] = useHearts();
  const on = hearts.includes(id);
  return (
    <button
      type="button"
      className={`heart ${on ? 'on' : ''}`}
      aria-pressed={on}
      aria-label={on ? '좋아요 취소' : '좋아요'}
      onClick={() => setHearts((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]))}
    >
      <IconHeart size={22} filled={on} />
      {likes != null && <span>{likeLabel(likes + (on ? 1 : 0))}</span>}
    </button>
  );
}

export function ProductRow({ p }) {
  return (
    <li className="prow">
      <a href="#" className="prow-thumb">
        <Art pal={p.pal} shape="circle" />
        {p.tags.includes('단독') && <span className="prow-flag">단독</span>}
      </a>
      <div className="prow-info">
        <p className="prow-brand">{p.brand}</p>
        <p className="prow-name">{p.name}</p>
        <p className="prow-price">
          {p.sale > 0 && <em>{p.sale}%</em>}
          <b>{won(salePrice(p))}</b>
        </p>
        <ul className="prow-tags">
          {p.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <HeartButton id={p.id} likes={p.likes} />
    </li>
  );
}

export function Module({ m }) {
  return (
    <section className="mod">
      <a href="#" className="mod-img"><Art pal={m.pal} shape={['arch', 'circle', 'sun', 'stripe'][Number(m.id.slice(1)) % 4]} /></a>
      <h3 className="mod-title">{m.title}</h3>
      <p className="mod-desc">{m.desc}</p>
      <ul className="mod-list">
        {m.products.map((p) => <ProductRow key={p.id} p={p} />)}
      </ul>
    </section>
  );
}
