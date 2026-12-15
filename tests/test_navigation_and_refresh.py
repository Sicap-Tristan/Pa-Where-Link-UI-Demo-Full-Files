"""Refresh in the middle of a flow and the phone Back gesture."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p,mobile=True)
        await C.login("Ellyka Gail Pangusan")
        # book screen refresh
        await C.js("A.book('l5')"); await C.c("Delivery +₱250"); await C.pg.reload(); await C.pg.wait_for_timeout(500)
        print("after reload on book:", await C.js("S.ui.s"), "| delivery kept:", await C.js("T.bk&&T.bk.del"), "| crash:", C.errs[:1])
        # phone bottom CTA total
        t=await C.pg.locator(".cta").inner_text(); print("phone CTA:", t.replace("\n"," | "))
        # verification mid-step refresh (new user)
        await C.js("S.me=null;go('signup')"); await C.pg.fill("#f-name","Test User"); await C.pg.fill("#f-email","t@t.ph"); await C.pg.check("#f-ag"); await C.css("[data-a=signup]")
        await C.pg.fill("#v-ph","09171234567"); await C.css("[data-a=otp]"); await C.pg.reload(); await C.pg.wait_for_timeout(500)
        print("verify after reload:", await C.js("S.ui.s"), (await C.body())[:120].replace("\n"," | "))
        # modal open + reload
        await C.login("Ellyka Gail Pangusan"); await C.js("A.agsheet('terms')"); await C.pg.reload(); await C.pg.wait_for_timeout(400)
        print("modal after reload open:", await C.js("document.querySelector('#sheet').classList.contains('on')"))
        # browser back gesture
        await C.js("go('home')"); await C.js("go('detail',{id:'l5'})"); await C.pg.wait_for_timeout(200)
        await C.pg.go_back(); await C.pg.wait_for_timeout(500)
        print("browser back from detail -> url:", C.pg.url[:60], "screen:", await C.js("typeof S!=='undefined'&&S.ui.s").catch(lambda e:'gone') if False else '')
        try: print("screen after browser back:", await C.js("S.ui.s"))
        except Exception as e: print("page left app:", str(e)[:80])
        print("ERRS",C.errs)
        await b.close()
asyncio.run(main())
