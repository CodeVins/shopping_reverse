import './globals.css';

export const metadata = {
  title: '결이 맞는 것들, ongyeol',
  description: '옷과 살림, 취향의 결이 맞는 물건을 고르는 샘플 셀렉트 숍.',
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#fbf8f3' };

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
