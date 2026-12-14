/* © freenetsave.com — palm reading helper: finds the hand and the main palm lines in the photo, on this device only. Nothing is uploaded. */
(function(){
"use strict";
var BASE=(window.PALMAI_BASE||"/assets/lib/hands/"),handsP=null;
function loadScript(src){return new Promise(function(ok,no){var s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
function getHands(){if(handsP)return handsP;handsP=loadScript(BASE+"hands.js").then(function(){var h=new window.Hands({locateFile:function(f){return BASE+f;}});h.setOptions({maxNumHands:1,modelComplexity:1,minDetectionConfidence:0.4,minTrackingConfidence:0.4,staticImageMode:true,selfieMode:false});return h.initialize().then(function(){return h;});});return handsP;}
function detect(img){return getHands().then(function(h){return new Promise(function(ok){h.onResults(function(r){ok(r);});h.send({image:img});});});}
function P(l,W,H){return {x:l.x*W,y:l.y*H};}
function add(a,b,k){return {x:a.x+b.x*k,y:a.y+b.y*k};}
function sub(a,b){return {x:a.x-b.x,y:a.y-b.y};}
function len(a){return Math.hypot(a.x,a.y);}
function lerp(a,b,t){return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};}
/* bilinear map from palm (u,v) to image pixels. u: 0 index/thumb edge -> 1 little-finger edge. v: 0 finger base -> 1 wrist */
function mapper(L){var a=L[5],b=L[17],w=L[0],across=sub(b,a),down=sub(w,lerp(a,b,0.5));
 var P00=add(add(a,across,-0.12),down,-0.10),P10=add(add(b,across,0.10),down,-0.10);
 var P01=add(add(w,across,-0.62),down,0.02),P11=add(add(w,across,0.52),down,0.02);
 return function(u,v){var t=lerp(P00,P10,u),bo=lerp(P01,P11,u);return lerp(t,bo,v);};}
/* polar map around the base of the thumb for the life line. u: angle from index side to wrist side, v: distance from the thumb */
function lifeMap(p){var C=lerp(p[1],p[2],0.45),toI=sub(p[5],C),toW=sub(p[0],C),R=len(sub(p[1],p[2])),a0=Math.atan2(toI.y,toI.x),a1=Math.atan2(toW.y,toW.x),mid=lerp(p[9],p[0],0.5),am=Math.atan2(mid.y-C.y,mid.x-C.x);
 function norm(a){while(a<-Math.PI)a+=2*Math.PI;while(a>Math.PI)a-=2*Math.PI;return a;}
 var d=norm(a1-a0),dm=norm(am-a0);if(d*dm<0||Math.abs(dm)>Math.abs(d)){d=d>0?d-2*Math.PI:d+2*Math.PI;}
 a0-=d*0.04;d*=1.12;
 return function(u,v){var a=a0+d*u,r=R*(0.35+1.15*v);return {x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r};};}
function grayGrid(img,M,N){var W=img.naturalWidth||img.width,H=img.naturalHeight||img.height,c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");x.drawImage(img,0,0,W,H);
 var d=x.getImageData(0,0,W,H).data,g=new Float32Array(N*N);
 for(var j=0;j<N;j++)for(var i=0;i<N;i++){var p=M(i/(N-1),j/(N-1)),px=Math.max(0,Math.min(W-1,Math.round(p.x))),py=Math.max(0,Math.min(H-1,Math.round(p.y))),o=(py*W+px)*4;g[j*N+i]=0.30*d[o]+0.59*d[o+1]+0.11*d[o+2];}
 return g;}
function boxBlur(g,N,r){var o=new Float32Array(N*N),t=new Float32Array(N*N);
 for(var j=0;j<N;j++){var s=0,c=0;for(var i=-r;i<N+r;i++){if(i+r<N&&i+r>=0){s+=g[j*N+i+r];c++;}if(i-r-1>=0){s-=g[j*N+i-r-1];c--;}if(i>=0&&i<N)t[j*N+i]=s/c;}}
 for(var i2=0;i2<N;i2++){var s2=0,c2=0;for(var j2=-r;j2<N+r;j2++){if(j2+r<N&&j2+r>=0){s2+=t[(j2+r)*N+i2];c2++;}if(j2-r-1>=0){s2-=t[(j2-r-1)*N+i2];c2--;}if(j2>=0&&j2<N)o[j2*N+i2]=s2/c2;}}
 return o;}
/* crease strength: how much darker a pixel is than its neighbourhood */
function creases(g,N){var sm=boxBlur(g,N,1),bg=boxBlur(g,N,9),c=new Float32Array(N*N),loc=boxBlur(g.map(function(v){return v*v;}),N,9);
 for(var k=0;k<N*N;k++){var sd=Math.sqrt(Math.max(1,loc[k]-bg[k]*bg[k]));c[k]=Math.max(0,(bg[k]-sm[k])/(sd+6));}
 return c;}
/* best dark path. dir "h": one row per column, left->right over u range; "v": one column per row */
function seam(c,N,dir,a0,a1,b0,b1,step){var A0=Math.round(a0*(N-1)),A1=Math.round(a1*(N-1)),B0=Math.round(b0*(N-1)),B1=Math.round(b1*(N-1)),nb=B1-B0+1,na=A1-A0+1;
 var cost=new Float32Array(na*nb),from=new Int16Array(na*nb);
 function val(a,b){return dir==="h"?c[b*N+a]:c[a*N+b];}
 for(var b=0;b<nb;b++)cost[b]=val(A0,B0+b);
 for(var a=1;a<na;a++)for(var b2=0;b2<nb;b2++){var best=-1e9,bi=b2;for(var d=-step;d<=step;d++){var bb=b2+d;if(bb<0||bb>=nb)continue;var v=cost[(a-1)*nb+bb]-Math.abs(d)*0.15;if(v>best){best=v;bi=bb;}}cost[a*nb+b2]=best+val(A0+a,B0+b2);from[a*nb+b2]=bi;}
 var e=0,eb=-1e9;for(var b3=0;b3<nb;b3++)if(cost[(na-1)*nb+b3]>eb){eb=cost[(na-1)*nb+b3];e=b3;}
 var path=[];for(var a2=na-1;a2>=0;a2--){var pb=B0+e,pa=A0+a2,s=val(pa,pb);path.unshift(dir==="h"?{u:pa/(N-1),v:pb/(N-1),s:s}:{u:pb/(N-1),v:pa/(N-1),s:s});e=from[a2*nb+e];}
 return path;}
function stats(c){var a=Array.prototype.slice.call(c).sort(function(x,y){return x-y;});return {med:a[a.length>>1],p90:a[Math.floor(a.length*0.9)]};}
function solid(path,thr){var on=path.map(function(p){return p.s>thr;}),n=0,gaps=0,run=0;on.forEach(function(x,i){if(x)n++;if(!x){run++;}else{if(run>=3&&i>0)gaps++;run=0;}});return {frac:n/path.length,gaps:gaps,mean:path.reduce(function(s,p){return s+p.s;},0)/path.length};}
function vAt(path,u){var b=path[0];path.forEach(function(p){if(Math.abs(p.u-u)<Math.abs(b.u-u))b=p;});return b.v;}
/* smooth one curve through a found line: weighted quadratic fit, then drop far points and fit again */
function fit(path,key){var oth=key==="u"?"v":"u",pts=path.slice(),co=[0,0,0];
 for(var it=0;it<3;it++){var S=[0,0,0,0,0],T=[0,0,0];pts.forEach(function(p){var x=p[key],y=p[oth],w=Math.max(0.05,p.s)*Math.max(0.05,p.s);S[0]+=w;S[1]+=w*x;S[2]+=w*x*x;S[3]+=w*x*x*x;S[4]+=w*x*x*x*x;T[0]+=w*y;T[1]+=w*x*y;T[2]+=w*x*x*y;});
  var A=[[S[0],S[1],S[2]],[S[1],S[2],S[3]],[S[2],S[3],S[4]]],d=det3(A);if(Math.abs(d)<1e-12)break;
  co=[0,1,2].map(function(k){var B=A.map(function(r,i){var q=r.slice();q[k]=T[i];return q;});return det3(B)/d;});
  var lim=it===0?0.08:0.05,keep=path.filter(function(p){return Math.abs(p[oth]-(co[0]+co[1]*p[key]+co[2]*p[key]*p[key]))<lim;});if(keep.length<path.length*0.3)break;pts=keep;}
 return function(x){return co[0]+co[1]*x+co[2]*x*x;};}
function det3(m){return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);}
/* where the line is clearly there: first and last spot where most of a short window is dark enough */
function span(path,thr){var n=path.length,w=Math.max(4,Math.round(n/12)),ok=[];for(var i=0;i<n;i++){var c=0,t=0;for(var j=Math.max(0,i-w);j<=Math.min(n-1,i+w);j++){t++;if(path[j].s>thr)c++;}ok.push(c/t>0.5);}
 var a=ok.indexOf(true),b=ok.lastIndexOf(true);return a<0?null:[path[a],path[b]];}
function smoothLine(path,key,thr){var f=fit(path,key),sp=span(path,thr);if(!sp)return {f:f,pts:[]};var oth=key==="u"?"v":"u",x0=sp[0][key],x1=sp[1][key],out=[];
 for(var i=0;i<=40;i++){var x=x0+(x1-x0)*i/40,q={};q[key]=x;q[oth]=Math.max(0,Math.min(1,f(x)));q.s=1;out.push(q);}return {f:f,pts:out};}
function analyse(img,L){var W=img.naturalWidth||img.width,H=img.naturalHeight||img.height,pts=L.map(function(l){return P(l,W,H);}),M=mapper(pts),N=160;
 var g=grayGrid(img,M,N),c=creases(g,N),st=stats(c),thr=st.med+(st.p90-st.med)*0.55;
 var heart=seam(c,N,"h",0.04,0.97,0.06,0.42,2),hv=vAt(heart,0.5);
 var head=seam(c,N,"h",0.02,0.82,Math.min(0.62,hv+0.10),0.72,2);
 var LM=lifeMap(pts),lg=grayGrid(img,LM,N),lc=creases(lg,N),life=seam(lc,N,"h",0.0,1.0,0.25,0.95,2);life.forEach(function(q){var m=LM(q.u,q.v);q.px=m;});
 var fate=seam(c,N,"v",0.30,0.97,0.42,0.68,1);
 var gH=smoothLine(heart,"u",thr*0.8),gD=smoothLine(head,"u",thr*0.8),gL=smoothLine(life,"u",thr*0.8),gF=smoothLine(fate,"v",thr*0.9);
 gL.pts.forEach(function(q){q.px=LM(q.u,q.v);});
 var sH=solid(heart,thr),sD=solid(head,thr),sL=solid(life,thr),sF=solid(fate,thr*1.1);
 var A={};
 /* hand shape from the landmarks */
 var palmL=len(sub(pts[0],pts[9])),palmW=len(sub(pts[5],pts[17]))*1.25,fing=len(sub(pts[9],pts[10]))+len(sub(pts[10],pts[11]))+len(sub(pts[11],pts[12]));
 var longPalm=palmL/palmW>1.12,longFing=fing/palmL>0.86;A.shape=longPalm?(longFing?"water":"fire"):(longFing?"air":"earth");
 /* heart: index end higher than the little-finger start = curves up */
 var rise=gH.f(0.92)-gH.f(0.12);
 A.heart=sH.gaps>=3?"chain":sH.frac<0.5?"short":rise>0.06?"curve":"straight";
 var drop=gD.f(0.75)-gD.f(0.08);
 A.head=sD.frac<0.5?"short":drop>0.10?"slope":"straight";
 var far=life.slice(Math.floor(life.length*0.3),Math.floor(life.length*0.7)).reduce(function(s,p){return s+p.v;},0)/(Math.floor(life.length*0.7)-Math.floor(life.length*0.3));
 A.life=sL.frac<0.45?"short":far>0.62?"wide":"narrow";
 var lowStrong=solid(fate.filter(function(p){return p.v>0.75;}),thr*1.1).frac;
 A.fate=sF.frac<0.35?"none":lowStrong>0.5?"wrist":"mid";
 var th=len(sub(pts[1],pts[2]))+len(sub(pts[2],pts[3]))+len(sub(pts[3],pts[4]));A.thumb=th/palmL>0.95?"long":"short";
 return {ans:A,draw:{heart:gH.pts,head:gD.pts,life:gL.pts,fate:gF.pts},lines:{heart:heart,head:head,life:life,fate:fate},solid:{heart:sH,head:sD,life:sL,fate:sF},map:M,pts:pts,thr:thr};}
function overlay(img,R){var W=img.naturalWidth||img.width,H=img.naturalHeight||img.height,cv=document.createElement("canvas"),k=Math.min(1,900/Math.max(W,H));cv.width=Math.round(W*k);cv.height=Math.round(H*k);var x=cv.getContext("2d");x.drawImage(img,0,0,cv.width,cv.height);
 var col={heart:"#ef4444",head:"#2563eb",life:"#16a34a",fate:"#a855f7"};x.lineCap="round";x.lineJoin="round";
 Object.keys(R.draw).forEach(function(n){var p=R.draw[n];if(p.length<2)return;if(n==="fate"&&R.ans.fate==="none")return;
  x.globalAlpha=0.9;x.strokeStyle="rgba(255,255,255,.75)";x.lineWidth=Math.max(5,cv.width/80);x.beginPath();p.forEach(function(q,i){var m=q.px||R.map(q.u,q.v);i?x.lineTo(m.x*k,m.y*k):x.moveTo(m.x*k,m.y*k);});x.stroke();
  x.strokeStyle=col[n];x.lineWidth=Math.max(3,cv.width/130);x.stroke();});
 x.globalAlpha=1;return cv;}
window.PALMAI_DBG=function(img,R){var cv=overlay(img,R),x=cv.getContext("2d"),W=img.naturalWidth||img.width,H=img.naturalHeight||img.height,k=cv.width/W;x.strokeStyle="#fff";x.lineWidth=1;x.beginPath();[[0,0],[1,0],[1,1],[0,1],[0,0]].forEach(function(q,i){var m=R.map(q[0],q[1]);i?x.lineTo(m.x*k,m.y*k):x.moveTo(m.x*k,m.y*k);});x.stroke();x.setLineDash([3,3]);Object.keys(R.lines).forEach(function(n){x.beginPath();R.lines[n].forEach(function(q,i){var m=q.px||R.map(q.u,q.v);i?x.lineTo(m.x*k,m.y*k):x.moveTo(m.x*k,m.y*k);});x.stroke();});R.pts.forEach(function(p,i){x.fillStyle="#ff0";x.fillRect(p.x*k-2,p.y*k-2,4,4);});return cv;};
window.PALMAI={run:function(img){return detect(img).then(function(r){var L=r&&r.multiHandLandmarks&&r.multiHandLandmarks[0];if(!L)return {ok:false};var R=analyse(img,L);R.ok=true;R.canvas=overlay(img,R);return R;});},preload:function(){return getHands();}};
})();
/* page hook-up: runs when a palm photo is chosen, marks the AI's guess in each question */
(function(){
var LG=(document.documentElement.lang||"en").slice(0,2),T={
 en:{busy:"🔍 Finding your hand and palm lines… (the first time it downloads about 10 MB)",ok:"✨ Found your hand. The coloured lines show what the AI sees, and its best guess is marked ✨ AI pick in each question. Tap to confirm or choose another.",no:"We could not find a hand in this photo. Try a bright, close photo of your open palm, or just answer the questions.",err:"The AI could not start on this device. You can still answer the questions.",pick:"✨ AI pick",h:"Heart line",d:"Head line",l:"Life line",f:"Fate line"},
 ta:{busy:"🔍 உங்கள் கை மற்றும் ரேகைகளைத் தேடுகிறது… (முதல் முறை சுமார் 10 MB பதிவிறக்கம்)",ok:"✨ உங்கள் கை கண்டறியப்பட்டது. வண்ணக் கோடுகள் AI கண்ட ரேகைகள்; ஒவ்வொரு கேள்வியிலும் அதன் தேர்வு ✨ AI தேர்வு என குறிக்கப்பட்டுள்ளது. சரி என்றால் தட்டுங்கள், இல்லையெனில் வேறொன்றைத் தேர்ந்தெடுங்கள்.",no:"இந்தப் படத்தில் கை கண்டறியப்படவில்லை. திறந்த உள்ளங்கையின் தெளிவான, அருகிலான படத்தை முயற்சிக்கவும், அல்லது கேள்விகளுக்கு நீங்களே பதிலளிக்கவும்.",err:"இந்தச் சாதனத்தில் AI தொடங்கவில்லை. கேள்விகளுக்கு நீங்களே பதிலளிக்கலாம்.",pick:"✨ AI தேர்வு",h:"இதய ரேகை",d:"புத்தி ரேகை",l:"ஆயுள் ரேகை",f:"விதி ரேகை"},
 hi:{busy:"🔍 आपका हाथ और हस्तरेखाएँ ढूँढ़ी जा रही हैं… (पहली बार लगभग 10 MB डाउनलोड होगा)",ok:"✨ आपका हाथ मिल गया। रंगीन रेखाएँ वह दिखाती हैं जो AI ने देखा, और हर प्रश्न में उसका अनुमान ✨ AI चुनाव से चिह्नित है। सही हो तो टैप करें, नहीं तो दूसरा चुनें।",no:"इस फ़ोटो में हाथ नहीं मिला। खुली हथेली की साफ़, पास से ली गई फ़ोटो आज़माएँ, या खुद प्रश्नों के उत्तर दें।",err:"इस डिवाइस पर AI शुरू नहीं हो सका। आप खुद प्रश्नों के उत्तर दे सकते हैं।",pick:"✨ AI चुनाव",h:"हृदय रेखा",d:"मस्तिष्क रेखा",l:"जीवन रेखा",f:"भाग्य रेखा"}}[LG]||null;
if(!T)return;var AI=null;
function $(x){return document.getElementById(x);}
function css(){var s=document.createElement("style");s.textContent=".ai-msg{margin:10px 0;padding:10px 14px;border-radius:12px;background:#eef4ff;border:1px solid #c7d7f5;font-size:15px;line-height:1.45}.ai-msg.warn{background:#fff7ed;border-color:#fdba74}.ai-key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13.5px;margin-top:6px}.ai-key i{display:inline-block;width:16px;height:5px;border-radius:3px;margin-right:5px;transform:translateY(-2px)}.pr-opt .ai-b{display:inline-block;background:#2563eb;color:#fff;border-radius:999px;padding:2px 8px;font-size:12px;font-weight:750}.pr-opt.ai{border-color:#93b4f5}";document.head.appendChild(s);}
function msg(t,warn,key){var m=$("aimsg");if(!m){m=document.createElement("div");m.id="aimsg";var ph=$("ph"),host=(ph&&ph.closest(".pr-photo"))||($("mine")&&$("mine").parentNode);if(!host)return;host.appendChild(m);}m.className="ai-msg"+(warn?" warn":"");m.innerHTML=t+(key?'<div class="ai-key"><span><i style="background:#ef4444"></i>'+T.h+'</span><span><i style="background:#2563eb"></i>'+T.d+'</span><span><i style="background:#16a34a"></i>'+T.l+'</span><span><i style="background:#a855f7"></i>'+T.f+'</span></div>':"");}
function mark(){if(!AI)return;var o=$("opts");if(!o)return;var id;try{id=S[i].id;}catch(e){return;}var want=AI[id];if(!want)return;
 [].forEach.call(o.querySelectorAll(".pr-opt"),function(b){if(b.dataset.v===want&&!b.querySelector(".ai-b")){b.classList.add("ai");var s=document.createElement("span");s.className="ai-b";s.textContent=T.pick;b.insertBefore(s,b.firstChild);}});}
function go(){var ph=$("ph"),im=$("pimg");if(!ph||!im||!window.PALMAI)return;css();
 new MutationObserver(mark).observe($("opts"),{childList:true});
 ph.addEventListener("change",function(){AI=null;if(!ph.files||!ph.files[0])return;msg(T.busy);
  var run=function(){var src=new Image();src.onload=function(){window.PALMAI.run(src).then(function(R){if(!R.ok){msg(T.no,true);return;}AI=R.ans;im.src=R.canvas.toDataURL("image/jpeg",0.9);msg(T.ok,false,true);mark();}).catch(function(){msg(T.err,true);});};src.src=im.src;};
  if(im.complete&&im.src)setTimeout(run,50);else im.addEventListener("load",function f(){im.removeEventListener("load",f);run();});});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
