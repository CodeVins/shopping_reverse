'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconHome, IconGrid, IconSearch, IconHeart, IconUser } from './Icons';

const TABS = [
  { href: '/', label: '홈', Icon: IconHome },
  { href: '/store/special-order/', label: '카테고리', Icon: IconGrid },
  { href: '/?search=1', label: '검색', Icon: IconSearch },
  { href: '/my-page/heart/product/', label: '좋아요', Icon: IconHeart },
  { href: '/my-page/', label: '마이페이지', Icon: IconUser },
];

export default function TabBar() {
  const path = usePathname() || '/';
  return (
    <nav className="tabbar" aria-label="하단 메뉴">
      <ul>
        {TABS.map(({ href, label, Icon }) => {
          const active = href === '/' ? path === '/' : path.startsWith(href.replace(/\?.*/, ''));
          if (label === '검색') {
            return (
              <li key={label}>
                <button type="button" onClick={() => window.dispatchEvent(new Event('og-open-search'))}>
                  <Icon size={22} />
                  <span>{label}</span>
                </button>
              </li>
            );
          }
          return (
            <li key={label}>
              <Link href={href} className={active ? 'on' : ''}>
                <Icon size={22} />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
