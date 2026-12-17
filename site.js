(()=>{'use strict';
const $=i=>document.getElementById(i),svg=$('sahne'),sayfa=$('sayfa'),AZ=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS='http://www.w3.org/2000/svg',SI='#15130f',TEN='#f3b98a',KIZ='#e5432d',KAL=3.6;
let tohum=5;const rs=()=>(tohum=(tohum*16807)%2147483647)/2147483647,ara=(a,b)=>a+(b-a)*rs(),kis=(v,a,b)=>Math.max(a,Math.min(b,v)),kar=(a,b,t)=>a+(b-a)*t,D=Math.PI/180;
function yap(ust,html){const g=document.createElementNS(NS,'g');g.innerHTML=html;ust.appendChild(g);return g}
const q=(g,s)=>g.querySelector(s),koy=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
const C=(d,f,w=KAL,x='')=>`<path d="${d}" fill="${f}" stroke="${SI}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const cz=(d,w=KAL,r=SI,x='')=>`<path d="${d}" fill="none" stroke="${r}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;

/* ---------- katmanlar ve resimler ---------- */
const kat={};for(const k of['deniz','vapur','arka','simitci','rihtim','balon','kol','marti'])kat[k]=yap(svg,'');
const img=(ad,w=1024,h=1024,x='')=>`<image href="assets/${ad}.webp" width="${w}" height="${h}" ${x}/>`,goster=(g,ad)=>{if(g.kare===ad)return;g.kare=ad;for(const e of g.querySelectorAll('[data-k]'))e.style.display=e.dataset.k===ad?'':'none'};
const kareler=(l)=>l.map(k=>img(k,1024,1024,`data-k="${k}" style="display:none"`)).join('');
const adam=yap(kat.simitci,kareler(['adam','adam-uyar','adam-gul']));

/* ---------- senin kolun: simidin merkezi (517,391), dis r 376, ic r 235 ---------- */
const DIS=[154,212,270,328,386],nk=(a,r)=>`${(r*Math.cos(a*D)).toFixed(1)} ${(r*Math.sin(a*D)).toFixed(1)}`;
const kol=yap(kat.kol,`<mask id="is" maskUnits="userSpaceOnUse" x="-450" y="-450" width="900" height="3600"><rect x="-450" y="-450" width="900" height="3600" fill="#fff"/><path class="dl1" fill="#000"/></mask><clipPath id="hk"><path clip-rule="evenodd" d="M-374 0A374 374 0 1 0 374 0A374 374 0 1 0 -374 0ZM-237 0A237 237 0 1 0 237 0A237 237 0 1 0 -237 0Z"/></clipPath><clipPath id="ks"><path d="M-520 -400H520V1031H-520Z"/></clipPath><path d="M-118 1029C-121 1150 -134 1260 -136 1460V9000H211V1460C209 1260 196 1150 193 1029" fill="#30508a" stroke="${SI}" stroke-width="9.500"/><path d="M-128 1300Q-70 1330 -30 1392M204 1620Q150 1640 112 1700M-130 2080Q-84 2104 -52 2160" fill="none" stroke="${SI}" stroke-width="8" stroke-linecap="round"/><g class="mk">${img('kol',1024,1536,'x="-517" y="-391" clip-path="url(#ks)"')}<g clip-path="url(#hk)"><path class="dl2" fill="none" stroke="#fbe3ae" stroke-width="62" stroke-linejoin="round"/><path class="dl3" fill="none" stroke="${SI}" stroke-width="24" stroke-linejoin="round"/></g></g>`);kat.kol.style.display='none';
// isirilan dilimler: yan yana olanlar birlesir, kenarlari tirtikli
function isirCiz(l){const v=[...l].sort((a,b)=>a-b),par=[];for(const i of v){const o=par[par.length-1];o&&o[1]===i-1?o[1]=i:par.push([i,i])}
 const rr=[222,262,306,350,400],yay=(a,y)=>(y>0?rr.slice(1):rr.slice(0,4).reverse()).map(r=>`A27 27 0 0 0 ${nk(a,r)}`).join('');let d='',k='';
 for(const[a,b]of par){const a0=DIS[a]-25,a1=DIS[b]+25,g=a1-a0>180;d+=`M${nk(a0,rr[0])}${yay(a0,1)}A400 400 0 ${g?1:0} 1 ${nk(a1,400)}${yay(a1,-1)}A222 222 0 ${g?1:0} 0 ${nk(a0,222)}Z`;k+=`M${nk(a0,rr[0])}${yay(a0,1)}M${nk(a1,400)}${yay(a1,-1)}`}
 q(kol,'.dl1').setAttribute('d',d||'M0 0');q(kol,'.dl2').setAttribute('d',k||'M0 0');q(kol,'.dl3').setAttribute('d',k||'M0 0');l.length?q(kol,'.mk').setAttribute('mask','url(#is)'):q(kol,'.mk').removeAttribute('mask')}

/* ---------- balon ---------- */
const balon=yap(kat.balon,`<g class="ic"><path class="b" fill="#fff" stroke="${SI}" stroke-width="4" stroke-linejoin="round"/><text class="balon" text-anchor="middle" dy=".34em"></text></g>`);let balT=0,balY=0;
function de(s,t=2.6){const y=q(balon,'text');y.textContent=s;q(balon,'.ic').style.display='';koy(balon,{transform:'scale(1)'});const w=Math.max(60,y.getComputedTextLength()/2+26),h=31;q(balon,'.b').setAttribute('d',`M${-w+24} ${-h}H${w-24}A24 24 0 0 1 ${w} ${-h+24}V${h-24}A24 24 0 0 1 ${w-24} ${h}H${w-34}L${w+32} ${h+33}L${w-78} ${h}H${-w+24}A24 24 0 0 1 ${-w} ${h-24}V${-h+24}A24 24 0 0 1 ${-w+24} ${-h}Z`);balon.w=w;balT=t;balY=0}

/* ---------- martilar ---------- */
// her karede goz ayni yere gelsin: kaydirma (x,y)
const KAYDIR={ucus1:[0,0],ucus2:[0,0],ucus3:[0,145],dalis:[-43,-64],kap1:[0,0],kap3:[8,218]},MU=.31,MT=.25;
const MR=[0,1,2].map(i=>{const el=yap(kat.marti,kareler(['tunek','ucus1','ucus2','ucus3','dalis','kap1','kap3']));for(const e of el.querySelectorAll('[data-k]')){const[a,b]=KAYDIR[e.dataset.k]||[0,0];if(e.dataset.k==='tunek')koy(e,{x:-630,y:-918});else koy(e,{x:-600+a,y:-690+b})}
 return{el,i,x:0,y:0,vx:0,vy:0,yon:1,f:i*2,d:'tunek',t:0,uc:0,lokma:0,ol:[1,.86,.78][i]}});

/* ---------- arka plan ---------- */
let W=1,Y=1,u=1,yL=0,yU=0,ax=0,aS=1,dar=false,P=[],vx=0,SL=0,SU=0,EA=[0,0,1,1];
const AX=627,AY=908;                                  // simitcinin bel ortasi
const vapur=yap(kat.vapur,`<g class="dm">${[0,1,2].map(i=>`<circle class="d${i}" fill="#fff" stroke="${SI}" stroke-width="3"/>`).join('')}</g><image href="assets/vapur.webp" width="338" height="225" x="-169" y="-170"/><path d="M-158 2q9 -7 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
const ar=(x,y)=>[ax+(x-AX)*aS,yL+(y-AY)*aS];
function boyla(){W=sayfa.clientWidth;Y=sayfa.clientHeight;dar=W/Y<.8;u=dar?Math.min(W/640,Y/1440):Math.min(W/1560,Y/900);yL=Y-(dar?88:112)*u;yU=yL-(dar?124:118)*u;aS=u*(dar?.62:.70);ax=dar?Math.min(W*.5+78*u,W-390*aS):W-Math.max(W*.045,30*u)-391*aS;koy(svg,{viewBox:`0 0 ${W} ${Y}`});
 kat.deniz.innerHTML=`<rect x="-10" y="${yU}" width="${W+20}" height="${Y-yU}" fill="#1f8f96"/>`+Array.from({length:dar?16:46},(_,i)=>{const x=(i*.618%1)*W,y=yU+(16+(i*7%5)*23)*u,b=(13+i%3*5)*u;return cz(`M${x} ${y}q${b/2} ${-b*.32} ${b} 0t${b} 0`,2.6*u,'#14686e','class="dl"')}).join('');
 let x=-40*u,j=0,h='';while(x<W){x+=(230+[60,-30,110,0,40][j%5])*u;h+=cz(`M${x} ${yL}q${4*u} ${10*u} ${1*u} ${24*u}V${Y+5}`,KAL*u);for(let k=0;k<5;k++)h+=`<circle cx="${x-ara(20,200)*u}" cy="${yL+ara(22,100)*u}" r="${ara(1.2,2.4)*u}" fill="#b89b6a"/>`;j++}
 kat.rihtim.innerHTML=`<rect x="-10" y="${yL}" width="${W+20}" height="${Y}" fill="#f9e2b8" stroke="${SI}" stroke-width="${KAL*u}"/>${h}`;
 const bx=dar?W*.185:W*.452,bs=.17*u;kat.arka.innerHTML=`<g transform="translate(${bx-512*bs} ${yL-858*bs}) scale(${bs})">${img('baba')}</g>`;
 const by=yL-(858-432)*bs;P=[[bx,by,1],dar?[W+170*u,yL-330*u,-1]:[W*.29,yL+3*u,1],[...ar(640,92),-1]];
 MR[0].ol=dar?.64:1;const yz=Math.max(...[...sayfa.querySelectorAll('h1,.metin>p')].map(e=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect().right}));SL=dar?150*u:Math.min(W*.56,yz+165*u);SU=dar?$('al').getBoundingClientRect().bottom+150*u:150*u;{const x0=dar?105*u:Math.min(W*.62,yz+105*u),y0=dar?$('al').getBoundingClientRect().bottom+150*u:Math.max(190*u,yL-440*u);EA=[x0,Math.min(y0,yL-200*u),W-80*u,yL-130*u];tx=kis(tx,EA[0],EA[2]);ty=kis(ty,EA[1],EA[3])}if(!vx)vx=W*(dar?.5:.545);for(const m of MR)if(m.d==='tunek'){[m.x,m.y]=P[m.i];m.yon=P[m.i][2]}}

/* ---------- oyun ---------- */
const SO=84;let poz='adam',pozT=9,elde=false,hx=0,hy=0,hvx=0,hvy=0,tx=0,ty=0,yavas=0,dalisB=1,yenen=[],isirT=9,kolA=0,verT=9,zaman=0,kas=0;
const kirinti=[];function dok(x,y,n){for(let i=0;i<n;i++){const e=yap(kat.marti,`<circle r="${ara(3,6)}" fill="#d07a2a" stroke="${SI}" stroke-width="2.2"/>`);kirinti.push({e,x,y,vx:ara(-190,190)*u,vy:ara(-330,-60)*u,t:0})}}
function ver(x,y){if(!elde){const p=eldePos();hx=p[0];hy=p[1];hvx=hvy=0;kolA=0;hedef(x??kar(EA[0],EA[2],dar?.36:.2),y??kar(EA[1],EA[3],.35))}elde=true;yenen=[];isirCiz([]);dalisB=2;yavas=0;kat.kol.style.display='';de('Afiyet olsun!',1.8);kas=1}
function isirik(x,y){if(!elde)return false;const bos=DIS.map((_,i)=>i).filter(i=>!yenen.includes(i)&&(!yenen.length||yenen.some(j=>Math.abs(i-j)===1)));const a=Math.atan2(y-hy,x-hx),i=bos.sort((p,q)=>Math.cos(DIS[q]*D-a)-Math.cos(DIS[p]*D-a))[0];yenen.push(i);isirCiz(yenen);const r=SO*u*.82;dok(hx+r*Math.cos(DIS[i]*D),hy+r*Math.sin(DIS[i]*D),6);hvx+=(hx-x)*2.2;hvy+=(hy-y)*2.2;isirT=0;kas=1;
 if(yenen.length>=DIS.length)bitti();else de(['Arkana bak!','Martıya dikkat!','Bir parça daha gitti!','Saklasana şunu!'][yenen.length-1],1.7);return true}
function bitti(){elde=false;imlec(0);verT=0;de('Olsun, yenisi var.',3.4)}
const eldePos=()=>ar(118,512);

/* ---------- kare ---------- */
function adim(dt){zaman+=dt;pozT+=dt;if(!elde){kolA=Math.max(0,kolA-dt*3.4);if(kolA<=0)kat.kol.style.display='none'}{const y=!elde?(verT>1.5?'adam':'adam-gul'):MR.some(m=>m.d==='dalis'||m.d==='kac'&&m.t<.9)?'adam-uyar':'adam-gul';if(y!==poz&&pozT>.35){poz=y;pozT=0}}isirT+=dt;verT+=dt;kas=Math.max(0,kas-dt*.9);balT-=dt;vx-=13*u*dt;if(vx<-200*u)vx=W+200*u;
 if(elde){kolA=Math.min(1,kolA+dt*2.2);const s=260,c=24;hvx+=((tx-hx)*s-hvx*c)*dt;hvy+=((ty-hy)*s-hvy*c)*dt;hx+=hvx*dt;hy+=hvy*dt;const hiz=Math.hypot(hvx,hvy);yavas=hiz<170*u?yavas+dt:Math.max(0,yavas-dt*3);dalisB-=dt*(yavas>.5?1.9:.8)}
 const dalan=MR.some(m=>m.d==='dalis');
 for(const m of MR){m.t+=dt;const S=u*m.ol,[px,py,pd]=P[m.i];let gx,gy,k=14,c=6.2,mx=720*u;
  if(m.d==='tunek'){m.uc=Math.max(0,m.uc-dt*5);m.x=px;m.y=py;m.vx=m.vy=0;m.yon=pd;if(elde&&zaman>1&&m.t>.25+m.i*.5){m.d='ucus';m.t=0;m.y-=120*S;m.vy=-380*u;m.vx=pd*80*u}}
  else{m.uc=Math.min(1,m.uc+dt*6);
   if(m.d==='ucus'){if(!elde&&m.t>.5+m.i*.25){m.d='don';m.t=0}const a=zaman*(.75+.13*m.i)*(m.i==1?-1:1)+m.i*2.1,r=(dar?215:300)*u;gx=hx+Math.cos(a)*r;gy=hy-(60+45*Math.sin(a*1.7))*u-(m.i*26*u);gx=kis(gx,SL,W-70*u);gy=kis(gy,SU,yL-70*u);
    if(elde&&!dalan&&dalisB<=0&&m.t>1&&!MR.some(o=>o!==m&&o.d==='dalis')&&m.i===Math.floor(zaman*1.37)%3){m.d='dalis';m.t=0;dalisB=ara(2.2,3.6)}}
   else if(m.d==='dalis'){const y=Math.sign(hx-m.x)||1;gx=hx-y*(SO+96*m.ol)*u;gy=hy-6*u;k=46;c=9.5;mx=1100*u;if(!elde||m.t>1.5){m.d='ucus';m.t=0}
    else if(Math.abs(hx-m.x)<(SO+118*m.ol)*u&&Math.abs(hy-m.y)<66*u&&m.t>.16){if(isirik(m.x,m.y-10*u)){m.lokma=1;m.d='kac';m.t=0;m.vx-=y*260*u;m.vy-=300*u;m.ky=-y;yavas=0;dalisB=Math.max(dalisB,2)}}}
   else if(m.d==='kac'){gx=kis(m.x+m.ky*170*u,SL,W-70*u);gy=Math.max(SU,hy-230*u);if(m.t>1&&m.lokma){m.lokma=0}if(m.t>1.5){m.d=elde?'ucus':'don';m.t=0}}
   else{gx=px;gy=py-120*S-(m.t<.8?50*u:0);k=20;c=8;if(elde){m.d='ucus';m.t=0}else if(m.t>.9&&Math.hypot(px-m.x,py-120*S-m.y)<12*u){m.d='tunek';m.t=0}}
   let axx=(gx-m.x)*k-m.vx*c,ayy=(gy-m.y)*k-m.vy*c;if(m.d==='ucus'&&elde){const a=m.x-hx,b=m.y-hy,l=Math.hypot(a,b)||1,R=250*u;if(l<R){const g=(1-l/R)*6500*u/l;axx+=a*g;ayy+=b*g}}if(m.d!=='dalis')for(const o of MR)if(o!==m&&o.d!=='tunek'){const a=m.x-o.x,b=(m.y-o.y)*1.3||1,l=Math.hypot(a,b),R=270*u;if(l<R){const g=(1-l/R)*5200*u/l;axx+=a*g;ayy+=b*g}}m.vx+=axx*dt;m.vy+=ayy*dt;const h=Math.hypot(m.vx,m.vy);if(h>mx){m.vx*=mx/h;m.vy*=mx/h}m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.d!=='don'){if(m.x<SL-20*u)m.x+=(SL-20*u-m.x)*Math.min(1,dt*6);if(m.y<SU-20*u)m.y+=(SU-20*u-m.y)*Math.min(1,dt*6)}
   const bx=m.d==='don'?(Math.abs(m.vx)>40*u?m.vx:pd):m.d==='kac'?m.vx:hx-m.x;if(Math.abs(bx)>14*u||m.d==='don')m.hedY=Math.sign(bx)||1;m.yon=kis(m.yon+Math.sign((m.hedY||m.yon)-m.yon)*dt*14,-1,1)}
  m.f+=dt*(m.d==='kac'?15:11-kis(m.vy/(80*u),-4,6));}
 for(const k of kirinti){k.t+=dt;k.vy+=1500*u*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;if(k.t>1.1)k.e.remove()}for(let i=kirinti.length;i--;)if(kirinti[i].t>1.1)kirinti.splice(i,1)}
function ciz(){const z=zaman,n=v=>v.toFixed(2);
 // simitci: nefes alir, poz degisince ziplar
 goster(adam,poz);const ne=Math.sin(z*1.9)*.006,zi=pozT<.3?Math.sin(pozT/.3*Math.PI)*.035:0;koy(adam,{transform:`translate(${n(ax)} ${n(yL+3*u)}) scale(${(aS*(1-ne*.5-zi*.4)).toFixed(4)} ${(aS*(1+ne+zi)).toFixed(4)}) rotate(${n(Math.sin(z*.95)*.35)}) translate(${-AX} ${-AY})`});
 // senin kolun
 if(kat.kol.style.display!=='none'){const s=SO*u/376,t=1-(1-kolA)**3,wob=isirT<.4?Math.sin(isirT*42)*(1-isirT/.4)*6:0,a=kis((hx-W*(dar?.5:.6))/W*(dar?-7:-18)+hvx/(90*u),-20,20);koy(kol,{transform:`translate(${n(hx)} ${n(hy+(1-t)*(Y-hy+120*u))}) rotate(${n(a+wob)}) scale(${s.toFixed(4)})`})}
 // martilar
 for(const m of MR){const S=u*m.ol,yn=m.yon>=0?.45+.55*m.yon:-.45+.55*m.yon;let k,s,e=0,by=0;
  if(m.d==='tunek'){k='tunek';s=MT*S;by=0;e=Math.sin(z*1.4+m.i*2)*.8}else{s=MU*S;const f=Math.floor(m.f/(Math.PI/2))%4;k=m.lokma?(f<2?'kap1':'kap3'):m.d==='dalis'?'dalis':['ucus1','ucus2','ucus3','ucus2'][f];by=[6,0,-9,-3][f]*S;e=m.d==='dalis'?kis(Math.atan2(m.vy,Math.abs(m.vx)+60*u)/D*.5,-18,24):kis(m.vy/(26*u),-13,15)}
  goster(m.el,k);koy(m.el,{transform:`translate(${n(m.x)} ${n(m.y+by)}) scale(${(s*yn).toFixed(4)} ${s.toFixed(4)}) rotate(${n(e)})`})}
 // vapur, dalgalar, balon, kirinti
 koy(vapur,{transform:`translate(${n(vx)} ${n(yU+(13+Math.sin(z*1.1)*1.6)*u)}) rotate(${n(Math.sin(z*.9)*.5)}) scale(${(u*(dar?.82:.92)).toFixed(4)})`});for(let i=0;i<3;i++){const t=(z*.2+i/3)%1;koy(q(vapur,'.d'+i),{cx:n(-6+t*95),cy:n(-124-t*40),r:n(4+t*11),opacity:t>.86?n((1-t)/.14):1})}
 kat.deniz.querySelectorAll('.dl').forEach((e,i)=>e.setAttribute('transform',`translate(${n(Math.sin(z*.6+i*1.7)*9*u)} ${n(Math.sin(z*1.2+i)*1.5*u)})`));
 const g=q(balon,'.ic');if(balT>0){balY=Math.min(1,balY+.09);const b=balY,es=balT<.14?balT/.14:1+Math.sin(b*Math.PI)*.10-(1-b);const k=Math.max(u,.50)*(dar?1.02:1),w=(balon.w||100)*k,[bx,byy]=ar(448,350);const X0=kis(bx-w,w+10,W-w-10),Y0=byy;g.style.display='';const alt=elde&&Math.abs(hx-X0)<w+82*u&&Math.abs(hy-Y0)<125*u;if(alt!==balon.alt){balon.alt=alt;alt?svg.insertBefore(kat.balon,kat.kol):svg.appendChild(kat.balon)}koy(balon,{transform:`translate(${n(X0)} ${n(Y0)}) scale(${(k*es).toFixed(4)})`})}else g.style.display='none';
 for(const k of kirinti)k.e.setAttribute('transform',`translate(${n(k.x)} ${n(k.y)}) scale(${n(u)})`)}

/* ---------- el ---------- */
const YK=e=>e.pointerType==='mouse'?0:-104*Math.max(u,.6);
function hedef(x,y){tx=kis(x,EA[0],EA[2]);ty=kis(y,EA[1],EA[3])}
const imlec=v=>sayfa.classList.toggle('tut',!!v);
// el imleci kendi alaninda izler; yazilarin ustune cikmaz, orada normal imlec gorunur
function izle(e){const k=sayfa.getBoundingClientRect(),x=e.clientX-k.left,y=e.clientY-k.top+YK(e);hedef(x,y);imlec(e.pointerType==='mouse'&&x>=EA[0]&&y>=EA[1]-40*u&&y<=EA[3]+40*u)}
const ustunde=(e,r)=>{const p=eldePos();return Math.hypot(e.clientX-p[0],e.clientY-p[1])<r*u};let bas=false;
sayfa.addEventListener('pointermove',e=>{if(elde){if(e.pointerType==='mouse'||bas)izle(e)}else if(e.target!==$('al')&&verT>1.9&&ustunde(e,SO+30)){ver();izle(e)}});
sayfa.addEventListener('pointerdown',e=>{if(e.target===$('al')||e.button)return;bas=true;if(elde)izle(e);else if(verT>1.5&&ustunde(e,SO+50)){ver();izle(e)}});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>bas=false);
$('al').addEventListener('click',()=>ver());
addEventListener('keydown',e=>{const a={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-90],ArrowDown:[0,90]}[e.key];if(elde&&a){hedef(tx+a[0]*u,ty+a[1]*u);e.preventDefault()}});
svg.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- baslat ---------- */
let son=0,dur=false;function dongu(t){if(dur)return;const dt=Math.min(.033,(t-son)/1000||.016);son=t;adim(AZ&&!elde?0:dt);ciz();requestAnimationFrame(dongu)}
addEventListener('resize',boyla);boyla();Promise.all([document.fonts.load('700 26px Gabarito').catch(()=>{}),...['adam','adam-uyar','adam-gul','tunek','ucus1','ucus2','ucus3','dalis','kap1','kap3','kol','vapur','baba'].map(a=>{const i=new Image;i.src=`assets/${a}.webp`;return i.decode().catch(()=>{})})]).then(()=>{sayfa.classList.add('hazir');boyla();de('Taze simit, sıcak simit!',4);requestAnimationFrame(dongu)});
window.su={adim,ciz,ver,isirik,durdur:()=>dur=true,hedef,durum:()=>({elde,yenen:yenen.length,ty:ty|0,m:MR.map(m=>m.d).join(),hx:hx|0,hy:hy|0})};
})();
