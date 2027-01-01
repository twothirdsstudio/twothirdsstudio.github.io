// Startseite: Die Reise wird als Folge von Einzelbildern nach Scrollstand auf ein Canvas gezeichnet.
// Bilder: assets/reise/<welt>[-hd]-grob|fein.bin = Anzahl, Einträge (Nummer, Länge), dann WebP-Daten.
{
// iOS Safari zeigt den Gedrückt-Zustand nur mit Touch-Listener
document.addEventListener('touchstart',()=>{},{passive:true});
const cv=document.querySelector('canvas'),cx=cv.getContext('2d',{alpha:false}),tr=document.getElementById('track'),st=document.getElementById('stage'),ld=document.getElementById('load'),T=[...document.querySelectorAll('.t')];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),es=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
// Jede Welt: n Einzelbilder. Grobe Bilder bleiben im Speicher, feine nur rund um die aktuelle Stelle.
const W=[{f:'blumen',a:0.0081,b:0.1222},{f:'fahrt',a:0.1507,b:0.2445},{f:'uhr',a:0.2852,b:0.3707},{f:'tunnel',a:0.4000,b:0.4900},{f:'licht',a:.645,b:.745},{f:'teig',a:.79,b:.895},{f:'bruch',a:.905,b:.972},{f:'dampf',a:.995,b:1.1},{f:'sturm',a:1.104,b:1.235}].map(w=>({...w,n:0,blob:[],bmp:new Map(),busy:new Set(),at:0}));
const SPAR=!!navigator.connection?.saveData; // Datensparmodus: nur die groben Bilder
// Große Bildschirme bekommen die scharfe Fassung (1080p), Handys die kleine
const HD=innerWidth*Math.min(devicePixelRatio||1,2)>1400&&!SPAR?'-hd':'';
const COARSE=12,NEAR=HD?4:6;let dirty=true,dir=1;
const want=(w,i)=>i===0||i===w.last||(w.on&&(i%COARSE===0||Math.abs(i-w.at)<=NEAR));
const dec=async(w,i)=>{if(i<0||i>=w.n||w.bmp.has(i)||w.busy.has(i)||!w.blob[i]||w.busy.size>3)return;w.busy.add(i);
 try{const b=await createImageBitmap(w.blob[i]);want(w,i)?w.bmp.set(i,b):b.close();dirty=true}catch{}w.busy.delete(i)};
const feed=w=>{for(const[i,b]of w.bmp)if(!want(w,i)){b.close();w.bmp.delete(i)}
 dec(w,0);dec(w,w.last);if(!w.on)return;dec(w,w.at);for(let i=0;i<w.n;i+=COARSE)dec(w,i);for(let d=1;d<=NEAR;d++){dec(w,w.at+d*dir);dec(w,w.at-d*dir)}};
const near=w=>{let b=null,m=1e9;for(const[i,x]of w.bmp){const d=Math.abs(i-w.at);if(d<m){m=d;b=x}}return b};
const get=async(w,part)=>{const r=await fetch(`/assets/reise/${w.f}${HD}-${part}.bin`);if(!r.ok)throw 0;const d=await r.arrayBuffer(),v=new DataView(d),c=v.getUint32(4,true);w.n=v.getUint32(0,true);
 for(let k=0,o=8+c*8;k<c;k++){const i=v.getUint32(8+k*8,true),l=v.getUint32(12+k*8,true);w.blob[i]=new Blob([new Uint8Array(d,o,l)],{type:'image/webp'});o+=l}w.last=Math.floor((w.n-1)/COARSE)*COARSE;dirty=true};
