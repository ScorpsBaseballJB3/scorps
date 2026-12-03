/* Workout meter: thin bar pinned to the top. Fills by % of the day's work,
   weighted by throws (cards with more throws count more). Blue -> yellow ->
   orange -> green, % bubble rides the end of the fill, DONE at 100. */
(function(){
var css='#wmr{position:fixed;left:0;right:0;top:0;height:calc(7px + env(safe-area-inset-top));background:rgba(20,16,31,.85);z-index:60;pointer-events:none}'+
'#wmf{position:absolute;left:0;bottom:0;height:7px;width:0;border-radius:0 4px 4px 0;transition:width .5s ease,background .5s}'+
'#wmb{position:fixed;top:calc(10px + env(safe-area-inset-top));z-index:61;font:700 13px "Saira Condensed",sans-serif;letter-spacing:.5px;padding:2px 8px;border-radius:999px;color:#111;transform:translateX(-50%);transition:left .5s ease,background .5s;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.4)}'+
'#wmb.dn{animation:wmp .6s ease 2}@keyframes wmp{50%{transform:translateX(-50%) scale(1.35)}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function el(id,html){var d=document.createElement('div');d.id=id;if(html)d.innerHTML=html;document.body.appendChild(d);return d}
var r,b;
function w(c){if(c.classList.contains('big'))return 12;var t=0;c.querySelectorAll('.reps .rp .c').forEach(function(e){t+=parseFloat(e.textContent)||0});return t>0?t:5}
function col(p){return p>=100?'#3dff8a':p>=67?'#ff6a2a':p>=34?'#f5b400':'#3d8bff'}
function up(){var cs=[].slice.call(document.querySelectorAll('#blocks .card'));
 if(!cs.length){r.style.display=b.style.display='none';return}r.style.display=b.style.display='';
 var tot=0,dn=0;cs.forEach(function(c){var x=w(c);tot+=x;if(c.classList.contains('done'))dn+=x});
 var p=Math.round(dn/tot*100),f=document.getElementById('wmf');f.style.width=p+'%';f.style.background=col(p);
 b.style.left='clamp(28px,'+p+'%,calc(100% - 34px))';b.style.background=col(p);
 var was=b.textContent;b.textContent=p>=100?'DONE':p+'%';if(p>=100&&was!=='DONE'&&was!==''){b.classList.remove('dn');void b.offsetWidth;b.classList.add('dn')}}
function init(){var bl=document.getElementById('blocks');if(!bl)return;
 r=el('wmr','<div id="wmf"></div>');b=el('wmb');b.textContent='';
 new MutationObserver(function(){clearTimeout(window._wm);window._wm=setTimeout(up,40)}).observe(bl,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 setTimeout(up,300)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
