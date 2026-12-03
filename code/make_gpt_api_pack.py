# GPT 이미지 API 작업 꾸러미 만들기 (사용자 예시 형식: gpt_images.py + jobs.jsonl + refs/ + 00_안내.txt)
import os,json,shutil,zipfile,re
from PIL import Image
SRC=open('/home/claude/gptpack/make.py').read()
ns={}
# make.py의 장면 정의(REQ)와 상수만 가져온다
code=SRC[SRC.index('STYLE=('):SRC.index('RAT={')]
exec(code,ns)
REQ=ns['REQ']
OUT='/home/claude/apipack/curved_space_lab_GPT이미지_API꾸러미_v1'
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'/refs');os.makedirs(OUT+'/out')
EX='/tmp/ex2/refs/'
for f in ['haru_sheet.png','sia_sheet.png','moa_sheet.png','doctor_sheet.png','fruitfly_sprites_6.png','jupanbot_ref_genspark_v0.png']:
    shutil.copy(EX+f,OUT+'/refs/'+f)
B='/home/claude/adminmrobo/ahnboat_lab_explainer/packs/character/character_pack/webp/192/'
S=384;o=Image.new('RGB',(S*3,S),'white')
for i,k in enumerate(['x1/x1_e13','x2/x2_e13','x3/x3_e13']):
    im=Image.open(B+k+'.webp').convert('RGBA').resize((S,S),Image.NEAREST);bg=Image.new('RGBA',(S,S),'white');bg.alpha_composite(im);o.paste(bg.convert('RGB'),(i*S,0))
o.save(OUT+'/refs/x123_silhouettes.png',optimize=True)
Image.open('/home/claude/curved_space_lab/img/og_cover.png').convert('RGB').save(OUT+'/refs/curved_cover_layout_ref.png',optimize=True)

STYLE=("Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels "
"(about 2 screen pixels per art pixel at 1600 px width — not a small image enlarged into big square blocks), rich detail in faces, hands, clothes and props, "
"bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector or 3D-render look. "
"Bright, clean, friendly colors; white laboratory or open sky and sea. Match the attached references' colors and proportions in this pixel style.")
CH={
'HARU':"Haru (adult lab assistant in her twenties, long straight pink hair with navy streaks and exactly one thick navy streak down the center of the bangs, exactly two round hair buns on top, small ahoge, big blue eyes), wearing lavender hoodie with white drawstrings over a white t-shirt, open white knee-length lab coat",
'SIA':"Sia (adult intern in her twenties, long straight jet-black hair, no hair accessories at all, gray eyes, small silver stud earrings), wearing charcoal-black long-sleeved ankle-length maid dress, large gray bow at the collar, long white frilled apron",
'MOA':"Moa (adult intern in her twenties, long ash-beige wavy hair, exactly one white frilled headband and one white ribbon over her left ear (on the viewer's right), amber eyes), wearing camel knit cardigan over a white blouse, red and navy plaid bow tie, white frilled apron, long navy skirt",
'DOCTOR':"the Professor (adult male scientist in his thirties, dark charcoal spiky hair with a white streak at the front, thick black eyebrows, teal rectangular glasses), wearing white lab coat over a black vest, white shirt and black tie",
'FLY':"the Fruit Fly researcher (tiny cartoon fruit fly, large red compound eyes, retro dark blue helmet with a yellow-white stripe, colorful dangling cables, tiny white lab coat, translucent wings)",
'ROBO':"AbaBot (boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, gray segmented arms, small tank treads, often holding a wooden abacus)",
'X1':"X1 (an unrevealed girl drawn only as a cute solid very dark navy-black silhouette with two round white dot eyes and pink blush, long side ponytail with a big bright pink bow — the bow is her only colored part)",
'X2':"X2 (same dark navy silhouette style, round beret, short hair, round glasses whose lenses glint teal — the only colored part)",
'X3':"X3 (tiny, same dark navy silhouette style, cat-ear hood, oversized coat covering the hands, two small yellow bells on the hood strings — the only colored part)"}
NAME={'HARU':'Haru','SIA':'Sia','MOA':'Moa','DOCTOR':'the Professor','FLY':'the Fruit Fly researcher','ROBO':'AbaBot','X1':'X1','X2':'X2','X3':'X3'}
REFS={'HARU':'haru_sheet.png','SIA':'sia_sheet.png','MOA':'moa_sheet.png','DOCTOR':'doctor_sheet.png','FLY':'fruitfly_sprites_6.png','ROBO':'jupanbot_ref_genspark_v0.png','X1':'x123_silhouettes.png','X2':'x123_silhouettes.png','X3':'x123_silhouettes.png'}
SIZE={'16:9':'1536x864','3:2':'1536x1024'}
SOFT=[('distress beacon','signal lamp'),('distress','signal'),('stranded ','parked '),('rescue ship','white ship'),('rescue helicopter','small helicopter'),('rescue','team'),
      ('digging with a tiny shovel, embarrassed','sitting with a tiny shovel, smiling sheepishly'),('a deep hole in the globe','a small window in the globe'),('pajamas over his lab coat','a cardigan over his lab coat')]
def conv(p):
    used=[k for k in CH if '['+k+']' in p]
    for k in CH:p=p.replace('['+k+']',NAME[k])
    p=p.replace('[ROBO]','AbaBot')
    return p,used
