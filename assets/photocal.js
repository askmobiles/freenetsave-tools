(function(){
var g=function(i){return document.getElementById(i)};
var C=window.PCAL||{};
function T(k,d,a){var s=(C.T&&C.T[k])||d;if(a)a.forEach(function(v,i){s=s.split("{"+i+"}").join(v);});return s;}
var MN=C.MN||["January","February","March","April","May","June","July","August","September","October","November","December"];
var DS=C.DS||["SUN","MON","TUE","WED","THU","FRI","SAT"],DL=C.DL||["S","M","T","W","T","F","S"];
function SHM(i){return C.MS?C.MS[i]:MN[i].slice(0,3);}
var UMN=["January","February","March","April","May","June","July","August","September","October","November","December"];
var ACC=["#b8892b","#1f3a68","#c0392b","#2e7d4f","#0f7c86","#6b3fa0"];
var BGS=["#ffffff","#fbf6ec","#eaf3fb","#e9f6ef","#fbecef","#f1ecfa"];
var TF='"Noto Sans Tamil","Tamil Sangam MN","Tamil MN",Latha,"Noto Sans Devanagari","Kohinoor Devanagari","Devanagari Sangam MN",Mangal,"Noto Sans Gurmukhi","Gurmukhi MN",Raavi,"Noto Naskh Arabic","Geeza Pro",Tahoma,"Noto Sans Ethiopic","Kefa","Nyala","Nirmala UI","Noto Sans Telugu","Telugu Sangam MN",Gautami,"Noto Sans Bengali","Kohinoor Bangla","Bangla Sangam MN",Vrinda,"Noto Sans Malayalam","Malayalam Sangam MN",Kartika,"Noto Sans Gujarati","Gujarati Sangam MN",Shruti,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","PingFang SC","PingFang TC","Microsoft YaHei","Microsoft JhengHei","Noto Sans SC",';var FONTS={c:'"Helvetica Neue",Helvetica,Arial,'+TF+'sans-serif',s:'Georgia,"Times New Roman",'+TF+'serif',b:'"Arial Black","Segoe UI Black","Helvetica Neue",Arial,'+TF+'sans-serif'};
var now=new Date();
var S={n:12,m:now.getMonth()+1>11?0:now.getMonth()+1,y:now.getMonth()===11?now.getFullYear()+1:now.getFullYear(),title:"",pz:"L",ly:"w",pe:"b",wk:0,fn:"c",pt:"",acc:0,bg:0,hc:true,hs:true,mi:true,bgk:0.35,q:"p",bl:false,cov:false,ct:"",bn:"",bp:"",bw:"",bq:true};
if(C.S)for(var ck in C.S)S[ck]=C.S[ck];
var P={},DEF=null,BG=null,COV=null,LOGO=null,EV=[],cur=0,PV="m";
function getP(k){return k==="*"?DEF:k==="cov"?COV:P[k];}
function desc(){return PV==="c"?{t:"c"}:S.n===0?{t:"y"}:{t:"m",i:cur};}
function plist(){if(S.n===0)return [{t:"y"}];var a=[];if(S.cov)a.push({t:"c"});for(var i=0;i<S.n;i++)a.push({t:"m",i:i});return a;}
function biz(){return !!(S.bn||S.bp||S.bw||LOGO);}
/* ---------- dates ---------- */
function monthAt(i){var m=S.m+i,y=S.y+Math.floor(m/12);return {y:y,m:((m%12)+12)%12};}
function key(o){return o.y+"-"+o.m;}
function nthDow(y,m,dow,n){var d=new Date(y,m,1),f=(dow-d.getDay()+7)%7;return 1+f+(n-1)*7;}
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),gg=Math.floor((b-f+1)/3),h=(19*a+b-d-gg+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,mm=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*mm+114)/31),da=((h+l-7*mm+114)%31)+1;return new Date(y,mo-1,da);}
function hol(y,m){if(C.hol)return C.hol(y,m,S);var r={},st=1;function A(d,t){(r[d]=r[d]||[]).push([C.HN&&C.HN[t]||t,st]);}
  if(S.hc){
    if(m===0)A(1,"New Year's Day");
    if(m===1)A(nthDow(y,1,1,3),"Family Day");
    var e=easter(y),gf=new Date(e);gf.setDate(e.getDate()-2);
    if(gf.getMonth()===m)A(gf.getDate(),"Good Friday");
    if(e.getMonth()===m)A(e.getDate(),"Easter Sunday");
    if(m===4){var vd=24;while(new Date(y,4,vd).getDay()!==1)vd--;A(vd,"Victoria Day");}
    if(m===6)A(1,"Canada Day");
    if(m===7)A(nthDow(y,7,1,1),"Civic Holiday");
    if(m===8){A(nthDow(y,8,1,1),"Labour Day");A(30,"Truth & Reconciliation");}
    if(m===9)A(nthDow(y,9,1,2),"Thanksgiving");
    if(m===10)A(11,"Remembrance Day");
    if(m===11){A(25,"Christmas");A(26,"Boxing Day");}
  }
  st=0;if(S.hs){
    if(m===1){A(2,"Groundhog Day");A(14,"Valentine's Day");}
    if(m===2)A(17,"St. Patrick's Day");
    if(m===3)A(22,"Earth Day");
    if(m===4)A(nthDow(y,4,0,2),"Mother's Day");
    if(m===5)A(nthDow(y,5,0,3),"Father's Day");
    if(m===9)A(31,"Halloween");
    if(m===11)A(31,"New Year's Eve");
  }
  return r;}
