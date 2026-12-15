"""Double-tap on Pay, very long text, and a new user from sign-up to booking."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p,mobile=True)
        await C.login("Ellyka Gail Pangusan"); await C.js("A.book('l5')"); await C.pg.check("[data-in=ag]")
        n0=await C.js("S.bookings.length")
        await C.pg.locator("[data-a=pay]").first.dblclick(); await C.pg.wait_for_timeout(300)
        print("double-tap pay created:", await C.js("S.bookings.length")-n0)
        await C.js("modal('')")
        # brand new user full path on phone
        await C.js("S.me=null;go('signup')")
        LONG="Maria Clara Dela Cruz-Villanueva de los Santos y Montemayor Bautista"
        await C.pg.fill("#f-name",LONG); await C.pg.fill("#f-email","maria@test.ph"); await C.pg.check("#f-ag"); await C.css("[data-a=signup]")
        await C.pg.fill("#v-ph","09171234567"); await C.css("[data-a=otp]"); await C.pg.fill("#v-otp","123456"); await C.css("[data-a=otpOk]")
        for k in ["vid","vself"]:
            await C.photo(f"[data-a=pick][data-k={k}]"); await C.css(f"[data-a=vNext][data-i={k}]")
        await C.pg.fill("#v-st","Purok 2"); await C.pg.check("#v-ag"); await C.css("[data-a=vSub]")
        uid=await C.js("S.me")
        await C.login("Admin (Group 4)"); await C.js(f"A.apU('{uid}')")
        await C.js(f"S.me='{uid}';go('home')"); await C.pg.wait_for_timeout(200); await C.pg.screenshot(path=str(HERE/"out"/"long_home.png"))
        await C.js("A.book('l1')"); await C.pg.check("[data-in=ag]"); await C.css("[data-a=pay]")
        print("new user booked:", await C.js(f"S.bookings.filter(b=>b.r==='{uid}').length"))
        await C.js("modal('');go('profile')"); await C.pg.fill("#p-bio","x"*800); await C.css("[data-a=saveP]"); await C.pg.screenshot(path=str(HERE/"out"/"long_profile.png"),full_page=True)
        await C.js(f"go('user',{{id:'{uid}'}})"); await C.pg.screenshot(path=str(HERE/"out"/"long_user.png"))
        w=await C.js("document.documentElement.scrollWidth"); print("horizontal overflow:", w>390, w)
        print("ERRS",C.errs); await b.close()
asyncio.run(main())
