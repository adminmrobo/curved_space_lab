import asyncio,sys,os
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
async def main(page,W,out,sel=None):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':W,'height':900});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.route('**/fonts.*/**',lambda r:r.abort())
        await pg.goto('file://'+ROOT+'/'+page);await pg.wait_for_timeout(1200)
        print('errors',[e for e in errs if 'ERR_FAILED' not in e][:5]); print('scrollW',await pg.evaluate('document.documentElement.scrollWidth'))
        if sel:
            for s in sel.split(','):
                el=await pg.query_selector(s);await el.scroll_into_view_if_needed();await pg.wait_for_timeout(400);await el.screenshot(path=out.replace('.png','_'+s.strip('#.')+'.png'))
        else: await pg.screenshot(path=out,full_page=False)
        await b.close()
asyncio.run(main(sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4] if len(sys.argv)>4 else None))