function evs(y,m,d){return EV.filter(function(e){return e.m===m&&e.d===d&&(e.y==null||e.y===y);});}
/* ---------- drawing ---------- */
function rnd(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function cover(c,img,x,y,w,h,z,ox,oy){var iw=img.width,ih=img.height,s=Math.max(w/iw,h/ih)*(z||1),dw=iw*s,dh=ih*s;var dx=x+(w-dw)/2+(ox||0)*(dw-w)/2,dy=y+(h-dh)/2+(oy||0)*(dh-h)/2;c.drawImage(img,dx,dy,dw,dh);return {dw:dw,dh:dh};}
function heart(c,x,y,s){c.beginPath();c.moveTo(x,y+s*.3);c.bezierCurveTo(x,y,x-s*.5,y,x-s*.5,y+s*.3);c.bezierCurveTo(x-s*.5,y+s*.6,x,y+s*.8,x,y+s);c.bezierCurveTo(x,y+s*.8,x+s*.5,y+s*.6,x+s*.5,y+s*.3);c.bezierCurveTo(x+s*.5,y,x,y,x,y+s*.3);c.fill();}
function star(c,x,y,r){c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}
function pattern(c,W,H,seed){var t=S.pt;if(!t)return;var acc=ACC[S.acc];c.save();c.fillStyle=acc;c.strokeStyle=acc;c.globalAlpha=.13;var u=W/40,R=rnd(seed),i,j;
  if(t==="dots"){for(j=u/2;j<H;j+=u*1.6)for(i=(Math.round(j/u)%2?u:u/2);i<W;i+=u*1.6){c.beginPath();c.arc(i,j,u*.18,0,7);c.fill();}}
  else if(t==="stripes"){c.lineWidth=u*.35;for(i=-H;i<W;i+=u*1.5){c.beginPath();c.moveTo(i,0);c.lineTo(i+H,H);c.stroke();}}
  else if(t==="confetti"){var cols=ACC;for(i=0;i<W*H/(u*u)*0.9;i++){c.fillStyle=cols[Math.floor(R()*6)];c.save();c.translate(R()*W,R()*H);c.rotate(R()*3.14);c.fillRect(-u*.25,-u*.08,u*.5,u*.16);c.restore();}}
  else if(t==="stars"){for(i=0;i<W*H/(u*u)*0.35;i++)star(c,R()*W,R()*H,u*(.2+R()*.25));}
  else if(t==="hearts"){for(i=0;i<W*H/(u*u)*0.3;i++)heart(c,R()*W,R()*H,u*(.4+R()*.35));}
  c.restore();}
function spaced(c,txt,x,y,sp){for(var i=0;i<txt.length;i++){c.fillText(txt[i],x,y);x+=c.measureText(txt[i]).width+sp;}return x;}
function wrap(c,t,w,max){var words=String(t).split(/\s+/),lines=[],l="";for(var i=0;i<words.length;i++){var tt=l?l+" "+words[i]:words[i];if(c.measureText(tt).width<=w||!l)l=tt;else{lines.push(l);l=words[i];}}if(l)lines.push(l);if(lines.length>max){lines=lines.slice(0,max);lines[max-1]=lines[max-1].replace(/.?$/,"…");}
  return lines.map(function(s){while(c.measureText(s).width>w&&s.length>2)s=s.slice(0,-2)+"…";return s;});}
function mini(c,y,m,x0,y0,w,h,F){var fs=Math.min(h/9,w/8.5);c.save();c.fillStyle="#333";c.textBaseline="top";c.font="700 "+fs*1.05+"px "+F;c.textAlign="center";c.fillText(MN[m].toUpperCase()+" "+y,x0+w/2,y0);
  var cw=w/7,rh=(h-fs*1.6)/7,st=(new Date(y,m,1).getDay()-S.wk+7)%7,dd=new Date(y,m+1,0).getDate();c.font="600 "+fs*.85+"px "+F;
  for(var i=0;i<7;i++)c.fillText(DL[(i+S.wk)%7],x0+cw*i+cw/2,y0+fs*1.6);
  c.font="400 "+fs*.85+"px "+F;for(var d=1;d<=dd;d++){var k=st+d-1;c.fillText(d,x0+cw*(k%7)+cw/2,y0+fs*1.6+rh*(1+Math.floor(k/7)));}c.restore();}
function render(c,W,H,i,prev){c.direction="ltr";var o=monthAt(i),y=o.y,m=o.m,F=FONTS[S.fn],acc=ACC[S.acc],mg=W*.04,desk=S.ly==="d",edge=S.pe==="e",L={cells:[]},FB=biz()?H*.065:0,HH=H-FB;
  c.save();c.fillStyle=BGS[S.bg];c.fillRect(0,0,W,H);
  if(BG){c.save();c.globalAlpha=S.bgk;cover(c,BG.img,0,0,W,H,1,0,0);c.restore();}
  pattern(c,W,H,y*12+m+1);
  var ph;
  if(!desk)ph=edge?{x:0,y:0,w:W,h:HH*.47}:{x:mg,y:mg,w:W-2*mg,h:HH*.44};
  else ph=edge?{x:0,y:0,w:W*.46,h:HH}:{x:mg,y:mg,w:W*.44,h:HH-2*mg};
  var pp=P[key(o)]||DEF;L.photo=ph;L.pk=P[key(o)]?key(o):(DEF?"*":null);
  c.save();c.beginPath();c.rect(ph.x,ph.y,ph.w,ph.h);c.clip();
  if(pp){var r=cover(c,pp.img,ph.x,ph.y,ph.w,ph.h,pp.z,pp.x,pp.y);L.dw=r.dw;L.dh=r.dh;}
  else{var gr=c.createLinearGradient(ph.x,ph.y,ph.x+ph.w,ph.y+ph.h);gr.addColorStop(0,acc);gr.addColorStop(1,"#ffffff");c.globalAlpha=.35;c.fillStyle=gr;c.fillRect(ph.x,ph.y,ph.w,ph.h);c.globalAlpha=1;
    if(prev){c.fillStyle="#334155";c.textAlign="center";c.textBaseline="middle";var at=C.addTxt?C.addTxt(m):T("addPh","📷 Press “Add photo” for {0}",[MN[m]]),afs=W*.03;c.font="600 "+afs+"px "+F;while(c.measureText(at).width>ph.w*.9&&afs>W*.012){afs*=.92;c.font="600 "+afs+"px "+F;}c.fillText(at,ph.x+ph.w/2,ph.y+ph.h/2);}}
  c.restore();
  var ct=desk?{x:ph.x+ph.w+mg,y:mg,w:W-(ph.x+ph.w+mg)-mg,h:HH-2*mg}:{x:mg,y:ph.y+ph.h+mg*.6,w:W-2*mg,h:HH-(ph.y+ph.h+mg*.6)-mg};
  var st=(new Date(y,m,1).getDay()-S.wk+7)%7,days=new Date(y,m+1,0).getDate(),rows=Math.ceil((st+days)/7),empE=rows*7-st-days;
  var miniIn=S.mi&&(empE>=2||st>=2),foot=S.mi&&!miniIn?ct.h*.15:0;
  /* title */
  var sub=C.sub?C.sub(y,m,S):"",tH=ct.h*(desk?.12:.14)*(sub?1.25:1),fs=Math.min(tH*(sub?.5:.62),ct.w*.075);
  c.fillStyle="#1d1d1f";c.textBaseline="alphabetic";c.textAlign="left";c.font=(S.fn==="b"?"900 ":"700 ")+fs+"px "+F;
  var tx;if(C.noSpace){c.fillText(MN[m],ct.x,ct.y+tH*(sub?.62:.78));tx=ct.x+c.measureText(MN[m]).width;}else tx=spaced(c,MN[m].toUpperCase(),ct.x,ct.y+tH*(sub?.62:.78),fs*.12);
  c.font="600 "+fs*.62+"px "+F;spaced(c,String(y),tx+fs*.35,ct.y+tH*(sub?.62:.78),fs*.05);
  var bl=sub?.62:.78;if(sub){c.font="600 "+fs*.4+"px "+F;c.fillStyle=acc;c.fillText(sub,ct.x,ct.y+tH*.93);}
  /* the city the times are for (pages with a city list) */
  var plEl=document.getElementById("pl");if(plEl&&plEl.tagName==="SELECT"&&plEl.selectedIndex>=0){var pn="\uD83D\uDCCD "+plEl.options[plEl.selectedIndex].text,pf=fs*.36,sw=0;if(sub){c.font="600 "+fs*.4+"px "+F;sw=c.measureText(sub).width;}c.font="600 "+pf+"px "+F;var pw=c.measureText(pn).width,room=ct.w-sw-fs*.5;if(pw>room)pf=Math.max(fs*.2,pf*room/pw);c.font="600 "+pf+"px "+F;c.fillStyle="#4b5563";c.textAlign="right";c.fillText(pn,ct.x+ct.w,ct.y+tH*.93);c.textAlign="left";}
  if(!S.title){c.save();c.font="700 "+(fs*.3)+"px "+F;c.fillStyle="#6b7280";c.textAlign="right";c.textBaseline="alphabetic";c.fillText("freenetsave.com",ct.x+ct.w,ct.y+tH*(plEl?.93:.93)-fs*(plEl?.48:0));c.restore();}
  if(S.title){c.font="italic 500 "+fs*.42+"px "+F;c.textAlign="right";c.fillStyle=acc;c.fillText(S.title,ct.x+ct.w,ct.y+tH*bl);c.textAlign="left";}
  /* header */
  var hH=ct.h*.05,gx=ct.x,gy=ct.y+tH+hH,gw=ct.w,gh=ct.h-tH-hH-foot,cw=gw/7,rh=gh/rows;
  var hf=Math.min(hH*.45,cw*.2);c.font="700 "+hf+"px "+F;var mw=Math.max.apply(null,DS.map(function(x){return c.measureText(x).width;}));if(mw>cw*.9){hf*=cw*.9/mw;c.font="700 "+hf+"px "+F;}c.fillStyle="#444";c.textAlign="left";
  if(C.rtl){c.direction="rtl";c.textAlign="right";for(var k=0;k<7;k++)c.fillText(DS[(k+S.wk)%7],gx+cw*(k+1)-cw*.05,gy-hH*.3);c.direction="ltr";c.textAlign="left";}else for(var k=0;k<7;k++)c.fillText(DS[(k+S.wk)%7],gx+cw*k+cw*.05,gy-hH*.3);
  c.fillStyle=acc;c.fillRect(gx,gy-W*.002,gw,W*.003);
  if(BG||S.pt){c.fillStyle="rgba(255,255,255,.84)";c.fillRect(gx,gy,gw,gh);}
  c.strokeStyle="#c8c8c8";c.lineWidth=Math.max(1,W/900);
  for(var r1=1;r1<rows;r1++){c.beginPath();c.moveTo(gx,gy+rh*r1);c.lineTo(gx+gw,gy+rh*r1);c.stroke();}
  for(var c1=1;c1<7;c1++){c.beginPath();c.moveTo(gx+cw*c1,gy);c.lineTo(gx+cw*c1,gy+gh);c.stroke();}
  c.beginPath();c.moveTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();
  var H1=hol(y,m),sm=S.pz==="S5",nf=Math.min(rh*.21,cw*.24),ef=sm?Math.min(cw*.13,rh*.15):Math.min(cw*.1,rh*.12);
  for(var d=1;d<=days;d++){var q=st+d-1,cx=gx+cw*(q%7),cy=gy+rh*Math.floor(q/7),hl=H1[d]||[],el=evs(y,m,d);
    L.cells.push({x:cx,y:cy,w:cw,h:rh,d:d,y0:y,m:m});
    var X=C.cell?C.cell(y,m,d,S):null;
    c.fillStyle=hl.some(function(h){return h[1];})||(X&&X.big)?acc:"#1d1d1f";
    c.font=(S.fn==="b"?"800 ":"600 ")+nf+"px "+F;c.textAlign="left";c.textBaseline="top";c.fillText(d,cx+cw*.07,cy+rh*.07);
    if(X&&X.mark){var nw=c.measureText(String(d)).width;c.font="400 "+nf*.55+"px "+F;c.fillText(X.mark,cx+cw*.07+nw+nf*.15,cy+rh*.07+nf*.08);}
    if(X&&X.tr){c.font="600 "+ef*1.02+"px "+F;c.fillStyle="#6b7280";c.textAlign="right";var trl=wrap(c,X.tr,cw*.5,2);trl.forEach(function(s,ix){c.fillText(s,cx+cw*.94,cy+rh*.07+ix*ef*1.15);});c.textAlign="left";}
    var ef0=ef,lines,maxL;
    for(var fit=0;fit<6;fit++){lines=[];c.font="500 "+ef+"px "+F;
    if(X&&X.top)X.top.forEach(function(q){wrap(c,q[0],cw*.88,2).forEach(function(s){lines.push([s,q[1]==="acc"?acc:q[1],q[2]||600]);});});
    el.forEach(function(e){wrap(c,(e.i?e.i+" ":"")+e.t,cw*.88,2).forEach(function(s){lines.push([s,"#1d1d1f",600]);});});
    hl.forEach(function(t){wrap(c,t[0],cw*.88,2).forEach(function(s){lines.push([s,acc,500]);});});
    if(X&&X.bot&&!sm)X.bot.forEach(function(q){wrap(c,q[0],cw*.88,q[3]||1).forEach(function(s){lines.push([s,q[1]==="acc"?acc:q[1],q[2]||500]);});});
    maxL=Math.max(1,Math.floor((rh*(X&&X.tr?.6:.68))/(ef*1.2)));if(lines.length<=maxL||ef<=ef0*.7)break;ef=Math.max(ef0*.7,ef*.9);}
    if(lines.length>maxL)lines=lines.slice(0,maxL);
    if(C.rtl){c.direction="rtl";c.textAlign="right";}for(var li=0;li<lines.length;li++){c.fillStyle=lines[li][1];c.font=lines[li][2]+" "+ef+"px "+F;c.textBaseline="bottom";c.fillText(lines[li][0],C.rtl?cx+cw*.94:cx+cw*.06,cy+rh*.95-(lines.length-1-li)*ef*1.2);}if(C.rtl){c.direction="ltr";c.textAlign="left";}ef=ef0;
  }
  if(S.mi){var pv=new Date(y,m-1,1),nx=new Date(y,m+1,1),A1=[pv.getFullYear(),pv.getMonth()],B1=[nx.getFullYear(),nx.getMonth()];
    if(miniIn){var slots=[];if(empE>=2){var s0=st+days;slots=[s0+empE-2,s0+empE-1];}else slots=[0,1];
      [A1,B1].forEach(function(a,ix){var q=slots[ix];mini(c,a[0],a[1],gx+cw*(q%7)+cw*.08,gy+rh*Math.floor(q/7)+rh*.1,cw*.84,rh*.82,F);});}
    else{var fw=Math.min(ct.w*.3,foot*1.6);mini(c,A1[0],A1[1],ct.x+ct.w-fw*2.15,gy+gh+foot*.12,fw,foot*.85,F);mini(c,B1[0],B1[1],ct.x+ct.w-fw,gy+gh+foot*.12,fw,foot*.85,F);}}
  if(S.title){c.save();c.direction="ltr";c.font="600 "+(W*.0115)+"px "+F;c.fillStyle="#6b7280";c.textAlign="right";c.textBaseline="alphabetic";c.globalAlpha=.85;c.fillText("freenetsave.com",W-W*.04,(H-FB)-W*.012);c.restore();}drawBiz(c,W,H,FB,F);c.restore();return L;}
/* ---------- business footer, cover, year page ---------- */
var QR=null,QRT="",QRL=null;
function loadQR(){if(QRL)return QRL;QRL=new Promise(function(ok,no){var s=document.createElement("script");s.src="../assets/lib/qrcode.js";s.onload=function(){ok(window.qrcode)};s.onerror=no;document.head.appendChild(s);});return QRL;}
function qrText(){var w=S.bw.trim();if(w)return /^https?:/i.test(w)?w:"https://"+w;var p=S.bp.replace(/[^0-9+]/g,"");return p?"tel:"+p:"";}
function needQR(){var t=S.bq?qrText():"";if(t===QRT)return;QRT=t;QR=null;if(!t)return;loadQR().then(function(q){if(QRT!==t)return;var x=q(0,"M");x.addData(unescape(encodeURIComponent(t)),"Byte");x.make();QR=x;later();}).catch(function(){});}
function drawBiz(c,W,H,FB,F){if(!FB)return;var y0=H-FB,mg=W*.04,acc=ACC[S.acc],x=mg,h=FB*.62,cy=y0+FB*.5;c.save();
  c.fillStyle="rgba(255,255,255,.92)";c.fillRect(0,y0,W,FB);c.fillStyle=acc;c.fillRect(mg,y0,W-2*mg,Math.max(1,W*.002));
  if(LOGO){var iw=LOGO.img.width,ih=LOGO.img.height,s=Math.min(h*1.9/iw,h/ih);c.drawImage(LOGO.img,x,cy-ih*s/2,iw*s,ih*s);x+=iw*s+mg*.5;}
  var qs=0;if(QR&&S.bq){qs=FB*.8;var n=QR.getModuleCount(),cs=qs/(n+2),qx=W-mg-qs,qy=cy-qs/2;c.fillStyle="#fff";c.fillRect(qx,qy,qs,qs);c.fillStyle="#000";for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(QR.isDark(r,k))c.fillRect(qx+cs*(k+1),qy+cs*(r+1),Math.ceil(cs),Math.ceil(cs));}
  var maxW=W-mg-x-(qs?qs+mg*.5:0),l2=[S.bp,S.bw].filter(Boolean).join("   ·   ");c.textAlign="left";c.textBaseline="middle";c.fillStyle="#1d1d1f";
  var f1=FB*.3;c.font="700 "+f1+"px "+F;while(c.measureText(S.bn).width>maxW&&f1>FB*.15){f1*=.92;c.font="700 "+f1+"px "+F;}
  if(S.bn&&l2){c.fillText(S.bn,x,cy-FB*.17);c.font="500 "+FB*.22+"px "+F;c.fillStyle="#374151";c.fillText(l2,x,cy+FB*.2,maxW);}else{c.fillText(S.bn||l2,x,cy,maxW);}
  c.restore();}
function base(c,W,H,seed){c.fillStyle=BGS[S.bg];c.fillRect(0,0,W,H);if(BG){c.save();c.globalAlpha=S.bgk;cover(c,BG.img,0,0,W,H,1,0,0);c.restore();}pattern(c,W,H,seed);}
function photoIn(c,ph,F,prev,L,txt){var k0=key(monthAt(0)),pp=COV||DEF||P[k0];L.photo=ph;L.pk=COV?"cov":(DEF?"*":(P[k0]?k0:null));c.save();c.beginPath();c.rect(ph.x,ph.y,ph.w,ph.h);c.clip();
  if(pp){var r=cover(c,pp.img,ph.x,ph.y,ph.w,ph.h,pp.z,pp.x,pp.y);L.dw=r.dw;L.dh=r.dh;}else{var acc=ACC[S.acc],gr=c.createLinearGradient(ph.x,ph.y,ph.x+ph.w,ph.y+ph.h);gr.addColorStop(0,acc);gr.addColorStop(1,"#ffffff");c.globalAlpha=.35;c.fillStyle=gr;c.fillRect(ph.x,ph.y,ph.w,ph.h);c.globalAlpha=1;
    if(prev){c.fillStyle="#334155";c.textAlign="center";c.textBaseline="middle";var afs=ph.w*.035;c.font="600 "+afs+"px "+F;while(c.measureText(txt).width>ph.w*.9&&afs>ph.w*.012){afs*=.92;c.font="600 "+afs+"px "+F;}c.fillText(txt,ph.x+ph.w/2,ph.y+ph.h/2);}}c.restore();}
function yrTxt(){var a=monthAt(0),b=monthAt(S.n===0?11:Math.max(0,S.n-1));return a.y===b.y?String(a.y):a.y+" – "+b.y;}
function renderCover(c,W,H,prev){c.direction="ltr";var F=FONTS[S.fn],acc=ACC[S.acc],mg=W*.04,desk=S.ly==="d",edge=S.pe==="e",L={cells:[]},FB=biz()?H*.065:0,HH=H-FB;c.save();base(c,W,H,7);
  var ph,tx;if(!desk){ph=edge?{x:0,y:0,w:W,h:HH*.72}:{x:mg,y:mg,w:W-2*mg,h:HH*.68};tx={x:mg,y:ph.y+ph.h,w:W-2*mg,h:HH-ph.y-ph.h};}
  else{ph=edge?{x:0,y:0,w:W*.62,h:HH}:{x:mg,y:mg,w:W*.6,h:HH-2*mg};tx={x:ph.x+ph.w+mg,y:0,w:W-ph.x-ph.w-2*mg,h:HH};}
  photoIn(c,ph,F,prev,L,C.T&&C.T.covPh||"📷 Press “Add photo” for the cover");
  var t=S.ct||S.title,yt=yrTxt(),fy=Math.min(tx.h*.34,tx.w*(yt.length>4?.13:.24));c.textAlign="center";c.textBaseline="alphabetic";var cx=tx.x+tx.w/2,yb=tx.y+tx.h*.5+fy*.35;
  c.fillStyle="#1d1d1f";c.font=(S.fn==="b"?"900 ":"700 ")+fy+"px "+F;c.fillText(yt,cx,yb);
  var cw=C.coverWord||"CALENDAR";c.fillStyle=acc;c.font="700 "+fy*.2+"px "+F;var ws=c.measureText(cw).width;if(C.noSpace)c.fillText(cw,cx,yb-fy*1.02);else{c.textAlign="left";spaced(c,cw,cx-(ws+fy*.04*(cw.length-1))/2,yb-fy*1.02,fy*.04);c.textAlign="center";}
  c.fillRect(cx-tx.w*.12,yb+fy*.22,tx.w*.24,Math.max(2,W*.003));
  if(t){var ft=fy*.3;c.font="italic 600 "+ft+"px "+F;while(c.measureText(t).width>tx.w*.92&&ft>fy*.12){ft*=.92;c.font="italic 600 "+ft+"px "+F;}c.fillStyle="#374151";c.fillText(t,cx,yb+fy*.22+ft*1.5);}
  c.save();c.direction="ltr";c.font="600 "+(W*.0115)+"px "+F;c.fillStyle="#6b7280";c.textAlign="right";c.textBaseline="alphabetic";c.globalAlpha=.85;c.fillText("freenetsave.com",W-W*.04,(H-FB)-W*.012);c.restore();drawBiz(c,W,H,FB,F);c.restore();return L;}
function renderYear(c,W,H,prev){c.direction="ltr";var F=FONTS[S.fn],acc=ACC[S.acc],mg=W*.04,desk=S.ly==="d",edge=S.pe==="e",L={cells:[]},FB=biz()?H*.065:0,HH=H-FB;c.save();base(c,W,H,3);
  var ph=edge?{x:0,y:0,w:W,h:HH*(desk?.34:.3)}:{x:mg,y:mg,w:W-2*mg,h:HH*(desk?.3:.27)};photoIn(c,ph,F,prev,L,C.T&&C.T.yrPh||"📷 Press “Add photo” for the year page");
  var ty=ph.y+ph.h+mg*.4,th=HH*.075,fs=Math.min(th*.7,W*.06);c.fillStyle="#1d1d1f";c.textBaseline="alphabetic";c.textAlign="left";c.font=(S.fn==="b"?"900 ":"700 ")+fs+"px "+F;c.fillText(yrTxt(),mg,ty+th*.78);
  if(S.title){c.font="italic 500 "+fs*.45+"px "+F;c.textAlign="right";c.fillStyle=acc;c.fillText(S.title,W-mg,ty+th*.78);}
  c.fillStyle=acc;c.fillRect(mg,ty+th,W-2*mg,Math.max(2,W*.003));
  var cols=desk?4:3,rows=12/cols,gx=mg,gy=ty+th+mg*.5,gw=W-2*mg,gh=HH-gy-mg*.6,bw=gw/cols,bh=gh/rows;
  for(var q=0;q<12;q++){var o=monthAt(q),x0=gx+bw*(q%cols)+bw*.06,y0=gy+bh*Math.floor(q/cols),w=bw*.88,h=bh*.94;yMini(c,o.y,o.m,x0,y0,w,h,F,acc);}
  c.save();c.direction="ltr";c.font="600 "+(W*.0115)+"px "+F;c.fillStyle="#6b7280";c.textAlign="right";c.textBaseline="alphabetic";c.globalAlpha=.85;c.fillText("freenetsave.com",W-W*.04,(H-FB)-W*.012);c.restore();drawBiz(c,W,H,FB,F);c.restore();return L;}
function yMini(c,y,m,x0,y0,w,h,F,acc){var fs=Math.min(h/9.2,w/9);c.save();c.textBaseline="top";c.textAlign="left";c.fillStyle=acc;c.font="700 "+fs*1.15+"px "+F;c.fillText(MN[m]+(monthAt(0).y!==monthAt(11).y?" "+y:""),x0,y0);
  var cw=w/7,rh=(h-fs*2)/7,st=(new Date(y,m,1).getDay()-S.wk+7)%7,dd=new Date(y,m+1,0).getDate(),H1=hol(y,m);c.textAlign="center";c.fillStyle="#555";c.font="700 "+fs*.78+"px "+F;
  for(var i=0;i<7;i++)c.fillText(DL[(i+S.wk)%7],x0+cw*i+cw/2,y0+fs*1.75);
  for(var d=1;d<=dd;d++){var k=st+d-1,cx=x0+cw*(k%7)+cw/2,cy=y0+fs*1.75+rh*(1+Math.floor(k/7)),hl=(H1[d]||[]).some(function(z){return z[1];}),X=C.cell?C.cell(y,m,d,S):null,ev=evs(y,m,d).length;
    if(ev){c.fillStyle=acc;c.globalAlpha=.18;c.beginPath();c.arc(cx,cy+fs*.42,fs*.62,0,7);c.fill();c.globalAlpha=1;}
    c.fillStyle=hl||(X&&X.big)?acc:"#1d1d1f";c.font=(hl||(X&&X.big)||ev?"800 ":"500 ")+fs*.85+"px "+F;c.fillText(d,cx,cy);}
  c.restore();}
function renderPage(c,W,H,dsc,prev){return dsc.t==="c"?renderCover(c,W,H,prev):dsc.t==="y"?renderYear(c,W,H,prev):render(c,W,H,dsc.i,prev);}

/* ---------- preview ---------- */
var pv=g("pv"),ctx=pv.getContext("2d"),LAY=null,raf=0;
var PZ={L:[8.5,11,0,"Letter","letter"],A:[210,297,1,"A4","A4"],T:[11,17,0,"Tabloid","11in 17in"],A3:[297,420,1,"A3","A3"],S5:[5,7,0,"5 × 7 in","5in 7in"]};function pzI(){return PZ[S.pz]||PZ.L;}function dims(){var z=pzI(),a=[z[0],z[1]];return S.ly==="d"?[a[1],a[0]]:a;}
function draw(){raf=0;var d=dims(),w=pv.clientWidth||600,dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(w*dpr),H=Math.round(W*d[1]/d[0]);if(pv.width!==W||pv.height!==H){pv.width=W;pv.height=H;}
  needQR();var ds=desc();LAY=renderPage(ctx,W,H,ds,true);var o=monthAt(cur),lab=ds.t==="c"?(C.T&&C.T.cover||"Cover"):ds.t==="y"?(C.T&&C.T.year||"Year page")+" "+yrTxt():MN[o.m]+" "+o.y;g("pvt").textContent=lab;resTxt();g("pmn").textContent=lab;
  var mine=curOwn(),cp=mine||(ds.t==="m"?DEF:COV||DEF);g("rmp").hidden=!mine;g("zr").hidden=!cp;if(cp)g("zm").value=cp.z;if(g("pvnav"))g("pvnav").hidden=plist().length<2;}
function curOwn(){var ds=desc();return ds.t==="m"?P[key(monthAt(cur))]:COV;}
function setOwn(p){var ds=desc();if(ds.t==="m"){if(p)P[key(monthAt(cur))]=p;else delete P[key(monthAt(cur))];}else COV=p;}
function later(){if(!raf)raf=requestAnimationFrame(draw);}
function tiles(){var b=g("months");if(S.n!==12){b.hidden=true;return;}b.hidden=false;var h="";
  for(var i=0;i<12;i++){var o=monthAt(i),p=P[key(o)];h+='<button type="button" data-i="'+i+'" class="'+(i===cur&&PV==="m"?"on":"")+'" style="'+(p?"background-image:url("+p.th+")":DEF?"background-image:url("+DEF.th+");filter:saturate(.5)":"")+'">'+(p?"<i>✓</i>":"")+"<span>"+SHM(o.m)+" "+String(o.y).slice(2)+"</span></button>";}
  b.innerHTML=h;}
function all(){tiles();draw();}
C._redraw=function(){later();};
/* ---------- images ---------- */
var HEIC=null;function loadHeic(){if(HEIC)return HEIC;HEIC=new Promise(function(ok,no){var s=document.createElement("script");s.src="../assets/lib/heic-to.js?v=1";s.onload=function(){ok(window.HeicTo)};s.onerror=no;document.head.appendChild(s);});return HEIC;}
function isHeic(f){return /\.(heic|heif)$/i.test(f.name||"")||/hei[cf]/i.test(f.type||"");}
function imgFrom(blob){return new Promise(function(ok,no){var u=URL.createObjectURL(blob),im=new Image();im.onload=function(){ok(im);URL.revokeObjectURL(u);};im.onerror=function(){URL.revokeObjectURL(u);no();};im.src=u;});}
function shrink(im,max){var s=Math.min(1,max/Math.max(im.naturalWidth||im.width,im.naturalHeight||im.height)),cv=document.createElement("canvas");cv.width=Math.round((im.naturalWidth||im.width)*s);cv.height=Math.round((im.naturalHeight||im.height)*s);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);return cv;}
function thumb(cv){var t=shrink(cv,240);return t.toDataURL("image/jpeg",.7);}
function readFile(f,st){g(st).hidden=false;g(st).textContent=T("opening","Opening picture…");
  return imgFrom(f).catch(function(){if(!isHeic(f))throw 0;g(st).textContent=T("openingI","Opening iPhone photo…");return loadHeic().then(function(H){return (H.heicTo||H)({blob:f,type:"image/jpeg",quality:.92});}).then(imgFrom);})
  .then(function(im){g(st).hidden=true;var cv=shrink(im,3000);return {img:cv,th:thumb(cv),z:1,x:0,y:0};})
  .catch(function(){g(st).textContent=T("badPic","Sorry, this picture can't be opened. Try a JPG or PNG photo.");return null;});}
