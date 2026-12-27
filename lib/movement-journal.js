const photos={"21": "/journal/21.webp", "10": "/journal/10.webp", "23": "/journal/23.webp", "00": "/journal/00.webp", "13": "/journal/13.webp", "03": "/journal/03.webp", "01": "/journal/01.webp", "22": "/journal/22.webp", "02": "/journal/02.webp", "11": "/journal/11.webp", "20": "/journal/20.webp", "12": "/journal/12.webp"};
export function mountJournal(root) {
const book=root.querySelector('.binding'), volume=root.querySelector('.volume'),summary=book.parentElement;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let angle=0,pitch=0,roll=0,va=0,vp=0,vr=0,yaw=0,tilt=0,lean=0,rest=0,drag=null,frame=0,last=0,block=false;
function draw(time){
 frame=0;
 if(opening||volume.hasAttribute("open"))return;
 const dt=Math.min(2,(time-last)/16.67)||1;last=time;
 function spring(x,v,t){
  if(reduced.matches)return [t,0];
  const steps=Math.ceil(dt*2),h=dt/steps;
  for(let i=0;i<steps;i++){
   v=(v+(t-x)*(drag?.active ? .26 : .115)*h)*Math.pow(drag?.active ? .46 : .63,h); x+=v*h;
  }
  return Math.abs(t-x)+Math.abs(v)<.015?[t,0]:[x,v]
 }
 ;[angle,va]=spring(angle,va,yaw);
 [pitch,vp]=spring(pitch,vp,tilt);
 [roll,vr]=spring(roll,vr,lean);
 book.style.transform='rotateZ('+(-6+roll)+'deg) rotateX('+pitch+'deg) rotateY('+angle+'deg)';
 summary.style.setProperty('--depth',.16+.84*Math.abs(Math.cos(angle*Math.PI/180)));
 if(angle!==yaw||pitch!==tilt||roll!==lean)run()
}
function run(){if(!frame)frame=requestAnimationFrame(draw)}
function settle(){yaw=rest;tilt=lean=0;run()}
const clamp=x=>Math.max(-1,Math.min(1,x));
book.onpointerdown=e=>{
 if(e.button!==0||opening||drag||volume.hasAttribute("open"))return;
 block=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,w:book.offsetWidth,start:angle,active:false};
 book.setPointerCapture(e.pointerId);
}
book.onpointermove=e=>{
 if(volume.hasAttribute("open")||opening)return;
 if(drag){
  if(e.pointerId!==drag.id)return;
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.active&&Math.hypot(dx,dy)<6)return;
  drag.active=block=true;book.classList.add('held');
  yaw=drag.start+dx/drag.w*225;
  if(!reduced.matches){tilt=-24*clamp(dy/drag.w);lean=7*clamp(dx/drag.w)}
 }else if(e.pointerType==='mouse'&&!reduced.matches){
  let r=summary.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width*2-1),y=clamp((e.clientY-r.top)/r.height*2-1);
  yaw=rest+14*x;tilt=-11*y;lean=4*x+2*y
 }else return;
 run()
}
function release(e){
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.active&&e.type==='pointerup')rest=Math.round(yaw/180)*180;
 drag=null;book.classList.remove('held');settle()
}
book.onpointerup=book.onpointercancel=book.onlostpointercapture=release;
book.onpointerleave=()=>{if(!drag)settle()};
let opening=false;
const stage=root.querySelector('.stage'),spread=stage.querySelector('.spread');

