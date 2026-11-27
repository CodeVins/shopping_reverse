'use client';
import { useState } from 'react';
import Link from 'next/link';
import Art from './Art';
import { useUser, useHearts, useCart } from '@/lib/store';
import { ALL_PRODUCTS, SHOP, won, salePrice } from '@/lib/data';
import { HeartButton } from './Product';
import { IconClose } from './Icons';

function EmailLogin({ onClose, onDone }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('이메일 주소를 확인해 주세요.');
    if (pw.length < 4) return setErr('비밀번호를 4자 이상 입력해 주세요.');
    onDone({ email });
  };
  return (
    <div className="modal-bg" role="dialog" aria-label="이메일 로그인" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <div className="modal-head">
          <h2>이메일로 로그인</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기"><IconClose /></button>
        </div>
        <label>이메일<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></label>
        <label>비밀번호<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="비밀번호" /></label>
        {err && <p className="modal-err">{err}</p>}
        <button type="submit" className="btn btn-main">로그인</button>
        <p className="modal-note">샘플 사이트라 실제 계정은 만들어지지 않아요.</p>
      </form>
    </div>
  );
}

export function LoginView() {
  const [, setUser] = useUser();
  const [modal, setModal] = useState(false);
  const quick = (via) => setUser({ email: `${via}@example.com`, via });
  return (
    <div className="login">
      <a href="#" className="ticket">
        <strong>첫 가입하면 15% 쿠폰과 웰컴 혜택을 바로 드려요</strong>
        <span>혜택 자세히 보기 ›</span>
      </a>

      <div className="login-brand">
        <div className="login-logos"><b>{SHOP.name}</b><i /> <span>home</span><i /> <span>table</span></div>
        <p className="login-sub">{SHOP.ko}의 모든 서비스를 하나의 계정으로 이용하세요</p>
      </div>

      <div className="login-btns">
        <button type="button" className="btn btn-main" onClick={() => setModal(true)}>{SHOP.ko} 통합 계정으로 시작하기</button>
        <button type="button" className="btn btn-kakao" onClick={() => quick('kakao')}><span aria-hidden="true">●</span> 카카오로 계속하기</button>
        <button type="button" className="btn btn-line" onClick={() => quick('apple')}>Apple로 계속하기</button>
      </div>
      <p className="login-find"><a href="#">아이디 찾기</a><i /><a href="#">비밀번호 찾기</a></p>

      <p className="login-old">기존 회원은 아래 방법으로도 로그인할 수 있어요.</p>
      <div className="login-small">
        <button type="button" onClick={() => quick('facebook')}>페이스북 로그인</button>
        <button type="button" onClick={() => quick('naver')}>네이버 로그인</button>
        <button type="button" onClick={() => setModal(true)}>이메일 로그인</button>
      </div>
      {modal && <EmailLogin onClose={() => setModal(false)} onDone={(u) => { setUser(u); setModal(false); }} />}
    </div>
  );
}

function SignedIn({ children }) {
  const [user] = useUser();
  if (!user) return <LoginView />;
  return children(user);
}

export function MyPageView() {
  const [hearts] = useHearts();
  const [cart] = useCart();
  const [, setUser] = useUser();
  return (
    <SignedIn>
      {(user) => (
        <div className="acct">
          <div className="acct-head">
            <h1>{user.email.split('@')[0]}님, 반가워요</h1>
            <button type="button" className="btn-text" onClick={() => setUser(null)}>로그아웃</button>
          </div>
          <ul className="acct-stats">
            <li><Link href="/my-page/heart/product/"><b>{hearts.length}</b>좋아요</Link></li>
            <li><Link href="/order/cart/"><b>{cart.length}</b>장바구니</Link></li>
            <li><a href="#"><b>0</b>쿠폰</a></li>
            <li><a href="#"><b>2,000</b>적립금</a></li>
          </ul>
          <ul className="acct-menu">
            {['주문 배송 조회', '취소/교환/반품 내역', '상품 리뷰', '회원정보 수정', '고객센터'].map((m) => (
              <li key={m}><a href="#">{m}<span aria-hidden="true">›</span></a></li>
            ))}
          </ul>
        </div>
      )}
    </SignedIn>
  );
}

export function HeartView() {
  const [hearts] = useHearts();
  const [cart, setCart] = useCart();
  const items = ALL_PRODUCTS.filter((p) => hearts.includes(p.id));
  return (
    <SignedIn>
      {() => (
        <div className="acct">
          <div className="acct-head"><h1>좋아요한 상품 <small>{items.length}</small></h1></div>
          {items.length === 0 ? (
            <p className="empty">아직 좋아요한 상품이 없어요. 마음에 드는 상품의 하트를 눌러보세요.<br /><Link href="/" className="btn btn-line">둘러보러 가기</Link></p>
          ) : (
            <ul className="grid-items">
              {items.map((p) => (
                <li key={p.id} className="gi">
                  <Art pal={p.pal} shape="circle" className="gi-art" />
                  <p className="prow-brand">{p.brand}</p>
                  <p className="prow-name">{p.name}</p>
                  <p className="prow-price">{p.sale > 0 && <em>{p.sale}%</em>}<b>{won(salePrice(p))}</b></p>
                  <div className="gi-actions">
                    <button type="button" className="btn btn-line btn-sm" disabled={cart.includes(p.id)} onClick={() => setCart((c) => [...c, p.id])}>
                      {cart.includes(p.id) ? '담았어요' : '장바구니 담기'}
                    </button>
                    <HeartButton id={p.id} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </SignedIn>
  );
}

export function CartView() {
  const [cart, setCart] = useCart();
  const items = ALL_PRODUCTS.filter((p) => cart.includes(p.id));
  const total = items.reduce((s, p) => s + salePrice(p), 0);
  const ship = total === 0 || total >= 30000 ? 0 : 3000;
  return (
    <SignedIn>
      {() => (
        <div className="acct">
          <div className="acct-head"><h1>장바구니 <small>{items.length}</small></h1></div>
          {items.length === 0 ? (
            <p className="empty">장바구니가 비어 있어요. 좋아요한 상품에서 담을 수 있어요.<br /><Link href="/my-page/heart/product/" className="btn btn-line">좋아요 보러 가기</Link></p>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((p) => (
                  <li key={p.id}>
                    <Art pal={p.pal} shape="circle" className="cart-art" />
                    <div className="cart-info">
                      <p className="prow-brand">{p.brand}</p>
                      <p className="prow-name">{p.name}</p>
                      <p className="prow-price">{p.sale > 0 && <em>{p.sale}%</em>}<b>{won(salePrice(p))}원</b></p>
                    </div>
                    <button type="button" className="btn-text" onClick={() => setCart((c) => c.filter((x) => x !== p.id))}>삭제</button>
                  </li>
                ))}
              </ul>
              <dl className="cart-sum">
                <div><dt>상품 금액</dt><dd>{won(total)}원</dd></div>
                <div><dt>배송비</dt><dd>{ship ? `${won(ship)}원` : '무료'}</dd></div>
                <div className="total"><dt>결제 예정 금액</dt><dd>{won(total + ship)}원</dd></div>
              </dl>
              <button type="button" className="btn btn-main" onClick={() => alert('샘플 사이트라 결제는 진행되지 않아요.')}>주문하기</button>
            </>
          )}
        </div>
      )}
    </SignedIn>
  );
}