g("addp").onclick=function(){g("fp").click();};g("allp").onclick=function(){g("fa").click();};
g("fp").onchange=function(){var f=this.files[0];this.value="";if(!f)return;readFile(f,"pst").then(function(p){if(p){setOwn(p);all();}});};
if(g("addm"))g("addm").onclick=function(){g("fm").click();};
if(g("fm"))g("fm").onchange=function(){var fs=[].slice.call(this.files,0,12);this.value="";if(!fs.length)return;PV="m";var st0=fs.length>=12?0:cur,i=0;(function nx(){if(i>=fs.length){g("pst").hidden=false;g("pst").textContent=T("added","✅ {0} photos added. Drag each one to fit.",[fs.length]);all();return;}g("pst").hidden=false;g("pst").textContent=T("openN","Opening photo {0} of {1}…",[i+1,fs.length]);readFile(fs[i],"pst").then(function(p){var mi=(st0+i)%12;if(p)P[key(monthAt(mi))]=p;i++;tiles();nx();});})();};
g("fa").onchange=function(){var f=this.files[0];this.value="";if(!f)return;readFile(f,"pst").then(function(p){if(p){DEF=p;all();}});};
g("rmp").onclick=function(){setOwn(null);all();};
g("zm").oninput=function(){var ds=desc(),p=curOwn()||(ds.t==="m"?DEF:COV||DEF);if(p){p.z=+this.value;later();}};
g("bga").onclick=function(){g("fb").click();};
g("fb").onchange=function(){var f=this.files[0];this.value="";if(!f)return;readFile(f,"pst").then(function(p){if(p){BG=p;g("bgr").hidden=false;g("bgs").hidden=false;draw();}});};
g("bgr").onclick=function(){BG=null;g("bgr").hidden=true;g("bgs").hidden=true;draw();};
g("bgk").oninput=function(){S.bgk=+this.value;later();};
/* ---------- drag + tap ---------- */
var dr=null;
function pt(e){var r=pv.getBoundingClientRect(),s=pv.width/r.width;return [(e.clientX-r.left)*s,(e.clientY-r.top)*s,s];}
function inR(p,r){return p[0]>=r.x&&p[0]<=r.x+r.w&&p[1]>=r.y&&p[1]<=r.y+r.h;}
pv.addEventListener("pointerdown",function(e){var p=pt(e);dr={p:p,moved:false,photo:LAY&&inR(p,LAY.photo)&&LAY.pk};if(dr.photo)pv.setPointerCapture(e.pointerId);});
pv.addEventListener("pointermove",function(e){if(!dr)return;var p=pt(e),dx=p[0]-dr.p[0],dy=p[1]-dr.p[1];if(Math.abs(dx)+Math.abs(dy)>4)dr.moved=true;
  if(dr.photo&&dr.moved){var ph=getP(dr.photo);if(!ph)return;var L=LAY;if(L.dw>L.photo.w)ph.x=Math.max(-1,Math.min(1,ph.x+dx*2/(L.dw-L.photo.w)));if(L.dh>L.photo.h)ph.y=Math.max(-1,Math.min(1,ph.y+dy*2/(L.dh-L.photo.h)));dr.p=p;later();e.preventDefault();}});
