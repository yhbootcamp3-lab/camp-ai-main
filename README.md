# AI 메인 화면 (light/AImain)

Figma 디자인 `실습용 / light/AImain`(1440×1024)을 순수 HTML/CSS/JS로 구현한 웹 페이지입니다. 빌드나 설치 과정이 없습니다.

## 실행

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

브라우저에서 http://localhost:5173 을 엽니다. (`index.html`을 바로 열어도 동작합니다.)

## 구조

```
index.html            화면 마크업
css/tokens.css        Figma 값 기반 디자인 토큰 (색, 폰트, 반경)
css/styles.css        레이아웃·컴포넌트·반응형(≤767px 모바일)
js/app.js             추천 질문, 입력·글자 수, 스코프 드롭다운, 첨부, 전송
assets/icons/*.svg    Figma에서 내려받은 아이콘 16개
serve.ps1             로컬 정적 서버 (PowerShell)
```

## 문서

| 파일 | 내용 |
|---|---|
| [PROMPT.md](PROMPT.md) | 디자인 조사 요청 원문 |
| [RESEARCH.md](RESEARCH.md) | 레이아웃·토큰·에셋·인터랙션 조사, 누락 정보·위험 요소 |
| [VERIFY_PROMPT.md](VERIFY_PROMPT.md) | 검증 요청 원문과 판정 기준 |
| [VERIFICATION.md](VERIFICATION.md) | Figma ↔ 구현 검증 결과 (PASS 36 · WARNING 6 · NOT TESTED 4 · N/A 3), 승인된 결정 A1~A10 |

폰트: [Asta Sans](https://fonts.google.com/specimen/Asta+Sans) (Google Fonts)
