# 📄 PDF ↔ JSON Interactive Viewer (React)

리액트 기반 보일플레이트 + PDF/JSON 연동 예제입니다.

## ✅ 주요 기능

- PDF 렌더링 (react-pdf)
- JSON 파싱 텍스트 리스트
- 마우스 hover → 양방향 하이라이트
- 클릭 시 PDF 스크롤 및 오버레이

## 🧩 프로젝트 구조

```
src/
├── @core/          # 타입, 훅, 유틸, 상수 등
├── modules/        # PDF 뷰어 포함
├── layouts/, components/, shared/
├── assets/         # 이미지, 폰트 등
├── main.tsx
├── App.tsx
├── main.scss
public/
├── index.html
├── report.pdf
├── report.json
```

## ▶️ 실행 방법

```bash
npm install
npm run dev
```