pv.addEventListener("pointerup",function(e){if(!dr)return;var p=pt(e),was=dr;dr=null;if(was.moved)return;
  var cell=LAY&&LAY.cells.filter(function(c){return inR(p,c);})[0];if(cell){var mm=("0"+(cell.m+1)).slice(-2),dd=("0"+cell.d).slice(-2);g("ed").value=cell.y0+"-"+mm+"-"+dd;g("evc").scrollIntoView({behavior:"smooth",block:"start"});setTimeout(function(){g("et").focus();},350);}});
pv.addEventListener("wheel",function(e){if(!LAY||!LAY.pk||!inR(pt(e),LAY.photo))return;e.preventDefault();var ph=getP(LAY.pk);ph.z=Math.max(1,Math.min(3,ph.z-e.deltaY*.0015));later();},{passive:false});
/* ---------- events ---------- */
var ESC=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};
function evList(){var l=EV.slice().sort(function(a,b){return (a.m-b.m)||(a.d-b.d);});g("evl").innerHTML=l.map(function(e){return '<li><b>'+SHM(e.m)+" "+e.d+(e.y?" "+e.y:"")+"</b><span>"+(e.i?e.i+" ":"")+ESC(e.t)+(e.y==null?" <small>"+T("every","(every year)")+"</small>":"")+'</span><button type="button" data-k="'+EV.indexOf(e)+'">'+T("remove","Remove")+'</button></li>';}).join("");}
g("ei").onchange=function(){g("er").checked=/🎂|💍/.test(this.value);};
g("ea").onclick=function(){var v=g("ed").value.split("-").map(Number),t=g("et").value.trim();if(v.length!==3||!v[0]){g("ed").focus();return;}if(!t){g("et").focus();return;}
  EV.push({m:v[1]-1,d:v[2],y:g("er").checked?null:v[0],t:t,i:g("ei").value});g("et").value="";evList();draw();};