jobs=[];part=0
for r in REQ:
    part+=1
    rid,title,ratio,px,refk,imgs=r
    for key,name,where,prompt,alt in imgs:
        scene,used=conv(prompt)
        kind='diagram' if key.startswith('g') else 'scene'
        head=('Website cover illustration, wide 16:9.' if key.startswith('cover') else 'Educational 3D-coordinate diagram illustration, %s.'%('wide 16:9' if ratio=='16:9' else '3:2') if kind=='diagram' else 'Comic-style illustration, %s.'%('wide 16:9' if ratio=='16:9' else '3:2'))
        chars=('Characters: '+'; '.join(CH[k] for k in used)+'.') if used else ''
        keep='Keep each lab character\'s look from the attached character sheets (face, hair, colors, accessories). X1, X2 and X3 stay faceless dark silhouettes with white dot eyes.' if used else ''
        tail='Keep faces and hands near the center. A friendly, wholesome scene; everyone is safe. '+('Only the three axis tips may carry the tiny letters x, y and z; no other text, letters, numbers or logos.' if ('axis' in scene or 'axes' in scene) else 'No text, letters, numbers or logos in the image.')
        P='\n'.join(x for x in [head,STYLE,keep,'Scene: '+scene,chars,tail] if x)
        s=scene
        for a,b in SOFT:s=s.replace(a,b)
        s=re.sub(r'\s+',' ',s)
        PS='\n'.join(x for x in [head,STYLE,keep,'Scene: '+s,('Characters: '+'; '.join(CH[k].split(' (')[0]+' as in the attached sheets' for k in used)+'.') if used else '',tail] if x)
        refs=[]
        for k in used:
            if REFS[k] not in refs:refs.append(REFS[k])
        if key.startswith('cover'):refs.append('curved_cover_layout_ref.png')
        jobs.append({'key':key,'use':name,'part':part,'request':rid,'alt':alt,'size':SIZE[ratio],'refs':refs,'after':None,'prompt':P,'prompt_soft':PS,'place':where,
                     'web':'img/%s.webp'%key,'web_size':'1600x900' if ratio=='16:9' else '1200x800'})
with open(OUT+'/jobs.jsonl','w',encoding='utf-8') as f:
    for j in jobs:f.write(json.dumps(j,ensure_ascii=False)+'\n')
shutil.copy('/tmp/ex2/gpt_images.py',OUT+'/gpt_images.py')
n=len(jobs)
rows='\n'.join('  %-3s %-22s %-9s %s'%(j['request'],j['key'],j['size'],j['use']) for j in jobs)
G=f'''굽은 지구 구조 작전 (curved_space_lab) — GPT 이미지 API 작업 꾸러미 v1

그림 {n}장 · 참고 그림 {len(os.listdir(OUT+'/refs'))}개 · 화풍 16비트 RPG 픽셀아트(가로 1600 이상에서 그린 작고 촘촘한 픽셀)
구성: 표지 2 · 3D 좌표 도해 6(지구 모양·조난 신호·위치 찾기·대원 평면·지구 위 평균·쌍곡면) · 이야기·장면 12 · 하루의 3차원 실험실 7 · 실전 연습장 4

1) 한 번만:  pip install openai pillow
   API 키는 환경 변수로만 넣습니다(파일·대화·저장소에 적지 않기).
     macOS/Linux:  export OPENAI_API_KEY="키"
     Windows(PowerShell):  $env:OPENAI_API_KEY="키"
2) 이 zip을 푼 폴더에서:
     python gpt_images.py . --dry-run        장수와 어림 비용 보기
     python gpt_images.py . --limit 2        먼저 표지 2장 시험 → out/ 폴더에서 그림체 확인
     python gpt_images.py . --budget 10      나머지(10달러 넘으면 멈춤, 다시 실행하면 이어서)
     python gpt_images.py . --only g01_earth_xyz,g02_signal    몇 장만 다시
3) 다 되면 out/ 폴더(와 log.csv)를 zip으로 묶어 보내 주세요. 파일 이름은 그대로 둡니다.
   받으면 Claude가 1600×900·1200×800 WebP로 줄여 페이지 자리에 넣고 대체 글·커밋까지 합니다.

- 결과: out/<키>.webp, 기록: log.csv. 중간에 멈춰도 다시 실행하면 이미 만든 그림은 건너뜁니다.
- 모델 기본값은 gpt_images.py의 값(gpt-image-2.6-flare, 품질 medium). 바꾸려면 --model, --quality.
- 막힌 그림(moderation_blocked)은 더 짧고 순한 판(prompt_soft: 조난·구조 같은 말을 신호·팀으로 바꾼 판)으로 한 번만 더 시도합니다.
  그래도 막히면 log.csv에 '막힘'으로 남습니다. 그 목록을 보내 주시면 문장을 고쳐 다시 드립니다.
- 3D 좌표 도해는 축 끝의 x, y, z 세 글자만 허용하고, 한국어 설명은 페이지 HTML에 씁니다.
- refs/ 의 캐릭터 시트는 비공개 자료입니다. 이 zip을 공개 저장소나 다른 곳에 올리지 마세요.
- jobs.jsonl의 place(넣을 곳)·alt(대체 글)·web(페이지용 파일 이름)은 배치할 때 씁니다.

그림 목록 (요청 · 키 · 크기 · 내용)
{rows}
'''
open(OUT+'/00_안내.txt','w',encoding='utf-8').write(G)
BAN=[''.join(map(chr,c)) for c in ([0xc218,0xd3ec,0xc790],[0xd1b5,0xd3ec,0xc790],[0xc0ac,0xb2e4,0xb9ac],[0xad00,0xd1b5],[0xce78])]
for f in ['00_안내.txt','jobs.jsonl']:
    t=open(OUT+'/'+f,encoding='utf-8').read();assert not any(b in t for b in BAN),f
print(n,'jobs')
