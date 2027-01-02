/* Scorps page layer (Dec 2026): new drill block, 9-box, Showdown, bullpens Jan 6,
   catcher Saturdays, Tesa option, numbered steps, auto-next, Top Dog badge. */
(function(){
if(typeof D==="undefined"||!D.weeks)return;
window.SDLOG=(typeof LOG!=="undefined")?LOG:"";
const START="2026-12-05",PENDAY="2026-12-30";
const CATCH=new Set(["Campion","Sydney"]);
const isC=CATCH.has(D.last);
const PLAYER=D.first+" "+D.last;

// ---------- how-tos (Start / Move / Finish)
const G={
 hk:{name:"Half-kneeling throws",g:"Plyos",how:"Start: throwing-side knee down, sideways to the wall, 7–9 ft away.\nMove: turn your chest to the wall.\nFinish: throw and finish over your front knee.",cues:"Chest leads, arm follows.",mis:"Arm-only throw, no turn.",chk:"Finished over the front knee?"},
 f8:{name:"Figure-8s",g:"Plyos",how:"Start: square to the wall, 4 ft away, ball at your belly button.\nMove: draw a big sideways \"8\" in front of your chest, twice, loose arm like a jump rope.\nFinish: on the third loop, let it fly from your normal arm slot.",cues:"Loose, smooth loops.",mis:"Stiff arm or forcing the throw.",chk:"Did it feel effortless?"},
 sbh:{name:"Step-behinds",g:"Plyos",how:"Start: sideways to the wall like on the mound, 10 ft away.\nMove: back foot steps behind your front foot (crossover), then front foot strides at the wall.\nFinish: throw as the front foot lands. Keep moving forward.",cues:"Never stop moving.",mis:"Stopping before you throw.",chk:"Momentum to the wall the whole time?"},
 hlw:{name:"Hip-lead walk-ins",g:"Plyos",how:"Start: 15 ft from the wall, facing it.\nMove: walk 2 steps, turn sideways, lift your knee and push your front hip at the wall. Hand stays by your back pocket.\nFinish: land and throw. Hip first, arm last.",cues:"Hip first, hand back.",mis:"Arm and hip arrive together.",chk:"Front hip got there first?"},
 nbox:{name:"9-box command",g:"Throwing",how:"Start: 50 ft from the 9-box, normal delivery.\nMove: pick a hole before every throw.\nFinish: hit it at 70–80%. Smooth, not max.",cues:"See the hole, then throw.",mis:"Throwing harder to hit it.",chk:"Same effort every throw?"},
 kd:{name:"Knee-down throws",g:"Catcher plyos",how:"Start: throwing-side knee down, like you just blocked.\nMove: short arm path.\nFinish: quick release into the wall.",cues:"Short and quick.",mis:"Long, looping arm.",chk:"Quick release, firm throw?"},
 ex:{name:"Exchange throws",g:"Catcher plyos",how:"Start: in your stance facing the wall.\nMove: catch a feed, glove to chest, transfer.\nFinish: throw in one motion.",cues:"Fast hands, not fast arm.",mis:"Reaching out to transfer.",chk:"Clean transfer every rep?"},
 sb:{name:"Step-behind throws",g:"Catcher plyos",how:"Start: in your stance.\nMove: catch a feed, throwing-side foot steps behind your glove foot.\nFinish: stride and throw.",cues:"Back foot behind, hips closed.",mis:"Stepping in front.",chk:"Lined up before you threw?"},
 saf:{name:"Squat-and-fire throws",g:"Plyos",how:"Start: in your squat, ball in your glove.\nMove: fake a receive, glove to chest, transfer.\nFinish: come up and throw.",cues:"Catch it, chest, throw.",mis:"Standing all the way up first.",chk:"Quick hands, smooth arm?"},
 ofo:{name:"Outfield throws",g:"Throwing",how:"Start: 70–80 ft from the field net.\nMove: charge a rolled ball, field it, crow hop.\nFinish: throw on a line into the net. Build to 90%.",cues:"Crow hop through the throw.",mis:"Throwing flat-footed.",chk:"Low, on a line?"}
};
D.guide=D.guide||{};for(const k in G)if(!D.guide[k])D.guide[k]=G[k];

// ---------- helpers
const cnt=it=>it.r?it.r.reduce((a,x)=>a+(+x[0]||0),0):it.each?(it.sets||1)*(it.per||1)*it.each.length:0;
const isPlyo=it=>!!(it.r||it.each);
const BLOCKS=[["f8","sbh"],["sbh","hlw"],["hlw","f8"],["f8","sbh"],["sbh","hlw"]];
// Each player's own pair of drills 3 and 4 per block (Dec 3): see keepclaudegoing build/pairs.json
const SD_START="2026-12-09";
const NO_NET_TESA=["2026-12-05"];
const TESA_LIGHT="2026-12-16",TESA_LIGHT_END="2026-12-26";
const PAIRS={"Fredericks":[["rock","step"],["drop","ww"],["f8","sbh"],["roll","ww"],["f8","drop"]],"Pirches":[["sbh","drop"],["roll","ww"],["f8","rock"],["roll","step"],["drop","ww"]],"Carlisle":[["rock","ww"],["f8","sbh"],["drop","step"],["sbh","rock"],["f8","roll"]],"Paré":[["f8","sbh"],["drop","ww"],["roll","step"],["rock","drop"],["f8","ww"]],"Miller":[["f8","sbh","ww"],["roll","drop"],["f8","step"],["sbh","drop"],["roll","ww"]],"Kelley":[["f8","roll","ww"],["rock","ww"],["sbh","roll"],["rock","step"],["sbh","drop"]],"Davis":[["drop","ww"],["rock","roll"],["sbh","step"],["f8","ww"],["rock","drop"]],"Cote":[["sbh","roll"],["f8","ww"],["rock","drop"],["sbh","ww"],["roll","step"]],"Knychalski":[["f8","step"],["sbh","roll"],["step","ww"],["f8","rock"],["sbh","drop"]],"Sydney":[["sbh","cflip"],["rock","step"],["f8","roll"],["drop","step"],["rock","cflip"]],"Doucet":[["f8","ww"],["f8","step"],["rock","drop"],["f8","sbh"],["drop","step"]],"Tesa":[["rock","drop"],["roll","step"],["f8","ww"],["sbh","rock"],["f8","roll"]]};
G.cflip={name:"Catcher flips (with Coach Brooks)",g:"Plyos",how:"Coach Brooks runs this one with you. Grab your gear and find him at the start of this drill.",cues:"Quick feet, quick hands.",mis:"Rushing and losing your feet.",chk:"Did Coach Brooks OK your reps?"};D.guide.cflip=G.cflip;
const CF=()=>({n:G.cflip.name,txt:D.last==="Campion"?"2 sets: 1 purple (275 g), 1 yellow (150 g), 1 dark green (125 g)":"2 sets: 1 yellow (10 oz), 1 red (7.5 oz), 1 white (5 oz)",k:"cflip",eff:"70–80%"});
const gd=k=>G[k]||D.guide[k]||{name:k};
const TESA_SD=["2026-12-19"]; // Tesa does the Showdown (no outfield option) these Saturdays
G.hop={name:"Hop-back throws",g:"Plyos",how:"Start: sideways to the wall, 9–11 ft away.\nMove: small hop back onto your back leg and sink into the back hip.\nFinish: as soon as you land, stride and throw. No pause.",cues:"Land loaded, then go.",mis:"Landing stiff and stopping before the throw.",chk:"Landed in the back hip and went right away?",set:{k:"side",d:"9–11 ft",t:"Sideways to the wall, glove shoulder toward it, 9–11 ft away.",w:"wall"}};D.guide.hop=G.hop;
const PICK7=["f8","sbh","rock","roll","drop","step","ww","hop"];
function blockFor(d){return d<"2026-12-23"?0:d<"2027-01-13"?1:d<"2027-02-03"?2:d<"2027-02-24"?3:4}
function cyc(n){n=Math.max(2,n);return D.nogray?[[n,"10"],[n*2,"8"]]:[[n,"10"],[n,"8"],[n,"5"]]}

function transform(){
  D.firstpen=PENDAY;
  const allDays=D.weeks.flatMap(w=>w.days);
  let refP={wed:0,sat:0};
  allDays.forEach((dy,idx)=>{
    if(dy.d<START||!dy.group)return;
    const wed=new Date(dy.d+"T12:00").getDay()===3, sat=!wed;
    const blocks=dy.blocks||[];
    // rebounders -> recovery
    let reb=null;blocks.forEach(b=>{const i=b.items.findIndex(x=>/rebounder/i.test(x.n)||x.k==="reb");if(i>-1)reb=b.items.splice(i,1)[0]});
    const rec=blocks.find(b=>b.t==="Recovery");if(reb&&rec){reb.note="Recovery: easy and loose";rec.items.unshift(reb)}
    const thr=blocks.find(b=>b.t==="Throwing");if(!thr)return;
    let items=thr.items;
    // bullpens: everyone starts Jan 6; nothing before
    let hadPen=false;
    if(dy.d<PENDAY){hadPen=items.some(x=>/^Bullpen/.test(x.n));items=items.filter(x=>!/^Bullpen|^Pulldowns/.test(x.n));if(/bullpen/i.test(dy.title))dy.title=dy.title.replace(/bullpen/i,"Showdown");
      items.forEach(x=>{if(x.note&&/bullpen/i.test(x.note))x.note=x.note.replace(/,? ?then go to the bullpen\.?/i,".");if(hadPen&&/^Net throws/.test(x.n))x.txt="10–12 throws"})}
    if(dy.d===PENDAY&&D.last!=="Campion"&&!items.some(x=>/^Bullpen/.test(x.n))){
      items.push({n:"Bullpen",txt:"5 warm-up + 10 pitches",note:"Into the 9-hole net. First 5 fastballs on the radar.",big:true,eff:"75–80%",k:"pen"})}
    const showdownDay=Showdown.isSession(dy.d),sdPreview=showdownDay&&dy.d<SD_START;
    // catchers: Showdown replaces throwdowns (not on the preview day)
    if(isC&&showdownDay&&!sdPreview)items=items.filter(x=>x.n!=="Throwdowns");
    // plyos
    const plyos=items.filter(isPlyo),rest=items.filter(x=>!isPlyo(x));
    let P=plyos.reduce((a,x)=>a+cnt(x),0);
    const wk=wed?"wed":"sat";if(hadPen&&refP[wk])P=refP[wk];else if(!items.some(x=>/^Bullpen/.test(x.n)))refP[wk]=P;
    let newP;
    if(isC&&!(D.last==="Sydney"&&!sat)){
      if(D.last==="Sydney"&&sat){const rev=plyos.find(x=>x.n==="Reverse throws");
        newP=[rev,...["kd","cflip","sb","saf"].map(k=>k==="cflip"?CF():({n:G[k].name,r:[[3,"10"],[3,"8"],[2,"5"]],k,eff:"70–80%"}))].filter(Boolean)}
      else newP=plyos.map(x=>D.last==="Campion"&&x.n==="Exchange throws"?CF():x);
    } else {
      const rev=plyos.find(x=>x.n==="Reverse throws");
      const target=Math.max(18,P-(sat?12:0));
      const left=target-(rev?cnt(rev):0);
      const pr=(PAIRS[D.last]||BLOCKS)[blockFor(dy.d)];
      const per=Math.max(2,Math.round(left/(3*(1+pr.length))));
      const bump=r=>r.map((x,i)=>[x[0]+(D.nogray?(i?2:1):1),x[1]]);
      const last=sat?bump:(r=>r);
      newP=[rev,{n:G.hk.name,r:cyc(per),k:"hk",eff:"70–80%"},...pr.map(k=>k==="cflip"?CF():{n:gd(k).name,r:last(cyc(per)),k,eff:"70–80%"})].filter(Boolean);
      // Pick-your-drill (Dec 18): 3rd plyo drill is the player's choice from the 7; default = planned drill
      {const slot=(wed&&dy.d>=PENDAY)?pr[pr.length-1]:pr[0];const p3=newP.find(x=>x.k===slot);if(p3&&slot!=="cflip"){const opt=PICK7.filter(k=>!pr.filter(z=>z!==slot).includes(k));let mine=null;try{mine=localStorage.getItem("pick|"+D.last+"|"+dy.d)}catch(e){}
        p3.pick={d:dy.d,def:slot,opt};if(mine&&opt.includes(mine)){p3.k=mine;p3.n=gd(mine).name}}}
    }
    const net=rest.filter(x=>/^Net throws|^Long toss/.test(x.n)), after=rest.filter(x=>!/^Net throws|^Long toss/.test(x.n));
    if(D.last==="Tesa"&&NO_NET_TESA.includes(dy.d))net.splice(0);
    net.forEach(x=>{if(x.eff&&x.note)x.note=x.note.replace(/build (?:up )?to \d+%( effort)?/i,x.eff.replace(/^Build/,"build"))});
    if(sat&&D.last==="Doucet"&&net.some(x=>/^Long toss/.test(x.n))){for(let k=net.length-1;k>=0;k--)if(/^Net throws/.test(net[k].n))net.splice(k,1)}
    if(D.last==="Doucet")net.forEach(x=>{if(/^Long toss/.test(x.n)){x.n="Net throws";x.k="net";x.txt="10–12 throws";x.note="90 ft into the net · build to "+(x.eff||"75–85%")}});
    net.forEach(x=>{if(/^Net throws/.test(x.n)){x.txt="10–12 throws";x.note="90 ft into the net · "+(x.eff?x.eff.replace(/^Build/,"build"):"build to 75–85%").replace(/^(\d)/,"build to $1")}});
    let main=[...newP,...net];
    if(sat&&!isC&&!showdownDay)main.push({n:"9-box command",txt:"12 throws · 50 ft",note:"Pick a hole before every throw.",eff:"70–80%",k:"nbox"});
    if(sat&&D.last==="Tesa"&&!TESA_SD.includes(dy.d))main.push({n:"Outfield option",txt:"Playing outfield today? 10 crow-hop throws into the net instead of the Showdown",note:"Your call. Tell Coach which.",eff:"Build to 90%",k:"ofo"});
    // Tesa lighter plan (Dec 16, coach-only reason): ~25% fewer throws, effort 70%, Showdown OK. Remove TESA_LIGHT to end it.
    if(D.last==="Tesa"&&TESA_LIGHT&&dy.d>=TESA_LIGHT&&dy.d<=TESA_LIGHT_END)main.forEach(x=>{
      if(x.r)x.r=x.r.map(z=>[Math.max(1,Math.round(z[0]*0.75)),...z.slice(1)]);
      if(x.eff)x.eff="70%";
      if(/^Net throws/.test(x.n)){x.txt="8–9 throws";x.note="90 ft into the net · easy, 70%"}
      if(x.k==="ofo")x.txt="Playing outfield today? 8 crow-hop throws into the net instead of the Showdown";
      if(x.k==="nbox")x.txt="9 throws · 50 ft";
    });
    thr.items=main;
    const out=[];
    blocks.forEach(b=>{out.push(b);if(b===thr){
      if(showdownDay)out.push({t:"The Showdown",sd:true,items:[]});
      if(after.length)out.push({t:"Throwing · finish",items:after});
    }});
    dy.blocks=out;
  });
}
transform();
// first bullpen (Dec 30) = 15 pitches for everyone
D.weeks.flatMap(w=>w.days).forEach(dy=>{if(dy.d!==PENDAY)return;(dy.blocks||[]).forEach(b=>b.items.forEach(i=>{if(/^Bullpen/.test(i.n))i.txt="5 warm-up + 15 pitches"}))});
// ---------- Bullpen Wednesdays (Dec 28): location bullpens, no net throws, catchers catch their group, reflection, day-after recovery
G.catchpen={name:"Catch bullpens",g:"Catching",how:"Start: full gear, set up behind the 9-box.\nMove: give a strong, still target for every pitch.\nFinish: stick it and hold it a second before you throw it back.",cues:"Quiet body, strong target.",mis:"Stabbing at the ball or drifting with it.",chk:"Stuck most pitches?",set:{k:"face",d:"50 ft",t:"Behind the 9-box at 50 ft.",w:"net"}};D.guide.catchpen=G.catchpen;
G.pen={name:"Bullpen",g:"Bullpen",how:"Start: 5 warm-up pitches.\nMove: 3 glove → 3 arm → 2 up → 2 down → then your pick.\nFinish: compete on every pitch. Drill work is for fixing. This is for competing.",cues:"See the spot. Attack it.",mis:"Aiming the ball instead of throwing it.",chk:"Did you compete on every pitch?",set:{k:"face",d:"50 ft",t:"50 ft from the 9-box.",w:"net"}};D.guide.pen=D.guide.pen||G.pen;
const PEN_N={"2026-12-30":15,"2027-01-06":15,"2027-01-13":20,"2027-01-20":20,"2027-01-27":20,"2027-02-03":25,"2027-02-10":25,"2027-02-17":30,"2027-02-24":30,"2027-03-03":20};
// Dec 28: fixed Wednesday bullpen order + ready-by times; who's caught (others into the 9-box)
const PEN_ORD=[["Cote","6:00","Sydney"],["Knychalski","6:08","Sydney"],["Pirches","6:15"],["Paré","6:25"],["Carlisle","6:35"],["Davis","7:35"],["Miller","7:45"],["Kelley","7:55"],["Fredericks","8:05","Campion"],["Tesa","8:15","Campion"],["Doucet","8:25","Campion"]];
const CATCH_FOR={Sydney:{who:"Cote · Knychalski",when:"About 6:00–6:15"},Campion:{who:"Fredericks · Tesa · Doucet",when:"About 8:05–8:35"}};
const myOrd=()=>{const g=D.last==="Cote"||D.last==="Knychalski"||D.last==="Pirches"||D.last==="Paré"||D.last==="Carlisle"?PEN_ORD.slice(0,5):PEN_ORD.slice(5);const i=g.findIndex(x=>x[0]===D.last);return i<0?null:{n:i+1,t:g[i][1],c:g[i][2]||""}};
function isoAdd(s,n){const d=new Date(s+"T12:00");d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
D.weeks.flatMap(w=>w.days).forEach(dy=>{
  if(dy.d<PENDAY)return;
  const dow=new Date(dy.d+"T12:00").getDay(),B=dy.blocks||[];
  if(dow===3&&dy.group&&PEN_N[dy.d]){
    const n=PEN_N[dy.d],pick=n-10;
    B.forEach(b=>{b.items=b.items.filter(i=>!/^Net throws|^Long toss|^Pulldowns/.test(i.n))});B.splice(0,B.length,...B.filter(b=>b.items.length||b.sd||b.rf||!/^Throwing/.test(b.t)));
    if(!isC){B.forEach(b=>b.items.forEach(i=>{if(/^Bullpen/.test(i.n)){i.n="Bullpen";i.txt="5 warm-up + "+n+" pitches";i.k="pen";i.eff="Compete";i.big=true;
      i.note="Location: 3 glove → 3 arm → 2 up → 2 down → "+pick+" your pick"+(dy.d>="2027-02-01"?" (Coach gives you a count)":"")+". Fastball + changeup."}}))}
    else{B.forEach(b=>b.items.forEach(i=>{if(i.n==="Throwdowns"){i.n="Catch bullpens";i.txt=(CATCH_FOR[D.last]||{who:"Your group"}).who;i.note="Stick every pitch. Quiet body, strong target.";i.k="catchpen";i.eff="Locked in";delete i.r}}))}
    const ri=B.findIndex(b=>/^Recovery/.test(b.t));const rb={t:"Bullpen Reflection",rf:true,items:[]};
    if(ri>-1)B.splice(ri,0,rb);else B.push(rb);dy.blocks=B;
  }
  if(dow===4&&!dy.group&&PEN_N[isoAdd(dy.d,-1)]){
    dy.title="Off day · bullpen recovery (optional)";
    dy.blocks=[{t:"Recovery routine",items:[{n:"Light band pull-aparts",txt:"1 × 12",note:"Optional, 5 minutes. Bands only, easy."},{n:"Open books",txt:"1 × 8 each side"},{n:"Cross-body shoulder stretch",txt:"2 × 30 sec each arm"}]}];
  }
});
// Doucet: home arm care same sets as everyone (undo his extra set)
if(D.last==="Doucet")D.weeks.flatMap(w=>w.days).forEach(dy=>{if(dy.d<"2026-12-03")return;(dy.blocks||[]).forEach(b=>{if(b.t!=="Arm care")return;
  b.items.forEach(i=>{if(["Band external rotation","Band internal rotation","Band wrist flexion and extension"].includes(i.n))i.txt=i.txt.replace(/^(\d) ×/,(m,n)=>(Math.max(1,+n-1))+" ×")})})});

// ---------- UI: numbered steps, icons, intent, auto-next, Showdown
const ICON={"Bullpen Reflection":"📝","Warm-up":"🔥","Throwing":"⚾","Throwing · finish":"⚾","The Showdown":"🎯","Recovery":"🧊","Recovery routine":"🧊","Arm care":"💪","Light mobility":"🧘","Med ball":"🏋️","Med ball tests":"🏋️","Day 1 check-in":"📋"};
function decorate(){
  const dy=D.weeks[wi].days[di];
  pickUI(dy);lastGoal(dy);
  document.querySelector(".banner")&&document.querySelector(".banner").classList.add("b2");
  const secs=[...document.querySelectorAll("#blocks details.sec")];
  secs.forEach((s,i)=>{
    const sum=s.querySelector("summary");const t=sum.textContent.trim();
    if(!sum.querySelector(".snum")){sum.innerHTML=`<span class="snum">${i+1}</span><span class="sic">${ICON[t]||"•"}</span><span class="stt">${t}</span><span class="scn"></span>`}
    if(t==="The Showdown"&&dy.d<SD_START){
      const g=Showdown.gameFor(SD_START,isC)||{},blk=s.querySelector(".blk");
      blk.innerHTML=`<div class="sdwrap"><div style="background:#2a1d45;border:2px dashed #9b6ce0;border-radius:14px;padding:14px"><div style="font:800 20px var(--display);text-transform:uppercase;letter-spacing:.04em;color:#f5b400">Starts Wednesday, Dec 9</div><p style="margin:6px 0 10px">Nothing to do today. Read how it works so you're ready.</p><div style="font:800 17px var(--display);text-transform:uppercase">First up: ${g.name||""}</div><p style="margin:4px 0 0;color:var(--muted)">${g.rule||""}</p><p style="margin:10px 0 0">Every Showdown earns <b>Top Dog</b> points. Top 5 each session score 5-4-3-2-1.</p></div></div>`;
      s.classList.add("sdsec");
    }else if(t==="Bullpen Reflection"){
      rfUI(s.querySelector(".blk"),dy);s.classList.add("sdsec");
    }else if(t==="The Showdown"){
      const blk=s.querySelector(".blk");sdPartner(blk,dy.d);
      s.classList.add("sdsec");
    }
    count(s);
  });
}
function count(s){const c=[...s.querySelectorAll(".card")];const n=c.filter(x=>x.classList.contains("done")).length;
  const sc=s.querySelector(".scn");if(sc&&c.length)sc.textContent=n+"/"+c.length;
  s.classList.toggle("sdone",c.length>0&&n===c.length);s.querySelector(".snum")&&(s.querySelector(".snum").textContent=s.classList.contains("sdone")?"✓":[...document.querySelectorAll("#blocks details.sec")].indexOf(s)+1)}
document.getElementById("blocks").addEventListener("click",e=>{
  const b=e.target.closest(".chk");if(!b)return;
  setTimeout(()=>{const s=b.closest("details.sec");if(!s)return;const was=s.classList.contains("sdone");count(s);
    if(!was&&s.classList.contains("sdone")){s.open=false;const all=[...document.querySelectorAll("#blocks details.sec")];const nx=all[all.indexOf(s)+1];if(nx){nx.open=true;setTimeout(()=>nx.scrollIntoView({behavior:"smooth",block:"start"}),150)}}},30);
});
// ---------- Showdown partner scoring (Dec 16): each player scores his partner from his own phone
const SD_ROSTER=[["Ryan Campion",1],["Cam Carlisle",0],["Cam Cote",0],["Clark Davis",0],["Tyler Doucet",0],["Maddux Fredericks",0],["Liam Kelley",0],["Andrew Knychalski",0],["Nick Miller",0],["Colby Paré",0],["Kenny Pirches",0],["Eli Sydney",1],["Cullen Tesa",0]];
// Coach-set partners by date (overrides the player's own pick once; Change still works after)
const SD_PRESET={"2026-12-16":{"Liam Kelley":"Nick Miller"}};
function sdPartner(blk,d){
  const k="sdpartner|"+d;let who="";try{who=localStorage.getItem(k)||""}catch(e){}
  const pre=(SD_PRESET[d]||{})[PLAYER];if(pre){let used="";try{used=localStorage.getItem(k+"|preset")||""}catch(e){}if(used!==pre){who=pre;try{localStorage.setItem(k,pre);localStorage.setItem(k+"|preset",pre)}catch(e){}}}
  const me=PLAYER,mine=SD_ROSTER.find(x=>x[0]===me),myC=mine?mine[1]:0;
  const opts=SD_ROSTER.filter(x=>x[0]!==me&&x[1]===myC);
  const note=`<div class="sdr" style="margin-bottom:10px">Your partner scores you on his phone. You score him on yours.</div>`;
  if(!who||!opts.find(x=>x[0]===who)){
    blk.innerHTML=note+`<div style="font:800 17px var(--display);text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px">Who are you scoring?</div><div class="sdpick" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${opts.map(x=>`<button type="button" data-sdp="${x[0]}" style="min-height:48px;border-radius:12px;border:1.5px solid #5a3a91;background:#1b1529;color:inherit;font:700 15px system-ui">${x[0]}</button>`).join("")}</div>`;
    blk.onclick=e=>{const t=e.target.closest("[data-sdp]");if(!t)return;try{localStorage.setItem(k,t.dataset.sdp)}catch(x){}blk.onclick=null;sdPartner(blk,d)};
    return}
  const pc=(SD_ROSTER.find(x=>x[0]===who)||[0,0])[1];
  blk.innerHTML=note+`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><div style="font:800 17px var(--display);text-transform:uppercase">Scoring: ${who}</div><button type="button" data-sdchg style="background:none;border:1px solid #5a3a91;color:inherit;border-radius:10px;padding:6px 10px;font:600 13px system-ui">Change</button></div><div class="sdwrap"></div>`;
  blk.querySelector("[data-sdchg]").onclick=()=>{try{localStorage.removeItem(k)}catch(x){}sdPartner(blk,d)};
  Showdown.render(blk.querySelector(".sdwrap"),{player:who,date:d,catcher:!!pc,onSaved:loadBoard});
}
function pickUI(dy){
  const BL=dy.blocks||[];BL.forEach((b,bi)=>b.items.forEach((it,ii)=>{if(!it.pick)return;
    const c=document.querySelector('#blocks .card[data-k="'+CSS.escape(D.last+"|"+dy.d+"|"+bi+"|"+ii)+'"]');if(!c||c.querySelector(".pk7"))return;
    const box=document.createElement("div");box.className="pk7";box.style.cssText="margin-top:8px";
    box.innerHTML='<div style="font:800 12px system-ui;letter-spacing:.06em;text-transform:uppercase;color:#f5b400;margin-bottom:6px">⭐ Your pick · choose this drill</div><div style="display:flex;flex-wrap:wrap;gap:6px">'+it.pick.opt.map(k=>'<button type="button" data-pk="'+k+'" style="min-height:40px;padding:6px 10px;border-radius:10px;border:1.5px solid '+(k===it.k?'#f5b400;background:#3a2a10':'#5a3a91;background:#1b1529')+';color:inherit;font:600 14px system-ui">'+esc(gd(k).name)+'</button>').join("")+'</div>';
    box.addEventListener("click",e=>{const t=e.target.closest("[data-pk]");e.stopPropagation();if(!t)return;const k=t.dataset.pk;
      try{localStorage.setItem("pick|"+D.last+"|"+dy.d,k)}catch(_){}it.k=k;it.n=gd(k).name;render()},true);
    (c.firstElementChild||c).appendChild(box)}))}
const _render=render;
render=function(){_render();decorate()};

// ---------- Bullpen Reflection + command (Dec 28)
const RFQ=isC?[{g:"Grade your receiving, 1–5"},{q:"Which pitch or pitcher was hardest to catch, and why?"},{q:"What did you do well tonight?"},{q:"What's one thing you'll work on next time?",nx:1}]
 :[{g:"Grade your command, 1–5"},{q:"Where did you miss the most, and what caused it?"},{q:"On your misses, could you feel it before the ball left your hand? What did you feel?"},{q:"On your last pitches (your pick), how did you attack the spot, and how did it go?"},{q:"What's one thing you'll do differently next bullpen?",nx:1}];
const rfK=d=>"rf|"+PLAYER+"|"+d;
function rfGet(d){try{return JSON.parse(localStorage.getItem(rfK(d)))||null}catch(e){return null}}
function rfSet(d,o){try{localStorage.setItem(rfK(d),JSON.stringify(o))}catch(e){}}
const words=t=>(t||"").trim().split(/\s+/).filter(Boolean).length;
function rfPost(d,o){const u=window.SDLOG||"";if(!u.startsWith("https"))return;
  fetch(u,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({type:"reflect",player:PLAYER,date:d,role:isC?"Catcher":"Pitcher",grade:o.g,why:o.w||"",a:o.a||[]})}).catch(()=>{})}
function rfResend(){D.weeks.flatMap(w=>w.days).filter(x=>x.d>=PENDAY&&x.d<=TODAYS()).slice(-21).forEach(x=>{const o=rfGet(x.d);if(o&&o.sent)rfPost(x.d,o)})}
function TODAYS(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function prevGoal(d){const L=D.weeks.flatMap(w=>w.days).filter(x=>x.d<d&&x.d>=PENDAY&&PEN_N[x.d]).map(x=>x.d).sort();for(let i=L.length-1;i>=0;i--){const o=rfGet(L[i]);if(o&&o.sent){const q=RFQ.findIndex(z=>z.nx);const v=o.a&&o.a[q-1];if(v)return {d:L[i],v}}}return null}
function tonight(dy){const box=document.getElementById("blocks");if(!box||box.querySelector(".tonight"))return;let h="";
  if(isC){const c=CATCH_FOR[D.last];if(!c)return;h='<div style="font:800 12px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#c3a2f5">Tonight you catch</div><div style="font:800 22px system-ui;margin-top:4px">'+c.who+'</div><div style="font:600 15px system-ui;opacity:.9">'+c.when+'</div><div style="font:500 13px system-ui;opacity:.8;margin-top:8px">Get your own work done first.</div>'}
  else{const o=myOrd();if(!o)return;h='<div style="font:800 12px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#c3a2f5">Tonight\'s bullpen</div><div style="display:flex;align-items:baseline;gap:12px;margin-top:4px"><div style="font:800 46px var(--display);color:#f5b400;line-height:1">#'+o.n+'</div><div><div style="font:800 20px system-ui">Be ready by '+o.t+'</div><div style="font:600 15px system-ui;opacity:.9">'+(o.c?'Caught by '+o.c:'🎯 9-box tonight')+'</div></div></div><div style="font:500 13px system-ui;opacity:.8;margin-top:8px">Get yourself warm and ready. If the mound opens early and you\'re ready, go.</div>'}
  const el=document.createElement("div");el.className="tonight";el.style.cssText="background:#2a1d45;border:2px solid #9b6ce0;border-radius:16px;padding:14px 16px;margin:0 0 12px";el.innerHTML=h;box.prepend(el)}
function lastGoal(dy){if(!PEN_N[dy.d]||!dy.group)return;tonight(dy);const g=prevGoal(dy.d);if(!g)return;const box=document.getElementById("blocks");if(!box||box.querySelector(".lastgoal"))return;
  const el=document.createElement("div");el.className="lastgoal";el.style.cssText="background:#3a2a10;border:2px solid #f5b400;border-radius:14px;padding:12px 14px;margin:0 0 12px";
  el.innerHTML='<div style="font:800 12px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#f5b400">Last bullpen you said you would</div><div style="font:700 17px system-ui;margin-top:4px">"'+esc(g.v)+'"</div><div style="font:500 13px system-ui;opacity:.8;margin-top:4px">Do it today.</div>';
  const t=box.querySelector(".tonight");if(t)t.after(el);else box.prepend(el)}
function cmdOf(P){const T=P.filter(p=>p.tg);if(!T.length)return null;let h=0;T.forEach(p=>{if(hitT(p))h++});return {n:T.length,h,pct:Math.round(100*h/T.length)}}
function hitT(p){const inZ=p.x>=1&&p.x<=3&&p.y>=1&&p.y<=3;if(!inZ)return false;
  return p.tg==="gl"?p.x===3:p.tg==="ar"?p.x===1:p.tg==="up"?p.y===1:p.tg==="dn"?p.y===3:p.tg==="pk"?(p.x===p.tx&&p.y===p.ty):false}
let PENS=null;
function penFetch(){const u=window.SDLOG||"";if(!u.startsWith("https")||isC)return;const slug=(location.pathname.split("/").filter(Boolean).pop()||"").split("-")[0];
  fetch(u+"?mine="+encodeURIComponent(slug)).then(r=>r.json()).then(j=>{if(!j||!Array.isArray(j.pens))return;PENS=j.pens;D.pens=j.pens.map(x=>({d:x.date,p:x.p||[]}));
    try{pensSec()}catch(e){}cmdPanel();render()}).catch(()=>{})}
function cmdPanel(){const el=document.getElementById("pens");if(!el||!PENS)return;const L=PENS.filter(x=>x.p&&x.p.length).sort((a,b)=>a.date<b.date?-1:1);if(!L.length)return;
  const rows=L.map(x=>({d:x.date,c:cmdOf(x.p)})).filter(x=>x.c);if(!rows.length)return;const last=rows[rows.length-1];
  const box=document.createElement("div");box.className="cmdp";box.style.cssText="margin:0 0 12px";
  box.innerHTML='<div style="display:flex;align-items:baseline;gap:10px"><div style="font:800 40px var(--display);color:#f5b400">'+last.c.pct+'%</div><div style="font:700 15px system-ui">Command<br><small style="opacity:.75">hit '+last.c.h+' of '+last.c.n+' targets</small></div></div>'+
   (rows.length>1?'<div style="display:flex;gap:6px;align-items:flex-end;height:54px;margin-top:8px">'+rows.slice(-8).map(r=>'<div style="flex:1;text-align:center"><div style="height:'+Math.max(4,Math.round(r.c.pct*.4))+'px;background:#9b6ce0;border-radius:4px"></div><div style="font:600 10px system-ui;opacity:.7">'+r.d.slice(5).replace("-","/")+'</div></div>').join("")+'</div>':"");
  const h2=el.querySelector("h2");if(h2)h2.after(box);else el.prepend(box)}
function rfUI(blk,dy){if(!blk)return;let o=rfGet(dy.d)||{g:0,w:"",a:[]};
  const pk=PEN_N[dy.d]?PEN_N[dy.d]-10:5;
  const Q=RFQ.map(x=>x.q?x.q.replace("your last pitches (your pick)","your last "+pk+" (your pick)"):x.q);
  const pen=PENS&&PENS.find(x=>x.date===dy.d),cm=pen&&cmdOf(pen.p);
  if(o.sent){blk.innerHTML='<div style="background:#13261c;border:2px solid #3fb27f;border-radius:14px;padding:14px"><div style="font:800 18px var(--display);text-transform:uppercase">Reflection sent ✓</div><div style="display:flex;gap:16px;margin-top:8px"><div><div style="font:800 32px var(--display)">'+o.g+'<small>/5</small></div><div style="font:600 12px system-ui;opacity:.8">You</div></div>'+(isC?'':'<div><div style="font:800 32px var(--display);color:#f5b400">'+(cm?cm.pct+'%':'–')+'</div><div style="font:600 12px system-ui;opacity:.8">Coach chart · command</div></div>')+'</div>'+(!isC&&!cm?'<div style="font:500 13px system-ui;opacity:.75;margin-top:6px">Coach\'s chart shows here once he\'s done charting.</div>':'')+'<button type="button" data-rfedit style="margin-top:10px;background:none;border:1px solid #3fb27f;color:inherit;border-radius:10px;padding:8px 12px;font:600 14px system-ui">Edit my answers</button></div>';
    blk.querySelector("[data-rfedit]").onclick=e=>{e.stopPropagation();o.sent=false;rfSet(dy.d,o);rfUI(blk,dy)};return}
  const ta=(i,v,ph)=>'<textarea data-rfa="'+i+'" maxlength="200" rows="2" placeholder="'+ph+'" style="width:100%;box-sizing:border-box;margin-top:6px;border-radius:10px;border:1.5px solid #5a3a91;background:#1b1529;color:inherit;font:500 16px system-ui;padding:10px">'+esc(v||"")+'</textarea>';
  let h='<div style="font:500 14px system-ui;opacity:.85;margin-bottom:10px">'+(isC?'Once tonight, for all the guys you caught.':'Right after your bullpen.')+' Think about it. At least 3 words each.</div>';
  h+='<div style="font:800 16px system-ui;margin-bottom:6px">1. '+RFQ[0].g+'</div><div style="display:flex;gap:6px">'+[1,2,3,4,5].map(n=>'<button type="button" data-rfg="'+n+'" style="flex:1;min-height:48px;border-radius:12px;border:1.5px solid '+(o.g===n?'#f5b400;background:#3a2a10':'#5a3a91;background:#1b1529')+';color:inherit;font:800 20px system-ui">'+n+'</button>').join("")+'</div>'+ta("w",o.w,"Why that number?");
  Q.forEach((q,i)=>{if(!i)return;h+='<div style="font:800 16px system-ui;margin:14px 0 0">'+(i+1)+'. '+esc(q)+'</div>'+ta(i-1,o.a[i-1],"")});
  h+='<button type="button" data-rfsend style="width:100%;min-height:52px;margin-top:14px;border-radius:14px;border:0;background:#9b6ce0;color:#fff;font:800 18px var(--display);text-transform:uppercase">Send to Coach</button><div data-rfmsg style="font:600 13px system-ui;color:#f5b400;margin-top:6px;min-height:18px"></div>';
  blk.innerHTML=h;
  const save=()=>{blk.querySelectorAll("textarea").forEach(t=>{const k=t.dataset.rfa;if(k==="w")o.w=t.value;else o.a[+k]=t.value});rfSet(dy.d,o)};
  blk.oninput=save;
  blk.onclick=e=>{e.stopPropagation();const g=e.target.closest("[data-rfg]");if(g){save();o.g=+g.dataset.rfg;rfSet(dy.d,o);rfUI(blk,dy);return}
    if(e.target.closest("[data-rfsend]")){save();const need=Q.length-1;let bad="";
      if(!o.g)bad="Pick a number for question 1.";else if(words(o.w)<3)bad="Question 1: tell me why, at least 3 words.";else for(let i=0;i<need;i++)if(words(o.a[i])<3){bad="Question "+(i+2)+" needs at least 3 words.";break}
      if(bad){blk.querySelector("[data-rfmsg]").textContent=bad;return}
      o.sent=true;o.at=new Date().toISOString();rfSet(dy.d,o);rfPost(dy.d,o);rfUI(blk,dy)}}}
// ---------- Top Dog badge (bottom of page)
const td=document.createElement("section");td.className="panel topdog";td.id="topdog";
(document.getElementById("guide")||document.querySelector(".wrap")).after(td);
function loadBoard(){
  Showdown.board().then(j=>{
    if(!j||!j.board){td.innerHTML=`<h2>🏆 Top Dog</h2><div class="empty">Season points start with the first Showdown. Show up, compete and climb.</div>`;return}
    const b=j.board,me=b.findIndex(x=>x.player===PLAYER),mine=b[me];
    td.innerHTML=`<h2>🏆 Top Dog</h2>${mine?`<div class="tdme"><span class="tdr">#${me+1}</span><span>${mine.pts} pts</span></div>`:`<div class="empty">No points yet. First Showdown gets you on the board.</div>`}
      <div class="tdl">${b.slice(0,5).map((x,i)=>`<div class="${x.player===PLAYER?"me":""}"><b>${i+1}</b><span>${x.player.split(" ").slice(-1)[0]}</span><span>${x.pts}</span></div>`).join("")}</div>`;
  });
}
Showdown.flush();td.hidden=true; // Top Dog paused + hidden (Dec 28)
rfResend();penFetch();
// Jan 2 light Saturday (coach): label stays Moderate; 5 drills then net throws, no 9-box, effort 60–70%, no heavy ball on reverse throws
const LIGHT_DAYS=["2027-01-02"];
D.weeks.flatMap(w=>w.days).forEach(dy=>{if(!LIGHT_DAYS.includes(dy.d))return;dy.eff=65;dy.effl="60–70%";
  (dy.blocks||[]).forEach(b=>{if(!/^Throwing/.test(b.t))return;
    let net=b.items.filter(i=>/^Net throws|^Long toss/.test(i.n)),dr=b.items.filter(i=>!/^Net throws|^Long toss/.test(i.n)&&i.k!=="ofo");
    while(dr.length>5){let j=-1;for(let q=dr.length-1;q>=0;q--){const x=dr[q];if(!x.pick&&x.k!=="nbox"&&x.k!=="rev"){j=q;break}}if(j<0)break;dr.splice(j,1)}
    dr.forEach(i=>{if(i.eff)i.eff="60–70%";if(i.k==="rev"&&i.r&&/^(kg|1000|32)/.test(String(i.r[0][1]))){const alt=String(i.r[i.r.length-1][1]).split("x").pop();i.r=i.r.map(z=>[z[0],alt])}});
    net=net.slice(0,1);net.forEach(i=>{i.n="Net throws";i.k="net";i.txt="8–10 throws";i.eff="Build to 75%";i.note="90 ft into the net · easy, build to 75%"});
    dr=dr.filter(i=>i.k!=="nbox");
    if(!isC&&dr.length<5){const have=dr.map(i=>i.k),last=dr[dr.length-1];const k=["ww","step","rock","f8","drop","sbh","hop","roll"].find(z=>(G[z]||D.guide[z])&&!have.includes(z));if(k&&last)dr.push({n:(G[k]||D.guide[k]).name,r:last.r?last.r.map(z=>z.slice()):undefined,k,eff:"60–70%"})}
    if(!isC){const w=dr.findIndex(i=>i.k==="ww");if(w>-1)dr.push(dr.splice(w,1)[0])}
    b.items=dr.concat(net);
  })});
// Jan 2 (coach): walking windups are always the last plyo drill for pitchers (before net throws/9-box/bullpen), from Jan 2 on
D.weeks.flatMap(w=>w.days).forEach(dy=>{if(dy.d<"2027-01-02"||isC)return;
  (dy.blocks||[]).forEach(b=>{if(!/^Throwing/.test(b.t))return;const it=b.items,isP=i=>PICK7.includes(i.k);
    if(!it.some(isP))return;
    let w=it.findIndex(i=>i.k==="ww");
    if(w<0){let j=-1;for(let q=it.length-1;q>=0;q--)if(isP(it[q])&&!it[q].pick){j=q;break}
      if(j>-1){const o=it[j];it[j]={...o,n:gd("ww").name,k:"ww"};delete it[j].pick;w=j}
      else{let L=-1;it.forEach((i,q)=>{if(isP(i))L=q});const o=it[L];it.splice(L+1,0,{n:gd("ww").name,r:o.r?o.r.map(z=>z.slice()):undefined,k:"ww",eff:o.eff});w=L+1}}
    if(it[w].pick){const pk=it[w].pick;let o=-1;for(let q=it.length-1;q>=0;q--)if(isP(it[q])&&q!==w){o=q;break}
      if(o>-1){it[o].pick={...pk,def:it[o].k};delete it[w].pick}}
    it.forEach(i=>{if(i.pick&&i.pick.opt){i.pick.opt=i.pick.opt.filter(k=>k!=="ww");if(!i.pick.opt.includes(i.k))i.pick.opt.push(i.k)}});
    const x=it.splice(w,1)[0];let L=-1;it.forEach((i,q)=>{if(isP(i))L=q});it.splice(L+1,0,x);
  })});
// Jan 2: Campion reverse throws = his 1000 g teal or 700 g maroon, every day
if(D.last==="Campion")D.weeks.flatMap(w=>w.days).forEach(dy=>(dy.blocks||[]).forEach(b=>b.items.forEach(i=>{if(i.k==="rev"&&i.r){i.r=i.r.map(z=>[z[0],"rv"]);i.note="2 sets. Teal 1000 g or maroon 700 g, your call."}})));
render();
})();
