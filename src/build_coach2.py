import json, base64, re, sys, threading, functools, http.server
sys.path.insert(0, "/home/claude/scorps/src")
from playwright.sync_api import sync_playwright
import gen
ROOT="/home/claude/scorps"
LINKS=json.load(open(f"{ROOT}/src/links.json")); LINKS["tesa"]="tesa-89760"
TIER={l.lower().replace("é","e"):t for f,l,t,g in gen.PLAYERS}; TIER["tesa"]="B"
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=ROOT)
srv=http.server.ThreadingHTTPServer(("127.0.0.1",8810),H); srv.RequestHandlerClass.log_message=lambda *a:None
threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""()=>{const out=[];D.weeks.forEach(w=>w.days.forEach(d=>{if(!d.group)return;const row={title:d.title,eff:d.effl||null,grp:d.group,phase:w.phase,wk:w.n};
 (d.blocks||[]).forEach(b=>{if(b.t==='Med ball')row.mb=true;if(b.sd){const g=Showdown.gameFor(d.d,['Campion','Sydney'].includes(D.last));if(g)row.sd=g.name}
 b.items.forEach(it=>{if(/^Bullpen/.test(it.n)){const m=String(it.txt).match(/\\+ (\\d+)/);if(m)row.pen=+m[1]}else if(/^Pulldowns/.test(it.n))row.pull=parseInt(it.txt);else if(it.n==='Throwdowns')row.td=parseInt(it.txt);else if(it.n==='Velo test')row.vt=true})});
 out.push([d.d,row])}));return {first:D.first,last:D.last,wed:D.wed,sat:D.sat,cat:!!D.catcher||['Campion','Sydney'].includes(D.last),firstpen:D.firstpen,rows:out}}"""
kids=[];sess={}
with sync_playwright() as p:
    b=p.chromium.launch()
    for slug,path in sorted(LINKS.items()):
        pg=b.new_page(); pg.goto(f"http://127.0.0.1:8810/{path}/"); pg.wait_for_timeout(300)
        r=pg.evaluate(JS); pg.close()
        kids.append({"s":slug,"f":r["first"],"l":r["last"],"tier":TIER.get(slug,"B"),"wed":r["wed"],"sat":r["sat"],"cat":r["cat"],
                     "url":f"https://scorpsbaseballjb3.github.io/scorps/{path}/","firstpen":r["firstpen"],"focus":None})
        for d,row in r["rows"]: sess.setdefault(d,{})[slug]=row
    b.close()
dates=[("2026-11-04","Day 1: ROM, video, intake sheets","big"),("2026-11-25","Velo test #1","big"),
 ("2026-11-22","Light week (wk 4) · Nov 22–28","light"),("2026-12-05","Showdown + Top Dog start · new plyo block","big"),
 ("2026-12-20","Light week (wk 8) · Dec 20–26","light"),("2026-12-23","Plyo block 2 · Showdown throws go to 12",""),
 ("2026-12-30","Weekly velo updates start · last Wednesday Showdown","big"),
 ("2027-01-06","Bullpens start for everyone (15 pitches) · Showdown Saturdays only","big"),
 ("2027-01-13","Showdown throws go to 14 · plyo block 3",""),("2027-01-19","CCRI starts (Tue/Thu/Fri 4–6)",""),
 ("2027-01-24","Deload week (wk 13) · Jan 24–30","light"),("2027-01-31","Peak starts",""),("2027-02-03","Plyo block 4",""),
 ("2027-02-24","Plyo block 5",""),("2027-02-28","Taper week · Feb 28–Mar 6","light"),("2027-03-03","Final velo test","big"),
 ("2027-03-06","Last session · Top Dog champion","big"),("2027-03-08","HS pitchers and catchers report","big")]
dates.sort()
data={"kids":kids,"sess":sess,"dates":[{"d":a,"t":t,"k":k} for a,t,k in dates],"velo":{},"checkins":[],"ckAsOf":None,"tallyGrades":[],
      "groups":{"wed":gen.WED_T,"sat":gen.SAT_T}}
tpl=open(f"{ROOT}/src/coach_template.html").read()
logo="data:image/png;base64,"+base64.b64encode(open(f"{ROOT}/src/logo.png","rb").read()).decode()
html=(tpl.replace("/*PENSCSS*/",open(f"{ROOT}/src/pens.css").read()).replace("/*PENSJS*/",open(f"{ROOT}/src/pens.js").read())
      .replace("__LOGO__",logo).replace("__DATA__",json.dumps(data,ensure_ascii=False,separators=(",",":"))))
open("/tmp/coach_raw.html","w").write(html)
print(len(kids),len(sess))
