import sys, asyncio
from playwright.async_api import async_playwright
# usage: shot.py page out w h [full] [scrollY]
page, out, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
full = len(sys.argv) > 5 and sys.argv[5] == 'full'
sel = sys.argv[5] if len(sys.argv) > 5 and sys.argv[5] not in ('full',) else None
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1, has_touch=(w < 600), is_mobile=(w < 600))
        pg = await ctx.new_page()
        msgs = []
        pg.on('console', lambda m: msgs.append(m.text) if m.type in ('error','warning') else None)
        pg.on('pageerror', lambda e: msgs.append('PAGEERROR '+str(e)))
        await pg.goto('http://127.0.0.1:8765/' + page)
        await pg.wait_for_timeout(600)
        # reveal everything & finish animations
        await pg.evaluate("document.querySelectorAll('.reveal,.slap').forEach(e=>e.classList.add('in'))")
        if full:
            H = await pg.evaluate('document.documentElement.scrollHeight')
            for y in range(0, H, 400):
                await pg.evaluate(f'window.scrollTo(0,{y})'); await pg.wait_for_timeout(60)
            await pg.evaluate('window.scrollTo(0,0)')
        if sel:
            await pg.evaluate("document.documentElement.style.scrollBehavior='auto'")
            await pg.evaluate(f"document.querySelector('{sel}').scrollIntoView()"); await pg.evaluate('window.scrollBy(0,-90)')
        await pg.wait_for_timeout(2800)
        ow = await pg.evaluate('[document.documentElement.scrollWidth, innerWidth]')
        await pg.screenshot(path=out, full_page=full)
        print(page, w, 'scrollW/innerW', ow, msgs[:5])
        await b.close()
asyncio.run(main())
