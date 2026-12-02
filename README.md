# 굽은 지구 구조 작전 — 무인도 세 곳의 조난 신호와 최단 거리

**굽은 공간 연구실** · 글 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- 본문: https://adminmrobo.github.io/curved_space_lab/
- 실전 연습장(구조 지휘실): https://adminmrobo.github.io/curved_space_lab/practice/

조수 하루(부베섬)·인턴 시아(클리퍼턴섬)·인턴 모아(허드섬)가 지구의 무인도 세 곳에서 조난 신호를 보냅니다. 박사·주판봇·초파리 연구원과 미공개 X1·X2·X3가 구조대를 꾸리며 일곱 질문을 풉니다. 수학·기하학을 처음 보는 분을 위한 연구실 해설이며, 굽은 공간의 기하가 인공지능에서 어떤 이점을 주는지로 마무리합니다.

| 단계 | 질문 | 핵심 숫자 (지구 = 반지름 6,371 km 공) | AI에서의 이점 |
|---|---|---|---|
| ① 항로 | 해도 직선이 최단일까? | 서울→뉴욕 해도 직선 13,714 km vs 대원 11,052 km (+24%) | 코사인 유사도 = 공 위 거리 |
| ② 위치·거리 | 위도·경도로 거리를? | 구면 코사인 법칙: 서울→클리퍼턴 108.95° = 12,115 km | 경로·물류 AI의 거리 계산 |
| ③ 삼각형 | 세 각의 합은? | 세 섬 삼각형 239.9°, 넘친 각 59.9° → 4,247만 km² | 평면 근사가 괜찮은지 판단 |
| ④ 곡률 | 굽음을 안에서 재려면? | 반지름 3,000 km 원 둘레: 평면 18,850 · 공 18,161 · 말안장 19,554 km | 데이터에 맞는 곡률의 공간 |
| ⑤ 펼친 지도 | 방향·거리로 길 알려 주기 | 클리퍼턴 = 방위 59.8°, 12,115 km 화살표 | 로그·지수 사상으로 펴서 계산 |
| ⑥ 중계 지점 | 지구 위 평균은? | 남위 64.92° 서경 61.74°, 비용 139.0 (위도·경도 평균 183.9), 보폭 1 → 18걸음 | 리만 경사하강, 행렬 다양체 |
| ⑦ 연락망 | 나무 모양 데이터를 어디에? | 3명씩 6단계 = 729명, 푸앵카레 원판 | 푸앵카레 임베딩, 리만 GNN |

## 바탕 자료
사용자 제공 인포그래픽 20장 「The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence」(제작자 미확인). 순서와 주제만 참고하고, 그림·예시·수치는 새로 만들었습니다. 원자료와 다르게 쓴 7곳은 본문 바닥글에 적었습니다.

## 폴더
| 경로 | 내용 |
|---|---|
| `index.html` | 본문 (빌드 결과, 단일 파일) |
| `practice/index.html` | 실전 연습장 (장면 3개, 미션 9개) |
| `build/` | 조립 원본: `p0.src.html`·`p1.src.html`, `page.js`·`practice.js`, `curvemath.js`(계산), `curvedraw.js`(그리기), `common.*`, `sprites96.js`(캐릭터 팩), 지식 색인 `kg_defs.py` |
| `code/check_numbers.js` | 본문 수치 63개 검산 |
| `code/check_page.py` | 390·1280px 화면, 콘솔 오류, 미션 판정, 금지 표현 검사 |
| `plan/` | 기획안, 구성 전·후 페르소나 감사, 검증 기록 |
| `COVER_PROMPTS_curved_space_lab.md` | 16비트 픽셀아트 표지·컷 지시문 |
| `LECTURE_GUIDE.md` | 강의자용 2차시 안내 |

## 다시 만들기
```
python3 build/kg_defs.py      # 지식 색인·서지
node build/build.js           # index.html, practice/index.html
node code/check_numbers.js    # 수치 검산
python3 code/check_page.py    # 브라우저 검사 (playwright + Chrome)
```

캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 미공개 X1·X2·X3의 이름과 모습은 정식 공개 전 실루엣입니다. 숫자는 교육용 예시이며 실제 항법·구조 권고가 아닙니다.
