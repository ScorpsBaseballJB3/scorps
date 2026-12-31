/* JJ Renaud arm care: moves, weekly mix and rules. Shared by his page and the coach view, so both always agree. */
const JJ=(()=>{
const START="2027-01-03",WHO="JJ Renaud",LOG="https://script.google.com/macros/s/AKfycbx1NPKLJiIGyqd8VMboVVsiruSbNSO4BIWkEY58r6IEsD91cIvEXJOcESNhzwOyfdkK/exec";
const EQ={b:"Bands",p:"Plyo balls",d:"Light dumbbells",w:"Wall"},DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],DL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const TA="throwing arm";
/* eq = needed gear. nw = can be done with no weight if he has no dumbbells. t = seconds per set with rest */
const M={
yt:{n:"Ys and Ts",r:"8 of each",t:60,alt:{d:"2–5 lb dumbbells",b:"band",0:"no weight"},
 set:"Bend forward at the hips, flat back, arms hanging. With a band, stand tall and hold it out front instead.",
 do:["Raise both arms up and out into a Y, thumbs up.","Lower slowly. Do all 8.","Then raise straight out to the sides into a T. Do 8."],
 cues:["Thumbs to the sky","Squeeze your shoulder blades","Stop at shoulder height or just above"],feel:"between and below your shoulder blades",dont:"shrug up toward your ears"},
ber:{n:"Band External Rotation",eq:"b",r:"12",side:TA,t:48,
 set:"Band at elbow height, elbow tucked at your side, bent 90°.",
 do:["Start with your hand across your belly.","Rotate your hand out, away from your body.","Take 2–3 seconds coming back in."],
 cues:["Pin the elbow to your ribs","Swing it like a door","Slow on the way back"],feel:"back of the shoulder",dont:"twist your body to get more range"},
bir:{n:"Band Internal Rotation",eq:"b",r:"12",side:TA,t:48,
 set:"Band at elbow height on your throwing-arm side. Elbow tucked, bent 90°, hand out to the side.",
 do:["Pull your hand in toward your belly button.","Pause for a second.","Take 2–3 seconds letting it back out."],
 cues:["Elbow stays glued","Close the door","Chest stays tall"],feel:"front of the shoulder and chest, light",dont:"let the shoulder roll forward"},
b90:{n:"Band 90/90 External Rotation",eq:"b",r:"10",side:TA,t:46,
 set:"Face the band. Elbow up at shoulder height and out to the side, bent 90°, forearm pointing forward.",
 do:["Rotate your hand up until it points at the ceiling.","Pause for a second.","Lower slowly to the start."],
 cues:["Elbow stays on a shelf","Knuckles to the sky","Ribs down"],feel:"back of the shoulder",dont:"let the elbow drop or arch your back"},
sler:{n:"Side-Lying External Rotation",eq:"d",nw:1,r:"12",side:TA,t:48,
 set:"Lie on your glove side. Throwing elbow on your ribs, bent 90°, hand by your belly.",
 do:["Rotate your hand up toward the ceiling.","Stop when your forearm is just above level.","Lower for 2–3 seconds."],
 cues:["Elbow never leaves your ribs","Light and smooth","Slow down"],feel:"back of the shoulder",dont:"roll your body back to help"},
scr:{n:"Dumbbell Scap Raise",eq:"d",nw:1,r:"10",t:46,
 set:"Stand tall, arms at your sides, thumbs up.",
 do:["Raise both arms halfway between straight ahead and straight out to the side.","Stop at shoulder height.","Lower for 2–3 seconds."],
 cues:["Make a wide V","Thumbs up","Long neck, no shrug"],feel:"top and side of the shoulder",dont:"swing the weight or go above your shoulders"},
pull:{n:"Band Pull-Aparts",eq:"b",r:"15",t:42,
 set:"Hold the band out front at shoulder height, hands shoulder-width, arms straight.",
 do:["Pull the band apart until it touches your chest.","Squeeze for a second.","Go back slowly."],
 cues:["Pinch a pencil between your shoulder blades","Arms stay long","Ribs down"],feel:"between your shoulder blades",dont:"shrug or lean back"},
row:{n:"Band Rows",eq:"b",r:"12",t:44,
 set:"Band anchored at belly height. Hold an end in each hand, arms straight, step back until it's snug.",
 do:["Pull your elbows back past your ribs.","Squeeze for a second.","Let your arms go long, slowly."],
 cues:["Elbows to your back pockets","Chest proud","Don't let the band snap you forward"],feel:"middle of your back",dont:"lean back to finish the pull"},
wall:{n:"Wall Slides",eq:"w",r:"10",t:44,
 set:"Face the wall. Forearms on it, elbows at shoulder height.",
 do:["Slide your forearms up into a V.","Reach a little at the top.","Slide back down slowly."],
 cues:["Push the wall away","Ribs stay down","Smooth, no rush"],feel:"around and under your shoulder blades",dont:"arch your lower back to get higher"},
pup:{n:"Push-Up Plus",r:"10",t:46,
 set:"Top of a push-up, hands under your shoulders. Go to your knees if your hips sag.",
 do:["Do a push-up.","At the top, push the floor away until your upper back rounds a little.","Hold for a second."],
 cues:["Body like a board","Push the floor away","Finish every rep"],feel:"side of your ribs, under your armpit",dont:"skip the extra push at the top"},
spu:{n:"Scap Push-Ups",r:"10",t:42,
 set:"Top of a push-up, elbows locked straight. Knees down is fine.",
 do:["Let your chest sink so your shoulder blades pinch.","Push the floor away so they spread apart.","That's one. It's a small move."],
 cues:["Elbows stay straight","Pinch, then spread","Head still"],feel:"around your shoulder blades",dont:"bend your elbows and turn it into a push-up"},
wcu:{n:"Wrist Curls, Palm Up",eq:"d",r:"15",side:TA,t:42,
 set:"Sit down. Forearm on your thigh, palm up, wrist hanging just past your knee.",
 do:["Let the weight lower your hand.","Curl your wrist up.","Lower for 2 seconds."],
 cues:["Only the wrist moves","Forearm stays on your leg","Slow down"],feel:"inside of your forearm",dont:"lift your forearm off your leg"},
wcd:{n:"Wrist Curls, Palm Down",eq:"d",r:"12",side:TA,t:42,
 set:"Sit down. Forearm on your thigh, palm down, wrist hanging just past your knee.",
 do:["Raise the back of your hand toward the ceiling.","Pause for a second.","Lower for 2 seconds."],
 cues:["Knuckles up","Only the wrist moves","Go lighter than palm up"],feel:"top of your forearm",dont:"use a weight you have to jerk up"},
rot:{n:"Forearm Rotations",eq:"d",r:"10 each way",side:TA,t:46,
 set:"Sit down. Forearm on your thigh, thumb up, holding the dumbbell by one end.",
 do:["Turn slowly until your palm is up.","Come back to the middle.","Turn slowly until your palm is down."],
 cues:["Turn a big key","Elbow stays put","Control both ways"],feel:"your forearm, close to the elbow",dont:"let the weight flop over"},
bwu:{n:"Band Wrist Curls",eq:"b",r:"15",side:TA,t:42,fb:1,
 set:"Sit down, foot on the band. Forearm on your thigh, palm up, holding the other end.",
 do:["Curl your wrist up.","Pause for a second.","Lower for 2 seconds."],
 cues:["Only the wrist moves","Light band","Slow down"],feel:"inside of your forearm",dont:"pull with your arm"},
bwd:{n:"Band Wrist Curls, Palm Down",eq:"b",r:"12",side:TA,t:42,fb:1,
 set:"Sit down, foot on the band. Forearm on your thigh, palm down, holding the other end.",
 do:["Raise the back of your hand.","Pause for a second.","Lower for 2 seconds."],
 cues:["Knuckles up","Light band","Slow down"],feel:"top of your forearm",dont:"pull with your arm"},
fist:{n:"Open and Close",r:"20",t:36,fb:1,
 set:"Arms out in front of you, elbows straight.",
 do:["Open your hands as wide as you can.","Close them into a fist.","Keep a steady beat."],
 cues:["Spread every finger","Full open, full close"],feel:"both forearms",dont:"rush and cut it short"},
slow:{n:"Side-Lying Slow Lower",eq:"d",nw:1,r:"8",side:TA,t:56,
 set:"Lie on your glove side. Throwing elbow on your ribs, bent 90°, light weight.",
 do:["Bring your hand up toward the ceiling.","Count 3–4 seconds all the way down.","Bring it back up easy."],
 cues:["You're the brakes","Count it out loud","Lighter than you think"],feel:"back of the shoulder",dont:"let it drop at the bottom"},
b90s:{n:"Band 90/90 Slow Lower",eq:"b",r:"8",side:TA,t:54,
 set:"Face the band. Elbow at shoulder height, bent 90°, hand pointing at the ceiling.",
 do:["Hold for a second at the top.","Let the band pull your hand forward for 3–4 seconds.","Use your other hand to help it back up."],
 cues:["Fight the band the whole way","Elbow stays on a shelf","Slow is the point"],feel:"back of the shoulder",dont:"let the band win fast"},
dbo:{n:"Plyo Wall Dribbles, Overhead",eq:"pw",r:"20 seconds",side:TA,t:42,
 set:"Stand a few inches from the wall. Light plyo ball, arm up overhead, elbow slightly bent.",
 do:["Bounce the ball off the wall with small, quick taps.","Keep it in front of your shoulder.","Go until time is up."],
 cues:["Small and quick","Soft hand","Stay tall"],feel:"your whole shoulder working to stay steady",dont:"throw it at the wall"},
db9:{n:"Plyo Wall Dribbles, 90/90",eq:"pw",r:"20 seconds",side:TA,t:42,
 set:"Face the wall, light plyo ball. Elbow out at shoulder height, bent 90°.",
 do:["Bounce the ball off the wall with small, quick taps.","Keep your elbow at the same height.","Go until time is up."],
 cues:["Elbow stays on a shelf","Small and quick","Light touch"],feel:"back of the shoulder",dont:"let the elbow drop"},
circ:{n:"Arm Circles",r:"10 each way",t:45,s:1,
 set:"Stand tall, arms straight out to your sides.",
 do:["Make small circles forward and let them get bigger.","Do 10.","Switch and go backward for 10."],
 cues:["Start small","Stay loose","Breathe"],feel:"your shoulders warming up",dont:"force it if it pinches"},
cat:{n:"Cat-Cow",r:"8 slow",t:45,s:1,
 set:"Hands and knees, hands under your shoulders.",
 do:["Breathe out and round your back up.","Breathe in and let your belly drop.","Move slowly between the two."],
 cues:["One bone at a time","Breathe with it"],feel:"your whole back loosening",dont:"rush it"},
book:{n:"Open Books",r:"6 each side",t:75,s:1,
 set:"Lie on your side, knees bent and stacked, arms straight out in front, palms together.",
 do:["Open your top arm up and over to the other side.","Follow your hand with your eyes.","Breathe out, then come back."],
 cues:["Knees stay stacked","Eyes on your hand","Breathe out as you open"],feel:"your chest and upper back",dont:"let your knees slide apart"},
xb:{n:"Cross-Body Stretch",r:"30 seconds each arm",t:65,s:1,
 set:"Stand tall. Bring one arm across your chest.",
 do:["Hold above the elbow with your other hand.","Pull it gently toward your chest.","Breathe and hold."],
 cues:["Shoulder stays down","Gentle, not hard","Breathe"],feel:"back of the shoulder",dont:"push into a pinch in the front"},
lat:{n:"Lat Stretch",r:"30 seconds each side",t:65,s:1,
 set:"Hold a door frame or something solid at about chest height.",
 do:["Sit your hips back and let your arm go long.","Lean away until you feel the stretch.","Breathe and hold."],
 cues:["Hips back","Long arm","Breathe into your side"],feel:"side of your back, under your armpit",dont:"hang all your weight on it"}
};
const POOL={cuff:["ber","scr","b90","sler","bir"],scap:["pull","wall","row","pup","spu"],fore:["wcu","wcd","rot"],fore2:["bwu","bwd"],decel:["slow","dbo","b90s","db9"]};
/* ---- dates ---- */
const pd=s=>{const a=s.split("-");return new Date(+a[0],a[1]-1,+a[2],12)};
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const sun=s=>add(s,-pd(s).getDay()),wk=s=>Math.round((pd(sun(s))-pd(START))/6048e5);
const fmt=s=>pd(s).toLocaleDateString("en-US",{month:"short",day:"numeric"});
/* ---- week layout: hard days, 2 lighter days (Mon + Fri unless he throws hard), 2 full days ---- */
function types(hard){const t=Array(7).fill("full");hard.forEach(d=>t[d]="hard");const mv=[];
  [1,5].forEach(d=>{if(t[d]==="full")t[d]="light";else mv.push(d)});
  mv.forEach(d=>{const c=[1,-1,2,-2,3,-3,4,-4,5,-5].map(o=>d+o).find(x=>x>=0&&x<7&&t[x]==="full");if(c!==undefined)t[c]="light"});return t}
const has=(m,eq)=>!M[m].eq||M[m].nw||[...M[m].eq].every(k=>eq.includes(k));
const pool=(k,eq)=>POOL[k].filter(m=>has(m,eq));
const at=(l,i)=>l[((i%l.length)+l.length)%l.length];
function item(id,sets,eq,o){const m=M[id];let gear="";
  if(id==="yt")gear=eq.includes("d")?m.alt.d:eq.includes("b")?m.alt.b:m.alt[0];
  else if(m.nw)gear=eq.includes("d")?(id==="slow"?"2–3 lb":"2–5 lb"):"no weight";
  else if(m.eq==="d")gear="light dumbbell";
  return Object.assign({id,sets,reps:m.nw&&!eq.includes("d")?"15":m.r,gear,side:m.side||""},o||{})}
/* step 0 = one less move, 1 = start, 2 = +1 set on 2 moves, 3 = +1 set on 3 moves (top, about 15 min) */
function day(date,setup,step,feel){
  const eq=setup.e,T=types(setup.d),i=pd(date).getDay(),w=wk(date),type=T[i],k=T.slice(0,i).filter(x=>x===type).length;
  const I=(id,s,o)=>item(id,s,eq,o),band=eq.includes("b"),C=pool("cuff",eq),S=pool("scap",eq),D=pool("decel",eq);
  let F=pool("fore",eq);if(!F.length)F=pool("fore2",eq);if(!F.length)F=["fist"];
  if(feel==="Sore"){const b=band?[I("pull",1,{easy:1}),I("ber",1,{easy:1})]:eq.includes("w")?[I("wall",1,{easy:1})]:[];
    return {type,blocks:[{h:"Light recovery",sub:"That's all for today",items:[I("circ",1),...b,I("cat",1),I("book",1),I("xb",1),I("lat",1)]}]}}
  const cut=n=>feel==="Tired"?Math.max(1,n-1):n;
  if(type==="hard"){
    const ec=(band?["ber","bir"]:["sler"]),es=(band?["pull","row"]:[]).concat(eq.includes("w")?["wall"]:[]);if(!es.length)es.push("spu");
    const s1=at(es,w+k),s2=at(es,w+k+1),s3=at(es,w+k+2);
    return {type,blocks:[{h:"Before you throw",sub:"Easy. Just wake it up.",items:[I("circ",1),I("cat",1),I(s1,1,{easy:1}),I(at(ec,w+k),1,{easy:1}),...(es.length>2?[I(s3,1,{easy:1})]:[])]},
      {h:"After you throw",sub:"Recover",items:[I(at(ec,w+k+1),cut(2),{easy:1}),I(s2,cut(2),{easy:1}),I(at(F,w+k),cut(2),{easy:1}),I("xb",1),I("lat",1),...(feel==="Tired"?[]:[I("book",1)])]}]}}
  if(type==="light"){const c=at(C,w+4+k*3),s=at(S,w+1+k*2),third=k%2?at(F,w+2):"yt";
    return {type,blocks:[{h:"Lighter day",sub:"Quick and easy",items:[I("circ",1),I(c,cut(2)),I(s,cut(2)),I(third,cut(2)),I(k%2?"lat":"xb",1)]}]}}
  const c1=at(C,w+k);let c2=at(C,w+k+2);if(c2===c1)c2=at(C,w+k+1);
  let dc=at(D,w+k);if(dc==="b90s"&&(c1==="b90"||c2==="b90"))dc=at(D,w+k+1);if(dc==="slow"&&(c1==="sler"||c2==="sler"))dc=at(D,w+k+1);
  let ids=["yt",c1,at(S,w+k*2),dc,c2,at(F,w+k)];if(step<=0)ids.pop();const x=step>=3?3:step===2?2:0;
  return {type,blocks:[{h:"Full arm care",sub:"Smooth and controlled",items:[I("circ",1),I("cat",1),...ids.map((id,j)=>I(id,cut(j<x?3:2))),I(k%2?"book":"xb",1)]}]}}
const mins=d=>Math.round(d.blocks.reduce((a,b)=>a+b.items.reduce((q,x)=>q+x.sets*M[x.id].t,0),0)/60);
/* ---- Sunday rules ---- */
function look(checks,w0){const c={Good:0,Tired:0,Sore:0,Pain:0,n:0};for(let i=0;i<7;i++){const x=checks[add(w0,i)];if(x&&c[x.v]!==undefined){c[x.v]++;c.n++}}return c}
function rule(c){if(c.Pain)return[-1,"Pain tapped "+c.Pain+(c.Pain>1?" days":" day")];if(c.Sore>=2)return[-1,c.Sore+" Sore days"];
  if(c.n<4)return[0,"Only "+c.n+" of 7 arm checks"];if(c.Good>=5&&!c.Sore)return[1,c.Good+" Good days, no Sore or Pain"];return[0,"Mixed week: "+["Good","Tired","Sore"].filter(k=>c[k]).map(k=>c[k]+" "+k).join(", ")]}
const cl=n=>Math.max(0,Math.min(3,n));
function replay(checks,ctl,today,base){const out=[],end=sun(today);let w=base&&base.w>START?base.w:START,s=base?base.s:1;
  const ov=(ctl&&ctl.s)||{};if(ov[w]!==undefined)s=ov[w];
  out.push({w,step:s,prev:s,why:"",auto:s});
  while(w<end){const c=look(checks,w),r=rule(c),n=add(w,7),auto=cl(s+r[0]);const st=ov[n]!==undefined?cl(ov[n]):auto;out.push({w:n,step:st,prev:s,auto,why:r[1],undone:st!==auto,want:r[0],c});s=st;w=n}
  return out}
const AMT=["1 less move on full days","Starting amount","1 extra set on 2 moves, full days","1 extra set on 3 moves, full days (the top, about 15 min)"];
/* latest Pain stays on hold until coach clears that exact one */
function hold(checks,ctl){const d=Object.keys(checks).filter(k=>checks[k].v==="Pain").sort().pop();if(!d)return null;const key=d+"#"+(checks[d].n||1);return ((ctl&&ctl.c)||[]).includes(key)?null:{d,key,where:checks[d].w||""}}
const b2b=h=>h.filter(d=>h.includes((d+1)%7)).map(d=>DL[d]+" and "+DL[(d+1)%7]);
/* ---- row text saved in the sheet ---- */
const enc=o=>[o.v+(o.w?" ("+o.w+")":"")+(o.v==="Pain"?" #"+(o.n||1):""),"Step "+o.step,"Done "+o.done+"/"+o.tot,"Hard "+o.setup.d.map(d=>DN[d]).join(" "),"Has "+([...o.setup.e].map(k=>EQ[k]).join(", ")||"nothing")].join(" | ");
function dec(t){const p=String(t).split(" | "),a=/^(Good|Tired|Sore|Pain)(?: \(([^)]*)\))?(?: #(\d+))?/.exec(p[0]||"");if(!a||p.length<5)return null;const dn=/Done (\d+)\/(\d+)/.exec(p[2])||[0,0,0];
  return {v:a[1],w:a[2]||"",n:+a[3]||1,step:+p[1].slice(5),done:+dn[1],tot:+dn[2],setup:{d:p[3].slice(5).split(" ").map(x=>DN.indexOf(x)).filter(x=>x>=0),e:Object.keys(EQ).filter(k=>p[4].includes(EQ[k])).join("")}}}
const NUM={Good:[10,1,1],Tired:[7,1,2],Sore:[5,1,3],Pain:[2,4,4]};
/* date is saved as JJ27-01-03 so his rows never mix into the Scorps Throwing session list */
const row=(d,o)=>({player:WHO,date:"JJ"+d.slice(2),when:"before",a:NUM[o.v][0],p:NUM[o.v][1],s:NUM[o.v][2],where:enc(o)});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
return {START,WHO,LOG,EQ,DN,DL,M,types,day,mins,replay,look,rule,cl,hold,b2b,AMT,enc,dec,row,pd,iso,add,sun,wk,fmt,esc}})();
if(typeof module!=="undefined")module.exports=JJ;
