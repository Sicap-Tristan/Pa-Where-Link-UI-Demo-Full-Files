"""Double booking, past dates, 30-day limit, duplicate/invalid email, listing price limits, escaped input."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def book(C,lid,s,e,deliv=False):
    await C.js(f"A.book('{lid}')"); await C.pg.wait_for_timeout(150)
    await C.pg.fill("#d-s",s); await C.pg.locator("#d-s").dispatch_event("input")
    await C.pg.fill("#d-e",e); await C.pg.locator("#d-e").dispatch_event("input")
    if deliv: await C.c("Delivery +₱250")
    await C.pg.check("[data-in=ag]")
    n0=await C.js("S.bookings.length")
    await C.css("[data-a=pay]")
    n1=await C.js("S.bookings.length"); t=await C.js("document.querySelector('#toast').textContent")
    await C.js("modal('')")
    return n1>n0,t
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        R=[]
        await C.login("Ellyka Gail Pangusan")
        print("seed Yamaha bookings:",await C.js("JSON.stringify(S.bookings.filter(b=>b.l==='l5').map(b=>[b.s,b.e,b.st,b.r]))"))
        print("seed all:",await C.js("JSON.stringify(S.bookings.map(b=>[b.id,b.l,b.s,b.e,b.st,b.r]))"))
        ok,t=await book(C,'l5','2026-12-22','2026-12-23'); R.append(('overlap with existing request same renter',ok,t))
        ok,t=await book(C,'l5','2026-12-20','2026-12-18'); R.append(('return before pickup',ok,t))
        ok,t=await book(C,'l5','2026-11-01','2026-11-03'); R.append(('past dates',ok,t))
        ok,t=await book(C,'l5','2027-06-01','2027-12-31'); R.append(('7 month booking',ok,t))
        ok,t=await book(C,'l5','2026-12-18','2026-12-18'); R.append(('same day',ok,t))
        # someone else overlapping
        await C.login("Clark Andrei Nario")
        ok,t=await book(C,'l5','2026-12-18','2026-12-19'); R.append(('Clark overlaps Ellyka dates',ok,t))
        for r in R: print(r)
        # owner accepting two overlapping
        await C.login("Tristan John Pacis")
        print("Tristan pending:",await C.js("JSON.stringify(obs().filter(b=>b.st==='requested').map(b=>[b.id,b.s,b.e,U(b.r).name]))"))
        # pending user
        await C.login("Lawrence Dominique Avendano")
        await C.js("go('detail',{id:'l5'})"); print("Lawrence detail CTA:", "Verification in review" in await C.body())
        # admin
        await C.login("Admin (Group 4)"); await C.js("go('detail',{id:'l5'})"); print("Admin CTA:", "Admins can" in await C.body())
        # owner own listing
        await C.login("Tristan John Pacis"); await C.js("go('detail',{id:'l5'})"); print("Own listing CTA:", "This is your listing" in await C.body())
        # duplicate signup and XSS
        await C.js("S.me=null;go('signup')")
        X='<img src=x onerror="window.__x=(window.__x||0)+1">'
        await C.pg.fill("#f-name",X); await C.pg.fill("#f-email","ellyka@demo.ph"); await C.pg.check("#f-ag"); await C.css("[data-a=signup]")
        print("dup email allowed:", await C.js("S.users.filter(u=>u.email==='ellyka@demo.ph').length"))
        await C.js("go('login')"); await C.pg.wait_for_timeout(200)
        await C.js("go('profile')"); await C.pg.wait_for_timeout(200)
        print("XSS fired (name):", await C.js("window.__x||0"))
        # bad email
        await C.js("S.me=null;go('signup')"); await C.pg.fill("#f-name","A"); await C.pg.fill("#f-email","notanemail"); await C.pg.check("#f-ag"); await C.css("[data-a=signup]")
        print("bad email accepted:", await C.js("S.users.some(u=>u.email==='notanemail')"))
        # negative rate listing as Tristan
        await C.login("Tristan John Pacis"); await C.js("go('newl')")
        await C.pg.fill("#n-name","Neg test"); await C.pg.fill("#n-rate","-500"); await C.pg.fill("#n-sn","X1")
        await C.photo("[data-a=pick][data-k=ph]"); await C.pg.check("#n-ag"); await C.css("[data-a=saveL]")
        print("negative rate listing:", await C.js("S.listings.some(l=>l.rate<0)"))
        await C.js("go('newl')"); X2='<img src=x onerror="window.__y=1">'
        await C.pg.fill("#n-name",X2); await C.pg.fill("#n-rate","999999999"); await C.pg.fill("#n-sn",X2); await C.pg.fill("#n-cap",X2); await C.pg.fill("#n-pk",X2)
        await C.photo("[data-a=pick][data-k=ph]"); await C.pg.check("#n-ag"); await C.css("[data-a=saveL]")
        await C.login("Admin (Group 4)"); await C.js("go('admin')"); await C.pg.wait_for_timeout(200)
        lid=await C.js("S.listings[S.listings.length-1].id"); await C.js(f"A.apL('{lid}')")
        for s in ["go('search')","go('detail',{id:'"+lid+"'})","S.ev='map';go('search')","go('home')"]:
            await C.js(s); await C.pg.wait_for_timeout(150)
        print("XSS fired (listing):", await C.js("window.__y||0"))
        print("huge rate shows:", "999,999,999" in await C.body())
        print("ERRS",C.errs, "DIALOGS",C.dialogs)
        await b.close()
asyncio.run(main())
