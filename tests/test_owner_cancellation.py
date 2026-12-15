"""Owner cancels a confirmed booking: full refund, renter notified, renter cannot trigger it."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        await C.login("Ellyka Gail Pangusan"); await C.js("A.book('l5')"); await C.pg.check("[data-in=ag]"); await C.css("[data-a=pay]"); await C.js("modal('')"); bid=await C.js("S.bookings[S.bookings.length-1].id")
        await C.login("Tristan John Pacis"); await C.js(f"A.accept('{bid}')"); await C.js("go('dash')")
        await C.css(f'[data-a=ocancel][data-i="{bid}"]'); print("sheet:", (await C.pg.inner_text("#sheet"))[:150].replace("\n"," | ")); await C.css("#sheet [data-a=doOcancel]")
        print("status:", await C.js(f"B('{bid}').st"), await C.js(f"B('{bid}').refund"))
        await C.login("Ellyka Gail Pangusan"); await C.js("go('notifs')"); t=await C.pg.inner_text("main"); print("renter notif:", "owner cancelled" in t.lower())
        await C.js("go('bookings')"); t=await C.pg.inner_text("main"); print("card deposit line:", "refunded in full, with the booking fee" in t)
        await C.js(f"A.ocancel('{bid}')"); print("renter calling ocancel:", await C.js("document.querySelector('#toast').textContent"))
        print("ERRS",C.errs); await b.close()
asyncio.run(main())
