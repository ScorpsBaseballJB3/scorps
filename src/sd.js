/* Scorps Showdown engine — shared by player pages and the coach page.
   Needs: window.SDLOG (Apps Script /exec URL, or a placeholder). */
(function(){
const VAL=[2,3,4,5,1,6,7,8,9];               // keypad positions -> points (middle = 1)
const P_GAMES=[
 {id:"sos",name:"Strike Out the Side",rule:"Each batter starts 2–1. Hit the target = its number. Any other box = 1. Off either side bar = strike, 1 point. A miss = a ball. 2 strikes = K and you bank the batter's points. 2 balls = walk, and he loses them."},
 {id:"ss3",name:"Same Spot ×3",rule:"3 throws at the same called hole, then a new hole. A hit scores the hole's number. Hit all 3 and that round doubles. Leftover throws are \"call your shot.\""},
 {id:"gm",name:"Good Miss",rule:"New hole called every throw. Hit it = its number. Hit a hole touching it = 1. Anything else = 0."}];
const C_GAMES=[
 {id:"cs",name:"Caught Stealing",rule:"6 throwdowns from the crouch at the taped box. Hit the box = ½ pt, clean feet and transfer = ½ pt. Smooth and controlled."},
 {id:"qh",name:"Quick Hands",rule:"Coach flips you the ball: catch, transfer, throw. Hit = ½ pt, clean feet and transfer = ½ pt. Smooth and controlled."},
 {id:"hs",name:"Hot Streak",rule:"Hit = ½ pt, clean feet and transfer = ½ pt. 3 hits in a row = ½ pt bonus. Smooth and controlled."}];
// Special pitcher nights (no Showdown game): 9-box hits, anywhere in the box counts. Catchers unchanged.
const SPECIAL={"2026-12-23":{id:"bx",name:"9-Box Hits",n:12,rule:"12 pitches into the 9-box. Anywhere in the box counts. Tap the box if it's in, Miss if not. Score = how many hit."}};
function sessions(){const out=[];const d=new Date(2026,11,5),end=new Date(2027,2,6);
  for(;d<=end;d.setDate(d.getDate()+1)){const w=d.getDay(),s=iso(d);if((w===6||w===3)&&s<="2026-12-26")out.push(s) /* Showdown paused after Dec 26 (bullpens start Dec 30) */}return out}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
const SES=sessions();
function isSession(date){return SES.includes(date)}
function gameFor(date,catcher){if(!catcher&&SPECIAL[date])return SPECIAL[date];const i=SES.indexOf(date);if(i<0)return null;return (catcher?C_GAMES:P_GAMES)[i%3]}
function throwsFor(date,catcher){if(catcher)return 6;if(SPECIAL[date])return SPECIAL[date].n;return date<="2026-12-19"?10:date<="2027-01-09"?12:14}
function touching(a,b){const ra=Math.floor(a/3),ca=a%3,rb=Math.floor(b/3),cb=b%3;return a!==b&&Math.abs(ra-rb)<=1&&Math.abs(ca-cb)<=1}
function rnd9(){return Math.floor(Math.random()*9)}
function key(player,date){return "sd|"+player+"|"+date}
function load(player,date){try{return JSON.parse(localStorage.getItem(key(player,date)))||null}catch(e){return null}}
function save(player,date,st){try{localStorage.setItem(key(player,date),JSON.stringify(st))}catch(e){}}
let CV=6; // catcher hit value (auto-balanced from the sheet)
function setCV(v){if(v>=3&&v<=10)CV=Math.round(v)}

function newState(date,catcher){
  const g=gameFor(date,catcher),N=throwsFor(date,catcher),called=[];
  if(!catcher){
    if(g.id==="bx"){for(let i=0;i<N;i++)called.push(-2)}
    else if(g.id==="ss3"){const R=Math.floor(N/3);for(let r=0;r<R;r++){const h=rnd9();called.push(h,h,h)}while(called.length<N)called.push(-1)}
    else for(let i=0;i<N;i++)called.push(rnd9());
  }
  return {game:g.id,N,called,res:[],calls:{},done:false,saved:false,started:false,catcher:!!catcher};
}
// res entries: hole index 0-8, "m" miss, "b" bobble, "h" hit (catchers)
function score(st){
  let s=0,detail="";const r=st.res;
  if(st.catcher){
    // Dec 16: each throw = 1/2 pt for a hit + 1/2 pt for clean feet and transfer ("hc" both, "h" hit only, "c" clean only)
    const pv=x=>x==="hc"?1:(x==="h"||x==="c")?0.5:0;let run=0,pts=0;
    for(const x of r){pts+=pv(x);if(x==="hc"||x==="h"){run++;if(st.game==="hs"&&run%3===0)pts+=0.5}else run=0}
    return {score:pts,hits:pts}; // Dec 16: catchers show real points (max 6); balancing vs pitchers happens only on the Top Dog board
  }
  if(st.game==="bx"){s=r.filter(x=>typeof x==="number").length}
  if(st.game==="gm"){r.forEach((x,i)=>{if(typeof x==="number"){const c=st.called[i];if(x===c)s+=VAL[c];else if(touching(x,c))s+=1}})}
  if(st.game==="ss3"){
    for(let i=0;i<r.length;i++){
      const c=st.called[i]===-1?st.calls[i]:st.called[i];
      if(st.called[i]===-1){if(typeof r[i]==="number"&&r[i]===c)s+=VAL[c];continue}
      if(i%3===2||i===r.length-1){const st0=i-(i%3);const grp=r.slice(st0,i+1);
        if(i%3===2){let g=0,all=true;for(let j=0;j<3;j++){const cc=st.called[st0+j];if(grp[j]===cc)g+=VAL[cc];else all=false}s+=all?g*2:g}
        else{for(let j=0;j<grp.length;j++){const cc=st.called[st0+j];if(grp[j]===cc)s+=VAL[cc]}}
      }
    }
  }
  let ks=0,bat=1,strikes=1,balls=2,bp=0;
  if(st.game==="sos"){
    r.forEach((x,i)=>{if(typeof x==="number"||x==="bar"){strikes++;bp+=(x===st.called[i]?VAL[x]:1);if(strikes>=3){s+=bp;ks++;bat++;strikes=1;balls=2;bp=0}}
      else{balls++;if(balls>=4){bat++;strikes=1;balls=2;bp=0}}});
  }
  return {score:s,hits:r.filter(x=>typeof x==="number").length,ks,bat,strikes,balls,bp};
}
function queue(item){try{const q=JSON.parse(localStorage.getItem("sdq")||"[]");q.push(item);localStorage.setItem("sdq",JSON.stringify(q))}catch(e){}}
function send(item){
  const url=window.SDLOG||"";
  if(!url.startsWith("https")){queue(item);return Promise.resolve(false)}
  return fetch(url,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(item)}).then(()=>true).catch(()=>{queue(item);return false});
}
function flush(){const url=window.SDLOG||"";if(!url.startsWith("https"))return;let q=[];try{q=JSON.parse(localStorage.getItem("sdq")||"[]")}catch(e){}
  if(!q.length)return;localStorage.setItem("sdq","[]");q.forEach(send)}
window.addEventListener("online",flush);
function board(){const url=window.SDLOG||"";if(!url.startsWith("https"))return Promise.resolve(null);
  return fetch(url+"?board=1").then(r=>r.json()).then(j=>{if(j&&j.catcherValue)setCV(j.catcherValue);return j}).catch(()=>null)}

function gridHTML(st,i,pick){
  const c=st.called[i];const callMode=c===-1&&st.calls[i]===undefined;
  const target=c===-1?st.calls[i]:c;
  return `<div class="sdg">${VAL.map((v,k)=>`<button type="button" class="sdh ${!callMode&&k===target?"tgt":""}" data-sdh="${k}"><span>${v}</span></button>`).join("")}</div>
  ${callMode?`<div class="sdcall">Call your shot: tap the hole he picks</div>`:(st.game==="sos"?`<div class="sdbtns"><button type="button" class="sdmiss" data-sdm="bar">Off the bar · 1</button><button type="button" class="sdmiss" data-sdm="m">Miss</button></div>`:`<button type="button" class="sdmiss" data-sdm="m">Miss</button>`)}`;
}
function render(el,o){ // o: {player,date,catcher,onSaved}
  let st=load(o.player,o.date);const g=gameFor(o.date,o.catcher);
  if(!g){el.innerHTML="";return}
  const N=throwsFor(o.date,o.catcher);
  if(!st||st.game!==g.id)st=newState(o.date,o.catcher);
  const sc=score(st),i=st.res.length;
  let h=`<div class="sd"><div class="sdt"><div class="sdn">${g.name}</div><div class="sdc">${N} throws${o.catcher?` · taped box · 55–60 ft`:" · 9-box · 50 ft"}</div></div><div class="sdr">${g.rule}</div>`;
  if(!st.started){h+=`<button type="button" class="sdgo" data-sdgo>Start the Showdown</button><div class="sdr" style="margin-top:6px">Someone tracks: tap where each throw lands.</div>`}
  else if(!st.done){
    h+=`<div class="sdbar"><span>Throw <b>${i+1}</b> of ${N}</span><span>Score <b>${sc.score}</b></span>${st.game==="sos"?`<span>Ks <b>${sc.ks}</b> · Batter ${sc.bat} · ${sc.balls}–${sc.strikes}</span>`:""}</div>`;
    if(o.catcher){h+=`<div class="sdr" style="margin:4px 0 8px"><b>Smooth and controlled.</b> Hit = ½ pt · clean feet + transfer = ½ pt. Catcher points: <b>${sc.hits}</b> of ${N}</div><div class="sdbox">TAPED BOX</div><div class="sdbtns"><button type="button" class="sdhit" data-sdm="hc">Hit + clean</button><button type="button" class="sdhit" data-sdm="h">Hit only</button><button type="button" class="sdmiss" data-sdm="c">Clean, missed</button><button type="button" class="sdmiss" data-sdm="m">Miss</button></div>`}
    else h+=gridHTML(st,i);
    h+=`${i?`<button type="button" class="sdundo" data-sdu>Undo last throw</button>`:""}`;
  } else {
    const best=+(localStorage.getItem("sdbest|"+o.player)||0);
    h+=`<div class="sdfin"><div class="sdsc">${sc.score}</div><div>${o.catcher?"of "+N+" catcher points":"points · "+sc.hits+" hits"}${st.game==="sos"?` · ${sc.ks} K`:""}</div>${sc.score>best&&best>0?`<div class="sdpb">New personal best!</div>`:""}<div class="sdsv">${st.saved===true?"Saved ✓":st.saved==="q"?"Saved on this phone · sends to Coach automatically":"Saving…"}</div></div>`;
  }
  h+=`</div>`;el.innerHTML=h;
  el.onclick=e=>{
    const t=e.target.closest("button");if(!t)return;
    if(t.hasAttribute("data-sdgo")){st.started=true}
    else if(t.hasAttribute("data-sdu")){st.res.pop();delete st.calls[st.res.length]}
    else if(t.dataset.sdh!==undefined){const k=+t.dataset.sdh;if(st.called[i]===-1&&st.calls[i]===undefined){st.calls[i]=k}else st.res.push(k)}
    else if(t.dataset.sdm){st.res.push(t.dataset.sdm)}
    if(st.res.length>=N&&!st.done){st.done=true;const f=score(st);
      const prev=+(localStorage.getItem("sdbest|"+o.player)||0);if(f.score>prev)localStorage.setItem("sdbest|"+o.player,f.score);
      save(o.player,o.date,st);
      send({type:"showdown",player:o.player,date:o.date,game:g.name,catcher:!!o.catcher,score:f.score,hits:f.hits,throws:N,cv:CV}).then(ok=>{st.saved=ok?true:"q";save(o.player,o.date,st);render(el,o);o.onSaved&&o.onSaved()});
    }
    save(o.player,o.date,st);render(el,o);
  };
}
window.Showdown={render,gameFor,throwsFor,isSession,board,flush,send,setCV,get CV(){return CV},P_GAMES,C_GAMES};
})();