// Auto: zwei deckungsgleiche Bilder, der Funkenstreifen schiebt sich von vorn nach hinten
const E=1.3407; // Länge der Reise, 1 = 2700 vh
let ui=null;const CA=.5333,CB=.6233,car=[];
// Erst die groben Bilder aller Welten, die feinen erst kurz bevor man dort ankommt
const fine=w=>{if(SPAR||w.fine||!w.n)return;w.fine=1;get(w,'fein').catch(()=>setTimeout(()=>{w.fine=0;dirty=true},3000))};
(async()=>{ld.textContent=ld.dataset.a;try{for(const w of W){if(w===W[7])ui=await createImageBitmap(await(await fetch(tr.dataset.ui)).blob());if(w===W[4]){const c=[];for(const f of['rost','glanz'])c.push(await createImageBitmap(await(await fetch(`/assets/reise/${f}.webp`)).blob()));car.push(...c)}await get(w,'grob');ld.textContent='';if(w===W[0])fine(w)}}catch{ld.textContent=ld.dataset.b}})();
let vw,vh,pr;const size=()=>{vw=st.clientWidth;vh=st.clientHeight;pr=Math.min(devicePixelRatio||1,2);cv.width=vw*pr;cv.height=vh*pr;dirty=true};
// b: Bild, h: Höhe in px, fx/fy: Punkt im Bild, X/Y: wo er auf dem Schirm liegt
const put=(b,h,fx,fy,X,Y,al,edge)=>{if(!b||al<=0)return;const w=h*16/9,x=X-fx*w,y=Y-fy*h;cx.globalAlpha=al;cx.drawImage(b,x,y,w,h);cx.globalAlpha=1;
 if(edge===2)for(const[x0,x1]of[[x-1,x+w*.09],[x+w+1,x+w*.91]]){const g=cx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#050505');g.addColorStop(1,'#05050500');cx.fillStyle=g;cx.fillRect(Math.min(x0,x1),y-1,Math.abs(x1-x0),h+2)}
 if(edge)for(const[y0,y1]of[[y-1,y+h*.2],[y+h+1,y+h*.86]]){const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#050505');g.addColorStop(1,'#05050500');cx.fillStyle=g;edge===2?cx.fillRect(x-1,Math.min(y0,y1),w+2,Math.abs(y1-y0)):cx.fillRect(0,Math.min(y0,y1),vw,Math.abs(y1-y0))}};
// Lage je Welt: [Höhe, Punkt x, Punkt y, Schirm x, Schirm y]
const geo=(k,t)=>{const tall=vw/vh<1.35,cover=Math.max(vh,vw*9/16),lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 const full=[cover,.5,.5,vw/2,vh/2],low=vh*.68;
 const flower=tall?[Math.max(vh*.64,vw*9/16),vw/vh>.8?.5:.7,.5,vw/2,low]:full;
 const whole=tall?[Math.max(Math.min(vw*1.5,vh*.62),vw*9/16),vw/vh>.8?.5:.575,.5,vw/2,low]:full;
 const parts=vw/vh<.8?[Math.min(vh*.65,vw*1.24),.503,.5,vw/2,vh*.52]:tall?[Math.min(vw*9/16/.86,vh*.8),.503,.5,vw/2,vh*.66]:[Math.min(cover,vw*9/16/.84),.5,.5,vw/2,vh/2];
 const auto=tall?[Math.max(vw*9/16*(vw/vh>.8?1:1.04),0),.5,.5,vw/2,vh*.62]:[cover,.5,.5,vw/2,vh/2];
 if(k===0)return flower;if(k===2)return lerp(whole,parts,es(seg(t,0,.7)));if(k==='auto')return auto;const brot=tall?[Math.max(Math.min(vh*.6,vw*.97),vw*9/16),vw/vh>.8?.5:.64,.5,vw/2,vh*.66]:full;if(k===5||k===6)return brot;
 if(k>6){const wh=Math.min(vw*9/16/.58,vh*.74),wand=tall?[wh,.685,.47,Math.max(vw/2,vw-.315*wh*16/9),vh*.69]:full,sturm=[cover,.5,.5,vw/2,vh/2];return k===7?lerp(brot,sturm,es(seg(t,0,.3))):lerp(sturm,wand,es(seg(t,.35,.95)))}if(k===4){const ins=[cover,vw/vh<.8?.45:.5,.5,vw/2,vh/2];return t<.5?lerp(auto,ins,es(seg(t,0,.3))):lerp(ins,brot,es(seg(t,.66,1)))}
 if(k===3){const ins=[cover,vw/vh<.8?.57:.5,.5,vw/2,vh/2];return t<.5?lerp(parts,ins,es(seg(t,0,.4))):lerp(ins,auto,es(seg(t,.62,1)))}
 const inside=[cover,tall?.6:.5,.5,vw/2,vh/2];return t<.5?lerp(flower,inside,es(seg(t,0,.24))):lerp(inside,whole,es(seg(t,.72,1)))};
// [Größe, x, y] bezogen auf ein 640x360-Bild, gemessen an den Übergängen
const VOR={2:[1.0235,-2.05,-2.51],4:[1.0183,5.86,5.65]},NACH={0:[1.105,-4.7,3.55],3:[1.032,6.19,5.21]};
const RX=[.42,.561,.686,.812,.95],RY=[.14,.373,.61,.84];
// Am Handy kippt die Uhr beim Zerlegen schräg ins Hochformat, dadurch bleibt sie nah
const TILT=.8,dreh=(k,t)=>vw/vh>=.8?0:k===2?TILT*es(seg(t,0,.7)):k===3?TILT*(1-es(seg(t,0,.4))):0;
const draw=p=>{cx.setTransform(pr,0,0,pr,0,0);cx.fillStyle='#050505';cx.fillRect(0,0,vw,vh);
 const welt=(w,k)=>{const al=k?seg(p,w.a-.012,w.a):1;if(al<=0||(W[k+1]&&p>=W[k+1].a&&W[k+1].bmp.size))return;
  const t=seg(p,w.a,w.b),g=geo(k,t),c=t<.5?VOR[k]:NACH[k];
  // Anfang und Ende der Videos werden auf das Nachbarbild ausgerichtet, damit beim Wechsel nichts springt
  if(c){const q=t<.5?1-es(seg(t,0,.25)):es(seg(t,.75,1)),h=g[0];g[3]+=(.5-g[1])*h*16/9+c[1]*q*h/360;g[4]+=(.5-g[2])*h+c[2]*q*h/360;g[1]=g[2]=.5;g[0]=h*mix(1,c[0],q)}
  const d=dreh(k,t);if(d){cx.save();cx.translate(g[3],g[4]);cx.rotate(d);cx.translate(-g[3],-g[4])}
  put(near(w),...g,al,d?2:g[0]<vh-1||(vw/vh<1.35&&g[4]-g[2]*g[0]>1));if(d)cx.restore()};
 if(!(car[1]&&p>=W[3].b))W.slice(0,4).forEach(welt);
 if(car[1]&&p>W[3].b-.006&&!(p>=W[4].a&&W[4].bmp.size)){const t=es(seg(p,CA,CB)),G=geo('auto',1),zo=vw/vh<.8?1+.95*es(seg(p,CA-.0133,CA+.01))*(1-es(seg(p,CB-.01,CB+.0133))):1,h=G[0]*zo,Y=G[4],w=h*16/9,ff=mix(.29,.71,t),X=vw/2-(mix(.5,ff,(zo-1)/.95)-.5)*w,x=X-w/2,y=Y-h/2,al=seg(p,W[3].b-.006,W[3].b);put(car[0],h,.5,.5,X,Y,al,h<vh-1);
  if(t>0){const e=x+w*mix(.055,.945,t),N=90,jag=i=>(Math.sin(i*.55+t*40)*.0022+Math.sin(i*1.7-t*63)*.0014+Math.sin(i*4.3+t*90)*.0007)*w;
   cx.save();cx.beginPath();cx.moveTo(-9,-9);for(let i=0;i<=N;i++)cx.lineTo(t>=1?vw+9:e+jag(i),y+h*i/N);cx.lineTo(-9,y+h);cx.closePath();cx.clip();put(car[1],h,.5,.5,X,Y,1,h<vh-1);cx.restore();
   if(t<1){const on=Math.min(1,t*14,(1-t)*14),y0=y+h*.31,y1=y+h*.8;cx.globalCompositeOperation='lighter';
    const ym=(y0+y1)/2;cx.save();cx.translate(e,ym);cx.scale(.16,1);const g=cx.createRadialGradient(0,0,0,0,0,h*.36);g.addColorStop(0,`rgba(255,122,26,${.42*on})`);g.addColorStop(.6,`rgba(255,110,20,${.16*on})`);g.addColorStop(1,'#ff7a1a00');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,h*.36,0,7);cx.fill();cx.restore();
    cx.lineJoin='round';for(const[lw,c,a]of[[w*.0045,'255,120,20',.45],[w*.0012,'255,226,170',1]]){const q=cx.createLinearGradient(0,y0,0,y1);for(const[o,m]of[[0,0],[.22,1],[.8,1],[1,0]])q.addColorStop(o,`rgba(${c},${a*m*on})`);cx.lineWidth=lw;cx.strokeStyle=q;cx.beginPath();for(let i=0;i<=N;i++){const yy=y+h*i/N;if(yy>=y0&&yy<=y1)cx.lineTo(e+jag(i),yy)}cx.stroke()}
    for(let i=0;i<170;i++){const a=(i*.6180339+t*(6+i%5))%1,s0=(i*.7548777)%1,d=a*a,sx=e+(((i*.5698403)%1)-.35)*w*.13*a,sy=y0+(y1-y0)*(.1+s0*.85)+h*(d*.16-a*.09),z=w*.0011*(1.6-a);cx.fillStyle=`rgba(255,${190-a*100|0},${110-a*90|0},${(1-a)*on})`;cx.fillRect(sx,sy,z,z*(1+a*2))}
    cx.globalCompositeOperation='source-over'}}}
 W.slice(4).forEach((w,i)=>welt(w,i+4));
 // Auf den leeren Karten erscheint nacheinander die Software (ui.webp, Raster 4 x 3)
 const z=W[8];if(ui&&p>z.b-.001&&z.bmp.size){const[H,fx,fy,X,Y]=geo(8,1),h=H*.983,w=h*16/9,x=X+(.5-fx)*H*16/9-5.55*H/360-w/2,y=Y+(.5-fy)*H-5.75*H/360-h/2; // gemessene Lage der Karten im Video
  for(let n=0;n<12;n++){const c=n%4,r=n/4|0,a=es(seg(p,z.b-.001+(c+r)*.004,z.b+.015+(c+r)*.004));if(a<=0)continue;const u0=RX[c],u=RX[c+1]-u0,v0=RY[r],v=RY[r+1]-v0;cx.globalAlpha=a;cx.imageSmoothingQuality='high';cx.drawImage(ui,u0*2720,v0*1536,u*2720,v*1536,x+u0*w,y+v0*h,u*w,v*h)}cx.globalAlpha=1}
 // Am Ende läuft das Bild unten ins Schwarz der Seite aus
 const f=seg(p,1.29,E);if(f>0){const g=cx.createLinearGradient(0,vh*.7,0,vh);g.addColorStop(0,'#05050500');g.addColorStop(1,`rgba(5,5,5,${f})`);cx.fillStyle=g;cx.fillRect(0,vh*.7,vw,vh*.3+1)}};
const text=p=>T.forEach(e=>{const a=+e.dataset.a,b=+e.dataset.b,o=Math.min(a<0?1:seg(p,a,a+.018),b>=2?1:1-seg(p,b-.018,b));e.style.opacity=o;e.style.visibility=o>0?'visible':'hidden'});
// Scrollweg je Abschnitt [bis, Gewicht]: Verwandlungen 1, Kamerafahrten die Hälfte, Stillstand dazwischen fast nichts
const KN=[[0,0]];[[.1222,1],[.1507,.5],[.2445,.5],[.2852,.25],[.3707,1],[.4,.5],[.49,.5],[.5333,.35],[.6233,1],[.645,.4],[.745,.5],[.79,.2],[.895,1],[.905,.3],[.972,1],[.995,.5],[1.1,.5],[1.104,.3],[1.235,1],[E,1.3]].forEach(([b,g])=>{const[l,a]=KN[KN.length-1];KN.push([l+(b-a)*g,b])});
const weg=x=>{x*=KN[KN.length-1][0];let i=1;while(i<KN.length-1&&x>KN[i][0])i++;const[a,u]=KN[i-1],[b,v]=KN[i];return mix(u,v,(x-a)/(b-a))};
let P=-1,zt=0;const goal=()=>weg(cl(scrollY/(tr.offsetHeight-st.offsetHeight)));
const tick=now=>{const dt=Math.min(50,now-zt||16);zt=now;const g=goal();if(P<0||calm)P=g;const d=g-P;if(Math.abs(d)>1e-5){dir=d>0?1:-1;P+=d*(1-Math.exp(-dt/130));dirty=true}else P=g;
 if(dirty){dirty=false;W.forEach(w=>{w.at=Math.round(seg(P,w.a,w.b)*Math.max(0,w.n-1));w.on=P>w.a-.05&&P<w.b+.05;if(P>w.a-.45&&P<w.b+.1)fine(w);if(w.n)feed(w)});draw(P);text(P)}
 requestAnimationFrame(tick)};
// Im Hochformat schrumpft eine Überschrift, bis der Text über dem Bild endet (auch bei großer Schrift im Handy)
const FREI=[.43,.42,.4,.46,.42,.4,.42];
const fit=()=>{const tall=vw/vh<1.35;T.forEach((e,i)=>{let k=1;e.style.setProperty('--k',k);if(!tall)return;
 let m=vh*FREI[i];if(i>4){const[H,,fy,,Y]=geo(8,1);m=Y-(fy-.13)*H-14}if(!i)m-=14;
 while(k>.56&&(e.offsetTop+e.offsetHeight>m||e.scrollWidth>e.clientWidth)){k-=.04;e.style.setProperty('--k',k)}})};
const los=()=>st.classList.toggle('los',scrollY>12);addEventListener('scroll',los,{passive:true});los();
addEventListener('resize',()=>{size();fit()});size();fit();document.fonts?.ready.then(fit);requestAnimationFrame(tick)
}
