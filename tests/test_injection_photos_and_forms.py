"""Injection through photo fields, search, category and profile forms."""
import asyncio, os, json
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        print("listing keys:", await C.js("Object.keys(S.listings[0]).join(',')"))
        print("user keys:", await C.js("Object.keys(S.users[3]).join(',')"))
        print("booking keys:", await C.js("Object.keys(S.bookings[0]).join(',')"))
        print("pay/disp/msgs sample:", await C.js("JSON.stringify([S.pay[0],S.disp[0],Object.keys(S.msgs)[0]])"))
        await C.js("window.__h=[];window.__x=k=>__h.push(k)")
        bad='x" onerror="__x(\'IMG\')'
        await C.js(f"""S.listings.forEach(l=>{{l.ph=[{json.dumps(bad)}]}});S.users.forEach(u=>{{for(const k in u) if(typeof u[k]==='string'&&(u[k].startsWith('data:')||/pic|av|photo|img|idp|self/i.test(k))) u[k]={json.dumps(bad)}; u.pic={json.dumps(bad)};u.idImg={json.dumps(bad)};u.selfie={json.dumps(bad)} }});
        S.bookings.forEach(b=>{{for(const k in b) if(Array.isArray(b[k])) b[k]=b[k].map(_=>{json.dumps(bad)})}})""")
        for uid in [None,'u1','u3','u4','admin','u2']:
            for s in ['home','search','detail','user','profile','bookings','admin','dash','equip','book']:
                try: await C.js(f"S.me={json.dumps(uid) if uid else 'null'};T.bk=null;S.ui={{s:'{s}',p:{{id:'{'u1' if s=='user' else 'l1'}'}}}};render()")
                except Exception as e: pass
        await C.pg.wait_for_timeout(500); print("IMG executed:", len(await C.js("__h"))); await C.pg.reload(); await C.pg.wait_for_timeout(400); await C.js("window.__h=[];window.__x=k=>__h.push(k)")
        # search query + category reflection through UI
        await C.js("__h=[];S.me='u3';go('search')")
        q='"><img src=x onerror=__x(\'Q\')>'
        inp=C.pg.locator("#q"); 
        if await inp.count():
            await inp.fill(q); await inp.press("Enter"); await C.pg.wait_for_timeout(300)
        await C.js("render()"); await C.js(f"S.q={json.dumps(q)};S.cat={json.dumps(q)};go('search');go('home')"); await C.pg.wait_for_timeout(300)
        print("search/cat executed:", await C.js("__h"))
        # email login reflection, chat, profile fields via UI
        await C.js("__h=[];S.me='u3';go('profile')")
        ids=await C.js("[...document.querySelectorAll('main input,main textarea,main select')].map(e=>e.id)"); print("profile fields:",ids)
        P='"><img src=x onerror=__x(\'PF\')>'
        for i in ids:
            el=C.pg.locator('#'+i)
            tag=await el.evaluate("e=>e.tagName+':'+(e.type||'')")
            if tag.startswith('SELECT'): await el.evaluate(f"e=>{{const o=document.createElement('option');o.value={json.dumps(P)};o.textContent='x';e.appendChild(o);e.value={json.dumps(P)}}}")
            elif 'file' in tag or 'checkbox' in tag: continue
            else: await el.fill(P)
        await C.css("[data-a=saveP]")
        for s in ['profile','home','user','search','admin','bookings']:
            await C.js(f"S.ui={{s:'{s}',p:{{id:'u3'}}}};render()")
        await C.js("S.me='admin';go('abook');go('admin');go('home')"); await C.js("S.me='u1';go('home');go('dash')")
        await C.pg.wait_for_timeout(300); print("profile-field executed:", await C.js("__h"), "| addr:", await C.js("JSON.stringify(U('u3').addr)"))
        print("ERRS",C.errs[:3]); await b.close()
asyncio.run(main())
