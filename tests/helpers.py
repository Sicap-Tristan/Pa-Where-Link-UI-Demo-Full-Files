"""Shared helpers for the Pa-Where Link browser tests (Playwright, headless Chromium).

Set PAWHERE_URL to test another copy, e.g. the source folder:
    PAWHERE_URL=file:///path/to/src/index.html python3 tests/test_walkthrough.py
"""
import asyncio, json, os, sys
from pathlib import Path
from playwright.async_api import async_playwright
HERE = Path(__file__).resolve().parent
URL = os.environ.get("PAWHERE_URL", (HERE.parent / "dist" / "index.html").as_uri())
PHOTO = str(HERE / "fixtures" / "sample-photo.jpg")
PHONE_PHOTO = str(HERE / "fixtures" / "phone-photo.jpg")
class Ctx:
    def __init__(s,pg): s.pg=pg; s.errs=[]; s.dialogs=[]
    async def c(s,t,ex=False,i=0):
        await s.pg.get_by_text(t,exact=ex).nth(i).click(timeout=4000); await s.pg.wait_for_timeout(150)
    async def css(s,sel,i=0):
        await s.pg.locator(sel).nth(i).click(timeout=4000); await s.pg.wait_for_timeout(150)
    async def js(s,code): return await s.pg.evaluate(code)
    async def body(s): return await s.pg.inner_text("body")
    async def login(s,name):
        await s.js("S.me=null;go('login')"); await s.pg.wait_for_timeout(100); await s.c(name)
    async def photo(s,sel):
        async with s.pg.expect_file_chooser() as fc: await s.pg.locator(sel).first.click()
        await (await fc.value).set_files(PHOTO); await s.pg.wait_for_timeout(700)
async def new(p,mobile=False):
    b=await p.chromium.launch()
    kw=dict(viewport={"width":390,"height":844},is_mobile=True,has_touch=True) if mobile else dict(viewport={"width":1280,"height":800})
    ctx=await b.new_context(**kw); pg=await ctx.new_page(); C=Ctx(pg)
    pg.on("pageerror",lambda e:C.errs.append("PAGEERR "+str(e)))
    pg.on("console",lambda m: m.type=="error" and C.errs.append("CONSOLE "+m.text))
    async def dl(d): C.dialogs.append(d.message); await d.dismiss()
    pg.on("dialog",lambda d: asyncio.ensure_future(dl(d)))
    await pg.goto(URL); await pg.wait_for_timeout(500)
    return b,C
