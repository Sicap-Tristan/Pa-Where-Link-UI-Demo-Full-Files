"""Condition field, invoice number and the five legal documents."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p,mobile=True)
        await C.login("Tristan John Pacis"); await C.js("go('newl')"); print("cond select:", await C.pg.locator("#n-cond").count())
        await C.pg.fill("#n-name","Test Gen"); await C.pg.fill("#n-rate","900"); await C.pg.fill("#n-sn","SN1"); await C.pg.select_option("#n-cond","Like new")
        await C.photo("[data-a=pick][data-k=ph]"); await C.pg.check("#n-ag"); await C.css("[data-a=saveL]")
        print("saved cond:", await C.js("S.listings[S.listings.length-1].cond"))
        await C.js("go('detail',{id:S.listings[S.listings.length-1].id})"); print("detail shows:", "Like new condition" in await C.body())
        await C.js("go('detail',{id:'l1'})"); print("seed detail shows:", "Good condition" in await C.body())
        await C.login("Ellyka Gail Pangusan"); await C.js("go('agree',{id:'renter',b:'b1'})"); t=await C.body(); print("invoice no:", "PWL-2026-000001" in t)
        for k,w in [("terms","small claims"),("privacy","1,000 people"),("renter","transfer switch"),("owner","Form 2303"),("basis","DC2003-11-010")]:
            await C.js(f"go('agree',{{id:'{k}'}})"); t=await C.body(); print(k, w in t)
        await C.js("go('agree',{id:'basis'})"); await C.pg.screenshot(path=str(HERE/"out"/"basis.png"))
        print("ERRS",C.errs); await b.close()
asyncio.run(main())
