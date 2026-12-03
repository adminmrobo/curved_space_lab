# GPT 이미지 생성 지시 묶음 만들기 → curved_space_lab_GPT이미지지시_v1.zip
import os,json,shutil,zipfile
from PIL import Image
OUT='/home/claude/gptpack/curved_space_lab_GPT이미지지시_v1'
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'/refs')
CH='/home/claude/adminmrobo/ahnboat_lab_explainer/packs/character'
B=CH+'/character_pack/webp/192/'
# ── 참고 그림 ──
def shot(src,dst,size=None):
    im=Image.open(src).convert('RGB')
    if size: im=im.resize(size,Image.LANCZOS)
    im.save(OUT+'/refs/'+dst,optimize=True)
shot(CH+'/setting_shots/k02_professor_turnaround.png','ref_01_박사_3면도.png',(1024,1024))
shot(CH+'/setting_shots/k03_assistant_turnaround.png','ref_02_조수하루_3면도.png',(1024,1024))
shot(CH+'/setting_shots/k04_fly_turnaround.png','ref_03_초파리연구원_3면도.png',(1024,1024))
shot(CH+'/jupanbot_genspark/ref/jupanbot_ref_genspark_v0.png','ref_04_주판봇.png')
def sheet(keys,dst,cols):
    rows=(len(keys)+cols-1)//cols;S=384;o=Image.new('RGB',(S*cols,S*rows),'white')
    for i,k in enumerate(keys):
        im=Image.open(B+k+'.webp').convert('RGBA').resize((S,S),Image.NEAREST)
        bg=Image.new('RGBA',(S,S),'white');bg.alpha_composite(im);o.paste(bg.convert('RGB'),((i%cols)*S,(i//cols)*S))
    o.save(OUT+'/refs/'+dst,optimize=True)
sheet(['sia/sia_e13','sia/sia_e01','sia/sia_e04','sia/sia_e09'],'ref_05_인턴시아_표정4.png',2)
sheet(['moa/moa_e13','moa/moa_e01','moa/moa_e04','moa/moa_e09'],'ref_06_인턴모아_표정4.png',2)
sheet(['x1/x1_e13','x2/x2_e13','x3/x3_e13'],'ref_07_미공개X1X2X3.png',3)
shot('/home/claude/curved_space_lab/img/og_cover.png','ref_08_지금대체표지_구도참고.png')

STYLE=("16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels "
"(each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), "
"rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; "
"no smooth gradients, no painterly, vector, watercolor or 3D-render look. Bright, clean, friendly colors.")
TOK={
'HARU':'[HARU] assistant girl Haru: pink and dark-blue two-tone hair in twin buns, white lab coat over a lavender hoodie (see the attached turnaround sheet)',
'SIA':'[SIA] intern Sia: long straight black hair, black-and-white maid-style uniform with a gray ribbon tie, calm curious face',
'MOA':'[MOA] intern Moa: long light-brown hair, white frilly headband, brown maid-style dress with a red plaid bow, cheerful face',
'DOCTOR':'[DOCTOR] the professor: middle-aged man with gray-streaked swept-back hair, glasses, white lab coat, black tie (see the attached turnaround sheet)',
'ROBO':'[ROBO] Jupanbot: a small robot whose head is a cream-colored retro computer monitor with a dark-green screen showing a simple pixel smile, a short antenna, gray segmented arms, dark tank treads, always holding a wooden abacus with red beads',
'FLY':'[FLY] the fruit-fly researcher: big red compound eyes, translucent wings, tiny white lab coat (see the attached turnaround sheet)',
'X1':'[X1] an unrevealed girl drawn as a cute solid very dark navy-black silhouette with two round white dot eyes and pink blush pixels, long side ponytail with a big bright pink bow (the bow is her only colored part)',
'X2':'[X2] the same dark navy silhouette style, round beret, short hair, round glasses whose lenses glint teal (the only colored part)',
'X3':'[X3] a tiny character in the same dark navy silhouette style, cat-ear hood, oversized coat covering the hands, two small yellow bells on the hood strings (the only colored part)'}
NEG=("scary, horror, injury, blood, crying in danger, storm disaster, drowning, sinking ship, weapons, villain, detailed faces on the silhouettes, "
"realistic proportions, dark gloomy room, Korean or English words, letters, numbers, labels, watermark, logo, real brands, national flags, real UN emblem")
NOTEXT="No text, letters or numbers anywhere in the image."
AXES="Only the three axis tips may carry the tiny letters x, y and z; no other text, letters or numbers."
REF={'doc':'ref_01_박사_3면도.png','asst':'ref_02_조수하루_3면도.png','fly':'ref_03_초파리연구원_3면도.png','robo':'ref_04_주판봇.png','sia':'ref_05_인턴시아_표정4.png','moa':'ref_06_인턴모아_표정4.png','x':'ref_07_미공개X1X2X3.png','cover':'ref_08_지금대체표지_구도참고.png'}
GLOBE=("Earth as a pixel-art globe: blue oceans, simple green-and-tan continents, white polar caps, faint latitude and longitude grid lines.")
AX3=("A clean 3D coordinate frame with its origin exactly at the center of the Earth: a red x axis, a green y axis and a blue z axis pointing to the North Pole, drawn as thin pixel arrows that pass out of the globe; the part of each axis inside the globe is shown faintly through a cut-away or translucent globe.")

# 요청 = 대화 하나. 같은 비율끼리, 3~5장 (표지는 그림체 확인용으로 2장)
REQ=[
 ('R01','표지와 대체 표지','16:9','1920×1080 이상',['doc','asst','fly','robo','sia','moa','x','cover'],[
  ('cover_01','표지 — 구조 지휘실의 큰 지구본 화면','index.html 맨 위 표지(대체 표지 SVG 자리)',
   "Website top cover, wide 16:9. A bright white rescue command room inside a research lab at night (only a window on the far left shows a dark-blue starry sky). "
   "Center back: a huge wall screen showing a pixel-art Earth globe; three small glowing island markers (pink, silver, amber) send golden signal beams that travel along gently curved great-circle arcs toward a purple headquarters dot. "
   "Three small video windows float at the top of the screen: [HARU] waves a walkie-talkie on a snowy volcanic islet, [SIA] on a round coral atoll with a lagoon, [MOA] on an icy island with a glacier; all three look cheerful and safe. "
   "In front: [DOCTOR] in the center back pointing at the curved arcs; [FLY] on the left facing right, checking the globe through a big magnifying glass; [ROBO] on the right facing left, pressing a straight ruler onto a flat paper sea chart, looking overconfident; "
   "[X1] holding a compass and a rolled chart, [X2] wearing headphones at a radio console, [X3] sitting on the desk holding a small toy airship. "
   "Visual metaphor: curved golden arcs on the round globe versus the straight ruler line on the flat chart. Keep all faces and hands inside the central safe area (12% margin left and right, 10% top, 18% bottom); keep the bottom-left corner plain and bright. "+NOTEXT,
   '밤의 구조 지휘실 큰 화면에 지구본이 떠 있고, 세 섬에서 올라온 신호가 휘어진 대원 항로를 따라 본부로 이어진다. 앞에서 박사·초파리 연구원·주판봇·X1·X2·X3가 작전을 짜고, 화면 속 작은 창에 무전기를 든 하루·시아·모아가 보인다'),
  ('cover_02','대체 표지 — 3D 좌표 속 지구와 신호','실전 연습장 머리 그림 · 공유 카드 후보',
   "Wide 16:9 title illustration on a bright white background. "+GLOBE+" "+AX3+" "
   "Three tiny islands on the globe each emit a pulsing ring signal (pink, silver, amber); dotted signal lines rise from each island to one small pixel satellite in orbit above, and from the satellite down to a purple headquarters dot on the globe. "
   "Small chibi [HARU], [SIA] and [MOA] stand on their islands waving; on the right edge, [DOCTOR], [FLY], [ROBO] and [X1], [X2], [X3] watch from a floating command-room platform. "+AXES,
   '흰 바탕에 x·y·z축이 지구 중심에서 뻗은 지구본. 세 섬의 신호가 위성으로 올라가 본부로 내려오고, 섬 위에서 하루·시아·모아가 손을 흔든다')]),
 ('R02','3D 좌표 도해 ① — 지구 모양·조난 신호·위치 찾기','16:9','1920×1080 이상',['asst','sia','moa','x','fly'],[
  ('g01_earth_xyz','지구 모양을 3D 좌표로','단계 ① 하루의 3차원 실험실 위',
   "Educational 16:9 diagram illustration on a white background. "+GLOBE+" "+AX3+" "
   "A bold purple arrow goes from the origin to a point on the surface in East Asia (Seoul), and thin dashed helper lines drop from the arrow tip to show its latitude angle (from the equator plane) and longitude angle (around the z axis), each angle marked with a small colored arc. "
   "To the side, a slightly squashed second globe (a little wider at the equator) shows that the real Earth bulges slightly; a tiny ruler compares it with the perfect sphere. "
   "[HARU] stands on a floating step next to the globe pointing at the arrow; [SIA] and [MOA] copy her pose with small notebooks. "+AXES,
   '지구 중심을 원점으로 한 x·y·z축과, 원점에서 서울로 뻗은 화살표. 위도·경도 각이 호로 표시되고, 옆에 적도가 조금 더 볼록한 실제 지구가 비교된다. 하루가 가리키고 시아·모아가 따라 한다'),
  ('g02_signal','조난 신호가 위성을 거쳐 본부로','단계 ② 인공지능에서는 상자 옆',
   "Educational 16:9 diagram illustration on a white background. "+GLOBE+" "+AX3+" "
   "Three small islands on the globe (one snowy volcanic islet in the South Atlantic, one round coral atoll in the eastern Pacific, one glacier island in the southern Indian Ocean) each hold a tiny orange distress beacon sending pulsing rings. "
   "Straight dotted signal paths go up from each beacon to two small pixel satellites on orbit rings around the globe, then down to a ground antenna and a purple rescue headquarters dot in East Asia. "
   "Tiny chibi [HARU], [SIA] and [MOA] hold the beacons; [X2] with headphones listens at the headquarters. "+AXES,
   '세 섬의 조난 비컨에서 나온 신호가 궤도의 위성 두 대를 거쳐 지상 안테나와 본부로 이어진다. 하루·시아·모아가 비컨을 들고 X2가 본부에서 듣는다'),
  ('g03_trilateration','거리 세 개로 위치 찾기','단계 ② 하루의 3차원 실험실 뒤',
   "Educational 16:9 diagram illustration on a white background. A large translucent pixel-art Earth globe with faint latitude-longitude lines. "
   "Three small satellites float around it; from each satellite a large translucent colored sphere (red, green, blue shells drawn as dotted pixel outlines) shows 'everything at this distance'. "
   "The three spheres cross the Earth's surface in three colored circles, and all three circles meet at one glowing point on a tiny island where chibi [HARU] waves with a walkie-talkie. "
   "[FLY] on the left examines the meeting point with a magnifying glass; [X1], [X2], [X3] on the right hold three strings tied to the satellites. "+NOTEXT,
   '위성 세 대에서 같은 거리를 나타내는 구 세 개가 지구 표면에 원 세 개를 그리고, 세 원이 하루의 섬 한 점에서 만난다')]),
 ('R03','3D 좌표 도해 ② — 대원 평면·지구 위 평균·쌍곡면','16:9','1920×1080 이상',['asst','robo','fly','moa','x'],[
  ('g04_gc_plane','대원 = 지구 중심을 지나는 평면','단계 ① 실험 패널 위',
   "Educational 16:9 diagram illustration on a white background. "+GLOBE+" "+AX3+" "
   "A large translucent light-blue flat plane passes exactly through the center of the Earth and slices the globe; where it cuts the surface it draws a bold blue curved route from a purple dot in East Asia to a silver dot in the eastern Pacific. "
   "A second, dashed red route between the same two dots runs lower and longer (the constant-compass-bearing route), clearly off the plane. "
   "Small [X1] stands on the plane like a surfer pointing along the blue route; [ROBO] on the side holds a straight ruler against the red route, puzzled. "+AXES,
   '지구 중심을 지나는 투명한 평면이 지구를 잘라 파란 대원 항로를 만들고, 빨간 점선 항로는 평면 밖으로 길게 돈다. X1이 평면 위에서 파란 길을 가리키고 주판봇이 빨간 길에 자를 대고 갸웃한다'),
  ('g05_mean','지구 위 평균과 땅속 평균','단계 ⑥ 실험 패널 위',
   "Educational 16:9 diagram illustration on a white background. A pixel-art Earth globe shown with a quarter cut away so the inside is visible, with x, y, z axes from the center. "
   "Three island dots (pink, silver, amber) on the surface. Inside the cut-away, a red dot floats deep underground with a dotted line to the center: [ROBO] is down there digging with a tiny shovel, embarrassed. "
   "On the surface, a friendly small relay airship moves in footprints: a short trail of five glowing steps curving over the globe toward the true middle point, with three thin golden strings stretched along the surface from the airship to the three islands. "
   "[X3] steers the airship; [FLY] points from the surface down at the digging robot and laughs. "+AXES,
   '사분의 일을 잘라 낸 지구본. 좌표 평균은 땅속 깊이 있어 주판봇이 삽으로 파고 있고, 지표에서는 X3가 모는 중계 비행선이 발자국을 따라 세 섬과 금빛 줄로 이어진 진짜 가운데로 간다'),
  ('g06_hyperboloid','쌍곡면 연락망과 푸앵카레 원판','단계 ⑦ 하루의 3차원 실험실 위',
   "Educational 16:9 diagram illustration on a white background. A large pink bowl-shaped surface opening upward (one sheet of a hyperboloid) drawn with a pixel grid, above a flat round gray disk on the floor; x, y, z axes from below the disk center. "
   "On the bowl, a tree-shaped contact network: one purple headquarters dot at the very bottom of the bowl, three branches, then nine, then twenty-seven tiny dots spreading up the bowl with plenty of room. "
   "Thin dotted lines go from each bowl dot straight down toward one point below the disk, landing on the flat disk where the same tree becomes crowded near the rim. "
   "[MOA] on a rescue boat deck to the right points at the bowl; [X2] holds a clipboard. "+AXES,
   '분홍 그릇 모양 쌍곡면 위에 나무 모양 연락망이 넉넉하게 퍼지고, 점선으로 아래 원판에 눌러 내리면 가장자리가 붐빈다. 모아가 가리키고 X2가 기록한다')]),
 ('R04','이야기 컷 — 프롤로그·대결·아웃트로','3:2','1536×1024',['doc','asst','fly','robo','sia','moa','x'],[
  ('p01_signal','새벽 3시, 신호 세 개','프롤로그 대사 위',
   "3:2 comic panel. A bright research lab at 3 a.m. (dark window, warm lamps). A big radio console blinks with three colored lights (pink, silver, amber). "
   "[DOCTOR] in pajamas over his lab coat holds a mug and leans toward the radio, surprised; [ROBO] rolls in with its abacus already clicking; [FLY] flies in carrying a rolled-up world map; [X1], [X2], [X3] peek in from the doorway in sleeping caps. "+NOTEXT,
   '새벽 3시 연구실 무전기에 세 가지 색 불이 깜빡이고, 잠옷 차림 박사와 주판봇·초파리 연구원·X1~X3가 모여든다'),
  ('p02_islands','세 섬의 세 사람','프롤로그 신호 카드 위',
   "3:2 comic panel split into three tall side-by-side scenes with thin white borders. Left: [HARU] on a snowy volcanic islet under a starry southern sky, measuring the height of a star with her outstretched hand, a small stranded boat behind her. "
   "Middle: [SIA] on a sunny round coral atoll with a turquoise lagoon, waving a walkie-talkie next to a little tent. Right: [MOA] on a rocky shore with a glacier behind her, wrapped in a warm blanket, holding a walkie-talkie and smiling. "
   "All three are calm, safe and well supplied (small food box, water bottle). "+NOTEXT,
   '세 장면: 별 높이를 손으로 재는 하루(눈 덮인 화산섬), 무전기를 흔드는 시아(산호섬), 담요를 두르고 웃는 모아(빙하섬)'),
  ('p03_duel','대결 — 좌표 평균은 어디에?','대결 패널 위',
   "3:2 comic panel, friendly rivalry. A giant pixel-art world map on the floor of the lab. [ROBO] proudly plants a red flag in the middle of a continent far from any ocean, pointing at its abacus; "
   "[FLY] stands on a small globe nearby, pointing at three tiny islands close together in the South Pacific near the date line where a little airship hovers. "
   "[DOCTOR] referees in the middle with a whistle; [X1], [X2], [X3] hold up blank scorecards. "+NOTEXT,
   '바닥의 큰 세계 지도에서 주판봇은 대륙 한가운데에 깃발을 꽂고, 초파리 연구원은 날짜변경선 근처 세 섬 옆 비행선을 가리킨다. 박사가 심판'),
  ('p04_outro','구조 완료','아웃트로 대사 위',
   "3:2 comic panel on the deck of a white rescue ship at sunrise. [SIA], [MOA] and [HARU] laugh together wrapped in blankets; above them a small friendly relay airship floats in the sky. "
   "On the deck, [ROBO] scratches its head while holding a bent straight ruler, [FLY] pats its shoulder, and [DOCTOR] smiles warmly holding a small globe. [X1], [X2], [X3] wave from the bridge window. "+NOTEXT,
   '해 뜨는 구조선 갑판에서 담요를 두른 시아·모아·하루가 웃고, 주판봇은 휜 자를 들고 머리를 긁고, 박사는 작은 지구본을 들고 웃는다')]),
 ('R05','단계 장면 ①~④','3:2','1536×1024',['asst','sia','moa','x','robo','fly'],[
  ('s1_orange','귤 위의 고무줄','단계 ① 왜 이 방법을 쓰나 옆',
   "3:2 illustration. A giant orange on a lab table like a small planet. [X1] stretches a rubber band tight between two stickers on the orange; the band naturally settles into a curved path. "
   "Next to it, [ROBO] holds a flat paper map with a straight ruler line, comparing. [SIA] appears in a small floating video window, watching curiously. "+NOTEXT,
   '커다란 귤 위 두 스티커 사이에 X1이 고무줄을 팽팽히 당기고, 주판봇은 평평한 지도에 자를 댄다. 시아가 화면 창으로 지켜본다'),
  ('s2_stars','남십자자리로 위도 재기','단계 ② 일상으로 치면 옆',
   "3:2 illustration at night on a snowy volcanic islet. [HARU] holds up a simple handmade cardboard quadrant (a quarter circle with a string and a small weight) and sights along it toward a cross-shaped group of four bright stars low in the southern sky; "
   "a faint dotted line from the star cross points down to an empty spot in the sky (the south celestial pole), and a soft arc shows the angle from the horizon. A walkie-talkie on her belt glows. "+NOTEXT,
   '눈 덮인 화산섬의 밤, 하루가 종이 사분의로 남십자자리를 겨누어 하늘의 남극 높이를 잰다'),
  ('s3_tape','지구본 위 테이프 삼각형','단계 ③ 일상으로 치면 옆',
   "3:2 illustration. [X3] sticks three strips of colorful tape on a big classroom globe to form a large triangle connecting three tiny islands; the corners of the tape lift and wrinkle because the globe is curved. "
   "A small paper triangle on a flat table nearby lies perfectly flat. [MOA] watches from a floating video window with a surprised face. "+NOTEXT,
   '큰 지구본에 X3가 붙인 테이프 삼각형의 귀퉁이가 들뜨고, 옆 탁자의 종이 삼각형은 평평하다. 모아가 화면 창에서 놀란다'),
  ('s4_curvature','공·평면·말안장 위의 원','단계 ④ 일상으로 치면 옆',
   "3:2 illustration. Three display stands in the lab: a ball, a flat board and a saddle (a curved potato-chip-shaped surface). On each, a tiny toy helicopter has drawn a circle of the same rope length from the center: "
   "on the ball the circle closes with rope left over, on the flat board it closes exactly, on the saddle the circle is wavy and the rope is not long enough. [X1], [X2], [X3] each measure one model with a tape measure. "+NOTEXT,
   '공·평면·말안장 모형 위에 같은 길이의 줄로 원을 그리면, 공에서는 줄이 남고 평면은 딱 맞고 말안장에서는 모자란다. X1~X3가 줄자로 잰다')]),
 ('R06','단계 장면 ⑤~⑦과 정리','3:2','1536×1024',['doc','asst','fly','robo','sia','moa','x'],[
  ('s5_tangent','본부에 댄 평평한 판','단계 ⑤ 일상으로 치면 옆',
   "3:2 illustration. A big globe on the lab floor; [X1] and [X2] hold a large flat transparent board that touches the globe at a single purple point (the headquarters). "
   "Colored arrows drawn on the board point from the touching point toward three islands; [X2] reads a compass and a measuring tape lying on the board. Near the board edges, a small continent outline looks stretched sideways. "+NOTEXT,
   '지구본의 본부 한 점에 X1·X2가 투명한 판을 대고, 판 위 화살표가 세 섬을 가리킨다. 판 가장자리의 대륙은 옆으로 늘어나 보인다'),
  ('s6_airship','고무줄 세 개가 당기는 비행선','단계 ⑥ 왜 이 방법을 쓰나 옆',
   "3:2 illustration. A small friendly relay airship floats over a globe; three golden elastic strings run along the curved surface of the globe from three islands up to the airship, pulling it gently. "
   "[X3] steers from the gondola; [ROBO] below tries to calculate on its abacus with a puzzled screen face; [SIA] and [MOA] wave from their islands in tiny scale. "+NOTEXT,
   '지구 표면을 따라 세 섬에서 뻗은 금빛 고무줄이 중계 비행선을 당기고, X3가 조종한다. 주판봇은 주판을 튕기며 갸웃'),
  ('s7_tree','가장자리로 갈수록 작아지는 연락망','단계 ⑦ 일상으로 치면 옆',
   "3:2 illustration. A big round magic window on the lab wall shows a contact network as a glowing tree: one purple center, branches dividing again and again, and the dots and lines get smaller and smaller toward the rim yet never touch it, like an endless pattern. "
   "[MOA] on the left points at the rim in wonder; [DOCTOR] explains with a pointer; [FLY] counts dots on a clipboard. "+NOTEXT,
   '벽의 둥근 창에 빛나는 나무 모양 연락망이 가장자리로 갈수록 작아지며 끝없이 이어진다. 모아가 놀라 가리키고 박사가 설명한다'),
  ('s8_summary','지구본의 수학이 AI로','정리 표 위',
   "3:2 illustration. On the left half, a pixel-art globe with curved golden routes; on the right half, a glowing cloud of many small dots arranged on a large sphere and a bowl-shaped surface, like data points of an AI model. "
   "A bridge of light connects the two halves. [DOCTOR] stands on the bridge; [HARU], [SIA] and [MOA] walk across it from the globe side toward the data side, [ROBO] and [FLY] follow. "+NOTEXT,
   '왼쪽 지구본의 금빛 항로와 오른쪽 AI 데이터 점 구름(공·그릇 모양)을 빛의 다리가 잇고, 박사와 하루·시아·모아가 건너간다')]),
 ('R07','하루의 3차원 실험실 ①~④ 머리 그림','3:2','1536×1024',['asst','sia','moa'],[
  ('hl1_coords','실험 ① 위도·경도를 좌표로','실험 ① 머리',
   "3:2 illustration, warm lab style. A tabletop holographic globe with x, y, z axes from its center. [HARU] demonstrates with a pointer, placing a glowing pin on the globe and a matching arrow from the center. "
   "Behind her, [SIA] and [MOA] copy her on their own smaller holographic globes, each placing a pin, looking focused. "+AXES,'하루가 홀로그램 지구본에 핀과 화살표를 꽂아 보이고, 시아·모아가 작은 지구본에서 따라 한다'),
  ('hl2_dot','실험 ② 화살표 두 개의 내적','실험 ② 머리',
   "3:2 illustration. Two long glowing arrows start from the center of a holographic globe toward two cities; [HARU] connects their tips with a dotted tunnel line through the globe and shows the angle between the arrows with a colored arc. "
   "[SIA] multiplies pairs of numbers on a small chalkboard with pictograms only (no digits), [MOA] peeks through the dotted tunnel like a telescope. "+AXES,'지구 중심에서 뻗은 두 화살표 사이 각을 하루가 호로 보여 주고, 시아는 칠판에 계산, 모아는 점선 터널을 망원경처럼 들여다본다'),
  ('hl3_angle','실험 ③ 꼭짓점의 각','실험 ③ 머리',
   "3:2 illustration. A big triangle drawn with glowing ropes on a globe; at one corner [HARU] holds two short arrows pointing along the two sides and a protractor between them. "
   "[SIA] stands at the second corner and [MOA] at the third, each copying her with their own arrows and protractors. "+NOTEXT,'지구본 위 빛나는 밧줄 삼각형의 세 꼭짓점에서 하루·시아·모아가 각각 화살표 두 개와 각도기로 각을 잰다'),
  ('hl4_circle','실험 ④ 북극 둘레의 원','실험 ④ 머리',
   "3:2 illustration. On top of a big globe, a ring of small flags is planted around the North Pole; [HARU] walks along the ring connecting flags with a measuring tape, first six flags, then many more. "
   "[SIA] adds more flags between them; [MOA] walks along the equator far below with a much longer tape, waving up at them. "+NOTEXT,'북극 둘레 깃발 고리를 하루가 줄자로 잇고, 시아는 깃발을 더 꽂고, 모아는 적도에서 긴 줄자를 끌며 손을 흔든다')]),
 ('R08','하루의 3차원 실험실 ⑤~⑦ 머리 그림과 연습장','3:2','1536×1024',['asst','sia','moa','x','doc'],[
  ('hl5_logexp','실험 ⑤ 판 위 화살표와 걷기','실험 ⑤ 머리',
   "3:2 illustration. [HARU] lays a small transparent flat board on top of a globe and draws one arrow on it; [SIA] checks with a carpenter's square that the arrow lies flat on the board; "
   "[MOA] walks on the globe surface following the arrow direction, leaving footprints along a curved path to a small island. "+NOTEXT,'하루가 지구본 위에 판을 대고 화살표를 그리고, 시아는 직각자로 확인, 모아는 화살표 방향으로 걸어 섬에 도착한다'),
  ('hl6_step','실험 ⑥ 평균 화살표로 한 걸음','실험 ⑥ 머리',
   "3:2 illustration. On a globe, [HARU] stands holding three colored arrows pointing to three islands and merges them into one bold arrow; she takes one big step along it. "
   "[SIA] averages three pebbles in a bowl (no digits), [MOA] looks down a deep hole in the globe toward a small red ball far below, shaking her head with a smile. "+NOTEXT,'하루가 세 섬을 가리키는 화살표 셋을 하나로 합쳐 한 걸음 가고, 모아는 땅속 깊이 있는 빨간 공(좌표 평균)을 내려다본다'),
  ('hl7_bowl','실험 ⑦ 그릇 모양 쌍곡면','실험 ⑦ 머리',
   "3:2 illustration. A big pink bowl-shaped surface on stilts above a round floor mat. [HARU] stands at the bottom of the bowl placing a purple dot; [SIA] climbs up the bowl wall placing a team-member dot; "
   "[MOA] stands on the floor mat below, catching the dots as they are projected down with a flashlight beam, the dots crowding near the mat's rim. "+NOTEXT,'분홍 그릇 바닥의 하루, 벽을 오르며 점을 놓는 시아, 아래 원판 매트에서 손전등 빛으로 눌러 내린 점을 받는 모아'),
  ('pr00_command','실전 연습장 — 구조 지휘실','practice/index.html 머리',
   "3:2 illustration. The rescue command room as a game control center: three big screens (a sea chart with two routes, a helicopter search circle, a globe with an airship and footprints). "
   "The reader's empty commander chair is in the center foreground facing the screens; [X1], [X2] and [X3] stand next to the three screens inviting the viewer; [DOCTOR] gives a thumbs-up. "+NOTEXT,'지휘실 화면 세 개(항로·수색 원·비행선) 앞에 빈 지휘관 의자가 있고, X1~X3가 화면 옆에서 손짓, 박사가 엄지를 든다')]),
 ('R09','실전 연습장 장면 그림','3:2','1536×1024',['x','robo','fly'],[
  ('pr01_route','장면 1 · 항로','실전 연습장 장면 1 머리',
   "3:2 illustration. A rescue ship on a calm ocean at the top of a big globe-shaped sea; [X1] at the helm steers along a curved glowing route while a dashed straight route drawn on a paper chart floats beside her as a hologram; [ROBO] on deck measures the paper chart with a ruler. "+NOTEXT,'구조선 키를 잡은 X1이 휘어진 빛 항로를 따라가고, 갑판의 주판봇은 종이 해도에 자를 댄다'),
  ('pr02_search','장면 2 · 수색 원','실전 연습장 장면 2 머리',
   "3:2 illustration. A small rescue helicopter flies a big circle over the curved ocean around a headquarters ship; a glowing ring marks the circle on the water. [X3] waves from the helicopter door holding a fuel gauge; [FLY] on the ship compares a ball, a flat board and a saddle model. "+NOTEXT,'헬기가 굽은 바다 위로 큰 원을 그리며 순찰하고, X3가 연료계를 들고 손을 흔든다. 초파리 연구원은 세 모형을 비교한다'),
  ('pr03_relay','장면 3 · 중계 지점','실전 연습장 장면 3 머리',
   "3:2 illustration. A relay airship above the globe with footprints of glowing steps leading to the true middle; a red flag far away on a continent marks the wrong average. [X2] in the gondola adjusts a step-size dial; [ROBO] runs toward the red flag with its abacus; [FLY] points at the airship. "+NOTEXT,'중계 비행선 곤돌라의 X2가 보폭 다이얼을 돌리고, 멀리 대륙의 빨간 깃발(잘못된 평균)로 주판봇이 달려간다')]),
]
RAT={'16:9':'16:9','3:2':'3:2'}
def md_req(r):
    rid,title,ratio,px,refs,imgs=r
    L=['# %s · %s'%(rid,title),'',
       '| 항목 | 내용 |','|---|---|',
       '| 대화 | ChatGPT 새 대화 하나에서 이 파일만 진행 |',
       '| 장수 · 비율 | %d장 · %s (%s) |'%(len(imgs),ratio,px),
       '| 첨부할 참고 그림 (refs/) | %s |'%', '.join(REF[k] for k in refs),
       '| 먼저 받은 그림 | R01을 받았다면 cover_01도 함께 첨부해 그림체를 맞춘다 |' if rid!='R01' else '| 먼저 | 이 요청을 가장 먼저 진행해 그림체를 정한다 |',
       '','## 1) 첫 메시지 — 참고 그림을 올리고 붙여 넣기','','```',
       '지금부터 웹페이지용 그림 %d장을 한 장씩 차례로 만들어 줘.'%len(imgs),
       '- 그림체: 첨부한 참고 그림의 캐릭터를 같은 외형으로, 16비트 RPG풍 픽셀아트로 (가로 1600 이상에서 그린 작고 촘촘한 픽셀. 작은 그림을 확대한 큰 네모 블록 금지, 매끈한 일러스트·벡터·3D 렌더 금지)',
       '- 비율 %s, 가로 %s'%(ratio,px.split('×')[0]+'px 이상'),
       '- 그림 안에 글자·숫자·로고를 넣지 말 것 (3D 좌표 도해는 축 끝의 작은 x, y, z 세 글자만 허용)',
       '- 배경은 밝고 깨끗하게, 무섭거나 위험해 보이는 장면은 금지 (조난 이야기지만 모두 안전하다)',
       '- 한 장을 만든 뒤 내가 "다음"이라고 하면 다음 장을 만들어 줘',
       '',
       '공통 영어 설정 (모든 그림에 적용):',
       'STYLE: '+STYLE,
       *[TOK[k] for k in TOK],
       'NEGATIVE: '+NEG,
       '```','']
    for i,(key,name,where,prompt,alt) in enumerate(imgs):
        L+=['## %d) %s — `%s`'%(i+2,name,key),'',
            '| 저장 이름 | 넣을 곳 | 대체 글(alt) |','|---|---|---|',
            '| img/raw/%s.png → img/%s.webp | %s | %s |'%(key,key,where,alt),'',
            '**붙여 넣기 ↓**','','```',
            ('(%d장째) '%(i+1) if i==0 else '다음. (%d장째) '%(i+1))+'%s, %s. Use the attached reference characters exactly. '%(RAT[ratio],'STYLE as above')+prompt,
            'NEGATIVE: as above.','```','']
    L+=['## 고칠 때 (같은 대화에서)','','```','Same characters, same 16-bit pixel-art style and composition. Change only: {고칠 점}. Still pixel art, still no text.','```','',
        '자주 쓰는 고칠 점: "faces are too small — make the characters 20% larger", "pixels look like big blocks — redraw with smaller, denser pixels", "remove all letters and numbers", "the silhouettes must stay solid dark navy with only their one colored item".','']
    return '\n'.join(L)
ALL=[]
for r in REQ:
    fn='%s_%s_%s.md'%(r[0],r[1].replace(' ','').replace('—','-').replace('·','_').replace('/','_')[:24],r[2].replace(':','x'))
    open(OUT+'/'+fn,'w').write(md_req(r))
    for i,im in enumerate(r[5]):ALL.append((r[0],i+1,im[0],im[1],r[2],r[3],im[2]))
n=len(ALL)
# 체크리스트
C=['# 저장 이름 체크리스트 (%d장)'%n,'','받는 대로 ☐를 ☑로 바꾼다. 원본은 `img/raw/`에 PNG 그대로, 페이지용은 아래 규격으로 변환한다.','',
   '| ☐ | 요청 | 순서 | 저장 이름 | 그림 | 비율 · 원본 | 페이지용 변환 | 넣을 곳 |','|---|---|---|---|---|---|---|---|']
for a in ALL:
    conv='1600×900 WebP ≤ 220 KB' if a[4]=='16:9' else '1200×800 WebP ≤ 180 KB'
    C.append('| ☐ | %s | %d | `%s` | %s | %s · %s | %s | %s |'%(a[0],a[1],a[2],a[3],a[4],a[5],conv,a[6]))
C+=['','## 받은 뒤','- 큰 네모 블록(작은 그림을 확대한 모양)이면 "고칠 때" 문장으로 다시 받는다. 2배로 확대해 얼굴·손·소품이 세밀해야 통과.',
    '- 변환: LANCZOS로 크기 맞춤 → 손실 WebP(품질 82 안팎). `image-rendering:pixelated` 직접 지정 금지(페이지의 px-fix v1이 처리).',
    '- cover_01을 받으면 표지(대체 표지 SVG)를 이 그림으로 바꾸고 `img/og_cover.png`(1200×630)를 다시 자른다. `cover_manifest.json` status → done.',
    '- 받은 파일을 이 대화에 올려 주면 Claude가 변환·배치·alt·커밋까지 진행한다.']
open(OUT+'/체크리스트_저장이름.md','w').write('\n'.join(C))
json.dump({'site':'https://adminmrobo.github.io/curved_space_lab/','repo':'adminmrobo/curved_space_lab','style':'16-bit RPG pixel art, high-res dense pixels','count':n,
  'images':[{'request':a[0],'order':a[1],'key':a[2],'title':a[3],'ratio':a[4],'raw':'img/raw/%s.png'%a[2],'web':'img/%s.webp'%a[2],'place':a[6]} for a in ALL]},
  open(OUT+'/manifest.json','w'),ensure_ascii=False,indent=1)
# 먼저 읽기
reqrows='\n'.join('| %s | %s | %s | %d장 | %s |'%(r[0],r[1],r[2],len(r[5]),', '.join('`%s`'%i[0] for i in r[5])) for r in REQ)
R='''# 굽은 지구 구조 작전 — GPT 이미지 생성 지시 묶음 v1

> 저장소 adminmrobo/curved_space_lab · 2026-12-03 · 그림 %d장 · 요청 %d개
> 화풍: 16비트 RPG 픽셀아트(가로 1600 이상에서 그린 작고 촘촘한 픽셀), 밝은 흰 연구실, 글자 없는 그림

## 왜 이렇게 많이
내용(대원·곡률·로그/지수 사상·쌍곡면)이 어려워서, 단계마다 "일상 장면 그림"과 "3차원 좌표 도해"를 함께 둡니다.
- **3D 좌표 도해 6장 (R02·R03)**: 지구 모양(중심 원점의 x·y·z축), 조난 신호가 위성을 거쳐 본부로 가는 길, 거리 세 개로 위치 찾기, 대원 = 중심을 지나는 평면, 땅속 평균과 지구 위 평균, 쌍곡면 연락망.
- **이야기·장면 그림 12장 (R04~R06)**: 프롤로그·세 섬·대결·아웃트로와 단계 ①~⑦ 일상 비유(귤과 고무줄, 남십자자리, 테이프 삼각형, 줄자 세 모형, 평평한 판, 고무줄 비행선, 끝없는 연락망), 정리 그림.
- **하루의 3차원 실험실 머리 그림 7장 (R07·R08)**: 하루가 시범, 시아·모아가 따라 하는 장면.
- **표지 2장(R01) + 실전 연습장 4장(R08·R09)**.

## 진행 순서
1. **R01을 먼저** 진행해 cover_01의 그림체를 확인합니다. 마음에 들면 이후 요청마다 cover_01을 참고 그림으로 함께 올립니다.
2. 요청 파일 하나 = ChatGPT 새 대화 하나. 파일의 "1) 첫 메시지"에 적힌 참고 그림(refs/)을 올리고 첫 블록을 붙여 넣은 뒤, 2)부터 한 블록씩 붙여 넣습니다(한 장씩 생성).
3. 받은 그림은 `체크리스트_저장이름.md`의 이름으로 저장합니다(원본 PNG → `img/raw/`).
4. 받은 파일을 Claude에게 올리면 WebP 변환·배치·대체 글·커밋까지 진행합니다.

| 요청 | 내용 | 비율 | 장수 | 저장 이름 |
|---|---|---|---|---|
%s

## refs/ 참고 그림
| 파일 | 누구 |
|---|---|
| ref_01_박사_3면도.png | 박사 |
| ref_02_조수하루_3면도.png | 조수 하루 |
| ref_03_초파리연구원_3면도.png | 초파리 연구원 |
| ref_04_주판봇.png | 주판봇 (모니터 머리·주판·무한궤도) |
| ref_05_인턴시아_표정4.png | 인턴 시아 (캐릭터 팩 표정 4종, 4배 확대) |
| ref_06_인턴모아_표정4.png | 인턴 모아 (캐릭터 팩 표정 4종, 4배 확대) |
| ref_07_미공개X1X2X3.png | 미공개 X1·X2·X3 실루엣 (색은 리본·안경·방울만) |
| ref_08_지금대체표지_구도참고.png | 지금 페이지의 대체 표지 — 구도 참고용 |

## 지킬 것
- 그림 안에 글자·숫자·로고 금지. 3D 좌표 도해는 축 끝의 작은 x, y, z만 허용(한국어 설명은 페이지 HTML에 씁니다).
- 조난 이야기지만 세 사람은 안전합니다. 폭풍·부상·침몰 같은 위험 장면은 넣지 않습니다.
- X1·X2·X3는 정식 공개 전이라 얼굴 없는 실루엣(흰 점 눈)으로만 그립니다.
- 실제 기관 마크(UN 깃발 등)·국기·상표는 넣지 않습니다.
- 캐릭터 이름·설정·그림의 저작권은 안상선에게 있습니다.
'''%(n,len(REQ),reqrows)
open(OUT+'/00_먼저_읽기.md','w').write(R)
# 금지 표현 검사
BAN=[''.join(map(chr,c)) for c in ([0xc218,0xd3ec,0xc790],[0xd1b5,0xd3ec,0xc790],[0xc0ac,0xb2e4,0xb9ac],[0xad00,0xd1b5],[0xce78])]
for f in os.listdir(OUT):
    if f.endswith(('.md','.json')):
        t=open(OUT+'/'+f).read()+f
        assert not any(b in t for b in BAN),f
Z=OUT+'.zip'
with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z:
    for root,_,fs in os.walk(OUT):
        for f in sorted(fs):z.write(os.path.join(root,f),os.path.relpath(os.path.join(root,f),os.path.dirname(OUT)))
print(n,'images',len(REQ),'requests',os.path.getsize(Z)//1024,'KB');print(sorted(os.listdir(OUT)))
