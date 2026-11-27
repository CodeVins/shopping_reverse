'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CATEGORIES, TOP_NAV, SHOP } from '@/lib/data';
import { IconSearch, IconBag, IconHeart, IconUser, IconClose } from './Icons';
import { useUser, useCart } from '@/lib/store';

function Logo({ className = '' }) {
  return (
    <Link href="/" className={`logo ${className}`} aria-label={`${SHOP.ko} 홈`}>
      {SHOP.name}<span className="logo-dot">.</span>
    </Link>
  );
}

const KEYWORDS = ['울 코트', '머플러', '캐시미어', '홈카페', '캔들', '러닝화', '연말 선물', '패딩'];

function SearchLayer({ open, onClose }) {
  const [q, setQ] = useState('');
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="search-layer" role="dialog" aria-label="검색">
      <div className="search-inner">
        <form className="search-form" onSubmit={(e) => e.preventDefault()}>
          <IconSearch size={22} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="브랜드, 상품, 키워드를 찾아보세요" aria-label="검색어" />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기"><IconClose /></button>
        </form>
        <p className="search-label">지금 많이 찾는 검색어</p>
        <ul className="search-keywords">
          {KEYWORDS.map((k, i) => (
            <li key={k}><button type="button" onClick={() => setQ(k)}><b>{i + 1}</b>{k}</button></li>
          ))}
        </ul>
        {q && <p className="search-empty">‘{q}’ 검색 결과는 준비 중이에요.</p>}
      </div>
    </div>
  );
}

export default function Header({ mobile = 'home' }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useUser();
  const [cart] = useCart();
  const close = () => setSearchOpen(false);
  useEffect(() => {
    const open = () => setSearchOpen(true);
    window.addEventListener('og-open-search', open);
    return () => window.removeEventListener('og-open-search', open);
  }, []);

  return (
    <>
      {mobile === 'home' && (
        <div className="app-banner">
          <span className="app-badge">온</span>
          <span className="app-text">앱에서 첫 구매하면 <em>15%</em> 더 할인</span>
          <a className="app-btn" href="#">앱 열기</a>
        </div>
      )}

      {/* desktop header */}
      <header className="dh">
        <div className="dh-row1">
          <Logo />
          <nav aria-label="내 메뉴">
            <ul className="dh-util">
              <li><Link href="/my-page/"><IconUser size={16} />마이페이지</Link></li>
              <li><Link href="/my-page/heart/product/"><IconHeart size={16} />좋아요</Link></li>
              <li><Link href="/order/cart/"><IconBag size={16} />장바구니{cart.length > 0 && <span className="badge">{cart.length}</span>}</Link></li>
              <li>
                {user ? (
                  <button type="button" className="dh-login" onClick={() => setUser(null)}>로그아웃</button>
                ) : (
                  <Link href="/my-page/" className="dh-login">로그인 / 가입</Link>
                )}
              </li>
            </ul>
          </nav>
        </div>
        <nav className="dh-row2" aria-label="주요 메뉴">
          <ul className="dh-big">
            {TOP_NAV.map((n) => (
              <li key={n.label}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
          <button type="button" className="icon-btn dh-search" aria-label="검색" onClick={() => setSearchOpen(true)}>
            <IconSearch size={36} />
          </button>
        </nav>
        <ul className="dh-cats">
          {CATEGORIES.map((c) => (
            <li key={c}><Link href="/">{c}</Link></li>
          ))}
          <li className="dh-sep" aria-hidden="true" />
          <li className="dh-em"><Link href="/">기획전</Link></li>
          <li className="dh-em"><Link href="/">룩북</Link></li>
        </ul>
      </header>

      {/* phone / tablet header */}
      <header className={`mh mh-${mobile}`}>
        <Logo className="mh-logo" />
        {mobile === 'store' && (
          <button type="button" className="mh-pill" onClick={() => setSearchOpen(true)} aria-label="검색">
            <span>찾고 싶은 것을 입력하세요</span>
            <IconSearch size={22} />
          </button>
        )}
        {mobile !== 'plain' && (
          <div className="mh-icons">
            <Link href="/order/cart/" className="icon-btn" aria-label="장바구니"><IconBag /></Link>
            {mobile === 'home' && (
              <button type="button" className="icon-btn" aria-label="검색" onClick={() => setSearchOpen(true)}><IconSearch /></button>
            )}
          </div>
        )}
      </header>

      <SearchLayer open={searchOpen} onClose={close} />
    </>
  );
}
