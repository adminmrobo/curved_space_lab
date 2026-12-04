**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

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

**하루의 3차원 실험실 (v1.1)** — 단계마다 지구 중심을 원점, 반지름을 1로 둔 (x, y, z) 좌표 실습이 있습니다. 조수 하루가 무전으로 시범을 보이면 인턴 시아·모아가 숫자를 넣어 따라 합니다(실험 7개, 따라 하기 14문제). ①은 위도·경도를 좌표로 바꾸고, ②는 내적, ③은 꼭짓점 방향, ④는 원 둘레, ⑤는 로그·지수 사상, ⑥은 경사하강 한 걸음, ⑦은 로런츠 쌍곡면을 다룹니다.

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/curved_space_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/curved_space_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/curved_space_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/curved_space_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/curved_space_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/curved_space_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/curved_space_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 바탕 자료
사용자 제공 인포그래픽 20장 「The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence」(제작자 미확인). 순서와 주제만 참고하고, 그림·예시·수치는 새로 만들었습니다. 원자료와 다르게 쓴 7곳은 본문 바닥글에 적었습니다.

## 폴더
| 경로 | 내용 |
|---|---|
| `index.html` | 본문 (빌드 결과, 단일 파일) |
| `practice/index.html` | 실전 연습장 (장면 3개, 미션 9개) |
| `build/` | 조립 원본: `p0.src.html`·`p1.src.html`, `page.js`·`practice.js`, `curvemath.js`(계산), `curvedraw.js`(그리기), `lab3d.js`(하루의 3차원 실험실), `common.*`, `sprites96.js`(캐릭터 팩), 지식 색인 `kg_defs.py` |
| `code/check_numbers.js` | 본문·실험실 수치 95개 검산 |
| `code/check_page.py` | 390·1280px 화면, 콘솔 오류, 미션 판정, 3차원 실험실 14문제, 금지 표현 검사 |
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

---

<a id="en"></a>

# Curved Earth Rescue Operation — distress signals from three deserted islands and the shortest distance

**Curved Space Lab** · By Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Main text: https://adminmrobo.github.io/curved_space_lab/index.en.html
- Practice room (Rescue command center): https://adminmrobo.github.io/curved_space_lab/practice/

Assistant Haru (Bouvet Island), Intern Sia (Clipperton Island), and Intern Moa (Heard Island) send distress signals from three deserted islands on Earth. The Doctor, AbaBot, the Fruit Fly Researcher, and the Secret X1, X2, and X3 form a rescue team and work through seven questions. It's a lab explainer for people meeting math and geometry for the first time, and it closes with the benefits that the geometry of curved space brings to artificial intelligence.

| Step | Question | Key numbers (Earth = ball with radius 6,371 km) | Benefit for AI |
|---|---|---|---|
| ① Route | Is the chart's straight line the shortest? | Seoul→New York chart straight line 13,714 km vs great circle 11,052 km (+24%) | Cosine similarity = distance on a ball |
| ② Position and distance | Distance from latitude and longitude? | Spherical law of cosines: Seoul→Clipperton 108.95° = 12,115 km | Distance calculations in routing and logistics AI |
| ③ Triangle | What do the three angles add up to? | Three-island triangle 239.9°, excess angle 59.9° → 4,247 ten-thousand km² | Judging whether a flat approximation is good enough |
| ④ Curvature | How do you measure curvature from within? | Circumference of a circle with radius 3,000 km: plane 18,850 · ball 18,161 · saddle 19,554 km | A space whose curvature fits the data |
| ⑤ Unfolded map | Giving directions with a direction and a distance | Clipperton = arrow with bearing 59.8°, 12,115 km | Unfold with log and exp maps, then compute |
| ⑥ Relay point | What's the average on Earth? | 64.92°S 61.74°W, cost 139.0 (lat/long average 183.9), step size 1 → 18 steps | Riemannian gradient descent, matrix manifolds |
| ⑦ Contact network | Where do you put tree-shaped data? | 3 people each, 6 rounds = 729 people, Poincaré disk | Poincaré embeddings, Riemannian GNNs |

**Haru's 3D Lab (v1.1)** — Each step has a hands-on exercise with (x, y, z) coordinates, taking Earth's center as the origin and its radius as 1. Assistant Haru demonstrates by radio, and Interns Sia and Moa follow along by entering numbers (7 experiments, 14 follow-along problems). ① converts latitude and longitude into coordinates, ② covers the dot product, ③ vertex directions, ④ circle circumference, ⑤ the log and exp maps, ⑥ one step of gradient descent, and ⑦ the Lorentz hyperboloid.

