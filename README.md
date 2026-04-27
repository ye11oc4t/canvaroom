# CanvaHub

캔바 슬라이드 · 목차 · 링크 · Slido Q&A를 한 화면에서 관리하는 발표 허브.

## 화면 구성

| 화면 | 경로 | 설명 |
|------|------|------|
| 홈 | `/` | Admin / View 선택 |
| Admin | `/admin` | 발표자가 설정하는 콘솔 |
| View | `/view?d=...` | 청취자가 보는 화면 |

## 데이터 흐름

백엔드 없음. Admin에서 설정 완료 후 공유 링크 생성 버튼을 누르면
모든 데이터가 URL 파라미터(?d=...)에 Base64 인코딩되어 Viewer 링크 생성.

## 로컬 실행

npm install
npm run dev
→ http://localhost:3000/admin

## Vercel 배포

npm i -g vercel && vercel
또는 GitHub push 후 vercel.com에서 import.

## 캔바 임베드 URL 얻는 방법

캔바 → 공유 → 모두 보기 → 삽입 → HTML 코드 안의 src 값 복사
형태: https://www.canva.com/design/XXXXX/YYYYY/view?embed

## Roadmap

- v2: Google Slides 지원
- v2: npm CLI 라이브러리 (canvahub init / canvahub export)
- v2: 발표 타이머
- v2: QR코드 자동 생성
