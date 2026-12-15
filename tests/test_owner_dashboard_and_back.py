"""Owner dashboard, Back order, and default dates moving to free days."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p,mobile=True)
        await C.login("Tristan John Pacis"); await C.js("go('home')")
        await C.c("All bookings on your equipment"); await C.pg.wait_for_timeout(200)
        print("dash screen:", await C.js("S.ui.s"), "| rate buttons:", await C.pg.locator("[data-a=rateR]").count(), "| back btn:", await C.pg.locator("header [data-a=back]").count())
        await C.pg.screenshot(path=str(HERE/"out"/"m_dash.png"))
        # deep back chain: home->detail->user->agree, then browser back x3
        await C.js("go('home')"); await C.js("go('detail',{id:'l1'})"); await C.js("go('user',{id:'u1'})"); await C.js("A.agsheet('terms')")
        seq=[]
        for k in range(5):
            await C.pg.go_back(); await C.pg.wait_for_timeout(300)
            try: seq.append((await C.js("S.ui.s"), await C.js("$('#sheet').classList.contains('on')")))
            except Exception: seq.append("LEFT APP"); break
        print("back sequence:",seq)
        # demo twice without reset: default dates shift
        b2,D=await new(p)
        await D.login("Ellyka Gail Pangusan")
        for k in range(2):
            await D.js("A.book('l5')"); d=await D.js("[T.bk.s,T.bk.e]"); await D.pg.check("[data-in=ag]"); await D.css("[data-a=pay]"); await D.js("modal('')")
            print("run",k+1,"default dates",d,"bookings on l5:",await D.js("S.bookings.filter(b=>b.l==='l5').length"))
        await D.js("A.book('l5')"); await D.pg.screenshot(path=str(HERE/"out"/"d_book_cal.png"),full_page=True)
        print("ERRS",C.errs,D.errs)
        await b.close(); await b2.close()
asyncio.run(main())