g("evl").onclick=function(e){var k=e.target.getAttribute("data-k");if(k!=null){EV.splice(+k,1);evList();draw();}};
/* ---------- settings ---------- */
function sw(id,list,prop){var b=g(id);b.innerHTML=list.map(function(c,i){return '<button type="button" data-i="'+i+'" style="background:'+c+'" aria-label="Colour '+(i+1)+'"'+(S[prop]===i?' class="on"':"")+"></button>";}).join("");
  b.onclick=function(e){var i=e.target.getAttribute("data-i");if(i==null)return;S[prop]=+i;sw(id,list,prop);draw();};}
function fillUI(){g("sm").innerHTML=MN.map(function(m,i){return '<option value="'+i+'">'+m+"</option>";}).join("");g("sm").value=S.m;g("sy").value=S.y;g("ttl").value=S.title;
  ["pz","ly","pe","wk","fn","pt","q"].forEach(function(k){g(k).value=S[k];});["hc","hs","mi","bl"].forEach(function(k){g(k).checked=S[k];});g("bgk").value=S.bgk;
  [].forEach.call(g("mode").children,function(b){b.classList.toggle("on",+b.dataset.v===S.n);});g("sml").textContent=S.n===1?(C.T&&C.T.month||"Month"):(C.T&&C.T.start||"Start month");
  sw("acs",ACC,"acc");sw("bgc",BGS,"bg");styUI();CB.forEach(function(b){var e=g(b[0]);if(!e)return;if(b[1]==="chk")e.checked=!!S[b[0]];else e.value=S[b[0]];});if(g("ctw"))g("ctw").hidden=!S.cov||S.n===0;if(g("covw"))g("covw").hidden=S.n===0;if(g("lgr"))g("lgr").hidden=!LOGO;if(g("addm"))g("addm").hidden=S.n!==12;if(C.bind)C.bind.forEach(function(b){var e=g(b[0]);if(!e)return;if(b[1]==="chk")e.checked=!!S[b[0]];else e.value=S[b[0]];});if(C.onUI)C.onUI(S);g("pvw").classList.toggle("desk",S.ly==="d");}
