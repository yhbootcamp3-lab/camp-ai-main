# 검증 작업 프롬프트 기록

- 기록일: 2026-12-01
- 기준 디자인: Figma `uAFAOWZaYkCTwKlQcjlEch` / 프레임 `light/AImain` (node `0:299`) — 상세는 [RESEARCH.md](RESEARCH.md)
- 검증 결과: [VERIFICATION.md](VERIFICATION.md)

## 원문

```
승인된 요구사항과 실제 웹 구현결과를 비교 검증해줘.

1. 피그마 원본과 브라우저 스크린샷을 비교해서 검증해줘
2. 위치, 크기, 간격, 폰트, 컬러, 이미지, 컴포넌트들을 확인해줘
3. pc, 모바일에서 잘림, 링크, 입력, 상태를 테스트해줘
4. pass/fall/warningin/note tested/n/a 근거를 기록해줘
5. 오류 수정 후 재검증하고 결정 변경은 승인을 받아.

프롬포트와 검증결과를 로컬 md에 저장해. 미검증항목은 pass처리하지마
```

## 진행 기록

- 1차: 구현이 없어 전 항목 NOT TESTED
- 사용자 요청 "먼저 구현해줘" → 순수 HTML/CSS/JS로 구현 후 검증 (결과: VERIFICATION.md)
- 디자인에 없어 임의로 정한 결정 10건(A1~A10): 2026-12-01 사용자 승인 ("Approve as is")

## 판정 기준 (프롬프트의 표기를 아래로 해석)

| 표기 | 의미 |
|---|---|
| PASS | 브라우저에서 직접 측정·조작해 Figma와 일치함을 확인 |
| FAIL | 확인했고 불일치·오류 |
| WARNING | 동작은 하나 허용 오차 밖이거나 위험 요소 있음 |
| NOT TESTED | 확인하지 못함 (PASS로 처리하지 않음) |
| N/A | 이 화면에 해당 없음 |
