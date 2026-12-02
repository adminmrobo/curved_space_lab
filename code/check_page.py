# 브라우저 검사: python3 code/check_page.py  (playwright + Chrome)
# 390·1280px 가로 넘침, 콘솔 오류, 빈 캐릭터 그림, 지식 색인, 연습장 미션 판정(조작 전 미통과 → 정답 조작 후 통과), 금지 표현 0건
import asyncio,sys,os,glob
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 금지 표현은 글자 번호로만 적는다(이 파일 자체에도 글자가 남지 않게)
BAN=[''.join(map(chr,c)) for c in ([0xc218,0xd3ec,0xc790],[0xd1b5,0xd3ec,0xc790],[0xc218,0xd559,0xc744,0x20,0xd3ec,0xae30],[0xc0ac,0xb2e4,0xb9ac],[0xad00,0xd1b5],[0xce78])]
async def main():
    bad=0
    for f in glob.glob(ROOT+'/**/*',recursive=True):
        if '/.git/' in f or not os.path.isfile(f) or not f.endswith(('.html','.js','.md','.json','.py','.css')):continue
        t=open(f,encoding='utf8',errors='ignore').read();hit=[b for b in BAN if b in t]+[b for b in BAN if b in os.path.basename(f)]
        if hit:bad+=1;print('FAIL 금지 표현',os.path.relpath(f,ROOT),len(hit),'종')
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
        for page in ('index.html','practice/index.html'):
            for W in (390,1280):
                pg=await b.new_page(viewport={'width':W,'height':900});errs=[]
                pg.on('pageerror',lambda e:errs.append(str(e)))
                pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
                await pg.route('**/fonts.*/**',lambda r:r.abort())
                await pg.goto('file://'+ROOT+'/'+page);await pg.wait_for_timeout(1000)
                sw=await pg.evaluate('document.documentElement.scrollWidth')
                emp=await pg.evaluate("[...document.querySelectorAll('img')].filter(i=>!i.getAttribute('src')).length")
                pix=await pg.evaluate("[...document.querySelectorAll('[style]')].filter(e=>/image-rendering\\s*:\\s*pixelated/.test(e.getAttribute('style'))&&e.tagName!=='IMG').length")
                fix=await pg.evaluate("!!document.getElementById('px-fix-js')")
                if page=='index.html':
                    kg=await pg.evaluate("!!document.querySelector('#kg-mount')&&document.querySelector('#kg-mount').children.length>0")
                    q=await pg.evaluate("document.querySelectorAll('.quiz .q').length")
                    r=await pg.evaluate("[window.__lab.eta(1).steps,window.__lab.eta(2.1).done?1:0]")
                    # 하루의 3차원 실험실: 단계마다 시아·모아 문제에 정답을 넣고 확인 → 모두 "실험 완료"
                    hl=await pg.evaluate("""()=>{let done=0,tasks=0;Object.keys(HL.LABS).forEach(k=>{const el=document.querySelector('[data-hlab='+k+']'),cfg=HL.LABS[k];
                      cfg.steps.forEach((sp,i)=>{el.querySelectorAll('.hl-dots button')[i].click();if(!sp.task)return;tasks++;const inp=el.querySelector('.hl-task input');inp.value=String(sp.task.ans);el.querySelector('[data-k=chk]').click();});
                      if(/실험 완료/.test(el.querySelector('.hl-prog').textContent))done++;});return [done,Object.keys(HL.LABS).length,tasks];}""")
                    ok=sw<=W and not errs and emp==0 and kg and q>=9 and r==[18,0] and fix and pix==0 and hl[0]==hl[1]==7 and hl[2]==14
                    print(('OK  ' if ok else 'FAIL'),page,W,'px · 가로',sw,'· 오류',errs[:3],'· 빈 그림',emp,'· 색인',kg,'· 퀴즈',q,'· 경사하강',r,'· 3차원 실험실 완료',hl,'· px-fix',fix)
                else:
                    pre=await pg.evaluate("window.__prac.pre()")
                    r=await pg.evaluate("""()=>{const o=[];const R=window.__prac;
                      o.push(!!R.route({la1:60,lo1:0,la2:60,lo2:170}).m1);o.push(!!R.route({la1:0,lo1:10,la2:0,lo2:100}).m2);o.push(!!R.route({la1:38,lo1:127,la2:-38,lo2:-53}).m3);
                      o.push(!!R.search({kind:'sphere',Rk:6371,r:4000}).m1);o.push(!!R.search({kind:'saddle',Rk:2000,r:3000}).m2);o.push(!!R.search({kind:'flat',Rk:20000,r:1000}).m3);
                      o.push(!!R.relay({set:'isl',lon3:73.51,eta:1,start:'hq'}).m1);o.push(!!R.relay({eta:2.3}).m2);o.push(!!R.relay({set:'date',lon3:-175,eta:1}).m3);return o;}""")
                    ok=sw<=W and not errs and emp==0 and pre==[0,0,0] and all(r) and fix and pix==0
                    print(('OK  ' if ok else 'FAIL'),page,W,'px · 가로',sw,'· 오류',errs[:3],'· 빈 그림',emp,'· 조작 전 통과',pre,'· 미션',r)
                bad+=0 if ok else 1
        await b.close()
    print('금지 표현 검사 완료');sys.exit(1 if bad else 0)
asyncio.run(main())
