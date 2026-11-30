from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':420,'height':900}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/b50/index.html#c1'); pg.wait_for_timeout(500)
    for n in range(1,601):
        pg.goto(f'file:///home/claude/b50/index.html#c{n}'); pg.reload(); pg.wait_for_timeout(200)
        t=pg.evaluate("document.querySelector('.qmeta .pill').textContent")
        if t!=f'Câu {n}': errs.append(f'mismatch {n} {t}')
        for tv in (0.1,3,6,9,11.9): pg.evaluate(f"window.__T({tv})"); pg.wait_for_timeout(60)
        nopt=pg.evaluate("document.querySelectorAll('.opt').length")
        if nopt<2: errs.append(f'opts {n}')
    # interaction on 36
    pg.goto('file:///home/claude/b50/index.html#c36'); pg.reload(); pg.wait_for_timeout(500)
    pg.click('.opt >> nth=3'); pg.wait_for_timeout(200)
    print('ex cards',pg.evaluate("document.querySelectorAll('.ex').length"))
    pg.screenshot(path='/tmp/full36.png')
    print('errors',errs[:10]); b.close()
