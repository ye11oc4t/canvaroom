import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CanvaHub',
  description: '발표 허브 — 캔바 슬라이드 + 목차 + 링크 + Slido',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
