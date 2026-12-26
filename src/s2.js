/* Scorps page layer (Dec 2026): new drill block, 9-box, Showdown, bullpens Jan 6,
   catcher Saturdays, Tesa option, numbered steps, auto-next, Top Dog badge. */
(function(){
if(typeof D==="undefined"||!D.weeks)return;
window.SDLOG=(typeof LOG!=="undefined")?LOG:"";
const START="2026-12-05",PENDAY="2027-01-06";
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
const CF=()=>({n:G.cflip.name,txt:"2 sets: 1 yellow (10 oz), 1 red (7.5 oz), 1 white (5 oz)",k:"cflip",eff:"70–80%"});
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
      {const p3=newP.find(x=>x.k===pr[0]);if(p3&&pr[0]!=="cflip"){const opt=PICK7.filter(k=>!pr.slice(1).includes(k));let mine=null;try{mine=localStorage.getItem("pick|"+D.last+"|"+dy.d)}catch(e){}
        p3.pick={d:dy.d,def:pr[0],opt};if(mine&&opt.includes(mine)){p3.k=mine;p3.n=gd(mine).name}}}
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
// first bullpen (Jan 6) = 15 pitches for everyone
D.weeks.flatMap(w=>w.days).forEach(dy=>{if(dy.d!==PENDAY)return;(dy.blocks||[]).forEach(b=>b.items.forEach(i=>{if(/^Bullpen/.test(i.n))i.txt="5 warm-up + 15 pitches"}))});
// Doucet: home arm care same sets as everyone (undo his extra set)
if(D.last==="Doucet")D.weeks.flatMap(w=>w.days).forEach(dy=>{if(dy.d<"2026-12-03")return;(dy.blocks||[]).forEach(b=>{if(b.t!=="Arm care")return;
  b.items.forEach(i=>{if(["Band external rotation","Band internal rotation","Band wrist flexion and extension"].includes(i.n))i.txt=i.txt.replace(/^(\d) ×/,(m,n)=>(Math.max(1,+n-1))+" ×")})})});

// ---------- UI: numbered steps, icons, intent, auto-next, Showdown
const ICON={"Warm-up":"🔥","Throwing":"⚾","Throwing · finish":"⚾","The Showdown":"🎯","Recovery":"🧊","Recovery routine":"🧊","Arm care":"💪","Light mobility":"🧘","Med ball":"🏋️","Med ball tests":"🏋️","Day 1 check-in":"📋"};
function decorate(){
  const dy=D.weeks[wi].days[di];
  pickUI(dy);
  document.querySelector(".banner")&&document.querySelector(".banner").classList.add("b2");
  const secs=[...document.querySelectorAll("#blocks details.sec")];
  secs.forEach((s,i)=>{
    const sum=s.querySelector("summary");const t=sum.textContent.trim();
    if(!sum.querySelector(".snum")){sum.innerHTML=`<span class="snum">${i+1}</span><span class="sic">${ICON[t]||"•"}</span><span class="stt">${t}</span><span class="scn"></span>`}
    if(t==="The Showdown"&&dy.d<SD_START){
      const g=Showdown.gameFor(SD_START,isC)||{},blk=s.querySelector(".blk");
      blk.innerHTML=`<div class="sdwrap"><div style="background:#2a1d45;border:2px dashed #9b6ce0;border-radius:14px;padding:14px"><div style="font:800 20px var(--display);text-transform:uppercase;letter-spacing:.04em;color:#f5b400">Starts Wednesday, Dec 9</div><p style="margin:6px 0 10px">Nothing to do today. Read how it works so you're ready.</p><div style="font:800 17px var(--display);text-transform:uppercase">First up: ${g.name||""}</div><p style="margin:4px 0 0;color:var(--muted)">${g.rule||""}</p><p style="margin:10px 0 0">Every Showdown earns <b>Top Dog</b> points. Top 5 each session score 5-4-3-2-1.</p></div></div>`;
      s.classList.add("sdsec");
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
Showdown.flush();loadBoard();
render();
})();
