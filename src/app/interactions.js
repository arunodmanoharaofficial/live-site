const $=s=>document.querySelector(s),motion=matchMedia('(prefers-reduced-motion: reduce)');let logo;
const model=$('#model'),slot=$('#slot'),dock=$('.brand svg'),sections=[...document.querySelectorAll('section')],nav=[...document.querySelectorAll('nav a')];
let origin,scrollFrame,active=-1;
function measure(){
 const rect=slot.getBoundingClientRect();
 origin={top:rect.top+scrollY,left:rect.left,width:rect.width,height:rect.height};
 model.style.width=rect.width+'px';model.style.height=rect.height+'px';
 logo?.resize();update()
}
function update(){
 scrollFrame=0;
 const b=dock.getBoundingClientRect(),v=Math.min(1,Math.max(0,scrollY/(sections[0].offsetHeight*.68)));
 const t=motion.matches?Number(v>.4):v*v*(3-2*v);
 const scale=1+(b.width/origin.width-1)*t;
 model.style.transform='translate3d('+(origin.left*(1-t)+b.left*t)+'px,'+((origin.top-scrollY*.28)*(1-t)+b.top*t)+'px,0) scale('+scale+')';
 model.style.opacity=String(Math.min(1,6*(1-t)));
 model.style.visibility=t===1?'hidden':'visible';
 const k=sections.reduce((n,s,i)=>s.getBoundingClientRect().top<=innerHeight*.45?i:n,0);
 if(k!==active){
 active=k;nav.forEach((a,i)=>{if(k===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 $('footer b').textContent='0'+(k+1);$('#next').href=nav[(k+1)%nav.length].hash;$('#next').textContent=['Scroll to explore ↓','Next: Projects ↓','Next: Playlist ↓','Next: Contact ↓','Back to top ↑'][k]}
}
measure();document.fonts.ready.then(measure);
requestAnimationFrame(()=>requestAnimationFrame(()=>{model.classList.add('draw');if(!motion.matches&&!navigator.connection?.saveData)import('./logo.js').then(m=>{logo=m;return m.init(model)}).catch(()=>model.classList.add('draw'))}));
addEventListener('resize',measure);addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(update)},{passive:true});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('visible',e.isIntersecting)),{threshold:.21});
sections.forEach(s=>observer.observe(s));
addEventListener('pointermove',e=>{
 if(motion.matches||e.pointerType==='touch')return;
 const c=$('.cursor');c.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';c.classList.toggle('over',!!e.target.closest('a,button,input'));
 if(active===0)logo?.move(e);
});
const copy=[
 ['Electronics & IoT','TrackerOS','I’m developing a GPS tracker for highway buses in Sri Lanka. An ESP32-C3 reads location data from a u-blox NEO-M8N and connects to the bus Wi-Fi. The goal is to show the fleet’s locations and speeds on one live map.'],
 ['Cybersecurity','Secure VPN Orchestrator','I use Python to automate VPN provisioning with Docker and WireGuard. Docker packages the services into containers, while WireGuard handles the encrypted tunnel.']
];
document.querySelectorAll('.cards button').forEach(button=>button.onclick=()=>{
 const [category,title,summary]=copy[button.dataset.id];$('#category').textContent=category;$('#title').textContent=title;$('#summary').textContent=summary;$('#stack').textContent=button.querySelector('small').textContent;
 const tracker=button.dataset.id==='0';$('#tracker').hidden=!tracker;$('#vpn').hidden=tracker;$('dialog').showModal();$('dialog').scrollTop=0;if(tracker)device()
});
// Orthographic projection of individual tracker parts, with a variable separation.
const screen=$('#device'),angle=$('#angle'),spread=$('#spread'),pen=screen.getContext('2d');
function device(){
 const r=angle.value*Math.PI/180,s=Math.sin(r),c=Math.cos(r),gap=spread.value*.7;
 const P=(x,y,z)=>[450+.94*(c*x-s*y),255+.94*(.44*(s*x+c*y)-z)];
 pen.clearRect(0,0,900,500);
 const poly=(pts,fill,edge='#88d4ae55',width=1.1)=>{
 pen.beginPath();pts.forEach(([x,y])=>pen.lineTo(x,y));pen.closePath();pen.fillStyle=fill;pen.fill();pen.strokeStyle=edge;pen.lineWidth=width;pen.stroke()};
 const box=(x,y,z,w,d,h,color,wall='#0a211d',edge)=>{
 const path=[[x-w/2,y-d/2],[x+w/2,y-d/2],[x+w/2,y+d/2],[x-w/2,y+d/2]];
 path.forEach(([a,b],i)=>{const [u,v]=path[(i+1)%4];if(c*(u-a)-s*(v-b)<0)poly([P(a,b,z),P(u,v,z),P(u,v,z+h),P(a,b,z+h)],wall,edge)});
 poly(path.map(([a,b])=>P(a,b,z+h)),color,edge)};
 const dot=(x,y,z,sz,co)=>{pen.beginPath();pen.ellipse(...P(x,y,z),sz,sz*.44,0,0,Math.PI*2);pen.fillStyle=co;pen.fill()};
 const base=-70-gap*1.45,pcb=base+41+gap,gps=pcb+25+gap,lid=gps+26+gap;
 const metal=pen.createLinearGradient(240,0,670,0);['#61746f','#f4ffe9','#798c86','#c4d2c3'].forEach((k,i)=>metal.addColorStop(i/3,k));
 box(0,0,base,352,206,30,'#314642','#0a1514','#719a8c');box(0,0,base+30,323,174,10,metal);
 box(0,0,pcb,332,188,7,'#08725a','#004333','#6ac6a0');
 for(let i=-4;i<5;i++){
 const x=i*8;pen.beginPath();[[-92,x],[-45,x],[-15,x+18],[80,x+18]].forEach(([a,b])=>pen.lineTo(...P(a,b,pcb+8)));pen.strokeStyle='#d2b963';pen.lineWidth=1.8;pen.stroke();
 }
 for(let a of [-147,147])for(let b of [-75,75]){dot(a,b,pcb+8,10,'#facf65');dot(a,b,pcb+8,6,'#071611')}
 for(let i=0;i<12;i++)for(let j of [-1,1])box(28+i*8,j*46,pcb+7,5,9,3,'#ffde7e');
 box(72,0,pcb+7,100,85,15,metal,'#64766f');box(-89,0,pcb+7,63,57,9,'#111a19');box(0,84,pcb+7,44,29,16,metal,'#526867');
 for(let i=0;i<7;i++)box(-123+i*16,-65,pcb+7,9,15,6,'#cbc9ae');
 box(-53,0,gps,109,105,17,'#fff3d5','#d6ac67');box(-53,0,gps+17,93,89,3,metal);dot(-53,0,gps+21,7,'#6c604b');
 box(0,0,lid,352,206,11,'#74e8ce35','#74e8ce66','#a1ffe4bb');
 for(let a of [-151,151])for(let b of [-81,81]){dot(a,b,lid+12,10,'#dff9eb');dot(a,b,lid+12,6,'#253e39')}
}
angle.oninput=spread.oninput=device;
screen.onpointerdown=e=>{screen.setPointerCapture(e.pointerId);screen.start=e.clientX;screen.rot=Number(angle.value)};
screen.onpointermove=e=>{if(screen.hasPointerCapture(e.pointerId)){angle.value=((screen.rot+e.clientX-screen.start+1980)%360)-180;device()}};
document.addEventListener('pointerleave',()=>$('.cursor').style.transform='translate(-50px,-50px)');
export {};