## Languages

This series is available in the Korean original and 6 translated editions.

- How to choose: pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered by your browser.
- Automatic switching: the first time you open a Korean page, if your browser language is supported, you're taken to that language edition. If you open a translated edition's URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Languages | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/curved_space_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/curved_space_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/curved_space_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/curved_space_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/curved_space_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/curved_space_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/curved_space_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Source material
20 user-provided infographic sheets, 「The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence」 (creator unverified). Only their order and topics were used as a reference; the illustrations, examples, and figures were all made from scratch. The 7 places where this series departs from the source are listed in the main text's footer.

## Folder
| Path | Content |
|---|---|
| `index.html` | Main text (build output, single file) |
| `practice/index.html` | Practice room (3 scenes, 9 missions) |
| `build/` | Assembly sources: `p0.src.html`, `p1.src.html`, `page.js`, `practice.js`, `curvemath.js` (calculation), `curvedraw.js` (drawing), `lab3d.js` (Haru's 3D Lab), `common.*`, `sprites96.js` (character pack), knowledge index `kg_defs.py` |
| `code/check_numbers.js` | Checks 95 figures in the main text and the lab |
| `code/check_page.py` | 390px and 1280px screens, console errors, mission checks, the 14 3D-lab problems, banned-expression check |
| `plan/` | Proposal, persona audits before and after restructuring, verification log |
| `COVER_PROMPTS_curved_space_lab.md` | 16-bit pixel-art cover and panel prompts |
| `LECTURE_GUIDE.md` | Two-session guide for instructors |

## Rebuilding
```
python3 build/kg_defs.py      # 지식 색인·서지
node build/build.js           # index.html, practice/index.html
node code/check_numbers.js    # 수치 검산
python3 code/check_page.py    # 브라우저 검사 (playwright + Chrome)
```

Character names, settings, and artwork may not be used without permission from the copyright holder, Ahn Sangsun. The names and appearances of the Secret X1, X2, and X3 are shown as silhouettes until their official reveal. The numbers are educational examples, not real navigation or rescue advice.

---

<a id="zh"></a>

# 弯曲地球救援行动 — 三座无人岛的求救信号与最短距离

**弯曲空间研究室** · 文 Ahn Sangsun（M-Robo 公司 CEO） · [作者介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- 正文：https://adminmrobo.github.io/curved_space_lab/index.zh.html
- 实战练习场（救援指挥室）：https://adminmrobo.github.io/curved_space_lab/practice/

助手 Haru（布韦岛）、实习生西娅（克利珀顿岛）、实习生茉雅（赫德岛）从地球上三座无人岛发出求救信号。博士、算盘宝、果蝇研究员和未公开的 X1·X2·X3 组成救援队，解答七个问题。这是写给初次接触数学和几何的读者的研究室讲解，最后说明弯曲空间的几何能给人工智能带来哪些好处。

| 步骤 | 问题 | 关键数字（地球 = 半径 6,371 km 的球） | 在 AI 中的好处 |
|---|---|---|---|
| ① 航线 | 海图直线是最短的吗？ | 首尔→纽约 海图直线 13,714 km vs 大圆 11,052 km（+24%） | 余弦相似度 = 球面距离 |
| ② 位置·距离 | 用经纬度求距离？ | 球面余弦定理：首尔→克利珀顿 108.95° = 12,115 km | 路径·物流 AI 的距离计算 |
| ③ 三角形 | 三个角之和是多少？ | 三岛三角形 239.9°，超出角 59.9° → 4,247 万 km² | 判断平面近似是否可行 |
| ④ 曲率 | 怎样从内部测量弯曲？ | 半径 3,000 km 的圆周长：平面 18,850 · 球 18,161 · 马鞍面 19,554 km | 与数据相匹配的曲率空间 |
| ⑤ 展开地图 | 用方向和距离指路 | 克利珀顿 = 方位 59.8°、12,115 km 的箭头 | 用对数·指数映射展开后计算 |
| ⑥ 中继点 | 地球表面平均在哪里？ | 南纬 64.92° 西经 61.74°，代价 139.0（经纬度平均 183.9），步长 1 → 18 步 | 黎曼梯度下降、矩阵流形 |
| ⑦ 联络网 | 树状数据放在哪里？ | 每人 3 个、6 轮 = 729 人，庞加莱圆盘 | 庞加莱嵌入、黎曼 GNN |

**Haru 的三维实验室（v1.1）** — 每个步骤都有以地球中心为原点、半径为 1 的 (x, y, z) 坐标练习。助手 Haru 通过无线电示范，实习生西娅和茉雅填入数字跟着做（7 个实验、14 道跟做题）。①把经纬度转换为坐标，②是点积，③是顶点方向，④是圆周长，⑤是对数·指数映射，⑥是梯度下降的一步，⑦是洛伦兹双曲面。

## 语言

本系列可以阅读韩语原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，就会转到该语言版。从译本地址进入则直接打开。
- 在地址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 各语言版文件采用 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/curved_space_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/curved_space_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/curved_space_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/curved_space_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/curved_space_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/curved_space_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/curved_space_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 原始资料
用户提供的 20 张信息图《The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence》（制作者未确认）。只参考了顺序和主题，图画、示例和数值都是重新制作的。与原资料写法不同的 7 处已在正文页脚注明。

## 文件夹
| 路径 | 内容 |
|---|---|
| `index.html` | 正文（构建结果，单文件） |
| `practice/index.html` | 实战练习场（3 个场景，9 个任务） |
| `build/` | 组装源文件：`p0.src.html`·`p1.src.html`、`page.js`·`practice.js`、`curvemath.js`（计算）、`curvedraw.js`（绘图）、`lab3d.js`（Haru 的三维实验室）、`common.*`、`sprites96.js`（角色包）、知识索引 `kg_defs.py` |
| `code/check_numbers.js` | 验算正文和实验室的 95 个数值 |
| `code/check_page.py` | 390·1280px 屏幕、控制台错误、任务判定、三维实验室 14 道题、禁用表达检查 |
| `plan/` | 策划案、构成前后的人物画像审查、验证记录 |
| `COVER_PROMPTS_curved_space_lab.md` | 16 位像素艺术封面·分镜指令 |
| `LECTURE_GUIDE.md` | 面向讲师的 2 课时指南 |

## 重新构建
```
python3 build/kg_defs.py      # 지식 색인·서지
node build/build.js           # index.html, practice/index.html
node code/check_numbers.js    # 수치 검산
python3 code/check_page.py    # 브라우저 검사 (playwright + Chrome)
```

角色名称、设定和图画未经著作权人 Ahn Sangsun 许可不得使用。未公开的 X1·X2·X3 的名称和外形是正式公开前的剪影。数字为教学示例，并非实际的导航或救援建议。

---

<a id="ja"></a>

# 曲がった地球の救助作戦 — 3つの無人島からの遭難信号と最短距離

**曲がった空間研究室** · 文 Ahn Sangsun（株式会社M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- 本文: https://adminmrobo.github.io/curved_space_lab/index.ja.html
- 実践練習場（救助指揮室）: https://adminmrobo.github.io/curved_space_lab/practice/

助手ハル（ブーベ島）・インターンのシア（クリッパートン島）・インターンのモア（ハード島）が、地球上の3つの無人島から遭難信号を送ります。博士・アバボット・ショウジョウバエ研究員と未公開のX1・X2・X3が救助隊を組み、7つの問いを解きます。数学・幾何学に初めて触れる方のための研究室の解説で、曲がった空間の幾何学が人工知能でどんな利点をもたらすかで締めくくります。

| 段階 | 質問 | 主要な数字（地球 = 半径6,371 kmの球） | AIでの利点 |
|---|---|---|---|
| ① 航路 | 海図の直線は最短？ | ソウル→ニューヨーク 海図の直線 13,714 km vs 大円 11,052 km (+24%) | コサイン類似度 = 球の上の距離 |
| ② 位置・距離 | 緯度・経度で距離を？ | 球面余弦定理：ソウル→クリッパートン 108.95° = 12,115 km | 経路・物流AIの距離計算 |
| ③ 三角形 | 3つの角の和は？ | 3つの島の三角形 239.9°、はみ出した角 59.9° → 4,247万 km² | 平面近似で大丈夫かの判断 |
| ④ 曲率 | 曲がりを中から測るには？ | 半径3,000 kmの円周：平面 18,850 · 球 18,161 · 鞍 19,554 km | データに合った曲率の空間 |
| ⑤ 広げた地図 | 方向・距離で道を伝える | クリッパートン = 方位59.8°、12,115 kmの矢印 | 対数・指数写像で広げて計算 |
| ⑥ 中継地点 | 地球上の平均は？ | 南緯64.92° 西経61.74°、コスト139.0（緯度・経度平均 183.9）、歩幅1 → 18歩 | リーマン勾配降下、行列多様体 |
| ⑦ 連絡網 | 木の形のデータをどこに？ | 3人ずつ6段階 = 729人、ポアンカレ円板 | ポアンカレ埋め込み、リーマンGNN |

**ハルの3次元実験室 (v1.1)** — 段階ごとに、地球の中心を原点、半径を1とした (x, y, z) 座標の実習があります。助手ハルが無線で手本を見せると、インターンのシア・モアが数字を入れてまねします（実験7つ、まねして解く問題14問）。①は緯度・経度を座標に変え、②は内積、③は頂点の方向、④は円周、⑤は対数・指数写像、⑥は勾配降下の1歩、⑦はローレンツ双曲面を扱います。

## 言語

このシリーズは韓国語の原本と6つの外国語版で読めます。

- 選び方：画面最上部のメニューにある 🌐 言語選択ボックスか、右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐに見る |
|---|---|---|
| 한국어 | `index.html` | [すぐに見る](https://adminmrobo.github.io/curved_space_lab/index.html) |
| English | `index.en.html` | [すぐに見る](https://adminmrobo.github.io/curved_space_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐに見る](https://adminmrobo.github.io/curved_space_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐに見る](https://adminmrobo.github.io/curved_space_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐに見る](https://adminmrobo.github.io/curved_space_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐに見る](https://adminmrobo.github.io/curved_space_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐに見る](https://adminmrobo.github.io/curved_space_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 元になった資料
利用者提供のインフォグラフィック20枚「The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence」（制作者未確認）。順序とテーマだけを参考にし、絵・例・数値は新たに作りました。原資料と異なる書き方をした7か所は、本文のフッターに記しました。

## フォルダ
| パス | 内容 |
|---|---|
| `index.html` | 本文（ビルド結果、単一ファイル） |
| `practice/index.html` | 実践練習場（場面3つ、ミッション9つ） |
| `build/` | 組み立ての原本：`p0.src.html`・`p1.src.html`、`page.js`・`practice.js`、`curvemath.js`（計算）、`curvedraw.js`（描画）、`lab3d.js`（ハルの3次元実験室）、`common.*`、`sprites96.js`（キャラクターパック）、知識索引 `kg_defs.py` |
| `code/check_numbers.js` | 本文・実験室の数値95個を検算 |
| `code/check_page.py` | 390・1280pxの画面、コンソールエラー、ミッション判定、3次元実験室の14問、禁止表現の検査 |
| `plan/` | 企画案、構成前後のペルソナ監査、検証記録 |
| `COVER_PROMPTS_curved_space_lab.md` | 16ビットのピクセルアート表紙・カットの指示文 |
| `LECTURE_GUIDE.md` | 講師向け2コマ分の案内 |

## 作り直す
```
python3 build/kg_defs.py      # 지식 색인·서지
node build/build.js           # index.html, practice/index.html
node code/check_numbers.js    # 수치 검산
python3 code/check_page.py    # 브라우저 검사 (playwright + Chrome)
```

キャラクターの名前・設定・絵は、著作権者 Ahn Sangsun の許可なく使用できません。未公開のX1・X2・X3の名前と姿は、正式公開前のシルエットです。数字は教育用の例であり、実際の航法・救助の勧告ではありません。

---

<a id="uz"></a>

# Egri Yer qutqaruv operatsiyasi — uchta odamsiz oroldan kelgan favqulodda signal va eng qisqa masofa

**Egri fazo laboratoriyasi** · muallif Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Asosiy matn: https://adminmrobo.github.io/curved_space_lab/index.uz.html
- Amaliy mashgʻulot (qutqaruv qoʻmondonlik xonasi): https://adminmrobo.github.io/curved_space_lab/practice/

Yordamchi Haru (Buve oroli), Stajyor Sia (Klipperton oroli) va Stajyor Moa (Herd oroli) Yerdagi uchta odamsiz oroldan favqulodda signal yuborishadi. Doktor, AbaBot, Meva pashshasi tadqiqotchisi va Sir X1·X2·X3 qutqaruv guruhini tuzib, yettita savolni hal qilishadi. Bu matematika va geometriyani birinchi marta koʻrayotganlar uchun laboratoriya tushuntirishi boʻlib, egri fazo geometriyasi sunʼiy intellektga qanday afzallik berishi bilan yakunlanadi.

| Bosqich | savol | Asosiy raqamlar (Yer = radiusi 6,371 km boʻlgan shar) | AI dagi afzalligi |
|---|---|---|---|
| ① Yoʻnalish | Xaritadagi toʻgʻri chiziq eng qisqami? | Seul→Nyu-York xaritadagi toʻgʻri chiziq 13,714 km vs katta aylana 11,052 km (+24%) | Kosinus oʻxshashligi = shar ustidagi masofa |
| ② Joylashuv·masofa | Kenglik va uzoqlikdan masofa? | Sferik kosinuslar teoremasi: Seul→Klipperton 108.95° = 12,115 km | Marshrut va logistika AI sida masofa hisoblash |
| ③ Uchburchak | Uch burchak yigʻindisi qancha? | Uch orol uchburchagi 239.9°, ortiqcha burchak 59.9° → 4,247 oʻn ming km² | Tekislik yaqinlashuvi yaroqlimi — baholash |
| ④ Egrilik | Egilishni ichkaridan qanday oʻlchash mumkin? | Radiusi 3,000 km boʻlgan aylana uzunligi: tekislik 18,850 · shar 18,161 · egar 19,554 km | Maʼlumotga mos egrilikdagi fazo |
| ⑤ Yoyilgan xarita | Yoʻnalish va masofa bilan yoʻl koʻrsatish | Klipperton = kurs 59.8°, 12,115 km strelka | Logarifmik va eksponensial akslantirish bilan yoyib hisoblash |
| ⑥ Retranslyatsiya nuqtasi | Yer ustidagi oʻrtacha qayerda? | Janubiy kenglik 64.92°, gʻarbiy uzoqlik 61.74°, xarajat 139.0 (kenglik-uzoqlik oʻrtachasi 183.9), qadam 1 → 18 qadam | Riman gradient tushishi, matritsa koʻpxilliklari |
| ⑦ Aloqa tarmogʻi | Daraxtsimon maʼlumotlarni qayerga joylash kerak? | Har biri 3 kishidan 6 bosqich = 729 kishi, Puankare diski | Puankare embedding, Riman GNN |

**Haruning 3 oʻlchamli laboratoriyasi (v1.1)** — har bosqichda Yer markazini koordinata boshi, radiusni 1 deb olgan (x, y, z) koordinatalarda amaliy mashq bor. Yordamchi Haru ratsiya orqali namuna koʻrsatadi, Stajyor Sia va Stajyor Moa esa raqamlarni kiritib takrorlashadi (7 ta tajriba, 14 ta takrorlash masalasi). ① kenglik va uzoqlikni koordinataga aylantiradi, ② skalyar koʻpaytma, ③ uchburchak uchlari yoʻnalishi, ④ aylana uzunligi, ⑤ logarifmik va eksponensial akslantirish, ⑥ gradient tushishining bir qadami, ⑦ Lorens giperboloidi haqida.

## Til

Bu turkumni koreyscha asl nusxada va 6 ta xorijiy tildagi nashrda koʻrish mumkin.

- Tanlash usuli: ekranning eng yuqorisidagi menyudagi 🌐 til tanlash qutisidan yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi marta kirganingizda, brauzer tili qoʻllab-quvvatlanadigan tillardan biri boʻlsa, oʻsha tildagi nashrga oʻtadi. Tarjima nashri manzili orqali kirsangiz, oʻzi ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, sahifa darhol oʻsha tilda ochiladi.
- Til nashri fayllari `nom.til_kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/curved_space_lab/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/curved_space_lab/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/curved_space_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/curved_space_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/curved_space_lab/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/curved_space_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/curved_space_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Asosiy manba
Foydalanuvchi taqdim etgan 20 ta infografika «The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence» (muallifi aniqlanmagan). Faqat tartibi va mavzulari asos qilib olindi, rasmlar, misollar va raqamlar yangidan yaratildi. Asl manbadan farqli yozilgan 7 joy asosiy matnning pastki qismida koʻrsatilgan.

## Papka
| Yoʻl | Mazmun |
|---|---|
| `index.html` | Asosiy matn (yigʻilgan natija, yagona fayl) |
| `practice/index.html` | Amaliy mashgʻulot (3 ta sahna, 9 ta missiya) |
| `build/` | Yigʻish manbalari: `p0.src.html`·`p1.src.html`, `page.js`·`practice.js`, `curvemath.js` (hisoblash), `curvedraw.js` (chizish), `lab3d.js` (Haruning 3 oʻlchamli laboratoriyasi), `common.*`, `sprites96.js` (qahramonlar toʻplami), Bilimlar indeksi `kg_defs.py` |
| `code/check_numbers.js` | Asosiy matn va laboratoriyadagi 95 ta raqamni tekshirish |
| `code/check_page.py` | 390·1280px ekranlar, konsol xatolari, missiya baholash, 3 oʻlchamli laboratoriyaning 14 masalasi, taqiqlangan iboralarni tekshirish |
| `plan/` | Reja, tuzilishdan oldingi va keyingi persona auditi, tekshiruv qaydlari |
| `COVER_PROMPTS_curved_space_lab.md` | 16-bitli piksel-art muqova va kadr koʻrsatmalari |
| `LECTURE_GUIDE.md` | Oʻqituvchilar uchun 2 darslik qoʻllanma |

## Qayta yaratish
```
python3 build/kg_defs.py      # 지식 색인·서지
node build/build.js           # index.html, practice/index.html
node code/check_numbers.js    # 수치 검산
python3 code/check_page.py    # 브라우저 검사 (playwright + Chrome)
```

Qahramonlarning ismlari, tavsiflari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanish mumkin emas. Sir X1·X2·X3 ning ismlari va qiyofasi rasmiy eʼlon qilinishidan oldingi siluetlardir. Raqamlar taʼlim uchun misol boʻlib, haqiqiy navigatsiya yoki qutqaruv tavsiyasi emas.

---

<a id="ru"></a>

# Спасение на искривлённой Земле — сигналы бедствия с трёх необитаемых островов и кратчайшее расстояние

**Лаборатория искривлённого пространства** · текст Ahn Sangsun (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Основной текст: https://adminmrobo.github.io/curved_space_lab/index.ru.html
- Практикум (штаб спасательной операции): https://adminmrobo.github.io/curved_space_lab/practice/

Ассистент Хару (остров Буве), Стажёрка Сия (остров Клиппертон) и Стажёрка Моа (остров Херд) подают сигналы бедствия с трёх необитаемых островов Земли. Доктор, АбаБот, Исследователь-дрозофила и X1·X2·X3 (Секрет) собирают спасательную команду и решают семь вопросов. Это объяснение лаборатории для тех, кто впервые встречается с математикой и геометрией; в конце показано, какие преимущества геометрия искривлённого пространства даёт искусственному интеллекту.

| Этап | вопрос | Ключевые числа (Земля = шар радиусом 6,371 км) | Преимущество для ИИ |
|---|---|---|---|
| ① Маршрут | Кратчайшая ли прямая на карте? | Сеул→Нью-Йорк: прямая на карте 13,714 км vs большой круг 11,052 км (+24%) | Косинусное сходство = расстояние на шаре |
| ② Положение·расстояние | Расстояние по широте и долготе? | Сферическая теорема косинусов: Сеул→Клиппертон 108.95° = 12,115 км | Расчёт расстояний в ИИ для маршрутов и логистики |
| ③ Треугольник | Сумма трёх углов? | Треугольник трёх островов 239.9°, избыток угла 59.9° → 4,247 десятков тысяч km² | Оценка, допустимо ли плоское приближение |
| ④ Кривизна | Как измерить изгиб изнутри? | Длина окружности радиусом 3,000 км: плоскость 18,850 · шар 18,161 · седло 19,554 км | Пространство с кривизной, подходящей данным |
| ⑤ Развёрнутая карта | Указать путь направлением и расстоянием | Клиппертон = стрелка: азимут 59.8°, 12,115 км | Расчёт после развёртки логарифмическим и экспоненциальным отображениями |
| ⑥ Точка ретрансляции | Каково среднее на Земле? | 64.92° ю. ш. 61.74° з. д., стоимость 139.0 (среднее широт и долгот 183.9), шаг 1 → 18 шагов | Риманов градиентный спуск, матричные многообразия |
| ⑦ Сеть связи | Куда поместить древовидные данные? | По 3 человека, 6 уровней = 729 человек, диск Пуанкаре | Эмбеддинги Пуанкаре, римановы GNN |

**Трёхмерная лаборатория Хару (v1.1)** — на каждом этапе есть практикум с координатами (x, y, z), где центр Земли — начало координат, а радиус равен 1. Ассистент Хару показывает пример по рации, а Стажёрка Сия и Стажёрка Моа повторяют, подставляя числа (7 экспериментов, 14 задач на повторение). ① переводит широту и долготу в координаты, ② — скалярное произведение, ③ — направления вершин, ④ — длина окружности, ⑤ — логарифмическое и экспоненциальное отображения, ⑥ — один шаг градиентного спуска, ⑦ — гиперболоид Лоренца.

## Языки

Эту серию можно читать в корейском оригинале и в 6 переводах.

- Как выбрать: в списке 🌐 выбора языка в самом верхнем меню или на баннере 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автоматическое переключение: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если зайти по адресу перевода, он открывается как есть.
- Если добавить в конец адреса, например, `?lang=en`, страница сразу откроется на этом языке.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Языки | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/curved_space_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/curved_space_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/curved_space_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/curved_space_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/curved_space_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/curved_space_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/curved_space_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Исходные материалы
20 инфографик, предоставленных пользователем, «The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence» (автор не установлен). Использованы только порядок и темы; рисунки, примеры и числа созданы заново. 7 мест, где текст отличается от исходного материала, указаны в подвале основной страницы.

## Папка
| Путь | Содержание |
|---|---|
| `index.html` | Основной текст (результат сборки, один файл) |
| `practice/index.html` | Практикум (3 сцены, 9 миссий) |
| `build/` | Исходники сборки: `p0.src.html`·`p1.src.html`, `page.js`·`practice.js`, `curvemath.js` (расчёты), `curvedraw.js` (рисование), `lab3d.js` (трёхмерная лаборатория Хару), `common.*`, `sprites96.js` (пакет персонажей), Указатель знаний `kg_defs.py` |
| `code/check_numbers.js` | Проверка 95 чисел основного текста и лаборатории |
| `code/check_page.py` | Экраны 390·1280px, ошибки консоли, проверка миссий, 14 задач трёхмерной лаборатории, проверка запрещённых выражений |
| `plan/` | План, аудит по персонам до и после компоновки, журнал проверки |
| `COVER_PROMPTS_curved_space_lab.md` | Указания для обложки и кадров в 16-битном пиксель-арте |
| `LECTURE_GUIDE.md` | Руководство для преподавателя на 2 занятия |

## Пересборка
```
python3 build/kg_defs.py      # 지식 색인·서지
node build/build.js           # index.html, practice/index.html
node code/check_numbers.js    # 수치 검산
python3 code/check_page.py    # 브라우저 검사 (playwright + Chrome)
```

Имена, образы и изображения персонажей нельзя использовать без разрешения правообладателя Ahn Sangsun. Имена и облик X1·X2·X3 (Секрет) — силуэты до официального представления. Числа — учебные примеры, а не реальные рекомендации по навигации или спасению.

---

<a id="vi"></a>

# Chiến dịch cứu hộ trên Trái Đất cong — tín hiệu cấp cứu từ ba hòn đảo hoang và khoảng cách ngắn nhất

**Phòng nghiên cứu Không gian cong** · Bài viết: Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Bài chính: https://adminmrobo.github.io/curved_space_lab/index.vi.html
- Sân luyện tập thực chiến (Phòng chỉ huy cứu hộ): https://adminmrobo.github.io/curved_space_lab/practice/

Trợ lý Haru (đảo Bouvet) · Thực tập sinh Sia (đảo Clipperton) · Thực tập sinh Moa (đảo Heard) gửi tín hiệu cấp cứu từ ba hòn đảo hoang trên Trái Đất. Tiến sĩ · AbaBot · Nhà nghiên cứu Ruồi giấm cùng X1 · X2 · X3 Bí mật lập đội cứu hộ và giải bảy câu hỏi. Đây là bài giải thích của phòng nghiên cứu dành cho người lần đầu tiếp xúc với toán học · hình học, khép lại bằng việc hình học của không gian cong mang lại lợi ích gì cho trí tuệ nhân tạo.

| Bước | Hỏi | Con số cốt lõi (Trái Đất = quả cầu bán kính 6,371 km) | Lợi ích trong AI |
|---|---|---|---|
| ① Hải trình | Đường thẳng trên hải đồ có phải ngắn nhất? | Seoul→New York: đường thẳng trên hải đồ 13,714 km vs vòng lớn 11,052 km (+24%) | Độ tương đồng cosin = khoảng cách trên quả cầu |
| ② Vị trí · khoảng cách | Tính khoảng cách từ vĩ độ · kinh độ? | Định luật cosin cầu: Seoul→Clipperton 108.95° = 12,115 km | Tính khoảng cách cho AI lộ trình · logistics |
| ③ Tam giác | Tổng ba góc là bao nhiêu? | Tam giác ba đảo 239.9°, góc dư 59.9° → 4,247 vạn km² | Đánh giá xem xấp xỉ phẳng có ổn không |
| ④ Độ cong | Đo độ cong từ bên trong thế nào? | Chu vi đường tròn bán kính 3,000 km: mặt phẳng 18,850 · quả cầu 18,161 · yên ngựa 19,554 km | Không gian có độ cong hợp với dữ liệu |
| ⑤ Bản đồ trải ra | Chỉ đường bằng hướng · khoảng cách | Clipperton = mũi tên phương vị 59.8°, 12,115 km | Trải phẳng bằng ánh xạ log · mũ để tính |
| ⑥ Điểm trung chuyển | Trung bình trên Trái Đất là gì? | 64.92° Nam 61.74° Tây, chi phí 139.0 (trung bình vĩ độ · kinh độ 183.9), độ dài bước 1 → 18 bước | Hạ gradient Riemann, đa tạp ma trận |
| ⑦ Mạng liên lạc | Đặt dữ liệu dạng cây ở đâu? | Mỗi người 3, 6 tầng = 729 người, đĩa Poincaré | Embedding Poincaré, GNN Riemann |

**Phòng thí nghiệm 3 chiều của Haru (v1.1)** — Mỗi bước có phần thực hành tọa độ (x, y, z) lấy tâm Trái Đất làm gốc và bán kính bằng 1. Trợ lý Haru làm mẫu qua bộ đàm, Thực tập sinh Sia · Moa nhập số để làm theo (7 thí nghiệm, 14 bài làm theo). ① đổi vĩ độ · kinh độ thành tọa độ, ② tích vô hướng, ③ hướng của đỉnh, ④ chu vi đường tròn, ⑤ ánh xạ log · mũ, ⑥ một bước hạ gradient, ⑦ hyperboloid Lorentz.

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp chọn ngôn ngữ 🌐 trên menu đầu màn hình hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ của bản dịch thì trang đó được mở nguyên.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/curved_space_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/curved_space_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/curved_space_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/curved_space_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/curved_space_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/curved_space_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/curved_space_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tài liệu nền
20 tờ infographic do người dùng cung cấp 「The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence」 (chưa rõ người tạo). Chỉ tham khảo thứ tự và chủ đề; hình · ví dụ · số liệu đều được làm mới. 7 chỗ viết khác với tài liệu gốc được ghi ở chân trang của bài chính.

## Thư mục
| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Bài chính (kết quả build, một tệp duy nhất) |
| `practice/index.html` | Sân luyện tập thực chiến (3 cảnh, 9 nhiệm vụ) |
| `build/` | Mã nguồn lắp ráp: `p0.src.html`·`p1.src.html`, `page.js`·`practice.js`, `curvemath.js` (tính toán), `curvedraw.js` (vẽ), `lab3d.js` (Phòng thí nghiệm 3 chiều của Haru), `common.*`, `sprites96.js` (gói nhân vật), Chỉ mục tri thức `kg_defs.py` |
| `code/check_numbers.js` | Kiểm tra lại 95 con số của bài chính · phòng thí nghiệm |
| `code/check_page.py` | Màn hình 390·1280px, lỗi console, chấm nhiệm vụ, 14 bài của phòng thí nghiệm 3 chiều, kiểm tra biểu đạt bị cấm |
| `plan/` | Bản kế hoạch, đánh giá persona trước · sau khi dựng cấu trúc, nhật ký kiểm chứng |
| `COVER_PROMPTS_curved_space_lab.md` | Chỉ dẫn vẽ bìa · khung hình pixel art 16-bit |
| `LECTURE_GUIDE.md` | Hướng dẫn 2 tiết học dành cho giảng viên |

## Tạo lại
```
python3 build/kg_defs.py      # 지식 색인·서지
node build/build.js           # index.html, practice/index.html
node code/check_numbers.js    # 수치 검산
python3 code/check_page.py    # 브라우저 검사 (playwright + Chrome)
```

Không được sử dụng tên, thiết lập và hình ảnh nhân vật khi chưa có sự cho phép của chủ sở hữu bản quyền Ahn Sangsun. Tên và hình dạng của X1 · X2 · X3 Bí mật là hình bóng trước khi công bố chính thức. Các con số là ví dụ giáo dục, không phải khuyến nghị hàng hải · cứu hộ thực tế.