g("mode").onclick=function(e){var v=e.target.dataset&&e.target.dataset.v;if(!v)return;S.n=+v;cur=0;PV=S.n===0?"y":"m";fillUI();all();};
g("sm").onchange=function(){S.m=+this.value;cur=0;all();};
g("sy").oninput=function(){var v=parseInt(this.value,10);if(v>=1900&&v<=2200){S.y=v;cur=0;all();}};
g("ttl").oninput=function(){S.title=this.value.trim();later();};
["pz","ly","pe","fn","pt","q"].forEach(function(k){g(k).onchange=function(){S[k]=this.value;g("pvw").classList.toggle("desk",S.ly==="d");draw();};});
g("wk").onchange=function(){S.wk=+this.value;draw();};
["hc","hs","mi","bl"].forEach(function(k){g(k).onchange=function(){S[k]=this.checked;draw();};});
var CB=[["cov","chk"],["ct","txt"],["bn","txt"],["bp","txt"],["bw","txt"],["bq","chk"]];
CB.forEach(function(b){var e=g(b[0]);if(!e)return;if(b[1]==="txt")e.oninput=function(){S[b[0]]=this.value.trim().slice(0,60);later();};else e.onchange=function(){S[b[0]]=this.checked;if(b[0]==="cov"){PV=S.cov&&S.n!==0?"c":(PV==="c"?"m":PV);}fillUI();all();};});
var PRE=[["Family",0,1,"","c","b"],["Kids",2,2,"confetti","b","b"],["Wedding",5,4,"hearts","s","b"],["Nature",3,3,"","s","e"],["Floral",4,5,"dots","s","b"],["Simple",1,0,"","c","b"]];
function styUI(){var b=g("sty");if(!b)return;b.innerHTML=PRE.map(function(p,i){var on=S.acc===p[1]&&S.bg===p[2]&&S.pt===p[3]&&S.fn===p[4];return '<button type="button" data-i="'+i+'"'+(on?' class="on"':"")+' style="background:'+BGS[p[2]]+'"><i style="background:'+ACC[p[1]]+'"></i><span>'+((C.T&&C.T.sty&&C.T.sty[i])||p[0])+"</span></button>";}).join("");}
if(g("sty"))g("sty").onclick=function(e){var b=e.target.closest("button");if(!b)return;var p=PRE[+b.dataset.i];S.acc=p[1];S.bg=p[2];S.pt=p[3];S.fn=p[4];S.pe=p[5];fillUI();draw();};
if(g("lga"))g("lga").onclick=function(){g("fl").click();};
if(g("fl"))g("fl").onchange=function(){var f=this.files[0];this.value="";if(!f)return;readFile(f,"bst").then(function(p){if(p){LOGO=p;fillUI();draw();}});};
if(g("lgr"))g("lgr").onclick=function(){LOGO=null;fillUI();draw();};
if(C.bind)C.bind.forEach(function(b){var e=g(b[0]);if(!e)return;e.onchange=function(){S[b[0]]=b[1]==="chk"?this.checked:b[1]==="num"?+this.value:this.value;if(C.onSet)C.onSet(S);fillUI();draw();};});
g("months").onclick=function(e){var b=e.target.closest("button");if(!b)return;cur=+b.dataset.i;PV="m";all();};
function nav(dl){var L=plist(),ds=desc(),ix=0;L.forEach(function(p,k){if(p.t===ds.t&&(p.t!=="m"||p.i===cur))ix=k;});var n=L[(ix+dl+L.length)%L.length];PV=n.t;if(n.t==="m")cur=n.i;all();}
g("pvp").onclick=function(){nav(-1);};g("pvn").onclick=function(){nav(1);};
window.addEventListener("resize",later);
/* ---------- output ---------- */
function dpi(){var b=S.pz==="T"||S.pz==="A3";return S.q==="s"?(b?130:170):(b?250:300);}
function inches(){var d=dims();return pzI()[2]?[d[0]/25.4,d[1]/25.4]:d;}
function outPx(){var i=inches(),r=dpi();return [Math.round(i[0]*r),Math.round(i[1]*r)];}
function bleed(src){var r=dpi(),b=Math.round(r*.125),sl=Math.round(r*.25),W=src.width,H=src.height,o=document.createElement("canvas");o.width=W+2*sl;o.height=H+2*sl;var c=o.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,o.width,o.height);var x=sl,y=sl;c.drawImage(src,0,0,W,1,x,y-b,W,b);c.drawImage(src,0,H-1,W,1,x,y+H,W,b);c.drawImage(src,0,0,1,H,x-b,y,b,H);c.drawImage(src,W-1,0,1,H,x+W,y,b,H);c.drawImage(src,0,0,1,1,x-b,y-b,b,b);c.drawImage(src,W-1,0,1,1,x+W,y-b,b,b);c.drawImage(src,0,H-1,1,1,x-b,y+H,b,b);c.drawImage(src,W-1,H-1,1,1,x+W,y+H,b,b);c.drawImage(src,x,y);c.strokeStyle="#000";c.lineWidth=Math.max(1,r/150);var L=sl-b-Math.round(r*.02);[[x,y],[x+W,y],[x,y+H],[x+W,y+H]].forEach(function(p){var sx=p[0]===x?-1:1,sy=p[1]===y?-1:1;c.beginPath();c.moveTo(p[0],p[1]+sy*(b+2));c.lineTo(p[0],p[1]+sy*(b+2+L));c.moveTo(p[0]+sx*(b+2),p[1]);c.lineTo(p[0]+sx*(b+2+L),p[1]);c.stroke();});return o;}
function pages(cb,done,o){o=o||{};var px=outPx(),cv=document.createElement("canvas");cv.width=px[0];cv.height=px[1];var c2=cv.getContext("2d"),PLs=o.list||plist(),i=0,end=PLs.length,useB=!!o.bleed,ty=o.png?"image/png":"image/jpeg";
  (function nxt(){if(i>=end){cv.width=cv.height=1;done();return;}g("ost").hidden=false;g("ost").textContent=end>1?T("making","Making page {0} of {1}…",[i+1,end]):T("makingP","Making the picture…");
    setTimeout(function(){renderPage(c2,px[0],px[1],PLs[i],false);var out=useB?bleed(cv):cv;out.toBlob(function(bb){if(useB){out.width=out.height=1;}Promise.resolve(cb(bb,i)).then(function(){i++;nxt();});},ty,S.q==="s"?.85:.93);},20);})();}
