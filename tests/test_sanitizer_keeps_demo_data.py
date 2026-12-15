"""The data cleaner leaves the demo data exactly as it is."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        r=await C.js("(()=>{const a=JSON.stringify(seed());const s0=S;S=seed();clean();const c=JSON.stringify(S);S=s0;return a===c?'IDENTICAL':'DIFF:'+[...a].findIndex((ch,i)=>ch!==c[i])})()")
        print("clean(seed):",r)
        if r.startswith('DIFF'):
            i=int(r.split(':')[1]); print(await C.js(f"(()=>{{const a=JSON.stringify(seed());const s0=S;S=seed();clean();const c=JSON.stringify(S);S=s0;return [a.slice({i}-120,{i}+80),c.slice({i}-120,{i}+80)]}})()"))
        print("ERRS",C.errs); await b.close()
asyncio.run(main())
