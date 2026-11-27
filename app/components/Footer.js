'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FOOTER_COLUMNS, BUSINESS, SHOP } from '@/lib/data';
import { IconChevron } from './Icons';

const LEGAL = ['개인정보 처리방침', '이용약관', '분쟁해결기준', '안전거래센터', '결제대행 위탁사'];
const NOTE1 = `일부 상품은 ${SHOP.ko}이 판매 당사자가 아닌 통신판매중개자로서, 상품·거래 정보 및 거래에 대한 책임이 판매자에게 있을 수 있어요. 각 상품 페이지에서 자세한 내용을 확인해 주세요.`;
const NOTE2 = '현금 결제 금액은 채무지급보증 계약을 통해 안전하게 보호됩니다.';

export default function Footer({ mobileHidden = false }) {
  const [open, setOpen] = useState(false);
  return (
    <footer className={`ft ${mobileHidden ? 'ft-mhide' : ''}`}>
      {/* desktop */}
      <div className="ft-d">
        <section className="ft-top">
          <div>
            <p className="ft-cs">고객센터 0000-0000</p>
            <p className="ft-hours">평일 10:00 ~ 17:00 (점심 12:30 ~ 13:30 제외)</p>
          </div>
          <ul className="ft-social" aria-label="소셜 채널">
            {['IG', 'YT', 'iOS', 'AOS'].map((s) => (
              <li key={s}><a href="#" aria-label={s}>{s}</a></li>
            ))}
          </ul>
        </section>
        <section className="ft-cols">
          {FOOTER_COLUMNS.map((c) => (
            <section key={c.title} className={c.wide ? 'ft-col wide' : 'ft-col'}>
              <h2>{c.title}</h2>
              <ul>
                {c.items.map((i) => <li key={i}><a href="#">{i}</a></li>)}
              </ul>
            </section>
          ))}
        </section>
        <section className="ft-legal"><div className="ft-legal-in">
          <ul className="ft-links">
            {LEGAL.map((l) => <li key={l}><a href="#">{l}</a></li>)}
          </ul>
          <p className="ft-biz">
            상호명: {SHOP.company} · {BUSINESS.filter(([k]) => k !== '호스팅서비스').map(([k, v]) => `${k}: ${v}`).join(' · ')}
            <button type="button" className="ft-check">사업자정보 확인</button>
          </p>
          <p className="ft-note">{NOTE1}</p>
          <p className="ft-note">{NOTE2} <a href="#">서비스 가입 사실 확인</a></p>
        </div>
          <p className="ft-mark">안전거래<br />인증</p>
        </section>
      </div>

      {/* phone / tablet */}
      <div className="ft-m">
        <details className="ft-acc" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary>
            {SHOP.company} 사업자 정보 <IconChevron size={16} up={open} />
          </summary>
          {(
            <div className="ft-acc-body">
              <dl>
                {BUSINESS.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <p>{NOTE1}</p>
              <p>{NOTE2} <a href="#">서비스 가입 사실 확인</a></p>
            </div>
          )}
        </details>
        <ul className="ft-mlinks">
          <li><a href="#">오프라인 매장</a></li>
          <li><a href="#">온라인 스토어 안내</a></li>
        </ul>
        <ul className="ft-mlinks">
          <li><a href="#">사업자정보</a></li>
          <li><a href="#">개인정보 처리방침</a></li>
          <li><a href="#">이용약관</a></li>
        </ul>
        <p className="ft-copy">© 2026 {SHOP.name}. sample shop.</p>
        <p className="ft-copy"><Link href="/">처음으로</Link></p>
      </div>
    </footer>
  );
}