function opened(on){
 root.classList.toggle('cover-only',!on);
 volume.toggleAttribute('open',on);
 summary.setAttribute('aria-expanded',String(on));
 spread.inert=!on;
 if(!on){
  if(location.hash)try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
  window.scrollTo({top:0,behavior:'instant'});
 }
}
const hero=spread.querySelector('img');
const plate=book.querySelector('.plate');
hero.decode?.().catch(()=>{});
summary.onclick=async e=>{
 if(block&&e.detail){block=false;return}
 block=false;
 if(opening)return;
 if(volume.hasAttribute('open')){opened(false);return}
 opening=true;
 const animations=[];
 function play(el,keys,duration,delay=0,easing='cubic-bezier(.27,.68,.19,1)'){
  const a=el.animate(keys,{duration,delay,easing,fill:'both'});
  animations.push(a);return a
 }
 try{
  if(reduced.matches){
   // Preserve visual continuity without scaling or rotating the page.
   volume.classList.add('turning');
   play(summary,[{opacity:1},{opacity:0}],850,0,'ease-in-out');
   play(spread.querySelector('.chapter'),[{opacity:0},{opacity:1}],450,450,'ease-in-out');
   await play(spread,[{opacity:0},{opacity:1}],900,0,'ease-in-out').finished;
  }else{
   const end=360*Math.round(angle/360);
   const back=Math.abs(end-angle)>78;
   const start=book.style.transform||'rotateZ(-6deg) rotateX(0deg) rotateY(0deg)';
   const target='rotateZ(0deg) rotateX(0deg) rotateY('+end+'deg)';
   if(back)await play(book,[{transform:start},{transform:target}],215,0,'cubic-bezier(.3,.5,.24,1)').finished;
   const r=plate.getBoundingClientRect(),s=stage.getBoundingClientRect();
   const w=plate.offsetWidth,h=plate.offsetHeight;
   const k=Math.max(w/s.width,h/s.height);
   const x=r.left+r.width/2-s.left-s.width/2;
   const y=r.top+r.height/2-s.top-s.height/2;
   const z=back?0:-6+roll;
   const from='translate3d('+x+'px,'+y+'px,0) rotate('+z+'deg) scale('+k+')';
   const to='translate3d(0px,0px,0) rotate(0deg) scale(1)';
   // Prepare the photo at the cover before starting the compositor clock.
   spread.style.transform=from;
   spread.style.opacity='0.01';
   volume.classList.add('turning');
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   // Start inside the printed photo, then reveal its edges as the camera moves.
   const insetX=Math.max(0,(1-w/(s.width*k))*50);
   const insetY=Math.max(0,(1-h/(s.height*k))*50);
   const crop='inset('+insetY+'% '+insetX+'%)';
   const ease='cubic-bezier(.42,.02,.23,1)';
   if(!back)play(book,[{transform:start},{transform:target}],850,0,ease);
   play(summary,[{transform:'translate(-50%,-50%) scale(1)',opacity:1},
     {transform:'translate(-50%,-50%) scale(1.12)',opacity:1,offset:.42},
     {transform:'translate(-50%,-50%) scale(1.65)',opacity:0}],1050,0,'ease-in-out');
   play(spread,[{opacity:.01},{opacity:1}],480,0,'ease-in-out');
   play(spread,[{clipPath:crop},{clipPath:'inset(0% 0%)'}],1020,0,ease);
   play(spread.querySelector('.chapter'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],460,890,'ease-in-out');
   await play(spread,[{transform:from},{transform:to}],1350,0,ease).finished;
  }
 }finally{
  spread.style.transform='';
  spread.style.opacity='';
  opened(true);volume.classList.remove('turning');
  animations.forEach(a=>a.cancel());book.style.transform='';
  rest=angle=va=pitch=vp=roll=vr=yaw=tilt=lean=0;
  summary.style.setProperty('--depth',1);opening=false
 }
};
const panel=root.querySelector('dialog'),out=root.querySelector('#bodyShop'),names=['RAAHII','JDM × not.normal.foto','Palestine'],colors=['Faded Bone','Faded Black','Faded Khaki','Faded Eucalyptus'],sizes=['S','M','L'],featured=[0,1,3];
let cart={},piece,color,size;
try{cart=JSON.parse(localStorage.getItem('raahii-preview-v1'))||{}}catch{}
function sync(){
 const total = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
 root.querySelectorAll('.count').forEach(el => {
   el.textContent = total;
   el.closest('button').classList.toggle('bag-full', total > 0);
 });
 try{localStorage.setItem('raahii-preview-v1',JSON.stringify(cart))}catch{}
}
cart=Object.fromEntries(Object.entries(cart||{}).filter(([k,v])=>/^[0-2][0-3][0-2]$/.test(k)&&Number.isSafeInteger(v)&&v>0));
sync();
const price=n=>'$'+(4299*n/100).toFixed(2);
root.querySelector('#grid').innerHTML=names.map((n,i)=>`<button data-piece="${i}"><span class="tile"><img loading="lazy" decoding="async" width="900" height="900" src="${photos[String(i)+featured[i]]}" alt="${colors[featured[i]]}"></span><span class="row"><span class="name">${n}</span>${price(1)}</span>Oversized tee / 4 colors</button>`).join('');
function display(title,html){
 const label = root.querySelector('#label');
 label.textContent = title;
 label.classList.toggle('bag-full', title.startsWith('Bag / ') && Object.keys(cart).length > 0);
 out.innerHTML=html;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0
}
function showItem(i){
 piece=i;color=featured[i];size=-1;
 display('Belongings / 0'+(i+1),`<img class="product" alt=""><div class="row"><span class="name">${names[i]}</span>${price(1)}</div>Embroidered oversized tee<p>Color</p>${choices(colors,'color')}<p>Size</p>${choices(sizes,'size')}<button class="action" data-add="">Select size</button>`);
 update()
}
function choices(arr,key){return arr.map((n,i)=>`<button class="choice ${key}" data-${key}="${i}">${n}</button>`).join('')}
function update(){
 const img=out.querySelector('img');img.src=photos[String(piece)+color];img.alt=names[piece]+' / '+colors[color];
 for(const [key,val] of [['color',color],['size',size]])out.querySelectorAll('.'+key).forEach((b,i)=>b.setAttribute('aria-pressed',i===val));
 const btn=out.querySelector('.action');btn.disabled=size<0;btn.textContent=size<0?'Select size':'Add to bag ↗'
}
function add(){if(size>=0)change(''+piece+color+size,1)}
function change(k,d){cart[k]=(cart[k]||0)+d;if(cart[k]<=0)delete cart[k];sync();bagView()}
function bagView(){
 let total=0;
 let rows=Object.entries(cart).map(([k,n])=>{
 const [i,c,s]=k;total+=n;
 return `<div class="row item"><img src="${photos[String(i)+c]}" alt=""><div><strong>${names[i]}</strong><br>${colors[c]} / ${sizes[s]}<br><button aria-label="Decrease" data-item="${k}" data-step="-1">−</button>${n}<button aria-label="Increase" data-item="${k}" data-step="1">+</button></div>${price(n)}</div>`
 }).join('');
 display('Bag / '+total,(rows||'<p>Your bag is empty.</p>')+`<p class="row">Subtotal <b>${price(total)}</b></p><p>Preview only · Checkout unavailable</p><button class="action" data-shop="">Browse tees ↓</button>`)
}

function handleClick(event) {
 const button = event.target.closest('button');
 if (!button) return;
 const d = button.dataset;
 if ('piece' in d) showItem(Number(d.piece));
 else if ('bag' in d) bagView();
 else if ('close' in d) panel.close();
 else if ('color' in d) { color=Number(d.color); update(); }
 else if ('size' in d) { size=Number(d.size); update(); }
 else if ('item' in d) change(d.item,Number(d.step));
 else if ('add' in d) add();
 else if ('shop' in d) { panel.close(); location.hash='shop'; }
}
root.addEventListener('click',handleClick);
return () => {
 root.removeEventListener('click',handleClick);
 cancelAnimationFrame(frame);
 summary.onclick=null;
 book.onpointerdown=book.onpointermove=book.onpointerleave=null;
 book.onpointerup=book.onpointercancel=book.onlostpointercapture=null;
};
}
