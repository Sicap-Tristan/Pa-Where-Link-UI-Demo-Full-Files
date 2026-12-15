"""Book, chat, accept, release, return, payout, withdraw, review, report, admin decision, cancel, reset."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def toast(C): return await C.js("document.querySelector('#toast').textContent")
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        # Ellyka books Bluetti (Tristan's, power station) pickup
        await C.login("Ellyka Gail Pangusan")
        await C.js("A.book('l6')"); await C.pg.check("[data-in=ag]"); await C.css("[data-a=pay]"); await C.js("modal('')")
        bid=await C.js("S.bookings[S.bookings.length-1].id"); print("booked",bid, await C.js(f"B('{bid}').st"))
        # renter bookings screen buttons
        await C.js("go('bookings')"); card=await C.js(f"[...document.querySelectorAll('[data-i=\"{bid}\"]')].map(e=>e.dataset.a)"); print("renter actions requested:",card)
        # notif
        await C.js("go('notifs')"); print("renter notifs:", (await C.body()).count("waiting"))
        # chat
        await C.js(f"A.chat('b:{bid}')"); await C.pg.fill("#c-t","Hello <b>owner</b>"); await C.pg.keyboard.press("Enter"); await C.pg.wait_for_timeout(200)
        print("chat msg shown escaped:", "Hello <b>owner</b>" in await C.body())
        await C.js("go('inbox')"); print("inbox has thread:", "Bluetti" in await C.body())
        # favorite
        await C.js("go('detail',{id:'l1'})"); fv=await C.pg.locator("[data-a=fav]").count(); print("fav buttons on detail:",fv)
        if fv: await C.css("[data-a=fav]"); print("fav list:", await C.js("JSON.stringify(S.fav)"))
        await C.js("S.cat='Saved';go('search')"); print("Saved filter shows:", "Honda EU22i" in await C.body())
        await C.js("S.cat='All'")
        # Tristan: accept, release, return
        await C.login("Tristan John Pacis")
        await C.js(f"A.accept('{bid}')"); print("after accept:", await C.js(f"B('{bid}').st"))
        await C.js("go('home')"); acts=await C.js(f"[...document.querySelectorAll('[data-i=\"{bid}\"]')].map(e=>e.dataset.a)"); print("owner actions confirmed:",acts)
        await C.js(f"A.release('{bid}')"); await C.css("#sheet [data-a=doRel]"); print("release w/o photo toast:", await toast(C))
        await C.photo("#sheet [data-a=pick]"); await C.css("#sheet [data-a=doRel]"); print("after release:", await C.js(f"B('{bid}').st"))
        await C.js("go('home')"); acts=await C.js(f"[...document.querySelectorAll('[data-i=\"{bid}\"]')].map(e=>e.dataset.a)"); print("owner actions active:",acts)
        bal0=await C.js("bal()")
        await C.js(f"A.ret('{bid}')"); await C.photo("#sheet [data-a=pick]"); await C.css("#sheet [data-a=doRet]"); print("after return:", await C.js(f"B('{bid}').st"))
        print("balance", bal0, "->", await C.js("bal()"), "expected +", 950*2*0.9)
        await C.js("go('home')"); acts=await C.js(f"[...document.querySelectorAll('[data-i=\"{bid}\"]')].map(e=>e.dataset.a)"); print("owner actions completed:",acts)
        await C.js(f"A.rateR('{bid}')"); await C.css("#sheet [data-a=doRR]")
        await C.js("go('home')"); acts=await C.js(f"[...document.querySelectorAll('[data-i=\"{bid}\"]')].map(e=>e.dataset.a)"); print("owner actions after rate:",acts)
        await C.js("go('payouts')"); await C.css("[data-a=wd]"); print("withdraw toast:", await toast(C)); await C.css("[data-a=wd]"); print("withdraw again:", await toast(C))
        # Ellyka review + report
        await C.login("Ellyka Gail Pangusan"); await C.js("go('bookings')")
        acts=await C.js(f"[...document.querySelectorAll('[data-i=\"{bid}\"]')].map(e=>e.dataset.a)"); print("renter actions completed:",acts)
        await C.js(f"A.review('{bid}')"); await C.css("#sheet [data-a=star]",2); await C.pg.fill("#r-t","Worked great <script>"); await C.css("#sheet [data-a=doRev]")
        await C.js("go('bookings')"); acts=await C.js(f"[...document.querySelectorAll('[data-i=\"{bid}\"]')].map(e=>e.dataset.a)"); print("renter actions after review:",acts)
        print("reviews on bid:", await C.js(f"S.reviews.filter(r=>r.b==='{bid}').length"))
        await C.js(f"A.report('{bid}')"); await C.css("#sheet [data-a=doRep]"); print("empty report toast:",await toast(C))
        await C.pg.fill("#rp-t","Scratch on the casing"); await C.css("#sheet [data-a=doRep]"); print("disp count:", await C.js("S.disp.length"))
        # cancel flow on seeded b2 (requested) and confirmed b1
        await C.js("go('bookings')"); 
        for x in ['b1','b2']:
            acts=await C.js(f"[...document.querySelectorAll('[data-i=\"{x}\"]')].map(e=>e.dataset.a)"); print(x,await C.js(f"B('{x}').st"),"actions:",acts)
        await C.js("A.cancel('b2')"); print("cancel sheet:", (await C.pg.inner_text("#sheet"))[:160].replace("\n"," | ")); await C.css("#sheet [data-a=doCancel]"); print("b2 after cancel:", await C.js("B('b2').st"), await C.js("B('b2').refund"))
        # Clark declines? b1 is Clark's honda confirmed
        await C.login("Admin (Group 4)"); await C.js("go('disp')"); print("admin issues shows:", "Scratch" in await C.body())
        did=await C.js("S.disp[S.disp.length-1].id"); await C.js(f"A.resolve('{did}')"); await C.pg.fill("#rs-n","500"); await C.css("#sheet [data-a=doRes]"); print("disp after resolve:", await C.js("S.disp.length"), "res:", await C.js("JSON.stringify(S.bookings.filter(b=>b.res).map(b=>[b.id,b.res.ded]))"))
        await C.js("go('abook')"); print("admin all bookings rows ok")
        await C.js("go('home')"); t=await C.body(); i=t.find("Commission"); print("admin kpi:", t[i-80:i+40].replace("\n"," | "))
        # decline flow
        await C.login("Clark Andrei Nario"); await C.js("go('home')")
        req=await C.js("JSON.stringify(obs().map(b=>[b.id,b.st]))"); print("Clark bookings:",req)
        # reject user / listing
        await C.login("Admin (Group 4)"); await C.js("A.rjU('u2')"); print("Lawrence after reject:", await C.js("U('u2').st"))
        # Lawrence redo verification path visible?
        await C.login("Lawrence Dominique Avendano"); await C.js("go('verify')"); print("verify step1 shown:", "mobile" in (await C.body()).lower())
        # reset
        await C.js("go('profile')"); await C.c("Reset demo data"); print("after reset bookings:", await C.js("S.bookings.length"), "me:", await C.js("S.me"), "screen:", await C.js("S.ui.s"))
        print("ERRS",C.errs,"DIALOGS",C.dialogs)
        await b.close()
asyncio.run(main())
