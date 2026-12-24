import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const $=s=>document.querySelector(s),canvas=$('#model canvas'),scene=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.1,100),motion=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,ctx,group,parts,light,f=0,y=-.32,x=.06,raf;
const asset='/v411/AM-Signature.glb';
export async function init(model){
const response=await fetch(asset);if(!response.ok)throw Error('Missing AM model');const raw=new Uint8Array(await response.arrayBuffer());
if(canvas.getContext('webgl2',{alpha:true,antialias:true})){
renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.35:2));
let stage=new T.Scene();stage.background=new T.Color(0x122d24);
function box(a,b,c,w,h,k,color=0xffffff){
const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(k),side:T.DoubleSide}));panel.position.set(a,b,c);panel.lookAt(0,0,0);panel.rotateZ(.52);stage.add(panel)}
box(-4,4,5,3,15,6);box(2,0,6,2,16,2);box(6,1,3,1,14,12);box(0,6,-2,12,4,6);box(-4,-2,-5,5,8,3,0x99ffbb);box(0,-6,0,14,2,2,0x70ffc2);box(-6,0,0,1,10,3);box(4,3,-4,4,12,7);box(-3,-4,6,1.1,9,3,0x71ffb7);box(4,-1,6,.45,8,4,0xc6ff77);
let pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(stage).texture;pm.dispose();
light=new T.DirectionalLight(0xffffff,2.6);light.position.set(-2,4,5);scene.add(light,new T.HemisphereLight(0xffffff,0x55ffab,1.2))
}else ctx=canvas.getContext('2d');
new GLTFLoader().parse(raw.buffer,'',g=>{group=g.scene;parts=[];group.traverse(m=>{if(m.isMesh)parts.push(m)});scene.add(group);resize();setTimeout(()=>model.classList.add("ready"),motion.matches?0:1580)});
}
function resize(){if(!group)return;let w=canvas.clientWidth,h=canvas.clientHeight;camera.aspect=w/h;camera.position.z=Math.max(4.6,8.95/camera.aspect);camera.position.y=0;camera.updateProjectionMatrix();if(renderer)renderer.setSize(w,h,false);else{let ratio=Math.min(innerWidth<760?1.2:1.5,1450/w,1450/h);canvas.width=w*ratio;canvas.height=h*ratio}draw()}
function draw(){if(!group)return;group.rotation.set(x,y,0,'YXZ');parts.forEach((p,i)=>p.position.z=[-.26,.26,.79,-.79][i]*f);
if(renderer)renderer.render(scene,camera);else software()}
let frame,depth,mouse=0;
function software(){
const w=canvas.width,h=canvas.height;
if(frame?.width!==w||frame.height!==h){frame=ctx.createImageData(w,h);depth=new Float32Array(w*h)}
const bands=new Float32Array(w+h+1);
for(let i=0;i<bands.length;i++){const q=(i-w*.5)/Math.min(w,h)*13+mouse*4+Math.sin(y)*4;bands[i]=.66+.18*Math.cos(q)+.13*Math.cos(q*2.3)+.028*Math.sin(i*14.6)}
const out=frame.data;out.fill(0);depth.fill(-1e7);group.updateMatrixWorld();camera.updateMatrixWorld();
const v=new T.Vector3(),n=new T.Vector3();
for(const p of parts){
 const geom=p.geometry,pos=geom.attributes.position,nor=geom.attributes.normal,idx=geom.index.array,pts=p.userData.pts??=new Float32Array(pos.count*4);
 for(let i=0,j=0;i<pos.count;i++,j+=4){
 v.fromBufferAttribute(pos,i).applyMatrix4(p.matrixWorld);
 pts[j+2]=1/(camera.position.z-v.z);
 n.fromBufferAttribute(nor,i).transformDirection(p.matrixWorld);
 const q=2.9*n.x+1.65*n.y+v.x*.39+v.y*.24+mouse;
 pts[j+3]=Math.min(1,.21+.15*n.z+.44*Math.pow(.5+.5*Math.cos(6*q),2)+.26*Math.pow(.5+.5*Math.cos(16*q),16)+.14*n.y);
 v.project(camera);pts[j]=(v.x+1)*w/2;pts[j+1]=(1-v.y)*h/2}
 const [r,g,b,offset]=p.name.includes('Lime')?[10,15,0,1]:p.name.includes('Titanium')?[249,255,242,0]:p.name.includes('Emerald')?[23,160,112,0]:[65,92,88,0];
 for(let i=0;i<idx.length;i+=3){
 const a=idx[i]*4,bx=idx[i+1]*4,c=idx[i+2]*4,X=pts[a],Y=pts[a+1],dx=pts[bx]-X,dy=pts[bx+1]-Y,ex=pts[c]-X,ey=pts[c+1]-Y,D=dx*ey-dy*ex;
 if(D>=-1e-8)continue;
 const face=r===249&&Math.abs(pos.getZ(a/4)-pos.getZ(bx/4))<.00001&&Math.abs(pos.getZ(a/4)-pos.getZ(c/4))<.00001;
 const minx=Math.max(0,Math.ceil(X+Math.min(0,dx,ex))),maxx=Math.min(w-1,Math.floor(X+Math.max(0,dx,ex))),miny=Math.max(0,Math.ceil(Y+Math.min(0,dy,ey))),maxy=Math.min(h-1,Math.floor(Y+Math.max(0,dy,ey)));
 for(let yy=miny;yy<=maxy;yy++){
 let u=((minx-X)*ey-(yy-Y)*ex)/D,t=((yy-Y)*dx-(minx-X)*dy)/D;
 for(let xx=minx;xx<=maxx;xx++,u+=ey/D,t-=dy/D){
 if(u<0||t<0||u+t>1)continue;
 const k=yy*w+xx,z=(1-u-t)*pts[a+2]+u*pts[bx+2]+t*pts[c+2];
 if(z<=depth[k])continue;depth[k]=z;const l=face?bands[xx+Math.floor(yy*.54)]:(1-u-t)*pts[a+3]+u*pts[bx+3]+t*pts[c+3];
 out[k*4]=l*r+offset*189;out[k*4+1]=l*g+offset*242+(face?14*Math.pow(Math.cos((xx-yy*.19)/w*8+y),16):0);out[k*4+2]=l*b+offset*8;out[k*4+3]=255;
 }}}
}ctx.putImageData(frame,0,0)}

export {resize};export function move(e){
 const a=e.clientX/innerWidth-.5;
 y=-.32+a*.32;x=.06+(e.clientY/innerHeight-.5)*.22;mouse=a*.4;
 if(light){light.position.x=a*9;scene.environmentRotation.y=a*.45}
 if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})
}