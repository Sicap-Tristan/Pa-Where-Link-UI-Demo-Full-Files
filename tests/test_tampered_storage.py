"""Tampered saved data (photos, barangay, dates, forged role) is cleaned on load."""
import asyncio, os, json
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        bad='x" onerror="window.__h=(window.__h||0)+1'
        await C.js(f"""(()=>{{const s=JSON.parse(localStorage.getItem(KEY)||JSON.stringify(S));s.listings.forEach(l=>{{l.ph=[{json.dumps(bad)}];l.br='<img src=x onerror=window.__h=(window.__h||0)+1>';l.kind='<svg onload=1>'}});s.users.forEach(u=>{{u.av={json.dumps(bad)};u.since='<img src=x onerror=window.__h=(window.__h||0)+1>';u.role='superadmin'}});s.bookings.forEach(b=>{{b.pre=[{json.dumps(bad)}];b.s='<b>'}});localStorage.setItem(KEY,JSON.stringify(s))}})()""")
        await C.pg.reload(); await C.pg.wait_for_timeout(500)
        for uid in ['u1','u3','u4','u0']:
            for sc in ['home','search','detail','bookings','admin','abook','dash','profile','user']:
                await C.js(f"S.me='{uid}';S.ui={{s:'{sc}',p:{{id:'{'u1' if sc=='user' else 'l1'}'}}}};render()")
        await C.pg.wait_for_timeout(400)
        print("stored-tamper executions:", await C.js("window.__h||0"), "| roles:", await C.js("S.users.map(u=>u.role).join(',')"))
        print("ERRS",C.errs); await b.close()
asyncio.run(main())
