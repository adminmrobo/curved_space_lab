# Genspark 이미지 지시문 — 굽은 지구 구조 작전 (픽셀풍)

> 화풍: 16비트 RPG 픽셀아트, **가로 1600 이상에서 직접 그린 작고 촘촘한 픽셀**(얼굴·손·소품 세밀). 작은 그림을 확대한 큰 네모 블록 금지. 배경은 밝은 흰 연구실.
> 지금 페이지의 표지는 `build/page.js`가 SVG 격자로 그린 **대체 표지**다. 받은 그림은 아래 저장 이름으로 넣고 대체 표지를 숨긴다.
> 반영 규칙(ai-lab-explainer 18-15-2): 16:9로 맞춰 `LANCZOS` 1600×900 손실 WebP(220 KB 이하). `image-rendering:pixelated` 직접 지정 금지(px-fix v1이 처리). 공유 미리보기 `img/og_cover.png`(1200×630)와 카드 썸네일(600×400)은 표지에서 잘라 만든다.

## 요청 순서와 첨부 그림

| 순서 | 그림 | 비율 | 저장 이름 | 첨부할 참고 그림 (fruitfly-lab-expressions/images/…) |
|---|---|---|---|---|
| 1 | 표지 | 16:9, 1920×1080 이상 | img/cover_01.webp | doctor/E07_explaining, jupanbot/E07, fruitfly/E07_magnifier, x1/E13, x2/E13, x3/E13, haru/E24, sia/E04, moa/E04 + 지금 대체 표지 img/og_cover.png(구도 참고) |
| 2 | 카드 썸네일 | 3:2 | img/card_thumb.webp | 1번 결과 |
| 3 | 프롤로그 컷 (선택) | 3:2, 1536×1024 | img/prologue_01.webp | 1번 결과 + haru/E24, sia/E04, moa/E04 |
| 4 | 아웃트로 컷 (선택) | 3:2, 1536×1024 | img/outro_01.webp | 1번 결과 + sia/E01, moa/E13, haru/E16, jupanbot/E15 |

1번을 먼저 받아 그림체를 확인한 뒤, 2~4번에 1번 결과를 참고 그림으로 함께 올린다. 한 번에 같은 비율끼리.

## 공통 토큰

```
STYLE: 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look. Bright clean white rescue command room inside a research lab.
X1: a mysterious unrevealed girl drawn as a cute solid very dark navy-black silhouette with a thin dithered purple rim light, two round plain white dot eyes, small pink blush pixels, long side ponytail with a big bright pink bow (the bow is her only colored part)
X2: the same dark navy silhouette style, round beret, short hair, round glasses whose lenses glint teal (the only colored part)
X3: a tiny character in the same dark navy silhouette style, cat-ear hood, oversized lab coat covering the hands, a small yellow bell (the only colored part)
HARU: assistant girl with pink and dark-blue two-tone hair in twin buns, white lab coat over a lavender hoodie
SIA: intern girl with long straight black hair, black-and-white maid-style uniform with a ribbon tie
MOA: intern girl with long light-brown hair, white frilly headband, maid-style uniform with a red bow
DOCTOR: middle-aged professor with gray-streaked swept-back hair, glasses, white lab coat, black tie
ROBO: small boxy cream-colored robot with a green screen face, holding a wooden abacus
FLY: fruit-fly researcher with big red compound eyes and translucent wings, wearing a tiny lab coat
NEGATIVE: scary, horror, injury, crying in danger, storm disaster, drowning, villain, detailed faces on the silhouettes, realistic proportions, dark gloomy room, text, letters, numbers, words, watermark, logo, real brands, flags
```

## 1. 표지 cover_01 (16:9)

| 항목 | 내용 |
|---|---|
| 키 · 판 | cover_01 · L (16:9, 1920 이상) |
| 장소 | 밤의 연구실 안 구조 지휘실(밝은 실내, 창밖만 밤) |
| 주제 은유 | 큰 화면 속 지구본 위로 세 섬의 신호 빛이 대원(휘어진 호)을 따라 이어지고, 평평한 종이 해도 위의 곧은 자 선은 옆으로 밀려나 있다 |
| 포즈 | 박사 가운데 뒤에서 화면을 가리킴 / 초파리 왼쪽에서 오른쪽을 보며 돋보기로 지구본 확인 / 주판봇 오른쪽에서 왼쪽을 보며 종이 해도에 자를 댐 / X1·X2·X3 화면 앞 작업대 / 하루·시아·모아는 화면 속 작은 창 세 개에 무전기를 들고 등장 |
| 대체 글 | 밤의 구조 지휘실 큰 화면에 지구본이 떠 있고, 세 섬에서 올라온 신호가 휘어진 대원 항로를 따라 이어진다. 앞에서 박사·초파리 연구원·주판봇·X1·X2·X3가 작전을 짜고, 화면 속 작은 창에 무전기를 든 하루·시아·모아가 보인다 |
| 앞 표지와 다른 점 | 최적화 연습실(화이트보드·골짜기 경주)·추적 대작전(미사일)과 달리 지구본 화면·해도·무전 창이 중심 |

