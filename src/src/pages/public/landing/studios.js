import * as T from 'three'
import { cv, land, logo, social, frame, ui, card, T2, feed } from './painters'
var G=0x0A6B52,D=0x0B3F35,Y=0xFACC15,M=0xE8F2EE,K=0x1F2A26,L=0x10B981,W=0xFFFFFF,R=Math.PI/2;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function B(w,h,e){return new T.BoxGeometry(w,h,e);}function C(a,b,h){return new T.CylinderGeometry(a,b,h,48);}
function mm(c){return typeof c==='number'?new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.15}):c;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
var MODELS={
designer:{tag:'Brand design',w:'Coffee brand identity',by:'Sara Mekonnen',cr:'Graphic designer',pr:'From 2,500 ETB',first:'Sara',b:function(E){var add=E.add,pm=E.pm,fc=E.fc;
add(B(2.1,2.5,2.1),fc(G,pm(logo,512,600)),[0,0,0],[0,-.4,0]);add(B(2.14,.3,2.14),Y,[0,.4,0],[0,.7,0]);
add(B(1.9,2.5,.06),fc(D,pm(logo,480,640)),[2.7,.3,-.5],[1.3,.2,-.7],[0,-.45,0]);
add(B(1.8,1.05,.05),fc(W,pm(card,512,300)),[2.5,-1.3,.5],[1.1,-.5,.6],[0,-.45,0]);
var cs=[G,Y,M,L];for(var i=0;i<4;i++)add(new T.SphereGeometry(.22,24,16),cs[i],[-2.3,1-i*.62,.2],[-1.3,0,.4]);}},
photographer:{tag:'Photography · 3D portfolio',w:'Tarig Abdullah',by:'Photographer & video editor',cr:'1 year experience',pr:'Explore the virtual gallery',first:'Tarig',b:function(E){var add=E.add,pm=E.pm,fc=E.fc;
for(var i=0;i<5;i++){var a=i*Math.PI*2/5;add(B(1.7,1.15,.07),fc(W,pm(land,480,320,i)),[Math.sin(a)*2.5,(i%2?.35:-.35),Math.cos(a)*2.5],[Math.sin(a)*1.1,(i%2?.3:-.3),Math.cos(a)*1.1],[0,a,0]);}
add(B(1.5,.9,.8),D,[0,0,0],[0,0,-.4]);add(B(.6,.25,.5),K,[.4,.55,0],[0,.5,0]);add(C(.42,.5,.6),K,[0,0,.65],[0,0,.9],[R,0,0]);add(new T.TorusGeometry(.46,.06,16,48),Y,[0,0,.98],[0,0,1.6]);add(C(.3,.3,.04),L,[0,0,1],[0,0,2.2],[R,0,0]);}},
video:{tag:'Video editing',w:'Product launch video',by:'Hailu Bekele',cr:'Video editor',pr:'From 4,000 ETB',first:'Hailu',b:function(E){var add=E.add,pm=E.pm,fc=E.fc;
add(C(1.1,1.1,.22),G,[-2,.2,0],[0,0,-.8],[R,0,0]);for(var i=0;i<6;i++){var a=i*Math.PI/3;add(C(.22,.22,.26),M,[-2+Math.cos(a)*.65,.2+Math.sin(a)*.65,.05],[0,0,.7],[R,0,0]);}
add(C(.24,.24,.34),Y,[-2,.2,.1],[0,0,1.4],[R,0,0]);
add(B(3.4,1.9,.07),fc(K,pm(frame,640,360)),[1,.4,0],[0,.3,.5]);
for(var j=0;j<3;j++)add(B(1.05,.7,.04),fc(K,pm(land,360,240,j+1)),[-.1+j*1.15,-1.5,.1],[0,-.7,.3+j*.2]);}},
web:{tag:'Web design',w:'Boutique online shop',by:'Mimi Alemu',cr:'Web designer',pr:'From 8,000 ETB',first:'Mimi',b:function(E){var add=E.add,pm=E.pm,fc=E.fc;
add(B(4.2,2.7,.08),fc(W,pm(ui,640,410)),[0,0,0],[0,0,0]);add(B(4.2,.4,.1),G,[0,1.15,.1],[0,.3,.9]);add(B(.9,2.2,.1),D,[-1.65,-.25,.15],[-.4,0,1.6]);
for(var i=0;i<3;i++)add(B(.95,.85,.1),M,[-.55+i*1.1,.15,.2],[0,.1,2.3]);add(B(.95,.3,.12),Y,[1.4,-.9,.25],[.3,-.2,3.2]);}},
social:{tag:'Social media',w:'Social media package',by:'Rahel Tesfaye',cr:'Social media manager',pr:'From 3,000 ETB',first:'Rahel',b:function(E){var add=E.add,pm=E.pm,fc=E.fc;
add(B(1.7,3.1,.14),fc(K,pm(feed,360,660)),[0,0,0],[0,0,0]);
for(var i=0;i<3;i++)add(B(1.35,.9,.05),fc(W,pm(land,360,240,i+2)),[2.1,1.1-i*1.1,.3+i*.1],[1,0,1.2+i*.4]);
add(new T.SphereGeometry(.32,24,16),Y,[-1.9,1.1,.4],[-1.2,.4,1]);add(new T.SphereGeometry(.26,24,16),L,[-2,-.6,.3],[-1.3,-.3,1.4]);add(new T.SphereGeometry(.2,24,16),G,[-1.7,.2,.5],[-1.1,0,1.8]);}}
};
export function mountStage(k,st,idx){
var o=MODELS[k],ren;
try{ren=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});}catch(e){st.insertAdjacentHTML('afterbegin','<p style="padding:56px 20px 0;font-size:14px;color:#fff">3D needs WebGL. Please reload or try another browser.</p>');return function(){};}
ren.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<700?1.35:1.7));var cn=ren.domElement;st.insertBefore(cn,st.firstChild);
cn.tabIndex=0;cn.setAttribute('role','application');cn.setAttribute('aria-label',o.tag+' 3D view: '+o.w+' by '+o.by+'. Drag to rotate, arrow keys rotate, plus and minus zoom.');cn.style.touchAction='pan-y';
var sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,100),root=new T.Group(),parts=[];sc.add(root);
sc.add(new T.AmbientLight(0xffffff,.8));var d1=new T.DirectionalLight(0xffffff,.9);d1.position.set(4,6,8);sc.add(d1);var d2=new T.DirectionalLight(0xFACC15,.45);d2.position.set(-6,-2,-4);sc.add(d2);
var pg=new T.BufferGeometry(),pa=[];for(var i=0;i<120;i++)pa.push((Math.random()-.5)*16,(Math.random()-.5)*10,(Math.random()-.5)*10);pg.setAttribute('position',new T.Float32BufferAttribute(pa,3));
var dots=new T.Points(pg,new T.PointsMaterial({color:0xFACC15,size:.05,transparent:true,opacity:.7}));sc.add(dots);
var E={add:function(g,c,p,s,r){var m=new T.Mesh(g,Array.isArray(c)?c:mm(c));m.position.set(p[0],p[1],p[2]);if(r)m.rotation.set(r[0],r[1],r[2]);m.userData={h:m.position.clone(),s:new T.Vector3(s[0],s[1],s[2])};root.add(m);parts.push(m);return m;},
pm:function(fn,w,h,i){var t=T2(cv(w||512,h||340,function(x,a,b){fn(x,a,b,i);}));return new T.MeshBasicMaterial({map:t});},
fc:function(edge,front){var e=mm(edge);return [e,e,e,e,front,e];}};
o.b(E);
var rx=.2,ry=-.5,zoom=11,ex=0,exT=0,hx=0,hy=0,act=false,raf,auto=!rm,autoLay=!rm,run=false,vis=false,pts={},pd=0,ph=idx*1.3;
function size(){var w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();}
function frame(now){if(!vis){run=false;return;}raf=requestAnimationFrame(frame);
if(auto&&!act)ry+=.006;
if(autoLay)exT=.45+.45*Math.sin(now/1600+ph);
ex+=(exT-ex)*.08;parts.forEach(function(p){p.position.copy(p.userData.h).addScaledVector(p.userData.s,ex*1.5);});
root.rotation.set(rx+hy*.2,ry+hx*.3,0);dots.rotation.y+=.0007;
cam.position.z+=(zoom-cam.position.z)*.12;cam.lookAt(0,0,0);ren.render(sc,cam);}
cam.position.set(0,0,11);size();addEventListener('resize',size);var ro=new ResizeObserver(size);ro.observe(st);
var io=new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!run){run=true;raf=requestAnimationFrame(frame);}});io.observe(st);
st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();hx=clamp((e.clientX-r.left)/r.width-.5,-.8,.8);hy=clamp((e.clientY-r.top)/r.height-.5,-.8,.8);});
st.addEventListener('pointerleave',function(){hx=0;hy=0;});
cn.addEventListener('pointerdown',function(e){cn.setPointerCapture(e.pointerId);pts[e.pointerId]=[e.clientX,e.clientY];act=true;});
cn.addEventListener('pointermove',function(e){var p=pts[e.pointerId];if(!p)return;var ids=Object.keys(pts);
if(ids.length===2){var q=pts[ids.filter(function(i){return i!=e.pointerId;})[0]],nd=Math.hypot(e.clientX-q[0],e.clientY-q[1]);if(pd)zoom=clamp(zoom-(nd-pd)*.03,6,16);pd=nd;}
else{ry+=(e.clientX-p[0])*.01;rx=clamp(rx+(e.clientY-p[1])*.01,-1.3,1.3);}p[0]=e.clientX;p[1]=e.clientY;});
function up(e){delete pts[e.pointerId];pd=0;if(!Object.keys(pts).length)setTimeout(function(){if(!Object.keys(pts).length)act=false;},2500);}
cn.addEventListener('pointerup',up);cn.addEventListener('pointercancel',up);
cn.addEventListener('wheel',function(e){if(e.ctrlKey||act){e.preventDefault();zoom=clamp(zoom+e.deltaY*.01,6,16);}},{passive:false});
cn.addEventListener('keydown',function(e){var q=e.key;if(q==='ArrowLeft')ry-=.12;else if(q==='ArrowRight')ry+=.12;else if(q==='ArrowUp')rx=clamp(rx-.12,-1.3,1.3);else if(q==='ArrowDown')rx=clamp(rx+.12,-1.3,1.3);else if(q==='+'||q==='=')zoom=clamp(zoom-1,6,16);else if(q==='-')zoom=clamp(zoom+1,6,16);else return;e.preventDefault();});
st.querySelector('input').addEventListener('input',function(e){autoLay=false;exT=e.target.value/100;});
st.querySelector('.zi').addEventListener('click',function(){zoom=clamp(zoom-1.5,6,16);});
st.querySelector('.zo').addEventListener('click',function(){zoom=clamp(zoom+1.5,6,16);});
return function(){cancelAnimationFrame(raf);removeEventListener('resize',size);ro.disconnect();io.disconnect();ren.dispose();ren.forceContextLoss();};
}
export { MODELS }