function resTxt(){var px=outPx(),d=dims(),nm=pzI()[3];var pdf=S.q==="p"||S.q==="s",bl=S.bl&&S.q==="p";g("blw").hidden=S.q!=="p";g("dlt").textContent=T("dl","Download {0}",[pdf?"PDF":S.q==="j"?"JPG":"PNG"]);g("res").textContent=T("res","Resolution: {0} dpi · {1} × {2} pixels per page",[dpi(),px[0],px[1]])+" ("+nm+(S.ly==="d"?T("land",", landscape"):"")+")"+(bl?T("bleedTx",", plus 1/8 inch bleed and crop marks"):"")+". "+(S.q==="s"?T("resS","Good for home printers and sharing."):pdf?T("resP","Sharp photos for a print shop or a good photo printer."):T("resJ","One picture of the page on screen, for sharing or photo printing."));}
function fname(ext){var a=monthAt(0),b=monthAt(Math.max(0,(S.n||12)-1));return (C.file||"photo-calendar")+"-"+(S.n===0?"year-"+yrTxt().replace(/ – /,"-"):S.n===1?UMN[a.m].toLowerCase()+"-"+a.y:(a.y===b.y?a.y:a.y+"-"+b.y))+"."+ext;}
function dl(blob,name){var a=document.createElement("a"),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove();},4000);}
g("pdf").onclick=function(){if(S.q==="j"||S.q==="n"){var bt=this;bt.disabled=true;var o=monthAt(cur),ds=desc(),nm=ds.t==="c"?"cover":ds.t==="y"?"year-"+yrTxt().replace(/ – /,"-"):UMN[o.m].toLowerCase()+"-"+o.y;pages(function(bl){dl(bl,(C.file||"photo-calendar")+"-"+nm+(S.q==="n"?".png":".jpg"));},function(){g("ost").textContent=T("picReady","✅ Your picture is ready.");bt.disabled=false;},{list:[ds],png:S.q==="n"});return;}
  if(!window.PDFLib){g("ost").hidden=false;g("ost").textContent=T("wait","Please wait a moment and try again.");return;}var btn=this;btn.disabled=true;
  var useB=S.bl&&S.q==="p";PDFLib.PDFDocument.create().then(function(doc){var ii=inches(),pw=(ii[0]+(useB?.5:0))*72,phh=(ii[1]+(useB?.5:0))*72;doc.setTitle("Photo calendar");doc.setCreator("freenetsave.com");
    pages(function(b){return b.arrayBuffer().then(function(ab){return doc.embedJpg(ab);}).then(function(j){doc.addPage([pw,phh]).drawImage(j,{x:0,y:0,width:pw,height:phh});});},
      function(){g("ost").textContent=T("finishing","Finishing the PDF…");doc.save().then(function(bytes){dl(new Blob([bytes],{type:"application/pdf"}),fname("pdf"));g("ost").textContent=T("pdfReady","✅ Your PDF is ready. Print it at home or take it to a print shop.");btn.disabled=false;});},{bleed:useB});
  }).catch(function(){g("ost").textContent=T("pdfFail","Sorry, the PDF could not be made. Try PDF Standard.");btn.disabled=false;});};
