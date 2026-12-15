"""Puts an injection payload in every stored text field and checks nothing runs."""
import asyncio, os, json
os.makedirs(os.path.join(os.path.dirname(__file__),"out"),exist_ok=True)
from helpers import *
SCREENS=['landing','home','login','signup','search','detail','book','bookings','dash','equip','newl','payouts','admin','abook','profile','user','verify','agree','notifs','inbox','chat','disp']
SKIP={'id','o','r','l','b','st','role','s','e','u','k','to','fr','from','by','pw','tab','ll','rate','n','at','ts'}
JS="""(()=>{window.__hits=new Set();window.__x=k=>__hits.add(k);let n=0;const map={};
const P=k=>`"'><img src=x onerror=__x('${k}')><svg onload=__x('${k}')>`;
function walk(o,path){if(Array.isArray(o)){o.forEach((v,i)=>{if(typeof v==='string'&&!v.startsWith('data:')){const k='K'+(n++);map[k]=path+'['+i+']';o[i]=v+P(k)}else if(v&&typeof v==='object')walk(v,path+'['+i+']')});return}
for(const key in o){const v=o[key];if(typeof v==='string'){if(SK.has(key))continue;const k='K'+(n++);map[k]=path+'.'+key;o[key]=(key==='ph'||key==='pic'||key==='img'||key==='av'||key==='idp'||key==='self')?'x" onerror="__x(\\''+k+'\\')':v+P(k)}else if(v&&typeof v==='object')walk(v,path+'.'+key)}}
const SK=new Set(%s);for(const c of ['users','listings','bookings','reviews','msgs','notifs','disp']){if(S[c])walk(S[c],c)}
window.__map=map;return n})()"""%json.dumps(sorted(SKIP))
async def main():
    async with async_playwright() as p:
        b,C=await new(p)
        print("keys in S:", await C.js("Object.keys(S).join(',')"))
        n=await C.js(JS); print("tainted strings:",n)
        users=await C.js("S.users.map(u=>u.id)")
        lids=await C.js("S.listings.map(l=>l.id)"); bids=await C.js("S.bookings.map(b=>b.id)")
        for uid in [None]+users:
            for s in SCREENS:
                pars=[{}]
                if s in('detail','book'): pars=[{'id':x} for x in lids]
                if s=='user': pars=[{'id':x} for x in users]
                if s=='chat': pars=[{'id':'b:'+x} for x in bids]
                if s=='agree': pars=[{'id':'renter','b':x} for x in bids]
                for par in pars:
                    try: await C.js(f"S.me={json.dumps(uid)};H=[];T.bk=null;S.ui={{s:'{s}',p:{json.dumps(par)}}};render()")
                    except Exception as e: pass
            for vw in ["S.ev='map';go('search')","S.ev='list';go('search')"]:
                try: await C.js(f"S.me={json.dumps(uid)};{vw}")
                except: pass
        await C.pg.wait_for_timeout(500)
        hits=await C.js("[...__hits].map(k=>__map[k])")
        print("EXECUTED via fields:", sorted(set(hits)))
        await b.close()
asyncio.run(main())