**Genspark에 붙여 넣기 ↓**
```
웹페이지 맨 위에 거는 표지 그림 1장을 만들어 줘.
- 비율 16:9, 가로 1920px 이상
- 그림체는 반드시 16비트 RPG풍 픽셀아트 (가로 1600 이상에서 그린 작고 촘촘한 픽셀로 세밀하게 — 작은 그림을 확대한 큰 네모 블록 금지, 매끈한 일러스트·벡터·수채화·3D 금지)
- 첨부한 참고 이미지의 캐릭터들을 같은 외형으로 픽셀아트로 등장
- 그림 안에 글자·숫자·로고를 넣지 말 것
- 얼굴과 손은 가장자리에서 떨어진 가운데 영역에, 왼쪽 아래 구석은 밝고 단순하게
아래 영어 프롬프트를 그대로 써 줘.

[STYLE]. Website top cover illustration, wide 16:9. A bright white rescue command room inside a research lab at night (only the window on the far left shows a dark-blue starry sky; the room itself is brightly lit).
Center back: a huge wall screen showing a pixel-art Earth globe in blue oceans and simple green continents, with three small glowing island markers (pink, silver, amber). Golden light beams rise from the three islands and travel along gently curved great-circle arcs over the globe toward a purple dot (the headquarters). Three small video windows float at the top of the screen; in each, one castaway waves a walkie-talkie from a tiny island: [HARU] on a snowy volcanic islet, [SIA] on a round coral atoll, [MOA] on an icy island with a glacier. They look cheerful and safe.
In front of the screen, all together:
  [DOCTOR] standing in the center back, pointing at the curved arcs on the screen while explaining;
  [FLY] on the left facing right, checking the globe on the screen through a big magnifying glass;
  [ROBO] on the right facing left, pressing a straight ruler onto a flat paper sea chart spread on a desk, looking confident;
  [X1] holding a compass and a sea chart, [X2] wearing headphones at a radio console, [X3] sitting on the desk with a small toy airship.
Visual metaphor: the curved golden arcs on the round globe versus the straight ruler line on the flat paper chart; the light falls on the globe screen.
Composition: keep every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); keep the bottom-left corner plain, bright and simple.
Mood: curious, determined teamwork, the moment before the plan is decided.
No text, no letters, no numbers, no logos, no weapons, no flags, no real brands.
NEGATIVE: [NEGATIVE]
```

**고칠 때 (같은 대화에서):** `Same characters, same 16-bit pixel-art style and composition. Change only: {고칠 점}. Still pixel art, still no text.`

## 2. 카드 썸네일 card_thumb (3:2)

```
[STYLE]. 3:2 close-up. A pixel-art Earth globe on a big screen with three glowing island markers joined by golden curved arcs. In front, [FLY] with a magnifying glass on the left and [ROBO] holding a straight ruler on the right look at each other with friendly rivalry. Plain bright white background, strong simple shapes that read well at small size. no text.
NEGATIVE: [NEGATIVE]
```

## 3. 프롤로그 컷 prologue_01 (3:2, 선택)

```
[STYLE]. 3:2 comic panel in three vertical strips side by side. Left strip: [HARU] on a snowy volcanic islet under a starry southern sky, measuring the height of a star with her outstretched hand, walkie-talkie on her belt. Middle strip: [SIA] on a sunny round coral atoll with a lagoon, waving a walkie-talkie. Right strip: [MOA] on a rocky shore with a glacier behind her, holding a walkie-talkie, wrapped in a warm blanket. All three look calm, safe and a little surprised. A small stranded boat on each shore. no text.
NEGATIVE: [NEGATIVE]
```

## 4. 아웃트로 컷 outro_01 (3:2, 선택)

```
[STYLE]. 3:2 comic panel on the deck of a white rescue ship at sunrise. [SIA], [MOA] and [HARU] laugh together wrapped in blankets; above them, a small friendly relay airship floats in the sky. On the deck, [ROBO] scratches its head while holding a bent straight ruler, [FLY] pats its shoulder, and [DOCTOR] smiles warmly holding a small globe. [X1], [X2], [X3] wave from the bridge window. no text.
NEGATIVE: [NEGATIVE]
```

## 받은 뒤 반영
- 1번: `img/cover_01.webp`(1600×900, 220 KB 이하)로 넣고 `index.html` 표지 블록(`<!-- lab-cover -->`)의 대체 표지 SVG를 `<img class="art" src="img/cover_01.webp" width="1600" height="900" alt="(위 대체 글)" fetchpriority="high" decoding="async">`로 바꾼다. `img/og_cover.png`(1200×630)를 표지에서 다시 자른다. `cover_manifest.json`의 `status`를 `done`으로.
- 2번: ahnboat.xyz 카드에 사용.
- 3·4번을 쓰면 프롤로그·아웃트로 대사 위에 `<figure>`로 넣고 alt를 단다(1200×800 WebP, 180 KB 이하).
