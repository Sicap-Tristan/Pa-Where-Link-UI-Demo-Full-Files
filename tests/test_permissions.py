"""A renter calling owner and admin actions from the console must be blocked."""
import asyncio, os, json
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def snap(C): return await C.js("JSON.stringify({b:S.bookings.map(b=>[b.id,b.st]),u:S.users.map(u=>[u.id,u.st]),l:S.listings.map(l=>[l.id,l.st]),d:S.disp.length,rv:S.reviews.length,rr:S.rr.length,pay:S.pay.length})")
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        await C.login("Ellyka Gail Pangusan")
        print("seed:",await snap(C))
        tests=[
         ("renter accepts other owner's request b4","A.accept('b4')"),
         ("renter declines b4","A.decl&&A.decl('b4')"),
         ("renter releases own confirmed b1","A.release('b1');document.querySelector('#sheet [data-a=doRel]')&&A.doRel(0,document.querySelector('#sheet [data-a=doRel]'))"),
         ("renter approves Lawrence (admin action)","A.apU('u2')"),
         ("renter approves pending listing","A.apL(S.listings.find(l=>l.st==='pending').id)"),
         ("renter rejects user","A.rjU('u1')"),
         ("renter withdraws owner payout","A.wd()"),
         ("renter rates renter","A.rateR('b3');document.querySelector('#sheet [data-a=doRR]')&&document.querySelector('#sheet [data-a=doRR]').click()"),
         ("renter cancels completed b5","A.cancel('b5')"),
         ("renter reviews b4 (not completed)","A.review('b4');document.querySelector('#sheet [data-a=doRev]')&&document.querySelector('#sheet [data-a=doRev]').click()"),
        ]
        for name,code in tests:
            before=await snap(C)
            try: await C.js(code)
            except Exception as e: print("  (threw)",str(e)[:80])
            await C.js("modal('')")
            after=await snap(C); t=await C.js("document.querySelector('#toast').textContent")
            print(("CHANGED " if before!=after else "blocked ")+name, "| toast:",t[:60])
            await C.js(f"S=Object.assign(S,JSON.parse({json.dumps(before)}).length?S:S)")  # no restore needed per test; continue cumulatively
        # pending listing direct booking
        await C.js("modal('')"); pl=await C.js("S.listings.find(l=>l.st==='pending').id")
        await C.js(f"A.book('{pl}')"); print("book pending listing screen:", await C.js("S.ui.s"))
        if await C.js("S.ui.s")=='book':
            await C.pg.check("[data-in=ag]"); n=await C.js("S.bookings.length"); await C.css("[data-a=pay]"); print("  booked pending listing:", await C.js("S.bookings.length")>n)
        # unverified user booking directly
        await C.js("modal('');S.me='u2';T.bk=null;go('book',{id:'l1'})"); print("pending user reached book screen:", await C.js("S.ui.s"))
        if await C.js("S.ui.s")=='book':
            await C.pg.check("[data-in=ag]"); n=await C.js("S.bookings.length"); await C.css("[data-a=pay]"); print("  pending user booked:", await C.js("S.bookings.length")>n)
        # owner books own listing via direct route
        await C.js("modal('');S.me='u4';T.bk=null;go('book',{id:'l5'})"); print("owner own-listing book screen:", await C.js("S.ui.s"))
        if await C.js("S.ui.s")=='book':
            await C.pg.check("[data-in=ag]"); n=await C.js("S.bookings.length"); await C.css("[data-a=pay]"); print("  owner booked own:", await C.js("S.bookings.length")>n)
        # fuel on power station
        await C.js("modal('');S.me='u3';T.bk=null;go('book',{id:'l6'})"); await C.js("T.bk.fuel=1;render()")
        await C.pg.check("[data-in=ag]"); await C.css("[data-a=pay]"); print("fuel on power station saved:", await C.js("S.bookings[S.bookings.length-1].fuel"), await C.js("L('l6').cat"))
        # chat injection into someone else's thread
        await C.js("modal('');S.me='u3';go('chat',{id:'b:b5x'})"); print('chat bogus thread ->', await C.js('S.ui.s')); await C.js("S.me='u1';go('chat',{id:'b:b4'})"); print('Clark opens Tristan thread ->', await C.js('S.ui.s'))
        print("ERRS",C.errs); await b.close()
asyncio.run(main())
