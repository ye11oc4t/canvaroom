import Link from 'next/link';

export default function Home() {
  return (
    <main style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', height: '100vh', gap: 32, padding: 40,
      background: '#fff'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.5px', marginBottom: 8 }}>
          Canva<span style={{ color: '#4285f4' }}>Hub</span>
        </h1>
        <p style={{ fontSize: 14, color: '#777' }}>
          캔바 슬라이드 · 목차 · 링크 · Slido를 한 화면에서
        </p>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link href="/admin" style={{
          padding: '10px 24px', background: '#4285f4', color: '#fff',
          borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none'
        }}>
          발표 설정 (Admin)
        </Link>
        <Link href="/view" style={{
          padding: '10px 24px', background: '#fff', color: '#111',
          border: '0.5px solid #ddd', borderRadius: 8, fontSize: 14,
          fontWeight: 500, textDecoration: 'none'
        }}>
          청취자 화면 (View)
        </Link>
      </div>
    </main>
  );
}
