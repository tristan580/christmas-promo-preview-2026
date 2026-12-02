function R(s){return()=>{s=(s*9301+49297)%233280;return s/233280}}
function flake(size,rot,stroke,sw){
 let p='';for(let a=0;a<6;a++){p+=`<g transform="rotate(${a*60} 20 20)"><path d="M20 20V3M20 9l-4-3.5M20 9l4-3.5M20 14.5l-3-2.5M20 14.5l3-2.5"/></g>`}
 return `<svg class="fl" viewBox="0 0 40 40" width="${size}" height="${size}" style="transform:rotate(${rot}deg)" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round">${p}<circle cx="20" cy="20" r="1.6" fill="${stroke}" stroke="none"/></svg>`}
document.querySelectorAll('.fx').forEach(el=>{
 const r=R(+el.dataset.seed),W=1440,H=+el.dataset.h,n=+el.dataset.n;
 const av=(el.dataset.avoid||'').split(';').filter(Boolean).map(s=>s.split(',').map(Number));
 const ok=(x,y,s)=>!av.some(a=>x+s>a[0]&&x<a[2]&&y+s>a[1]&&y<a[3]);
 const back=el.classList.contains('back');
 let c=0,g=0;
 while(c<n&&g++<4000){const s=back?(10+r()*24):(12+r()*26);const x=r()*(W-60),y=r()*(H-50);
  if(!back&&!ok(x,y,s))continue;
  if(back){const d=document.createElement('div');d.className='bk';d.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${.35+r()*.5};filter:blur(${2+r()*3}px)`;el.appendChild(d)}
  else{const t=document.createElement('div');t.innerHTML=flake(s,r()*60,'#7fb2d6',s>26?1.3:1.6);const f=t.firstChild;f.style.left=x+'px';f.style.top=y+'px';f.style.opacity=.55+r()*.4;el.appendChild(f)}
  c++}
});
// micro lights inside bar
document.querySelectorAll('.bar .lights').forEach(L=>{const cols=['#f3e3b5','#ff6a6f','#7ee0b5','#f3e3b5'];
 for(let x=14,k=0;x<1440;x+=34,k++){const i=document.createElement('i');const c=cols[k%4];i.style.left=x+'px';i.style.background=c;i.style.opacity=(k%3==0?.95:.55);i.style.boxShadow=`0 0 6px 1px ${c}`;i.style.bottom=(k%2?1:0)+'px';L.appendChild(i)}});
// bar sparkles
document.querySelectorAll('.bar .spk').forEach(el=>{const r=R(5);for(let i=0;i<26;i++){const s=document.createElement('i');const sz=1+r()*2.2;s.style.cssText=`position:absolute;left:${r()*1440}px;top:${4+r()*30}px;width:${sz}px;height:${sz}px;border-radius:50%;background:#fff;opacity:${.25+r()*.6};box-shadow:0 0 ${3+r()*4}px rgba(255,255,255,.9)`;el.appendChild(s)}});