var pst=null;
g("prt").onclick=function(){var pp=g("pp"),urls=[],btn=this;btn.disabled=true;pp.innerHTML="";var d=dims(),sz=pzI()[4];
  if(!pst){pst=document.createElement("style");document.head.appendChild(pst);}pst.textContent="@media print{@page{size:"+sz+" "+(S.ly==="d"?"landscape":"portrait")+";margin:0}}";
  pages(function(b){var u=URL.createObjectURL(b);urls.push(u);return new Promise(function(ok){var im=new Image();im.onload=ok;im.onerror=ok;im.src=u;pp.appendChild(im);});},
    function(){g("ost").hidden=true;btn.disabled=false;setTimeout(function(){window.print();},100);});};
window.addEventListener("afterprint",function(){var pp=g("pp");[].forEach.call(pp.querySelectorAll("img"),function(i){URL.revokeObjectURL(i.src);});pp.innerHTML="";});
/* ---------- save / open ---------- */
function enc(p){return p?{s:p.img.toDataURL("image/jpeg",.88),z:p.z,x:p.x,y:p.y}:null;}
g("sv").onclick=function(){var o={app:"freenetsave-photo-calendar",v:1,S:S,EV:EV,DEF:enc(DEF),BG:enc(BG),COV:enc(COV),LOGO:LOGO?{s:LOGO.img.toDataURL("image/png"),z:1,x:0,y:0}:null,P:{}};for(var k in P)o.P[k]=enc(P[k]);
  dl(new Blob([JSON.stringify(o)],{type:"application/json"}),fname("json").replace(/^/,"my-"));g("ost").hidden=false;g("ost").textContent=T("saved","✅ Saved to your device. Open it here next time to keep working.");};
g("op").onclick=function(){g("fo").click();};
function dec(p){if(!p||typeof p.s!=="string"||p.s.indexOf("data:image/")!==0)return Promise.resolve(null);return new Promise(function(ok){var im=new Image();im.onload=function(){var cv=shrink(im,3000);ok({img:cv,th:thumb(cv),z:+p.z||1,x:+p.x||0,y:+p.y||0});};im.onerror=function(){ok(null);};im.src=p.s;});}
g("fo").onchange=function(){var f=this.files[0];this.value="";if(!f)return;g("ost").hidden=false;g("ost").textContent=T("openCal","Opening your calendar…");
  f.text().then(function(t){var o=JSON.parse(t);if(o.app!=="freenetsave-photo-calendar")throw 0;
    for(var k in S)if(o.S&&k in o.S&&typeof o.S[k]===typeof S[k])S[k]=o.S[k];if(!/^[psjn]$/.test(S.q))S.q="p";
    EV=(o.EV||[]).filter(function(e){return e&&typeof e.t==="string"&&e.m>=0&&e.m<12&&e.d>=1&&e.d<=31;}).map(function(e){return {m:e.m,d:e.d,y:typeof e.y==="number"?e.y:null,t:e.t.slice(0,40),i:typeof e.i==="string"?e.i.slice(0,4):""};});
    var ks=Object.keys(o.P||{}).filter(function(k){return /^\d{4}-\d{1,2}$/.test(k);});
    return Promise.all([dec(o.DEF),dec(o.BG),dec(o.COV),dec(o.LOGO)].concat(ks.map(function(k){return dec(o.P[k]);}))).then(function(r){DEF=r[0];BG=r[1];COV=r[2];LOGO=r[3];P={};ks.forEach(function(k,i){if(r[i+4])P[k]=r[i+4];});PV=S.n===0?"y":"m";
      g("bgr").hidden=!BG;g("bgs").hidden=!BG;cur=0;fillUI();evList();all();g("ost").textContent=T("calOpen","✅ Your calendar is open.");});})
  .catch(function(){g("ost").textContent=T("badFile","Sorry, that file is not a saved photo calendar.");});};
fillUI();evList();all();
})();

/* phone language picker: keeps the links for search engines, shows a dropdown on small screens */
(function(){function go(){var p=document.querySelector(".langs");if(!p||p.getAttribute("data-sel"))return;p.setAttribute("data-sel","1");var as=p.querySelectorAll("a");if(as.length<4)return;
var st=document.createElement("style");st.textContent=".langsel{display:none;width:100%;font-size:16px;padding:11px 12px;margin-top:8px;border:2px solid #cbd5e1;border-radius:12px;background:#fff;color:#172033}@media (max-width:700px){.langs{display:none!important}.langsel{display:block}}";document.head.appendChild(st);
var sel=document.createElement("select");sel.className="langsel";sel.setAttribute("aria-label","Choose a calendar language");var here=location.pathname.replace(/index\.html$/,"");
var o0=document.createElement("option");o0.textContent="🌐 Change language · "+as.length+" calendars";o0.value="";sel.appendChild(o0);
[].forEach.call(as,function(a){var o=document.createElement("option");o.textContent=a.textContent;o.value=a.href;if(a.pathname.replace(/index\.html$/,"")===here){o.textContent="✓ "+a.textContent;o.disabled=true;}sel.appendChild(o);});
sel.onchange=function(){if(sel.value)location.href=sel.value;};p.parentNode.insertBefore(sel,p.nextSibling);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();})();
