import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TabBar from '@/components/TabBar';
import Art from '@/components/Art';
import { SPECIAL_ORDERS, SHOP } from '@/lib/data';

export const metadata = { title: `Special Order | ${SHOP.name}` };

export default function Page() {
  return (
    <>
      <Header mobile="store" />
      <main className="so">
        <h1 className="so-title">SPECIAL ORDER</h1>
        <h2 className="so-lead">{SHOP.ko}에서만 만날 수 있는 물건을<br className="m-br" /> 합리적인 가격으로 소개해요</h2>
        <ul className="so-grid">
          {SPECIAL_ORDERS.map((s) => (
            <li key={s.id} className="so-card">
              <a href="#">
                <Art pal={s.pal} shape={s.shape} className="so-art">
                  <div className="so-badge">
                    <span>{s.brand}</span>
                    <strong>{s.off}</strong>
                  </div>
                </Art>
                <h2>{s.title}</h2>
                <p>{s.desc}</p>
                <div className="so-bar" aria-hidden="true"><i style={{ width: `${Math.round(s.progress * 100)}%` }} /></div>
                <time>{s.period}</time>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
