"""Renders all 22 screens for every account on desktop and phone layouts."""
import asyncio, os
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
SCREENS=['landing','home','login','signup','search','detail','book','bookings','dash','equip','newl','payouts','admin','abook','profile','user','verify','agree','notifs','inbox','chat','disp']
async def main():
    async with async_playwright() as p:
        for mobile in (False,True):
            b,C=await new(p,mobile)
            users=await C.js("S.users.map(u=>u.id+':'+u.name+':'+u.role)")
            for u in [None]+users:
                uid=u.split(':')[0] if u else None
                for s in SCREENS:
                    par={'detail':"{id:'l1'}",'book':"{id:'l5'}",'user':"{id:'u1'}",'agree':"{id:'renter',b:'b1'}",'chat':"{id:'b:b1'}"}.get(s,'{}')
                    try:
                        await C.js(f"S.me={repr(uid) if uid else 'null'};H=[];T.bk=null;S.ui={{s:'{s}',p:{par}}};render()")
                    except Exception as e:
                        print('FAIL',mobile,u,s,str(e)[:150])
            print('mobile' if mobile else 'desktop','errors:',C.errs[:10])
            await b.close()
asyncio.run(main())
