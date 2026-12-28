// Canvas artwork for the landing page
import * as THREE from 'three'

/* ---------- painters (used by 3D textures and the project gallery) ---------- */
var PAL=[['#0B3F35','#FACC15','#E8F2EE'],['#7C2D12','#FDBA74','#FFF7ED'],['#1E3A8A','#F9A8D4','#BFDBFE'],['#064E3B','#6EE7B7','#FEF3C7'],['#9A3412','#FDE68A','#FFEDD5']];
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function rr(x,a,b,w,h,r,fill){x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=fill;x.fill();}
function land(x,w,h,i){
 var palettes=[['#0b3f35','#d9b56d','#f2e7cf'],['#182b3a','#e5a77c','#f4d7b7'],['#263d36','#e7c78d','#dce9df'],['#24314b','#b5c9d9','#f0d6ad'],['#3d3029','#d69a63','#f3e2c9']];var p=palettes[i%palettes.length];
 var g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle=p[2];x.globalAlpha=.88;x.beginPath();x.arc(w*.76,h*.25,h*.105,0,Math.PI*2);x.fill();x.globalAlpha=1;
 x.fillStyle='rgba(255,255,255,.10)';for(var j=0;j<7;j++)x.fillRect(w*(.06+j*.13),h*.12,w*.075,1);
 x.fillStyle=p[1];x.beginPath();x.moveTo(0,h*.73);x.bezierCurveTo(w*.2,h*.46,w*.34,h*.83,w*.53,h*.58);x.bezierCurveTo(w*.72,h*.34,w*.82,h*.7,w,h*.48);x.lineTo(w,h);x.lineTo(0,h);x.fill();
 x.fillStyle=p[0];x.beginPath();x.moveTo(0,h*.86);x.bezierCurveTo(w*.25,h*.63,w*.42,h*.95,w*.64,h*.72);x.bezierCurveTo(w*.8,h*.59,w*.9,h*.78,w,h*.66);x.lineTo(w,h);x.lineTo(0,h);x.fill();
 x.strokeStyle='rgba(255,255,255,.38)';x.lineWidth=Math.max(1,w*.003);x.beginPath();x.moveTo(w*.08,h*.88);x.bezierCurveTo(w*.3,h*.78,w*.6,h*.91,w*.91,h*.7);x.stroke();
 x.fillStyle='rgba(8,24,18,.28)';x.fillRect(0,h*.88,w,h*.12);
}
function logo(x,w,h){
 var g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#0b3f35');g.addColorStop(1,'#173d31');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.strokeStyle='#d7b96d';x.lineWidth=Math.max(3,w*.012);x.beginPath();x.arc(w*.5,h*.37,h*.22,0,Math.PI*2);x.stroke();
 x.fillStyle='#facc15';x.font='700 '+h*.24+'px Georgia';x.textAlign='center';x.fillText('T',w*.5,h*.46);
 x.fillStyle='#f4eee0';x.font='600 '+h*.085+'px Inter, sans-serif';x.fillText('TENA COFFEE',w*.5,h*.72);
 x.fillStyle='#c4d2c9';x.font='500 '+h*.035+'px Inter, sans-serif';x.fillText('ROASTED WITH CARE · ADDIS ABABA',w*.5,h*.82);
 x.strokeStyle='rgba(250,204,21,.6)';x.lineWidth=1;x.beginPath();x.moveTo(w*.2,h*.9);x.lineTo(w*.8,h*.9);x.stroke();
}
function social(x,w,h){
 x.fillStyle='#f2eee6';x.fillRect(0,0,w,h);x.fillStyle='#123b2d';x.fillRect(0,0,w,h*.13);x.fillStyle='#facc15';x.font='700 '+h*.055+'px Inter';x.fillText('FIELD NOTES / 01',w*.07,h*.085);
 var colors=[['#d6a46d','#25483b'],['#c5d4c5','#7e4c36'],['#e7c8a4','#1f4b42']];
 for(var i=0;i<3;i++){var yy=h*(.18+i*.265);var gg=x.createLinearGradient(0,yy,w,yy+h*.22);gg.addColorStop(0,colors[i][0]);gg.addColorStop(1,colors[i][1]);x.fillStyle=gg;x.fillRect(w*.07,yy,w*.86,h*.225);x.fillStyle='rgba(8,25,18,.2)';x.fillRect(w*.07,yy+h*.15,w*.86,h*.075);x.fillStyle='#fff';x.font='600 '+h*.035+'px Inter';x.fillText(['A slower kind of morning','Objects with a story','Made for the everyday'][i],w*.11,yy+h*.19);}
}
function frame(x,w,h){
 var g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#142d32');g.addColorStop(.55,'#b17b55');g.addColorStop(1,'#15251f');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='#e2b982';x.beginPath();x.arc(w*.72,h*.28,h*.13,0,Math.PI*2);x.fill();
 x.fillStyle='#19392e';x.beginPath();x.moveTo(0,h*.72);x.lineTo(w*.25,h*.42);x.lineTo(w*.46,h*.68);x.lineTo(w*.7,h*.38);x.lineTo(w,h*.68);x.lineTo(w,h);x.lineTo(0,h);x.fill();
 x.fillStyle='rgba(5,17,13,.58)';x.fillRect(0,h*.72,w,h*.28);x.fillStyle='#fff';x.font='700 '+h*.08+'px Inter';x.fillText('A STORY IN MOTION',w*.07,h*.84);x.fillStyle='#facc15';x.fillRect(w*.07,h*.9,w*.2,h*.012);
}
function ui(x,w,h){
 x.fillStyle='#f4f6f2';x.fillRect(0,0,w,h);x.fillStyle='#0b3f35';x.fillRect(0,0,w,h*.15);x.fillStyle='#facc15';x.font='700 '+h*.045+'px Inter';x.fillText('STUDIO / COMMERCE',w*.05,h*.095);
 x.fillStyle='#e6ece7';x.fillRect(0,h*.15,w*.2,h*.85);x.fillStyle='#567367';x.font='600 '+h*.028+'px Inter';['Overview','Collections','Products','Analytics'].forEach(function(t,i){x.fillText(t,w*.035,h*(.28+i*.12));});
 x.fillStyle='#162c22';x.font='700 '+h*.075+'px Inter';x.fillText('A considered',w*.27,h*.34);x.fillText('online presence.',w*.27,h*.43);
 var cols=['#d9b36d','#dce4da','#355849'];for(var i=0;i<3;i++){rr(x,w*(.27+i*.22),h*.52,w*.18,h*.23,5,cols[i]);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(w*(.29+i*.22),h*.78,w*.12,h*.018);}
 rr(x,w*.27,h*.87,w*.18,h*.055,3,'#0b3f35');x.fillStyle='#fff';x.font='600 '+h*.025+'px Inter';x.fillText('VIEW COLLECTION',w*.29,h*.908);
}
function card(x,w,h){
 x.fillStyle='#0b3f35';x.fillRect(0,0,w,h);var g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#c9d9cf');g.addColorStop(1,'#7f9a8a');x.fillStyle=g;x.fillRect(w*.05,h*.07,w*.9,h*.86);
 x.fillStyle='#173b2d';x.beginPath();x.arc(w*.5,h*.36,h*.17,0,Math.PI*2);x.fill();x.fillStyle='#d5a17a';x.beginPath();x.arc(w*.5,h*.34,h*.13,0,Math.PI*2);x.fill();
 x.fillStyle='#173b2d';x.beginPath();x.moveTo(w*.25,h*.77);x.quadraticCurveTo(w*.5,h*.45,w*.75,h*.77);x.lineTo(w*.8,h*.88);x.lineTo(w*.2,h*.88);x.fill();
 x.fillStyle='rgba(5,25,17,.76)';x.fillRect(w*.05,h*.68,w*.9,h*.25);x.fillStyle='#fff';x.font='700 '+h*.075+'px Inter';x.textAlign='left';x.fillText('CREATIVE PROFILE',w*.1,h*.79);x.fillStyle='#facc15';x.font='500 '+h*.045+'px Inter';x.fillText('PORTFOLIO / SELECTED WORK',w*.1,h*.86);
}
var P={logo:logo,social:social,frame:frame,ui:ui,card:card};
function T2(c){var t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}

function feed(x,w,h){x.fillStyle='#F5F7F4';x.fillRect(0,0,w,h);x.fillStyle='#064E3B';x.fillRect(0,0,w,h*.09);x.fillStyle='#FACC15';x.fillRect(w*.06,h*.03,w*.22,h*.03);for(var i=0;i<3;i++){x.save();x.translate(w*.06,h*.12+i*h*.29);land(x,w*.88,h*.26,i+1);x.restore();}}
export { PAL, cv, rr, land, logo, social, frame, ui, card, P, T2, feed }
