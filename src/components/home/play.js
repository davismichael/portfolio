// Small touches: sideways bounce, spray paint, rotating logos, closing line.
export default function play(){
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// snapping starts with the first touch, scroll or key: on during loading, Safari can open the row on a random card
{const E=['pointerdown','touchstart','wheel','keydown'],on=()=>{for(const e of E)removeEventListener(e,on,true);document.querySelector('.dm .row').style.scrollSnapType='x mandatory'};
for(const e of E)addEventListener(e,on,{capture:true,passive:true})}
// bounce: each card springs a little ahead of the scroll, then settles
if(!calm)for(const [r,q] of [[document.querySelector('.dm .row'),'.in']]){
  const it=[...r.querySelectorAll(q)].map(e=>({e,x:0,v:0}));let last=r.scrollLeft,sv=0,edge=0,on=false,t0=0,idle=0;
  const tick=t=>{
    const dt=Math.max(.004,Math.min(.032,(t-t0)/1000));t0=t;
    const s=r.scrollLeft,dv=(s-last)/dt;last=s;sv+=(dv-sv)*.25;edge*=Math.exp(-dt*9);
    const mid=r.clientWidth/2;let live=Math.abs(sv)>4||Math.abs(edge)>.3;
    for(const c of it){
      const b=c.e.getBoundingClientRect(),d=(b.left-c.x+b.width/2-mid)/mid;
      const want=Math.max(-34,Math.min(34,-sv*.014*(1+.35*Math.max(-1,Math.min(1,d*Math.sign(sv))))))+edge;
      c.v+=((want-c.x)*170-c.v*8.5)*dt;c.x+=c.v*dt;
      if(Math.abs(c.x)>.15||Math.abs(c.v)>2)live=true;
      c.e.style.transform=live?`translate3d(${c.x.toFixed(2)}px,0,0)`:'';
    }
    idle=live?0:idle+1;if(idle<12)requestAnimationFrame(tick);else{on=false;for(const c of it){c.x=c.v=0;c.e.style.transform=''}}
  };
  const go=()=>{idle=0;if(!on){on=true;t0=performance.now();last=r.scrollLeft;requestAnimationFrame(tick)}};
  r.addEventListener('scroll',go,{passive:true});
  r.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:0;if(!d)return;
    if((d<0&&r.scrollLeft<=1)||(d>0&&r.scrollLeft>=r.scrollWidth-r.clientWidth-1)){edge=Math.max(-70,Math.min(70,edge-d*.22));go()}},{passive:true});
}
// spray paint, drawn on a layer above the photo
const box=document.querySelector('.dm .stick');
if(box){
  const cv=document.createElement('canvas'),ring=document.createElement('span'),bar=document.createElement('div'),g=cv.getContext('2d'),R=30;
  cv.className='spray';cv.tabIndex=0;cv.setAttribute('role','button');cv.setAttribute('aria-label','Spray paint the portrait. Press Enter to spray.');
  ring.className='ring';bar.className='paints';bar.setAttribute('role','group');bar.setAttribute('aria-label','Paint colors');
  let col='#c14c21',hue=0,down=false,p=null,heat=0,raf=0,drips=[],k=1;
  const C=[['Copper','#c14c21'],['Blue','#2f54ff'],['Yellow','#f8d547'],['Green','#5fc466'],['Rainbow','rainbow']];
  const bs=C.map(([n,c])=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n+' paint');b.setAttribute('aria-pressed',c===col);b.style.setProperty('--c',c==='rainbow'?'conic-gradient(#ff5b4d,#f8d547,#5fc466,#43b7ff,#6a4dff,#ff5bd0,#ff5b4d)':c);
    b.onclick=()=>{col=c;box.classList.add('armed');bs.forEach(x=>x.setAttribute('aria-pressed',x===b))};bar.append(b);return b});
  const bin=document.createElement('button');bin.type='button';bin.className='bin';bin.setAttribute('aria-label','Clear the paint');
  bin.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9.500 7V4.500h5V7M6 7l.9 12.500h10.200L18 7M10 11v5M14 11v5"/></svg>';
  bin.onclick=()=>{drips=[];box.classList.remove('armed');const done=()=>g.clearRect(0,0,cv.width,cv.height);if(calm)return done();cv.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-out'}).onfinish=done};
  bar.append(bin);box.append(cv,ring,bar);
  const fit=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;k=Math.min(2,devicePixelRatio||1);const W=Math.round(w*k),H=Math.round(h*k);if(W===cv.width&&H===cv.height)return;
    let o=null;if(cv.width>1&&cv._used){o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;o.getContext('2d').drawImage(cv,0,0)}
    cv.width=W;cv.height=H;if(o)g.drawImage(o,0,0,W,H)};
  new ResizeObserver(fit).observe(box);fit();
  const ink=()=>col==='rainbow'?`hsl(${hue=(hue+.6)%360} 90% 60%)`:col;
  const n01=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());
  const puff=(x,y,n)=>{cv._used=true;const c=ink();g.setTransform(k,0,0,k,0,0);g.fillStyle=c;
    g.globalAlpha=.05;for(let i=3;i;i--){g.beginPath();g.arc(x,y,R*.28*i,0,7);g.fill()}
    for(let i=0;i<n;i++){const a=Math.random();g.globalAlpha=.35+.6*Math.random();g.beginPath();g.arc(x+n01()*R*.46,y+n01()*R*.46,a>.97?2.3:a>.8?1.3:.35+a*.7,0,7);g.fill()}g.globalAlpha=1};
  const drip=(x,y)=>drips.push({x,y,w:1.5+Math.random()*1.5,left:40+Math.random()*90,s:.9+Math.random()*.9,c:ink()});
  const run=()=>{raf=0;
    if(down&&p){const q=p.from||p,dx=p.x-q.x,dy=p.y-q.y,L=Math.hypot(dx,dy),m=Math.max(1,Math.ceil(L/9));for(let i=1;i<=m;i++)puff(q.x+dx*i/m,q.y+dy*i/m,m>1?26:34);
      heat=L<5?heat+1:Math.max(0,heat-.4);if(heat>16){drip(p.x+(Math.random()-.5)*R*.7,p.y+6);heat=0}p.from={x:p.x,y:p.y}}
    g.setTransform(k,0,0,k,0,0);
    for(const d of drips){const s=calm?d.left:Math.min(d.left,d.s);g.strokeStyle=g.fillStyle=d.c;g.lineCap='round';g.lineWidth=d.w;g.beginPath();g.moveTo(d.x,d.y);d.y+=s;d.x+=calm?0:(Math.random()-.5)*.35;d.left-=s;d.s*=.994;g.lineTo(d.x,d.y);g.stroke();if(d.left<=0){g.beginPath();g.arc(d.x,d.y,d.w*.85,0,7);g.fill()}}
    drips=drips.filter(d=>d.left>0);if(down||drips.length)raf=requestAnimationFrame(run)};
  const at=e=>{const b=cv.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
  const go=()=>{if(!raf)raf=requestAnimationFrame(run)};
  cv.onpointerdown=e=>{if(e.button)return;if(e.pointerType==='touch'&&!box.classList.contains('armed'))return;e.preventDefault();cv.setPointerCapture(e.pointerId);down=true;heat=0;p=at(e);go()};
  cv.onpointermove=e=>{const a=at(e);if(e.pointerType!=='touch')ring.style.transform=`translate(${a.x-R}px,${a.y-R}px)`;if(down){p={...a,from:p.from||p};go()}};
  cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>{down=false};
  cv.onkeydown=e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const w=box.clientWidth,h=box.clientHeight,x=w*(.35+Math.random()*.3),y=h*(.2+Math.random()*.25);for(let i=0;i<8;i++)puff(x+i*4,y+n01()*3,30);drip(x+16,y+8);go()};
}
// logos: four at a time, the next four take their place
const lg=document.querySelector('.dm .logos');
if(lg&&!calm){
  const w=[...lg.children],n=Math.ceil(w.length/4);let cur=0,hold=false,seen=false;lg.classList.add('rot');
  w.forEach((e,i)=>{e.style.setProperty('--i',i%4)});const set=()=>w.forEach((e,i)=>e.classList.toggle('off',Math.floor(i/4)!==cur));set();
  lg.onpointerenter=()=>hold=true;lg.onpointerleave=()=>hold=false;
  new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(lg);
  setInterval(()=>{if(hold||!seen||document.hidden)return;cur=(cur+1)%n;set()},4200);
}
// closing line: words spring up one after another, the card follows
for(const c of document.querySelectorAll('.contact')){
  const h=c.querySelector('h2');if(calm||!h)continue;const words=h.textContent.trim().split(/\s+/);
  h.setAttribute('aria-label',h.textContent.trim());h.textContent='';
  words.forEach((w,i)=>{const o=document.createElement('span'),s=document.createElement('span');o.className='wd';o.setAttribute('aria-hidden','true');s.textContent=w;s.style.setProperty('--i',i);o.append(s);h.append(o,' ')});
  c.classList.add('say');
  new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)c.classList.add('said');else if(x.boundingClientRect.top>innerHeight)c.classList.remove('said')}),{rootMargin:'0px 0px -12% 0px'}).observe(h);
}
}
