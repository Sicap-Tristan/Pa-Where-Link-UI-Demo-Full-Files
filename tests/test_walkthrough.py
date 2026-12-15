"""The 12-step demo, from a new owner signing up to the payout. Add "m" for the phone layout."""
import asyncio, os, sys, time
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
MOB = len(sys.argv)>1 and sys.argv[1]=='m'
async def main():
    async with async_playwright() as p:
        b,C=await new(p,mobile=MOB)
        await C.js("localStorage.clear()"); await C.pg.reload(); await C.pg.wait_for_timeout(500)
        pg=C.pg; L=[]
        def log(*a): L.append(" ".join(str(x) for x in a))
        async def click(sel,i=0): await pg.locator(sel).nth(i).click(timeout=5000); await pg.wait_for_timeout(200)
        async def text(t,ex=False,i=0): await pg.get_by_text(t,exact=ex).nth(i).click(timeout=5000); await pg.wait_for_timeout(200)
        async def profile():
            if MOB:
                for _ in range(4):
                    if await pg.locator(".tb [data-s=profile]").count() and await pg.locator(".tb [data-s=profile]").first.is_visible(): break
                    await click("header [data-a=back]")
                await click(".tb [data-s=profile]")
            else: await click("button.nv[data-s=profile]")
        async def logout(): await profile(); await text("Log out")
        async def login(n): await text("Log in with a demo account"); await text(n)
        t0=time.time()
        # ACT 1 owner signs up and verifies
        await text("Create account"); await pg.fill("#f-name","Juan Dela Cruz"); await pg.fill("#f-email","juan@demo.ph"); await pg.select_option("#f-role","owner"); await pg.check("#f-ag"); await click("[data-a=signup]")
        log("1 signup ->", await C.js("S.ui.s"), await C.js("U(S.me).role"), await C.js("U(S.me).st"))
        await pg.fill("#v-ph","09171234567"); await click("[data-a=otp]"); await pg.fill("#v-otp","123456"); await click("[data-a=otpOk]")
        for k in ["vid","vself"]: await C.photo(f"[data-a=pick][data-k={k}]"); await click(f"[data-a=vNext][data-i={k}]")
        await pg.select_option("#v-br","Concepcion Pequeña"); await pg.fill("#v-st","123 Magsaysay Ave."); await pg.check("#v-ag"); await click("[data-a=vSub]")
        juan=await C.js("S.me"); log("1 verification submitted:", await C.js("U(S.me).st"))
        await C.js("go('home')"); t=await C.body(); log("1 Juan home mentions review:", "review" in t.lower() or "pending" in t.lower())
        await logout()
        # ACT 2 admin approves Juan
        await login("Admin (Group 4)"); await click("[data-a=go][data-s=admin]") if not MOB else await click(".tb [data-s=admin]")
        card=pg.locator(".card",has_text="Juan Dela Cruz").first; log("2 queue shows Juan with ID image:", await card.locator("img").count())
        await card.locator("[data-a=apU]").click(); await pg.wait_for_timeout(200); log("2 Juan:", await C.js(f"U('{juan}').st"))
        await logout()
        # ACT 3 Juan lists a unit
        await text("Log in with a demo account"); await text("Juan Dela Cruz")
        await C.js("go('home')"); await pg.wait_for_timeout(200)
        await click("[data-a=go][data-s=newl]")
        await pg.fill("#n-name","Honda EU10i Generator"); await pg.select_option("#n-cat","Generators"); await pg.fill("#n-cap","1.0 kVA"); await pg.select_option("#n-cond","Like new"); await pg.fill("#n-rate","800"); await pg.fill("#n-sn","EU10-2026-001")
        log("3 delivery/fuel options default:", await pg.is_checked("#n-dl"), await pg.is_checked("#n-fp"))
        await C.photo("[data-a=pick][data-k=ph]"); await pg.check("#n-ag"); await click("[data-a=saveL]")
        lid=await C.js("S.listings[S.listings.length-1].id"); log("3 listing", lid, await C.js(f"L('{lid}').st"), "| visible in explore?", await C.js(f"live().some(l=>l.id==='{lid}')"))
        await logout()
        # ACT 4 admin approves listing
        await login("Admin (Group 4)"); await click(".tb [data-s=admin]") if MOB else await click("[data-a=go][data-s=admin]")
        card=pg.locator(".card",has_text="Honda EU10i").first; await card.locator("[data-a=apL]").click(); await pg.wait_for_timeout(200)
        log("4 listing:", await C.js(f"L('{lid}').st")); await logout()
        # ACT 5 Ellyka books it
        await login("Ellyka Gail Pangusan")
        await C.js("go('search')"); await pg.wait_for_timeout(200); await text("Honda EU10i Generator")
        t=await C.body(); log("5 detail: Like new", "Like new condition" in t, "| calendar", "Availability" in t)
        await click("[data-a=book]"); await text("Delivery +₱250"); await pg.check("[data-in=fuel]"); await pg.check("[data-in=ag]")
        tot=await pg.locator("[data-a=pay]").first.inner_text() if not MOB else await pg.locator(".cta").inner_text()
        log("5 pay:", tot.replace("\n"," "))
        await click("[data-a=pay]"); bid=await C.js("S.bookings[S.bookings.length-1].id"); log("5 booking", bid, await C.js(f"B('{bid}').st"))
        await click("#sheet [data-a=mb]"); t=await C.pg.inner_text("main"); log("5 renter card deposit:", "held by Pa-Where Link" in t)
        await click(f'[data-a=chat][data-i="b:{bid}"]'); await pg.fill("#c-t","Hi! Can you deliver at 9 AM?"); await click("[data-a=send]")
        await logout()
        # ACT 6 Juan accepts
        await text("Log in with a demo account"); await text("Juan Dela Cruz"); await C.js("go('home')")
        log("6 owner notif count:", await C.js("ntf().length"))
        await click(f'[data-a=accept][data-i="{bid}"]'); log("6 status", await C.js(f"B('{bid}').st"))
        # ACT 7 handover
        await click(f'[data-a=release][data-i="{bid}"]'); await C.photo("#sheet [data-a=pick]"); await click("#sheet [data-a=doRel]"); log("7 status", await C.js(f"B('{bid}').st"))
        # ACT 8 return
        await click(f'[data-a=ret][data-i="{bid}"]'); await C.photo("#sheet [data-a=pick]"); await click("#sheet [data-a=doRet]")
        log("8 status", await C.js(f"B('{bid}').st"), "| balance", await C.js("bal()"), "| deposit:", await C.js(f"depInfo(B('{bid}'))"))
        # ACT 9 issue
        await click("[data-a=go][data-s=dash]"); await click(f'[data-a=report][data-i="{bid}"]'); await pg.fill("#rp-t","Small scratch on the side panel, see photo"); await C.photo("#sheet [data-a=pick]"); await click("#sheet [data-a=doRep]")
        log("9 deposit:", await C.js(f"depInfo(B('{bid}'))"))
        await logout()
        await login("Ellyka Gail Pangusan"); await C.js("go('bookings')"); t=await C.pg.inner_text("main"); log("9 renter sees hold:", "on hold while the issue is reviewed" in t)
        await logout()
        # ACT 10 admin decides
        await login("Admin (Group 4)"); await click(".tb [data-s=disp]") if MOB else await click("[data-a=go][data-s=disp]")
        await click("[data-a=resolve]"); sh=await C.pg.inner_text("#sheet"); log("10 sheet has release+return photos:", "Release photos" in sh and "Return photos" in sh)
        await pg.fill("#rs-n","300"); await click("#sheet [data-a=doRes]"); log("10 deposit:", await C.js(f"depInfo(B('{bid}'))"))
        await C.js("go('home')"); t=await C.pg.inner_text("main"); i=t.find("Commission"); log("10 admin commission:", t[i:i+30].replace("\n"," "))
        await logout()
        # ACT 11 reviews and payout
        await login("Ellyka Gail Pangusan"); await C.js("go('bookings')"); await click(f'[data-a=review][data-i="{bid}"]'); await click("#sheet [data-a=star]",4); await pg.fill("#r-t","Clean unit, on-time delivery."); await click("#sheet [data-a=doRev]")
        await C.js("go('notifs')"); t=await C.pg.inner_text("main"); log("11 renter notif:", [x for x in t.split("\n") if "Honda EU10i" in x][:2])
        await logout()
        await text("Log in with a demo account"); await text("Juan Dela Cruz"); await click("[data-a=go][data-s=dash]") if await pg.locator("[data-a=go][data-s=dash]").count() else await C.js("go('dash')")
        await click(f'[data-a=rateR][data-i="{bid}"]'); await click("#sheet [data-a=doRR]")
        await C.js("go('payouts')"); t=await C.pg.inner_text("main"); log("11 payouts:", t[:260].replace("\n"," | "))
        await click("[data-a=wd]"); log("11 withdraw:", await C.js("document.querySelector('#toast').textContent"))
        # ACT 12 legal
        await profile(); await text("Terms, privacy and agreements")
        for k in ["Terms of Use","Privacy Notice","Renter agreement","Owner agreement","Legal basis"]: await text(k,True); 
        log("12 legal tabs ok")
        await C.js("go('agree',{id:'renter',b:'"+bid+"'})"); t=await C.body(); log("12 filled agreement has invoice:", "PWL-2026-" in t)
        for l in L: print(l)
        print("ERRS",C.errs,"| seconds:",round(time.time()-t0,1)); await b.close()
asyncio.run(main())
