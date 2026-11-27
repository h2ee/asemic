import{i as hl,N as Rn,j as pl,k as Mt,F as bs,V as Ve,R as _l,m as Jt,w as ji,n as oi,W as on,o as Pt,L as vi,H as vo,U as yn,D as mn,B as an,q as Mi,t as ml,r as gl,u as So,x as vl,y as Sl,E as xl,z as yt,P as Zi,A as El,G as Lo,I as rn,K as ro,O as fa,Q as Ai,X as bi,Y as Rs,Z as Tl,_ as ti,$ as so,a0 as Ml,a1 as Al,a2 as hi,a3 as bl,a4 as Rl,a5 as yl,a6 as wl,a7 as Cl,a8 as Ll,a9 as Pl,aa as Il,ab as Ul,ac as Dl,ad as Nl,ae as Fl,af as Ol,ag as Bl,ah as Hl,ai as Gl,aj as kl,ak as Vl,al as Po,am as An,an as Oi,ao as zl,ap as Bn,aq as Wl,ar as Xl,as as ql,at as Yl,au as ys,av as Kl,aw as $l,ax as jl,ay as Zl,az as ct,aA as Jl,aB as Ql,aC as ec,aD as wn,aE as ws,aF as Ji,aG as gn,aH as Cs,aI as Hn,aJ as pn,aK as lo,aL as Ls,aM as Ps,aN as Is,aO as ua,aP as tc,aQ as nc,aR as ic,aS as Us,aT as bn,aU as oc,aV as ac,aW as rc,aX as sc,aY as lc,aZ as Ds,a_ as cc,a$ as Ns,b0 as Fs,b1 as Io,b2 as Uo,b3 as Do,b4 as No,b5 as Tt,b6 as Da,b7 as Na,b8 as Fa,b9 as Oa,ba as Ba,bb as Ha,bc as Ga,bd as ka,be as Va,bf as za,bg as Wa,bh as Xa,bi as qa,bj as Ya,bk as Ka,bl as $a,bm as ja,bn as Za,bo as Ja,bp as Qa,bq as er,br as Fo,bs as tr,bt as nr,bu as fc,bv as ir,bw as or,bx as ar,by as Ko,bz as $o,bA as jo,bB as Zo,bC as Jo,bD as Qo,bE as ea,bF as uc,bG as rr,bH as dc,bI as Qi,bJ as hc,bK as sr,bL as lr,bM as cr,bN as ta,bO as na,bP as pc,bQ as Os,bR as _c,bS as xo,bT as mc,bU as gc,bV as Bs,bW as Hs,bX as fr,bY as Gs,bZ as ur,b_ as ks,b$ as Ri,c0 as ai,c1 as Vs,c2 as vc,c3 as Sc,c4 as xc,c5 as Ec,c6 as dr,c7 as jt,c8 as Tc,c9 as Mc,ca as Ac,cb as bc,cc as Rc,cd as yc,ce as wc,cf as Cc,cg as Lc,ch as Pc,ci as Ic,cj as Uc,ck as Dc,cl as Nc,cm as Fc,cn as Oc,co as Bc,g as Hc,cp as Gc,cq as kc,cr as Vc}from"./core-ClqSn6jv.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const hr=250,zc=900,pr=580,Wc=2600,_r=e=>e<0?0:e>1?1:e;function da(e,t){if(!t)return null;const n=e[t+"_jong"];return n?n.pos?n:n.cluster_front?e[n.cluster_front+"_jong"]??null:null:null}const mr=2.2,Xc=5,gr=[1.25,2.1],vr=[2.5,5],Sr=[.1,.35],qc=3.5,Yc=420,Oo=(e,t,n)=>e+(t-e)*n,Yn=(e,t,n)=>Math.exp(-(((e-t)/n)**2));function Kc(e,t){const n=e[t.cho]?.cho,i=e[t.jung];if(!n?.pos||!i?.pos)return null;const[o,a,r]=n.pos,[s,c]=i.pos,f=_r((s-hr)/(zc-hr)),_=_r((c-pr)/(Wc-pr)),l=i.yang?1:-1,u=i.diphthong?1:0,p=da(e,t.jong),v=p?.pos?.[1]??.5,x=p?.pos?.[2]??.33,g=mr+f*(Xc-mr),h=Oo(gr[0],gr[1],r),b=Oo(vr[0],vr[1],_),y=Oo(Sr[0],Sr[1],f),w=Yc,H=g/w,I=y*Math.PI*2/g,L=h*2*Math.PI*b/g,O=new Float64Array(w);for(let M=0;M<w;M++){const U=M/(w-1),G=Yn(U,.34,.045)-Yn(U,.68,.045),X=Math.sin(U*Math.PI*2*11)*.8,q=1,k=Math.sin(U*Math.PI*2*2.2);O[M]=Yn(a,0,.3)*G+Yn(a,.5,.22)*X+Yn(a,.78,.26)*q+Yn(a,1,.22)*k}let S=0;for(let M=0;M<w;M++)S+=Math.abs(O[M]);const m=S>1e-9?qc/(S*H):0;return{N:w,ds:H,theta0:-Math.PI*.15+(o-.5)*Math.PI*.7,k(M){const U=M/(w-1),G=u&&U>.5?Math.PI:0,X=L*Math.cos(2*Math.PI*b*U+G);let q=(I+X)*l+O[M]*m;if(p&&U>.85){const k=(U-.85)/.15;q+=(v>=.5?1:-1)*(6+x*18)*Math.sin(k*Math.PI)}return q},step(M){return H*(1+r*.35*Math.sin(M*2.399))}}}function $c(e,t){let n=0,i=0;const o=[{x:n,y:i}];for(let a=0;a<e.N;a++){t+=e.k(a)*e.ds;const r=e.step(a);n+=Math.cos(t)*r,i+=Math.sin(t)*r,o.push({x:n,y:i})}return{pts:o,theta:t}}function jc(e,t,n=null){const i=[];let o=null;for(let a=0;a<e.length;a++){const r=e[a];(!o||Math.hypot(r.x-o.x,r.y-o.y)>=t)&&(i.push(r),n?.push(a),o=r)}return i}const Zc=.35,Jc=1,Qc=.4,xr=e=>Math.atan2(Math.sin(e),Math.cos(e));function ef(e,t,n,i,o,a=5,r=null,s=1){let c=null,f=0,_=0;const l=[{x:0,y:0}],u=[];for(const x of t){const g=Kc(e,x);if(!g)continue;u.push({walkIdx:l.length-1,syl:x}),c=c===null?g.theta0:c+xr(g.theta0-c)*Zc;const{pts:h,theta:b}=$c(g,c);c=b;const y=h[h.length-1],w=Math.hypot(y.x,y.y);if(w<1e-6)continue;let H=1/0,I=-1/0,L=1/0,O=-1/0;for(const q of h)q.x<H&&(H=q.x),q.x>I&&(I=q.x),q.y<L&&(L=q.y),q.y>O&&(O=q.y);const S=Math.atan2(y.y,y.x),m=-xr(S)*Jc,M=Math.cos(m),U=Math.sin(m),G=1/Math.max(w,Math.max(I-H,O-L)*Qc);for(let q=1;q<h.length;q++){const k=h[q].x*G,Q=h[q].y*G;l.push({x:f+(k*M-Q*U),y:_+(k*U+Q*M)})}const X=l[l.length-1];f=X.x,_=X.y,c+=m}if(l.length<2)return r&&(r.starts=[]),[];const p=[],v=jc(l.map(x=>({x:n+x.x*o*s,y:i+x.y*o})),a,p);if(r){const x=[0];for(let h=1;h<v.length;h++)x.push(x[h-1]+Math.hypot(v[h].x-v[h-1].x,v[h].y-v[h-1].y));let g=0;r.starts=u.map(({walkIdx:h,syl:b})=>{for(;g<p.length-1&&p[g]<h;)g++;return{px0:x[g],syl:b}})}return v}let ia=1/0;function c0(e){ia=e>0?e:1/0}function Eo(e=2,t=window.innerWidth,n=window.innerHeight){const i=Math.min(window.devicePixelRatio||1,e);return isFinite(ia)?Math.min(i,Math.max(1,Math.sqrt(ia/Math.max(1,t*n)))):i}const ha=Math.PI*2;function tn(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function kt(...e){let t=2166136261;for(const n of e){const i=String(n);for(let o=0;o<i.length;o++)t=Math.imul(t^i.charCodeAt(o),16777619)>>>0;t=Math.imul(t^44,16777619)>>>0}return t>>>0}const Rt=(e,t,n)=>t+e()*(n-t);function zs(e=1){const t=n=>{const i=Math.sin((n+e)*127.1)*43758.5453;return i-Math.floor(i)};return n=>{const i=Math.floor(n),o=n-i,a=o*o*(3-2*o);return t(i)*(1-a)+t(i+1)*a}}function Ws(e,t){if(e.length<2)return e.map(a=>({x:a.x,y:a.y}));const n=[{x:e[0].x,y:e[0].y}];let i=n[0],o=0;for(let a=1;a<e.length;a++){let r=e[a].x,s=e[a].y,c=Math.hypot(r-i.x,s-i.y);for(;o+c>=t;){const f=(t-o)/c;i={x:i.x+(r-i.x)*f,y:i.y+(s-i.y)*f},n.push(i),c=Math.hypot(r-i.x,s-i.y),o=0}o+=c,i={x:r,y:s}}return n}function oa(e,t){let n=e;for(let i=0;i<t&&!(n.length<3);i++){const o=[n[0]];for(let a=1;a<n.length-1;a++)o.push({x:(n[a-1].x+n[a].x+n[a+1].x)/3,y:(n[a-1].y+n[a].y+n[a+1].y)/3});o.push(n[n.length-1]),n=o}return n}const aa=(e,t)=>Math.max(0,Math.round(e/t));function To(e){for(let t=0;t<e.length;t++){const n=e[Math.max(0,t-1)],i=e[Math.min(e.length-1,t+1)],o=Math.atan2(i.y-n.y,i.x-n.x);e[t].angle=o,e[t].nx=Math.cos(o+Math.PI/2),e[t].ny=Math.sin(o+Math.PI/2)}return e}function _n(e,t){if(!t||t.length===0)return null;if(t.length===1)return{...t[0]};e=Math.max(0,Math.min(t.length-1,e));const n=Math.floor(e),i=e-n,o=t[n],a=t[Math.min(t.length-1,n+1)];let r=a.angle-o.angle;r=Math.atan2(Math.sin(r),Math.cos(r));const s=o.angle+r*i;return{x:o.x+(a.x-o.x)*i,y:o.y+(a.y-o.y)*i,angle:s,nx:Math.cos(s+Math.PI/2),ny:Math.sin(s+Math.PI/2)}}function tf(e){return[{px0:0,seed:e}]}function nf(e,t){let n=0;for(;n+1<e.length&&e[n+1].px0<=t;)n++;return n}const of=e=>e*e*(3-2*e);function co(e,t,n,i){const o=nf(e,t),a=t-e[o].px0,r=i(o,a);if(o>0&&n>0&&a<n){const s=i(o-1,t-e[o-1].px0);return s+(r-s)*of(a/n)}return r}const pa=(e,t,n)=>Math.min(t+1<e.length?e[t+1].px0:1/0,n),Xs=e=>(e>>>0)%9973;function Er(e,t){const n=Math.sin(t*12.9898+Xs(e)*78.233)*43758.5453;return(n-Math.floor(n))*2-1}function Bi(e,t,n,i=0,o=null){const[a,r]=e.companions,s=a+Math.floor(tn(kt(i,"comp"))()*(r-a+1));return{id:t,birth:n,seed:i,plan:o?.length?o:tf(i),nc:s,raw:[],spine:null,spineInk:null,compPolys:[],compPlan:null,decor:[],orbs:[],segCache:null}}function In(e,t,n,i){const o=e.raw[e.raw.length-1];return o&&Math.hypot(n-o.x,i-o.y)<t.minDist||e.raw.length>=t.maxRaw?!1:(e.raw.push({x:n,y:i}),!0)}function af(e,t){const n=Ws(e,t.spacing);return To(oa(n,aa(t.spineSmooth,t.spacing)))}function rf(e,t,n){const i=tn(kt(e.seed,"comp"));i();const o=[];for(let a=0;a<t;a++)o.push({amp:Rt(i,n.wanderAmp[0],n.wanderAmp[1]),wanderLen:Rt(i,n.wanderLen[0],n.wanderLen[1]),weaveAmp:Rt(i,n.weaveAmp[0],n.weaveAmp[1]),weaveLen:Rt(i,n.weaveLen[0],n.weaveLen[1]),weavePhase:Rt(i,0,ha),nz:zs(Rt(i,0,999)),swirly:i()>=n.noSwirlChance});return o}function sf(e,t,n,i){const{plan:o}=e,a=[];for(let r=0;r<o.length&&a.length<i.maxSwirls;r++){if(!e.segCache.comps[r][t].swirly)continue;const s=tn(kt(o[r].seed,"event",t)),c=pa(o,r,n);let f=o[r].px0,_=Rt(s,i.eventGap[0],i.eventGap[1]);for(;a.length<i.maxSwirls&&f+_<=c;){if(f+=_,_=Rt(s,i.eventGap[0],i.eventGap[1]),s()>i.eventProb)continue;const l=Rt(s,i.swirlSpan[0],i.swirlSpan[1]);a.push({c:f+l+Rt(s,0,i.spacing*6),span:l,R:Rt(s,i.swirlRadius[0],i.swirlRadius[1]),turns:Rt(s,i.swirlTurns[0],i.swirlTurns[1]),dir:s()<.5?1:-1,phase:Rt(s,0,ha)})}}return a}function lf(e,t,n){if(!n.decor)return[];const{plan:i}=e,o=[];for(let a=0;a<i.length;a++){const r=tn(kt(i[a].seed,"decor")),s=pa(i,a,t);let c=i[a].px0,f=Rt(r,n.decorGap[0],n.decorGap[1]);for(;c+f<=s;)c+=f,f=Rt(r,n.decorGap[0],n.decorGap[1]),o.push({px:c,off:Rt(r,-n.decorSpread,n.decorSpread),jx:Rt(r,-4,4),jy:Rt(r,-4,4),r:Rt(r,n.decorRadius[0],n.decorRadius[1]),x:0,y:0})}return o}function cf(e,t,n){const i=n.orb;if(!i?.on)return[];const{plan:o}=e,a=[];for(let r=0;r<o.length;r++){const s=pa(o,r,t);if(Array.isArray(o[r].orbs)){o[r].orbs.forEach((u,p)=>{const v=o[r].px0+u.at;v>s||a.push({px:v,off:u.off??0,r:u.r,fill:u.fill,auto:!!u.auto,rays:u.rays,width:u.width,spikes:u.spikes,seed:kt(o[r].seed,"orb",p),x:0,y:0})});continue}const c=tn(kt(o[r].seed,"orb"));let f=o[r].px0,_=Rt(c,i.gap[0],i.gap[1]),l=0;for(;f+_<=s;){f+=_,_=Rt(c,i.gap[0],i.gap[1]);const u=c()<=i.prob,p={px:f,off:Rt(c,-i.spread,i.spread),r:Rt(c,i.radius[0],i.radius[1]),seed:kt(o[r].seed,"orb",l++),x:0,y:0};u&&a.push(p)}}return a}function Tr(e,t,n){const i=(t.length-1)*n.spacing;for(const o of e){const a=_n(Math.min(o.px,i)/n.spacing,t);a&&(o.x=a.x+a.nx*o.off+(o.jx??0),o.y=a.y+a.ny*o.off+(o.jy??0),o.ang=a.angle)}}const ff=40;function uf(e,t,n){for(const i of e){if(!i.auto||!i.off)continue;const o=_n(Math.min(i.px,(t.length-1)*n.spacing)/n.spacing,t);if(!o)continue;const a=Math.abs(i.off)+i.r,r=a*a,s=Math.min(t.length,Math.floor((i.px+ff)/n.spacing)+1),c=f=>{const _=o.x+o.nx*i.off*f,l=o.y+o.ny*i.off*f;let u=0;for(let p=0;p<s;p++){const v=t[p].x-_,x=t[p].y-l;v*v+x*x<r&&u++}return u};c(-1)<c(1)&&(i.off=-i.off,i.x=o.x+o.nx*i.off+(i.jx??0),i.y=o.y+o.ny*i.off+(i.jy??0))}}function df(e,t,n){const i=n.spineFx,{plan:o}=e;let a=0;const r=i.roughen;r?.on&&r.size&&(a+=co(o,t,n.segBlend,(c,f)=>{const _=f/r.gap,l=Math.floor(_),u=_-l,p=Er(o[c].seed,l),v=Er(o[c].seed,l+1),x=r.mode==="corner"?u:(1-Math.cos(u*Math.PI))*.5;return(p+(v-p)*x)*r.size}));const s=i.puckerBloat;return s?.on&&s.amount&&(a+=co(o,t,n.segBlend,(c,f)=>{const _=f/s.gap%1,l=Math.sin(_*Math.PI);return s.amount>0?s.amount*l:-s.amount*(1-l)*(1-l)})),a}function hf(e,t,n){const i=n.spineFx;if(!i||!(i.roughen?.on||i.puckerBloat?.on))return null;const o=n.spacing,a=t.map((r,s)=>{const c=df(e,s*o,n);return{x:r.x+r.nx*c,y:r.y+r.ny*c}});return To(a)}function pf(e,t,n,i){const o=i.goo.reach;if(!Array.isArray(o))return o;const a=t==="comp"&&e.compPlan?e.compPlan:e.plan,r=e.segCache?.reachNz;return r?co(a,n,i.segBlend,(s,c)=>o[0]+(o[1]-o[0])*r[s](c/i.goo.reachLen)):(o[0]+o[1])*.5}function _f(e,t,n,i,o){const a=o.spacing,s=(e.length-1)*a-o.headLag;if(s<o.compStep*4)return[];const c=oa(e.map(b=>({x:b.x,y:b.y})),aa(o.compBaseSmooth,a)),f=[0];for(let b=1;b<c.length;b++)f.push(f[b-1]+Math.hypot(c[b].x-c[b-1].x,c[b].y-c[b-1].y));const _=b=>{const y=Math.max(0,Math.min(c.length-1,b/a)),w=Math.floor(y);return w>=c.length-1?f[c.length-1]:f[w]+(f[w+1]-f[w])*(y-w)},l=To(Ws(c,a)),u=(l.length-1)*a,p=t.plan.map(b=>({px0:_(b.px0),seed:b.seed}));t.compPlan=p;const v=i.map(b=>({...b,c:_(b.c)})),x=t.segCache.comps,g=[],h=Math.min(s,u);for(let b=0;b<=h;b+=o.compStep){const y=_n(b/a,l),w=co(p,b,o.segBlend,(L,O)=>{const S=x[L][n],m=O/S.wanderLen,M=S.amp*1.6*(S.nz(m)-S.nz(m+111.3)),U=S.weaveAmp*Math.sin(O/S.weaveLen*ha+S.weavePhase);return M+U});let H=y.nx*w,I=y.ny*w;for(const L of v){const O=(b-L.c)/L.span;if(O<=-1||O>=1)continue;const S=Math.cos(O*Math.PI/2)**2,m=L.phase+L.dir*(O+1)*Math.PI*L.turns;H+=Math.cos(m)*L.R*S,I+=Math.sin(m)*L.R*S}g.push({x:y.x+H,y:y.y+I})}return oa(g,aa(o.compSmooth,o.compStep))}function Kn(e,t){if(e.raw.length<2){e.spine=null,e.spineInk=null,e.compPolys=[];return}const n=af(e.raw,t),i=(n.length-1)*t.spacing;e.segCache={comps:e.plan.map(o=>rf(o,e.nc,t)),reachNz:e.plan.map(o=>zs(Xs(kt(o.seed,"reach"))))},e.decor=lf(e,i,t),Tr(e.decor,n,t),e.orbs=cf(e,i,t),Tr(e.orbs,n,t),uf(e.orbs,n,t),e.spine=n,e.spineInk=hf(e,n,t),e.compPolys=[];for(let o=0;o<e.nc;o++){const a=_f(n,e,o,sf(e,o,i,t),t);a.length>=2&&e.compPolys.push(a)}e.stretch&&mf(e)}function mf(e){const{x0:t,sx:n}=e.stretch;if(n===1)return;const i=a=>t+(a-t)*n,o=a=>To(a.map(r=>({x:i(r.x),y:r.y})));e.spine=o(e.spine),e.spineInk&&(e.spineInk=o(e.spineInk)),e.compPolys=e.compPolys.map(a=>a.map(r=>({x:i(r.x),y:r.y})));for(const a of[...e.decor,...e.orbs])a.x=i(a.x),a.ang!=null&&(a.ang=Math.atan2(Math.sin(a.ang),Math.cos(a.ang)*n))}const qs=()=>Math.random()*4294967296>>>0;let fo=qs();const f0=()=>fo;function u0(e=null){return fo=e==null||!Number.isFinite(e)?qs():e>>>0,fo}const uo=(...e)=>tn(kt(fo,...e)),xt=32,gf=9,Mr=.8,vf=2.4,Ar=2,br=7,Si=12,Hi=[[0,8],[.33,9.5],[.5,15],[.75,17],[1,19]],Sf=1.5*Math.PI,xf=20;function Ef(e){let t=1;for(;t<Hi.length-1&&e>Hi[t][0];)t++;const[n,i]=Hi[t-1],[o,a]=Hi[t];return i+(a-i)*Math.min(1,Math.max(0,(e-n)/(o-n)))}function Tf(e,t){const n=da(e,t);if(!n?.pos)return[Si,0];const[i,o]=n.pos;return[Ef(o),i*Sf]}const Mf=`#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Af=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif
#define PI      3.14159265
#define MAX_SYL ${xt}
#define COLOR_BLEND_K ${xf.toFixed(1)}

uniform vec2  u_resolution;
uniform float u_time;
uniform int   u_sylCount;
uniform vec2  u_pos[MAX_SYL];
uniform vec4  u_cells[MAX_SYL];
uniform vec4  u_prev[MAX_SYL];
uniform float u_morphT[MAX_SYL];
uniform float u_waveT[MAX_SYL];
uniform float u_radii[MAX_SYL];
uniform float u_sminK;
uniform float u_f3Norm[MAX_SYL];
uniform vec2  u_ripple[MAX_SYL];     // 종성 → 잔물결 (r 주파수, 위상) — JS jongRipple()
uniform vec2  u_ripplePrev[MAX_SYL]; // 모프 시작값 (u_prev 와 같은 역할)

out vec4 fragColor;

float rand(vec3 p){
  float sd = dot(p, vec3(13.1313, 17.3535, 31.2323));
  float sv = sin(sd) * 45678.54321;
  return fract(sv);
}

float chladniVal(float m, float n, float theta, float r) {
  float A = cos(m * theta) * cos(n * PI * r);
  float B = cos(n * theta) * cos(m * PI * r);
  return abs(A - B);
}

float chladniAtUV(vec4 params, vec2 p, vec2 sylPos, float aspect, float radius) {
  vec2 delta = p - sylPos;
  delta.x   *= aspect;
  float r     = length(delta) / radius;
  float theta = atan(delta.y, delta.x);
  return chladniVal(params.x, params.y, theta, r);
}

float smin(float a, float b, float k) {
  k *= 4.0;
  float h = max(k - abs(a - b), 0.0);
  return min(a, b) - h * h * 0.25 / k;
}

float eio(float t) {
  return t < 0.5 ? 2.0*t*t : -1.0+(4.0-2.0*t)*t;
}

vec4 interpParams(int i) {
  float mt = eio(clamp(u_morphT[i], 0.0, 1.0));
  return mix(u_prev[i], u_cells[i], mt);
}

vec3 calcNormal(int i, vec2 uv, float aspect, float hsc) {
  vec4  params = interpParams(i);
  vec2  pos    = u_pos[i];
  float radius = u_radii[i];
  vec2  e      = vec2(0.003, 0.0);
  float h0 = chladniAtUV(params, uv,       pos, aspect, radius) * hsc;
  float h1 = chladniAtUV(params, uv+e.xy,  pos, aspect, radius) * hsc;
  float h2 = chladniAtUV(params, uv+e.yx,  pos, aspect, radius) * hsc;
  return normalize(cross(
    vec3(uv+e.xy, h1) - vec3(uv, h0),
    vec3(uv+e.yx, h2) - vec3(uv, h0)
  ));
}

float sylSDF(int i, vec2 p, float aspect) {
  float radius = u_radii[i];
  vec2  delta  = p - u_pos[i];
  delta.x     *= aspect;

  float dist  = length(delta);
  float r     = dist / radius;
  float theta = atan(delta.y, delta.x);

  vec4  params  = interpParams(i);
  float m       = params.x;
  float n       = params.y;
  float wt      = u_waveT[i];

  float waveEnv = exp(-wt * 3.2);
  float waveSin = sin(wt * 8.0 * PI);
  float waveAmp = waveEnv * waveSin * 0.5;

  float d = chladniVal(m, n, theta, r);
  d *= 1.0 + waveAmp * 0.4;

  // sine 방식 — r 주파수·위상은 종성 (받침 없으면 12, 0)
  vec2  rip  = mix(u_ripplePrev[i], u_ripple[i], eio(clamp(u_morphT[i], 0.0, 1.0)));
  float disp = sin(r * rip.x + theta * 2.0 + rip.y) * 0.9; //0.4, 1.4
  //noise 방식 (rand 활용)
  float disp2 = rand(vec3(floor(delta * 270.0), 0.0)) * 0.05;
  // 선에 필압 같은 효과
  float disp3 = cos(r * 2.0 + theta * 2.0) * 0.48;

  d += disp;
  d += disp2;
  d += disp3;

  float outside = max(0.0, r*0.9 - 1.0) * 2.0; //r*2.0, 0.8
  return d + outside + 0.2; // offset (실험 중)
}

// ── 컬러 등고선 ─────────────────────────────────────────────────────────────
vec3 hue2rgb(float h) {
  float r = abs(h * 6.0 - 3.0) - 1.0;
  float g = 2.0 - abs(h * 6.0 - 2.0);
  float b = 2.0 - abs(h * 6.0 - 4.0);
  return clamp(vec3(r, g, b), 0.0, 1.0);
}

// 컬러 등고선 — 초성 값 기반 (고정 팔레트 없음)
// t=0: 마디선 (가장 진함)  t=1: 흰 배경
// choX (조음위치) → hue  |  choZ (긴장도) → 채도
vec3 heatmap(float t, float choX, float choZ) {
  vec3  hue   = hue2rgb(choX * 0.82);         // 조음위치 → 색상
  float vivid = 0.20 + choZ * 0.80;           // 긴장도 → 채도
  vec3  peak  = mix(vec3(0.65), hue, vivid);  // 포화 색
  vec3  dark  = peak * 0.15;                  // 마디선: 어둡게
  dark = peak * 1.5;
  if (t < 0.35) {
    return mix(dark, peak, t / 0.35);
  } else {
    return mix(peak, vec3(1.0), (t - 0.35) / 0.65);
  }
}

vec3 heatmap2(float t, float choX, float choZ) {
  vec3  hue   = hue2rgb(choX * 0.82);
  float vivid = 0.20 + choZ * 0.80;
  vec3  peak  = mix(vec3(0.65), hue, vivid);
  vec3  dark  = peak * 0.15;
  float midT = 0.15;
  if (t > midT) {
    return mix(dark, peak, t / midT);
  } else {
    return mix(peak, vec3(1.0), (t - midT) / 0.65);
  }
}

//현재 사용
vec3 heatmap3(float t, float choX, float choZ) {
  vec3  hue   = hue2rgb(choX * 0.82); // 0.82
  float vivid = 0.05 + choZ * 0.50;
  vec3  peak  = mix(vec3(0.95), hue, vivid);
  vec3  dark  = peak * 1.5; //0.15, 3.15, 1.15
  float midT = 0.1; //0.1
  if (t < midT) {
    return mix(dark, peak, t / midT);
  } else {
    return mix(peak, vec3(0.9804, 0.9882, 1.0), (t - midT) / 0.65); // #bg color (조절 1)
  }
}

void main() {
  int count = u_sylCount;
  if (count < 1) { fragColor = vec4(0.0); return; }   // premultiplied — 흰색을 남기면 배경을 칠한다

  vec2  uv     = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y) / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;

  // 그레인 - 현재 사용 안함
  float shk_a = rand(vec3(uv, .0)) * 2. * PI;
  float shk_r = rand(vec3(uv, 1.)) * .005;
  vec2 shk = vec2(cos(shk_a), sin(shk_a)) * shk_r;
  //uv += shk;

  // ── 색 = 단어 원마다 고유 색, 원 경계 근처만 섞기 (2026-10-28) ─────────────────────
  // 예전엔 choX/choZ를 (0.5, 0.33)에서 시작해 SDF 가중치 1/(d²) 로 평균했다. 원 하나면 그 결과가
  //   (choX + 0.5·(d²+0.001), choZ + 0.33·(d²+0.001)) — 마디선에서 멀수록 초성과 무관하게 올라가는 몫이 지금 룩의 색 띠다.
  // 원이 여럿이면 가중치 합이 커져 그 몫이 줄고 초성끼리 평균이 돼서, 문장 안 단어 원들이 단독일 때보다 바래고 비슷해졌다.
  // 이제 초성 값은 가장 가까운 원(원 중심까지 거리 / 반경)을 따르고 경계에서만 COLOR_BLEND_K 폭으로 섞으며,
  // 색 띠 몫은 합친 무늬 d로 얹는다 — 원 하나면 예전과 픽셀까지 같다
  float d       = 1e9;
  float choXAcc = 0.0;
  float choZAcc = 0.0;
  float totalW  = 0.0;

  float dnMin = 1e9; // 가장 가까운 원까지 거리 / 반경
  for (int i = 0; i < MAX_SYL; i++) {
    if (i >= count) break;
    vec2 dl = uv - u_pos[i];
    dl.x   *= aspect;
    dnMin   = min(dnMin, length(dl) / u_radii[i]);
  }

  for (int i = 0; i < MAX_SYL; i++) {
    if (i >= count) break;
    float di   = sylSDF(i, uv, aspect);
    vec4  cp   = interpParams(i);
    vec2  dl   = uv - u_pos[i];
    dl.x      *= aspect;
    float dn   = length(dl) / u_radii[i];
    float w    = exp(-(dn - dnMin) * COLOR_BLEND_K); // 가장 가까운 원 = 1 (언더플로 없음)
    choXAcc   += cp.z * w;
    choZAcc   += cp.w * w;
    totalW    += w;
    d = smin(d, di, u_sminK);
  }
  choXAcc = choXAcc / totalW + 0.5 * (d * d + 0.001);
  choZAcc = choZAcc / totalW + 0.33 * (d * d + 0.001);

  // presence: per-slot smoothstep 후 max 합산
  float presence = 0.0;
  for (int i = 0; i < MAX_SYL; i++) {
    if (i >= count) break;
    float radius = u_radii[i];
    vec2  delta  = uv - u_pos[i];
    delta.x     *= aspect;
    presence = max(presence, smoothstep(radius * 1.2, radius * 0.6, length(delta)));
  }
  if (presence < 0.001) { fragColor = vec4(0.0); return; }

  // ── fake normal (F3 → 기복 강도) ─────────────────────────────────────────
  vec3  nrmAcc = vec3(0.0);
  float nrmW   = 0.0;
  for (int i = 0; i < MAX_SYL; i++) {
    if (i >= count) break;
    float di  = sylSDF(i, uv, aspect);
    float w   = 1.0 / (di * di + 0.001);
    float hsc = mix(3.0, 7.0, u_f3Norm[i]);
    nrmAcc   += calcNormal(i, uv, aspect, hsc) * w;
    nrmW     += w;
  }
  vec3 nrm = normalize(nrmAcc / max(nrmW, 0.001));

  vec3 light = vec3(0.5, 0.8, 1.0);
  vec3  lightDir = normalize(light);
  float diff     = clamp(dot(nrm, lightDir), 0.0, 1.0);
  float spec     = pow(max(dot(reflect(-lightDir, nrm), vec3(0.0, 0.0, 1.0)), 0.0), 32.0);

  // ── 컬러 등고선 ──────────────────────────────────────────────────────────
  // d=0: 마디선, d 클수록 → 흰 배경
  // 3.0 스케일: 등온선 폭 조절 (높일수록 색 띠가 좁아짐)
  float t   = clamp(d * 3.0, 0.0, 1.0);
  vec3  col = heatmap3(t, choXAcc, choZAcc);

  // fake normal 조명 (heatmap 색조 보존, 가볍게)
  col = col * (0.82 + 0.18 * diff);
  col = clamp(col + spec * 0.12, 0.0, 1.0);

  // ── 흑백 등고선 ──────────────────────────────────────
  float fw      = fwidth(d) * 0.8;
  float lineStr = 1.0 - smoothstep(0.0, fw, abs(d));
  float band    = abs(fract(d * 1.5) - 0.5) * 2.0;
  float bandStr = (1.0 - smoothstep(0.0, fw * 2.0, band)) * 0.18;
  float dark    = clamp(lineStr + bandStr, 0.0, 1.0);
  dark = lineStr; // 등고선만
  // heatmap 위에 검은 등고선 오버레이
  col = mix(col, vec3(0.0), dark);
  // ────────────────────────────────────────────────────────────────────────

  // ⚠️ 캔버스 컨텍스트가 premultipliedAlpha:true(기본값)다 — RGB를 알파로 미리 곱해서
  //    내보내야 한다. 안 그러면 합성기가 canvasRGB + dest*(1-canvasA) 로 섞으면서
  //    presence가 작은 자리마다 col이 그대로 더해져 **배경 위에 흰 상자**가 생긴다.
  //    (배경이 흰색이던 시절엔 안 보였고, TD 투명 합성으로 오면서 드러났다)
  fragColor = vec4(col * presence, presence);
}
`;function bf(e,t=.5){const n=Ar-1,i=1+(e-250)/650*n;return Math.max(1,Math.min(Ar,i+(t-.5)*.6))}function Rf(e){const t=br-1;return Math.max(1,Math.min(br,1+(e-580)/2020*t))}function Rr(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(console.error("[sora] Shader error:",e.getShaderInfoLog(i)),e.deleteShader(i),null)}function yf(e,t,n){const i=Rr(e,e.VERTEX_SHADER,t),o=Rr(e,e.FRAGMENT_SHADER,n);if(!i||!o)return null;const a=e.createProgram();return e.attachShader(a,i),e.attachShader(a,o),e.linkProgram(a),e.getProgramParameter(a,e.LINK_STATUS)?a:(console.error("[sora] Link error:",e.getProgramInfoLog(a)),null)}class wf{constructor(){this._canvas=null,this._gl=null,this._prog=null,this._locs={},this._raf=null,this._startT=performance.now(),this._ownCanvas=!1,this._cells=Array.from({length:xt},()=>[2,3,.5,.33]),this._prevCells=Array.from({length:xt},()=>[2,3,.5,.33]),this._positions=Array.from({length:xt},()=>[.5,.5]),this._radii=Array(xt).fill(.1),this._morphStart=Array(xt).fill(-999),this._waveStart=Array(xt).fill(-999),this._f3Norms=Array(xt).fill(.5),this._ripple=Array.from({length:xt},()=>[Si,0]),this._prevRipple=Array.from({length:xt},()=>[Si,0]),this._frozen=Array(xt).fill(!1),this._wordPositions=new Map,this._wordRadii=new Map,this._rect=null,this.sylSize=150,this._sylCount=0,this._sminK=.06,this.lineHeightRatio=1.5,this.maxWords=gf,this.spreadX=1,this.spreadY=1,this.knobFields={spacing:"spreadX",leading:"spreadY"},this.knobRange={leading:[.8,1.3]}}_sizeMult(){return this.sylSize/(this._ctlBase?.sylSize??this.sylSize)}_spread([t,n]){const i=this._rect,o=i?(i.x+i.w/2)/window.innerWidth:.5,a=i?(i.y+i.h/2)/window.innerHeight:.5;return[o+(t-o)*this.spreadX,a+(n-a)*this.spreadY]}async init(t){t?this._canvas=t:(this._canvas=document.createElement("canvas"),this._canvas.style.cssText="position:fixed;top:0;left:0;width:100vw;height:100vh;",document.body.appendChild(this._canvas),this._ownCanvas=!0),this._resize(),window.addEventListener("resize",this._onResize);const n=this._canvas.getContext("webgl2",{preserveDrawingBuffer:!0});if(!n){console.error("[sora] WebGL2 not supported");return}if(this._gl=n,this._prog=yf(n,Mf,Af),!this._prog)return;n.useProgram(this._prog),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);const i=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),n.STATIC_DRAW);const o=n.getAttribLocation(this._prog,"position");n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0),this._locs={res:n.getUniformLocation(this._prog,"u_resolution"),time:n.getUniformLocation(this._prog,"u_time"),count:n.getUniformLocation(this._prog,"u_sylCount"),sminK:n.getUniformLocation(this._prog,"u_sminK")};for(let a=0;a<xt;a++)this._locs[`pos_${a}`]=n.getUniformLocation(this._prog,`u_pos[${a}]`),this._locs[`cell_${a}`]=n.getUniformLocation(this._prog,`u_cells[${a}]`),this._locs[`prev_${a}`]=n.getUniformLocation(this._prog,`u_prev[${a}]`),this._locs[`morph_${a}`]=n.getUniformLocation(this._prog,`u_morphT[${a}]`),this._locs[`wave_${a}`]=n.getUniformLocation(this._prog,`u_waveT[${a}]`),this._locs[`f3_${a}`]=n.getUniformLocation(this._prog,`u_f3Norm[${a}]`),this._locs[`rad_${a}`]=n.getUniformLocation(this._prog,`u_radii[${a}]`),this._locs[`rip_${a}`]=n.getUniformLocation(this._prog,`u_ripple[${a}]`),this._locs[`ripPrev_${a}`]=n.getUniformLocation(this._prog,`u_ripplePrev[${a}]`);this._raf=requestAnimationFrame(this._animate)}setRect(t){this._rect=t??null}wordAnchors(){const t=window.innerWidth,n=window.innerHeight;return(this._slotWordIds??[]).map((i,o)=>({wordId:i,x:this._positions[o][0]*t,y:this._positions[o][1]*n,r:this._radii[o]*n}))}pendingAnchor(t){const[n,i]=this._spread(this._wordPositions.get(t)??this._wordPos(t)),o=(this._wordRadii.get(t)??this._wordRadius(t))*this._sizeMult();return{wordId:t,x:n*window.innerWidth,y:i*window.innerHeight,r:o*window.innerHeight}}_wordPos(t){const i=uo("sora-pos",t);return this._toRect(.22+i()*(1-.22*2),.22+i()*(1-.22*2))}_wordRadius(t){const n=this._rect?this._rect.h/window.innerHeight:1;return(this._ctlBase?.sylSize??this.sylSize)/550*n*(uo("sora-r",t)()*.75+.25)}_toRect(t,n){const i=this._rect;return i?[(i.x+t*i.w)/window.innerWidth,(i.y+n*i.h)/window.innerHeight]:[t,n]}update(t,n,i){if(!i)return;const o=(performance.now()-this._startT)/1e3,a=new Map;(t??[]).forEach((c,f)=>{const _=c.wordId??0;a.has(_)||a.set(_,[]),a.get(_).push({syl:c,pos:n[f]??[.5,.5]})});const r=[...a.keys()].sort((c,f)=>c-f),s=Math.min(r.length,this.maxWords,xt);for(const c of r)this._wordPositions.has(c)||this._wordPositions.set(c,this._wordPos(c)),this._wordRadii.has(c)||this._wordRadii.set(c,this._wordRadius(c));for(const c of this._wordPositions.keys())a.has(c)||(this._wordPositions.delete(c),this._wordRadii.delete(c));for(let c=0;c<s;c++){const f=r[c],_=a.get(f),l=_[_.length-1],u=r.some(m=>m>f);if(this._frozen[c]=u,this._positions[c]=this._spread(this._wordPositions.get(f)),this._radii[c]=this._wordRadii.get(f)*this._sizeMult(),u)continue;const p=i[l.syl.jung],v=i[l.syl.cho]?.cho;if(!p?.pos)continue;const[x,g]=p.pos,h=v?.pos?.[0]??.5,b=v?.pos?.[2]??.33,y=p.pos[2]??2500,w=Math.max(0,Math.min(1,(y-2080)/1120));this._f3Norms[c]=w;const H=[bf(x,h),Rf(g),h,b],I=this._cells[c],L=Tf(i,l.syl.jong),O=this._ripple[c];if(H.some((m,M)=>Math.abs(m-I[M])>.01)||L.some((m,M)=>Math.abs(m-O[M])>.01)){const m=o-this._morphStart[c],M=Math.min(m/Mr,1),U=M<.5?2*M*M:-1+(4-2*M)*M,G=this._prevCells[c];this._prevCells[c]=I.map((q,k)=>G[k]+(q-G[k])*U),this._cells[c]=H;const X=this._prevRipple[c];this._prevRipple[c]=O.map((q,k)=>X[k]+(q-X[k])*U),this._ripple[c]=L,this._morphStart[c]=o,this._waveStart[c]=o}}this._sylCount=s,this._slotWordIds=r.slice(0,s);for(let c=s;c<xt;c++)this._frozen[c]=!1}async flushQueue(){for(let t=0;t<xt;t++)this._prevCells[t]=[...this._cells[t]],this._prevRipple[t]=[...this._ripple[t]],this._morphStart[t]=-999,this._waveStart[t]=-999;await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t)))}captureFrame(){return!this._gl||!this._canvas?null:(this._render(),this._canvas.toDataURL("image/png"))}clearAccum(){this._cells=Array.from({length:xt},()=>[2,3,.5,.33]),this._prevCells=Array.from({length:xt},()=>[2,3,.5,.33]),this._positions=Array.from({length:xt},()=>[.5,.5]),this._radii=Array(xt).fill(.1),this._morphStart=Array(xt).fill(-999),this._waveStart=Array(xt).fill(-999),this._f3Norms=Array(xt).fill(.5),this._ripple=Array.from({length:xt},()=>[Si,0]),this._prevRipple=Array.from({length:xt},()=>[Si,0]),this._frozen=Array(xt).fill(!1),this._wordPositions.clear(),this._wordRadii.clear(),this._slotWordIds=[],this._sylCount=0,this._render()}dispose(){cancelAnimationFrame(this._raf),window.removeEventListener("resize",this._onResize),this._ownCanvas&&this._canvas?.parentNode&&this._canvas.parentNode.removeChild(this._canvas),this._gl&&this._prog&&this._gl.deleteProgram(this._prog),this._gl=null}_animate=()=>{this._raf=requestAnimationFrame(this._animate),this._render()};_render(){const t=this._gl;if(!t)return;const n=(performance.now()-this._startT)/1e3,i=this._locs;t.viewport(0,0,this._canvas.width,this._canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(i.res,this._canvas.width,this._canvas.height),t.uniform1f(i.time,n),t.uniform1i(i.count,this._sylCount),t.uniform1f(i.sminK,this._sminK);for(let o=0;o<xt;o++){const a=this._cells[o],r=this._prevCells[o],s=this._positions[o],c=Math.min((n-this._morphStart[o])/Mr,1),f=Math.min((n-this._waveStart[o])/vf,1);t.uniform2f(i[`pos_${o}`],s[0],s[1]),t.uniform4f(i[`cell_${o}`],a[0],a[1],a[2],a[3]),t.uniform4f(i[`prev_${o}`],r[0],r[1],r[2],r[3]),t.uniform1f(i[`morph_${o}`],c),t.uniform1f(i[`wave_${o}`],f),t.uniform1f(i[`f3_${o}`],this._f3Norms[o]),t.uniform1f(i[`rad_${o}`],this._radii[o]),t.uniform2fv(i[`rip_${o}`],this._ripple[o]),t.uniform2fv(i[`ripPrev_${o}`],this._prevRipple[o])}t.drawArrays(t.TRIANGLES,0,6)}_resize(){if(!this._canvas)return;const t=Eo(2);this._canvas.width=window.innerWidth*t,this._canvas.height=window.innerHeight*t}_onResize=()=>{this._resize()}}const vn=11102230246251565e-32,Wt=134217729,Cf=(3+8*vn)*vn;function Bo(e,t,n,i,o){let a,r,s,c,f=t[0],_=i[0],l=0,u=0;_>f==_>-f?(a=f,f=t[++l]):(a=_,_=i[++u]);let p=0;if(l<e&&u<n)for(_>f==_>-f?(r=f+a,s=a-(r-f),f=t[++l]):(r=_+a,s=a-(r-_),_=i[++u]),a=r,s!==0&&(o[p++]=s);l<e&&u<n;)_>f==_>-f?(r=a+f,c=r-a,s=a-(r-c)+(f-c),f=t[++l]):(r=a+_,c=r-a,s=a-(r-c)+(_-c),_=i[++u]),a=r,s!==0&&(o[p++]=s);for(;l<e;)r=a+f,c=r-a,s=a-(r-c)+(f-c),f=t[++l],a=r,s!==0&&(o[p++]=s);for(;u<n;)r=a+_,c=r-a,s=a-(r-c)+(_-c),_=i[++u],a=r,s!==0&&(o[p++]=s);return(a!==0||p===0)&&(o[p++]=a),p}function Lf(e,t){let n=t[0];for(let i=1;i<e;i++)n+=t[i];return n}function Ci(e){return new Float64Array(e)}const Pf=(3+16*vn)*vn,If=(2+12*vn)*vn,Uf=(9+64*vn)*vn*vn,$n=Ci(4),yr=Ci(8),wr=Ci(12),Cr=Ci(16),qt=Ci(4);function Df(e,t,n,i,o,a,r){let s,c,f,_,l,u,p,v,x,g,h,b,y,w,H,I,L,O;const S=e-o,m=n-o,M=t-a,U=i-a;w=S*U,u=Wt*S,p=u-(u-S),v=S-p,u=Wt*U,x=u-(u-U),g=U-x,H=v*g-(w-p*x-v*x-p*g),I=M*m,u=Wt*M,p=u-(u-M),v=M-p,u=Wt*m,x=u-(u-m),g=m-x,L=v*g-(I-p*x-v*x-p*g),h=H-L,l=H-h,$n[0]=H-(h+l)+(l-L),b=w+h,l=b-w,y=w-(b-l)+(h-l),h=y-I,l=y-h,$n[1]=y-(h+l)+(l-I),O=b+h,l=O-b,$n[2]=b-(O-l)+(h-l),$n[3]=O;let G=Lf(4,$n),X=If*r;if(G>=X||-G>=X||(l=e-S,s=e-(S+l)+(l-o),l=n-m,f=n-(m+l)+(l-o),l=t-M,c=t-(M+l)+(l-a),l=i-U,_=i-(U+l)+(l-a),s===0&&c===0&&f===0&&_===0)||(X=Uf*r+Cf*Math.abs(G),G+=S*_+U*s-(M*f+m*c),G>=X||-G>=X))return G;w=s*U,u=Wt*s,p=u-(u-s),v=s-p,u=Wt*U,x=u-(u-U),g=U-x,H=v*g-(w-p*x-v*x-p*g),I=c*m,u=Wt*c,p=u-(u-c),v=c-p,u=Wt*m,x=u-(u-m),g=m-x,L=v*g-(I-p*x-v*x-p*g),h=H-L,l=H-h,qt[0]=H-(h+l)+(l-L),b=w+h,l=b-w,y=w-(b-l)+(h-l),h=y-I,l=y-h,qt[1]=y-(h+l)+(l-I),O=b+h,l=O-b,qt[2]=b-(O-l)+(h-l),qt[3]=O;const q=Bo(4,$n,4,qt,yr);w=S*_,u=Wt*S,p=u-(u-S),v=S-p,u=Wt*_,x=u-(u-_),g=_-x,H=v*g-(w-p*x-v*x-p*g),I=M*f,u=Wt*M,p=u-(u-M),v=M-p,u=Wt*f,x=u-(u-f),g=f-x,L=v*g-(I-p*x-v*x-p*g),h=H-L,l=H-h,qt[0]=H-(h+l)+(l-L),b=w+h,l=b-w,y=w-(b-l)+(h-l),h=y-I,l=y-h,qt[1]=y-(h+l)+(l-I),O=b+h,l=O-b,qt[2]=b-(O-l)+(h-l),qt[3]=O;const k=Bo(q,yr,4,qt,wr);w=s*_,u=Wt*s,p=u-(u-s),v=s-p,u=Wt*_,x=u-(u-_),g=_-x,H=v*g-(w-p*x-v*x-p*g),I=c*f,u=Wt*c,p=u-(u-c),v=c-p,u=Wt*f,x=u-(u-f),g=f-x,L=v*g-(I-p*x-v*x-p*g),h=H-L,l=H-h,qt[0]=H-(h+l)+(l-L),b=w+h,l=b-w,y=w-(b-l)+(h-l),h=y-I,l=y-h,qt[1]=y-(h+l)+(l-I),O=b+h,l=O-b,qt[2]=b-(O-l)+(h-l),qt[3]=O;const Q=Bo(k,wr,4,qt,Cr);return Cr[Q-1]}function Gi(e,t,n,i,o,a){const r=(t-a)*(n-o),s=(e-o)*(i-a),c=r-s,f=Math.abs(r+s);return Math.abs(c)>=Pf*f?c:-Df(e,t,n,i,o,a,f)}const Lr=Math.pow(2,-52),ki=new Uint32Array(512);class ho{static from(t,n=Hf,i=Gf){const o=t.length,a=new Float64Array(o*2);for(let r=0;r<o;r++){const s=t[r];a[2*r]=n(s),a[2*r+1]=i(s)}return new ho(a)}constructor(t){const n=t.length>>1;if(n>0&&typeof t[0]!="number")throw new Error("Expected coords to contain numbers.");this.coords=t;const i=Math.max(2*n-5,0);this._triangles=new Uint32Array(i*3),this._halfedges=new Int32Array(i*3),this._hashSize=Math.ceil(Math.sqrt(n)),this._hullPrev=new Uint32Array(n),this._hullNext=new Uint32Array(n),this._hullTri=new Uint32Array(n),this._hullHash=new Int32Array(this._hashSize),this._ids=new Uint32Array(n),this._dists=new Float64Array(n),this.trianglesLen=0,this._cx=0,this._cy=0,this._hullStart=0,this.hull=this._triangles,this.triangles=this._triangles,this.halfedges=this._halfedges,this.update()}update(){const{coords:t,_hullPrev:n,_hullNext:i,_hullTri:o,_hullHash:a}=this,r=t.length>>1;let s=1/0,c=1/0,f=-1/0,_=-1/0;for(let S=0;S<r;S++){const m=t[2*S],M=t[2*S+1];m<s&&(s=m),M<c&&(c=M),m>f&&(f=m),M>_&&(_=M),this._ids[S]=S}const l=(s+f)/2,u=(c+_)/2;let p=0,v=0,x=0;for(let S=0,m=1/0;S<r;S++){const M=Ho(l,u,t[2*S],t[2*S+1]);M<m&&(p=S,m=M)}const g=t[2*p],h=t[2*p+1];for(let S=0,m=1/0;S<r;S++){if(S===p)continue;const M=Ho(g,h,t[2*S],t[2*S+1]);M<m&&M>0&&(v=S,m=M)}let b=t[2*v],y=t[2*v+1],w=1/0;for(let S=0;S<r;S++){if(S===p||S===v)continue;const m=Of(g,h,b,y,t[2*S],t[2*S+1]);m<w&&(x=S,w=m)}let H=t[2*x],I=t[2*x+1];if(w===1/0){for(let M=0;M<r;M++)this._dists[M]=t[2*M]-t[0]||t[2*M+1]-t[1];ni(this._ids,this._dists,0,r-1);const S=new Uint32Array(r);let m=0;for(let M=0,U=-1/0;M<r;M++){const G=this._ids[M],X=this._dists[G];X>U&&(S[m++]=G,U=X)}this.hull=S.subarray(0,m),this.triangles=new Uint32Array(0),this.halfedges=new Int32Array(0);return}if(Gi(g,h,b,y,H,I)<0){const S=v,m=b,M=y;v=x,b=H,y=I,x=S,H=m,I=M}const L=Bf(g,h,b,y,H,I);this._cx=L.x,this._cy=L.y;for(let S=0;S<r;S++)this._dists[S]=Ho(t[2*S],t[2*S+1],L.x,L.y);ni(this._ids,this._dists,0,r-1),this._hullStart=p;let O=3;i[p]=n[x]=v,i[v]=n[p]=x,i[x]=n[v]=p,o[p]=0,o[v]=1,o[x]=2,a.fill(-1),a[this._hashKey(g,h)]=p,a[this._hashKey(b,y)]=v,a[this._hashKey(H,I)]=x,this.trianglesLen=0,this._addTriangle(p,v,x,-1,-1,-1);for(let S=0,m=0,M=0;S<this._ids.length;S++){const U=this._ids[S],G=t[2*U],X=t[2*U+1];if(S>0&&Math.abs(G-m)<=Lr&&Math.abs(X-M)<=Lr||(m=G,M=X,U===p||U===v||U===x))continue;let q=0;for(let be=0,Ne=this._hashKey(G,X);be<this._hashSize&&(q=a[(Ne+be)%this._hashSize],!(q!==-1&&q!==i[q]));be++);q=n[q];let k=q,Q;for(;Q=i[k],Gi(G,X,t[2*k],t[2*k+1],t[2*Q],t[2*Q+1])>=0;)if(k=Q,k===q){k=-1;break}if(k===-1)continue;let Z=this._addTriangle(k,U,i[k],-1,-1,o[k]);o[U]=this._legalize(Z+2),o[k]=Z,O++;let ce=i[k];for(;Q=i[ce],Gi(G,X,t[2*ce],t[2*ce+1],t[2*Q],t[2*Q+1])<0;)Z=this._addTriangle(ce,U,Q,o[U],-1,o[ce]),o[U]=this._legalize(Z+2),i[ce]=ce,O--,ce=Q;if(k===q)for(;Q=n[k],Gi(G,X,t[2*Q],t[2*Q+1],t[2*k],t[2*k+1])<0;)Z=this._addTriangle(Q,U,k,-1,o[k],o[Q]),this._legalize(Z+2),o[Q]=Z,i[k]=k,O--,k=Q;this._hullStart=n[U]=k,i[k]=n[ce]=U,i[U]=ce,a[this._hashKey(G,X)]=U,a[this._hashKey(t[2*k],t[2*k+1])]=k}this.hull=new Uint32Array(O);for(let S=0,m=this._hullStart;S<O;S++)this.hull[S]=m,m=i[m];this.triangles=this._triangles.subarray(0,this.trianglesLen),this.halfedges=this._halfedges.subarray(0,this.trianglesLen)}_hashKey(t,n){return Math.floor(Nf(t-this._cx,n-this._cy)*this._hashSize)%this._hashSize}_legalize(t){const{_triangles:n,_halfedges:i,coords:o}=this;let a=0,r=0;for(;;){const s=i[t],c=t-t%3;if(r=c+(t+2)%3,s===-1){if(a===0)break;t=ki[--a];continue}const f=s-s%3,_=c+(t+1)%3,l=f+(s+2)%3,u=n[r],p=n[t],v=n[_],x=n[l];if(Ff(o[2*u],o[2*u+1],o[2*p],o[2*p+1],o[2*v],o[2*v+1],o[2*x],o[2*x+1])){n[t]=x,n[s]=u;const h=i[l];if(h===-1){let y=this._hullStart;do{if(this._hullTri[y]===l){this._hullTri[y]=t;break}y=this._hullPrev[y]}while(y!==this._hullStart)}this._link(t,h),this._link(s,i[r]),this._link(r,l);const b=f+(s+1)%3;a<ki.length&&(ki[a++]=b)}else{if(a===0)break;t=ki[--a]}}return r}_link(t,n){this._halfedges[t]=n,n!==-1&&(this._halfedges[n]=t)}_addTriangle(t,n,i,o,a,r){const s=this.trianglesLen;return this._triangles[s]=t,this._triangles[s+1]=n,this._triangles[s+2]=i,this._link(s,o),this._link(s+1,a),this._link(s+2,r),this.trianglesLen+=3,s}}function Nf(e,t){const n=e/(Math.abs(e)+Math.abs(t));return(t>0?3-n:1+n)/4}function Ho(e,t,n,i){const o=e-n,a=t-i;return o*o+a*a}function Ff(e,t,n,i,o,a,r,s){const c=e-r,f=t-s,_=n-r,l=i-s,u=o-r,p=a-s,v=c*c+f*f,x=_*_+l*l,g=u*u+p*p;return c*(l*g-x*p)-f*(_*g-x*u)+v*(_*p-l*u)<0}function Of(e,t,n,i,o,a){const r=n-e,s=i-t,c=o-e,f=a-t,_=r*r+s*s,l=c*c+f*f,u=.5/(r*f-s*c),p=(f*_-s*l)*u,v=(r*l-c*_)*u;return p*p+v*v}function Bf(e,t,n,i,o,a){const r=n-e,s=i-t,c=o-e,f=a-t,_=r*r+s*s,l=c*c+f*f,u=.5/(r*f-s*c),p=e+(f*_-s*l)*u,v=t+(r*l-c*_)*u;return{x:p,y:v}}function ni(e,t,n,i){if(i-n<=20)for(let o=n+1;o<=i;o++){const a=e[o],r=t[a];let s=o-1;for(;s>=n&&t[e[s]]>r;)e[s+1]=e[s--];e[s+1]=a}else{const o=n+i>>1;let a=n+1,r=i;pi(e,o,a),t[e[n]]>t[e[i]]&&pi(e,n,i),t[e[a]]>t[e[i]]&&pi(e,a,i),t[e[n]]>t[e[a]]&&pi(e,n,a);const s=e[a],c=t[s];for(;;){do a++;while(t[e[a]]<c);do r--;while(t[e[r]]>c);if(r<a)break;pi(e,a,r)}e[n+1]=e[r],e[r]=s,i-a+1>=r-n?(ni(e,t,a,i),ni(e,t,n,r-1)):(ni(e,t,n,r-1),ni(e,t,a,i))}}function pi(e,t,n){const i=e[t];e[t]=e[n],e[n]=i}function Hf(e){return e[0]}function Gf(e){return e[1]}const Pr=1e-6;class On{constructor(){this._x0=this._y0=this._x1=this._y1=null,this._=""}moveTo(t,n){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._+="Z")}lineTo(t,n){this._+=`L${this._x1=+t},${this._y1=+n}`}arc(t,n,i){t=+t,n=+n,i=+i;const o=t+i,a=n;if(i<0)throw new Error("negative radius");this._x1===null?this._+=`M${o},${a}`:(Math.abs(this._x1-o)>Pr||Math.abs(this._y1-a)>Pr)&&(this._+="L"+o+","+a),i&&(this._+=`A${i},${i},0,1,1,${t-i},${n}A${i},${i},0,1,1,${this._x1=o},${this._y1=a}`)}rect(t,n,i,o){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${+i}v${+o}h${-i}Z`}value(){return this._||null}}class ra{constructor(){this._=[]}moveTo(t,n){this._.push([t,n])}closePath(){this._.push(this._[0].slice())}lineTo(t,n){this._.push([t,n])}value(){return this._.length?this._:null}}class kf{constructor(t,[n,i,o,a]=[0,0,960,500]){if(!((o=+o)>=(n=+n))||!((a=+a)>=(i=+i)))throw new Error("invalid bounds");this.delaunay=t,this._circumcenters=new Float64Array(t.points.length*2),this.vectors=new Float64Array(t.points.length*2),this.xmax=o,this.xmin=n,this.ymax=a,this.ymin=i,this._init()}update(){return this.delaunay.update(),this._init(),this}_init(){const{delaunay:{points:t,hull:n,triangles:i},vectors:o}=this;let a,r;const s=this.circumcenters=this._circumcenters.subarray(0,i.length/3*2);for(let x=0,g=0,h=i.length,b,y;x<h;x+=3,g+=2){const w=i[x]*2,H=i[x+1]*2,I=i[x+2]*2,L=t[w],O=t[w+1],S=t[H],m=t[H+1],M=t[I],U=t[I+1],G=S-L,X=m-O,q=M-L,k=U-O,Q=(G*k-X*q)*2;if(Math.abs(Q)<1e-9){if(a===void 0){a=r=0;for(const ce of n)a+=t[ce*2],r+=t[ce*2+1];a/=n.length,r/=n.length}const Z=1e9*Math.sign((a-L)*k-(r-O)*q);b=(L+M)/2-Z*k,y=(O+U)/2+Z*q}else{const Z=1/Q,ce=G*G+X*X,be=q*q+k*k;b=L+(k*ce-X*be)*Z,y=O+(G*be-q*ce)*Z}s[g]=b,s[g+1]=y}let c=n[n.length-1],f,_=c*4,l,u=t[2*c],p,v=t[2*c+1];o.fill(0);for(let x=0;x<n.length;++x)c=n[x],f=_,l=u,p=v,_=c*4,u=t[2*c],v=t[2*c+1],o[f+2]=o[_]=p-v,o[f+3]=o[_+1]=u-l}render(t){const n=t==null?t=new On:void 0,{delaunay:{halfedges:i,inedges:o,hull:a},circumcenters:r,vectors:s}=this;if(a.length<=1)return null;for(let _=0,l=i.length;_<l;++_){const u=i[_];if(u<_)continue;const p=Math.floor(_/3)*2,v=Math.floor(u/3)*2,x=r[p],g=r[p+1],h=r[v],b=r[v+1];this._renderSegment(x,g,h,b,t)}let c,f=a[a.length-1];for(let _=0;_<a.length;++_){c=f,f=a[_];const l=Math.floor(o[f]/3)*2,u=r[l],p=r[l+1],v=c*4,x=this._project(u,p,s[v+2],s[v+3]);x&&this._renderSegment(u,p,x[0],x[1],t)}return n&&n.value()}renderBounds(t){const n=t==null?t=new On:void 0;return t.rect(this.xmin,this.ymin,this.xmax-this.xmin,this.ymax-this.ymin),n&&n.value()}renderCell(t,n){const i=n==null?n=new On:void 0,o=this._clip(t);if(o===null||!o.length)return;n.moveTo(o[0],o[1]);let a=o.length;for(;o[0]===o[a-2]&&o[1]===o[a-1]&&a>1;)a-=2;for(let r=2;r<a;r+=2)(o[r]!==o[r-2]||o[r+1]!==o[r-1])&&n.lineTo(o[r],o[r+1]);return n.closePath(),i&&i.value()}*cellPolygons(){const{delaunay:{points:t}}=this;for(let n=0,i=t.length/2;n<i;++n){const o=this.cellPolygon(n);o&&(o.index=n,yield o)}}cellPolygon(t){const n=new ra;return this.renderCell(t,n),n.value()}_renderSegment(t,n,i,o,a){let r;const s=this._regioncode(t,n),c=this._regioncode(i,o);s===0&&c===0?(a.moveTo(t,n),a.lineTo(i,o)):(r=this._clipSegment(t,n,i,o,s,c))&&(a.moveTo(r[0],r[1]),a.lineTo(r[2],r[3]))}contains(t,n,i){return n=+n,n!==n||(i=+i,i!==i)?!1:this.delaunay._step(t,n,i)===t}*neighbors(t){const n=this._clip(t);if(n)for(const i of this.delaunay.neighbors(t)){const o=this._clip(i);if(o){e:for(let a=0,r=n.length;a<r;a+=2)for(let s=0,c=o.length;s<c;s+=2)if(n[a]===o[s]&&n[a+1]===o[s+1]&&n[(a+2)%r]===o[(s+c-2)%c]&&n[(a+3)%r]===o[(s+c-1)%c]){yield i;break e}}}}_cell(t){const{circumcenters:n,delaunay:{inedges:i,halfedges:o,triangles:a}}=this,r=i[t];if(r===-1)return null;const s=[];let c=r;do{const f=Math.floor(c/3);if(s.push(n[f*2],n[f*2+1]),c=c%3===2?c-2:c+1,a[c]!==t)break;c=o[c]}while(c!==r&&c!==-1);return s}_clip(t){if(t===0&&this.delaunay.hull.length===1)return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];const n=this._cell(t);if(n===null)return null;const{vectors:i}=this,o=t*4;return this._simplify(i[o]||i[o+1]?this._clipInfinite(t,n,i[o],i[o+1],i[o+2],i[o+3]):this._clipFinite(t,n))}_clipFinite(t,n){const i=n.length;let o=null,a,r,s=n[i-2],c=n[i-1],f,_=this._regioncode(s,c),l,u=0;for(let p=0;p<i;p+=2)if(a=s,r=c,s=n[p],c=n[p+1],f=_,_=this._regioncode(s,c),f===0&&_===0)l=u,u=0,o?o.push(s,c):o=[s,c];else{let v,x,g,h,b;if(f===0){if((v=this._clipSegment(a,r,s,c,f,_))===null)continue;[x,g,h,b]=v}else{if((v=this._clipSegment(s,c,a,r,_,f))===null)continue;[h,b,x,g]=v,l=u,u=this._edgecode(x,g),l&&u&&this._edge(t,l,u,o,o.length),o?o.push(x,g):o=[x,g]}l=u,u=this._edgecode(h,b),l&&u&&this._edge(t,l,u,o,o.length),o?o.push(h,b):o=[h,b]}if(o)l=u,u=this._edgecode(o[0],o[1]),l&&u&&this._edge(t,l,u,o,o.length);else if(this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2))return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];return o}_clipSegment(t,n,i,o,a,r){const s=a<r;for(s&&([t,n,i,o,a,r]=[i,o,t,n,r,a]);;){if(a===0&&r===0)return s?[i,o,t,n]:[t,n,i,o];if(a&r)return null;let c,f,_=a||r;_&8?(c=t+(i-t)*(this.ymax-n)/(o-n),f=this.ymax):_&4?(c=t+(i-t)*(this.ymin-n)/(o-n),f=this.ymin):_&2?(f=n+(o-n)*(this.xmax-t)/(i-t),c=this.xmax):(f=n+(o-n)*(this.xmin-t)/(i-t),c=this.xmin),a?(t=c,n=f,a=this._regioncode(t,n)):(i=c,o=f,r=this._regioncode(i,o))}}_clipInfinite(t,n,i,o,a,r){let s=Array.from(n),c;if((c=this._project(s[0],s[1],i,o))&&s.unshift(c[0],c[1]),(c=this._project(s[s.length-2],s[s.length-1],a,r))&&s.push(c[0],c[1]),s=this._clipFinite(t,s))for(let f=0,_=s.length,l,u=this._edgecode(s[_-2],s[_-1]);f<_;f+=2)l=u,u=this._edgecode(s[f],s[f+1]),l&&u&&(f=this._edge(t,l,u,s,f),_=s.length);else this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2)&&(s=[this.xmin,this.ymin,this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax]);return s}_edge(t,n,i,o,a){for(;n!==i;){let r,s;switch(n){case 5:n=4;continue;case 4:n=6,r=this.xmax,s=this.ymin;break;case 6:n=2;continue;case 2:n=10,r=this.xmax,s=this.ymax;break;case 10:n=8;continue;case 8:n=9,r=this.xmin,s=this.ymax;break;case 9:n=1;continue;case 1:n=5,r=this.xmin,s=this.ymin;break}(o[a]!==r||o[a+1]!==s)&&this.contains(t,r,s)&&(o.splice(a,0,r,s),a+=2)}return a}_project(t,n,i,o){let a=1/0,r,s,c;if(o<0){if(n<=this.ymin)return null;(r=(this.ymin-n)/o)<a&&(c=this.ymin,s=t+(a=r)*i)}else if(o>0){if(n>=this.ymax)return null;(r=(this.ymax-n)/o)<a&&(c=this.ymax,s=t+(a=r)*i)}if(i>0){if(t>=this.xmax)return null;(r=(this.xmax-t)/i)<a&&(s=this.xmax,c=n+(a=r)*o)}else if(i<0){if(t<=this.xmin)return null;(r=(this.xmin-t)/i)<a&&(s=this.xmin,c=n+(a=r)*o)}return[s,c]}_edgecode(t,n){return(t===this.xmin?1:t===this.xmax?2:0)|(n===this.ymin?4:n===this.ymax?8:0)}_regioncode(t,n){return(t<this.xmin?1:t>this.xmax?2:0)|(n<this.ymin?4:n>this.ymax?8:0)}_simplify(t){if(t&&t.length>4){for(let n=0;n<t.length;n+=2){const i=(n+2)%t.length,o=(n+4)%t.length;(t[n]===t[i]&&t[i]===t[o]||t[n+1]===t[i+1]&&t[i+1]===t[o+1])&&(t.splice(i,2),n-=2)}t.length||(t=null)}return t}}const Vf=2*Math.PI,jn=Math.pow;function zf(e){return e[0]}function Wf(e){return e[1]}function Xf(e){const{triangles:t,coords:n}=e;for(let i=0;i<t.length;i+=3){const o=2*t[i],a=2*t[i+1],r=2*t[i+2];if((n[r]-n[o])*(n[a+1]-n[o+1])-(n[a]-n[o])*(n[r+1]-n[o+1])>1e-10)return!1}return!0}function qf(e,t,n){return[e+Math.sin(e+t)*n,t+Math.cos(e-t)*n]}class _a{static from(t,n=zf,i=Wf,o){return new _a("length"in t?Yf(t,n,i,o):Float64Array.from(Kf(t,n,i,o)))}constructor(t){this._delaunator=new ho(t),this.inedges=new Int32Array(t.length/2),this._hullIndex=new Int32Array(t.length/2),this.points=this._delaunator.coords,this._init()}update(){return this._delaunator.update(),this._init(),this}_init(){const t=this._delaunator,n=this.points;if(t.hull&&t.hull.length>2&&Xf(t)){this.collinear=Int32Array.from({length:n.length/2},(u,p)=>p).sort((u,p)=>n[2*u]-n[2*p]||n[2*u+1]-n[2*p+1]);const c=this.collinear[0],f=this.collinear[this.collinear.length-1],_=[n[2*c],n[2*c+1],n[2*f],n[2*f+1]],l=1e-8*Math.hypot(_[3]-_[1],_[2]-_[0]);for(let u=0,p=n.length/2;u<p;++u){const v=qf(n[2*u],n[2*u+1],l);n[2*u]=v[0],n[2*u+1]=v[1]}this._delaunator=new ho(n)}else delete this.collinear;const i=this.halfedges=this._delaunator.halfedges,o=this.hull=this._delaunator.hull,a=this.triangles=this._delaunator.triangles,r=this.inedges.fill(-1),s=this._hullIndex.fill(-1);for(let c=0,f=i.length;c<f;++c){const _=a[c%3===2?c-2:c+1];(i[c]===-1||r[_]===-1)&&(r[_]=c)}for(let c=0,f=o.length;c<f;++c)s[o[c]]=c;o.length<=2&&o.length>0&&(this.triangles=new Int32Array(3).fill(-1),this.halfedges=new Int32Array(3).fill(-1),this.triangles[0]=o[0],r[o[0]]=1,o.length===2&&(r[o[1]]=0,this.triangles[1]=o[1],this.triangles[2]=o[1]))}voronoi(t){return new kf(this,t)}*neighbors(t){const{inedges:n,hull:i,_hullIndex:o,halfedges:a,triangles:r,collinear:s}=this;if(s){const l=s.indexOf(t);l>0&&(yield s[l-1]),l<s.length-1&&(yield s[l+1]);return}const c=n[t];if(c===-1)return;let f=c,_=-1;do{if(yield _=r[f],f=f%3===2?f-2:f+1,r[f]!==t)return;if(f=a[f],f===-1){const l=i[(o[t]+1)%i.length];l!==_&&(yield l);return}}while(f!==c)}find(t,n,i=0){if(t=+t,t!==t||(n=+n,n!==n))return-1;const o=i;let a;for(;(a=this._step(i,t,n))>=0&&a!==i&&a!==o;)i=a;return a}_step(t,n,i){const{inedges:o,hull:a,_hullIndex:r,halfedges:s,triangles:c,points:f}=this;if(o[t]===-1||!f.length)return(t+1)%(f.length>>1);let _=t,l=jn(n-f[t*2],2)+jn(i-f[t*2+1],2);const u=o[t];let p=u;do{let v=c[p];const x=jn(n-f[v*2],2)+jn(i-f[v*2+1],2);if(x<l&&(l=x,_=v),p=p%3===2?p-2:p+1,c[p]!==t)break;if(p=s[p],p===-1){if(p=a[(r[t]+1)%a.length],p!==v&&jn(n-f[p*2],2)+jn(i-f[p*2+1],2)<l)return p;break}}while(p!==u);return _}render(t){const n=t==null?t=new On:void 0,{points:i,halfedges:o,triangles:a}=this;for(let r=0,s=o.length;r<s;++r){const c=o[r];if(c<r)continue;const f=a[r]*2,_=a[c]*2;t.moveTo(i[f],i[f+1]),t.lineTo(i[_],i[_+1])}return this.renderHull(t),n&&n.value()}renderPoints(t,n){n===void 0&&(!t||typeof t.moveTo!="function")&&(n=t,t=null),n=n==null?2:+n;const i=t==null?t=new On:void 0,{points:o}=this;for(let a=0,r=o.length;a<r;a+=2){const s=o[a],c=o[a+1];t.moveTo(s+n,c),t.arc(s,c,n,0,Vf)}return i&&i.value()}renderHull(t){const n=t==null?t=new On:void 0,{hull:i,points:o}=this,a=i[0]*2,r=i.length;t.moveTo(o[a],o[a+1]);for(let s=1;s<r;++s){const c=2*i[s];t.lineTo(o[c],o[c+1])}return t.closePath(),n&&n.value()}hullPolygon(){const t=new ra;return this.renderHull(t),t.value()}renderTriangle(t,n){const i=n==null?n=new On:void 0,{points:o,triangles:a}=this,r=a[t*=3]*2,s=a[t+1]*2,c=a[t+2]*2;return n.moveTo(o[r],o[r+1]),n.lineTo(o[s],o[s+1]),n.lineTo(o[c],o[c+1]),n.closePath(),i&&i.value()}*trianglePolygons(){const{triangles:t}=this;for(let n=0,i=t.length/3;n<i;++n)yield this.trianglePolygon(n)}trianglePolygon(t){const n=new ra;return this.renderTriangle(t,n),n.value()}}function Yf(e,t,n,i){const o=e.length,a=new Float64Array(o*2);for(let r=0;r<o;++r){const s=e[r];a[r*2]=t.call(i,s,r,e),a[r*2+1]=n.call(i,s,r,e)}return a}function*Kf(e,t,n,i){let o=0;for(const a of e)yield t.call(i,a,o,e),yield n.call(i,a,o,e),++o}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ys(){let e=null,t=!1,n=null,i=null;function o(a,r){n(a,r),i=e.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(o),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function $f(e){const t=new WeakMap;function n(s,c){const f=s.array,_=s.usage,l=f.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,f,_),s.onUploadCallback();let p;if(f instanceof Float32Array)p=e.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=e.SHORT;else if(f instanceof Uint32Array)p=e.UNSIGNED_INT;else if(f instanceof Int32Array)p=e.INT;else if(f instanceof Int8Array)p=e.BYTE;else if(f instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:l}}function i(s,c,f){const _=c.array,l=c.updateRanges;if(e.bindBuffer(f,s),l.length===0)e.bufferSubData(f,0,_);else{l.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<l.length;p++){const v=l[u],x=l[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++u,l[u]=x)}l.length=u+1;for(let p=0,v=l.length;p<v;p++){const x=l[p];e.bufferSubData(f,x.start*_.BYTES_PER_ELEMENT,_,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=t.get(s);c&&(e.deleteBuffer(c.buffer),t.delete(s))}function r(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const _=t.get(s);(!_||_.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=t.get(s);if(f===void 0)t.set(s,n(s,c));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,s,c),f.version=s.version}}return{get:o,remove:a,update:r}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ou=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Su=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Eu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ru="gl_FragColor = linearToOutputTexel( gl_FragColor );",yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Uu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ou=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ku=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ku=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$u=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ju=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ad=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ud=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ad=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Od=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,th=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nh=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ih=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oh=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ah=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sh=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ch=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dh=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hh=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ph=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_h=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gh=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sh=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xh=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Th=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ah=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bh=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:jf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:eu,alphatest_pars_fragment:tu,aomap_fragment:nu,aomap_pars_fragment:iu,batching_pars_vertex:ou,batching_vertex:au,begin_vertex:ru,beginnormal_vertex:su,bsdfs:lu,iridescence_fragment:cu,bumpmap_pars_fragment:fu,clipping_planes_fragment:uu,clipping_planes_pars_fragment:du,clipping_planes_pars_vertex:hu,clipping_planes_vertex:pu,color_fragment:_u,color_pars_fragment:mu,color_pars_vertex:gu,color_vertex:vu,common:Su,cube_uv_reflection_fragment:xu,defaultnormal_vertex:Eu,displacementmap_pars_vertex:Tu,displacementmap_vertex:Mu,emissivemap_fragment:Au,emissivemap_pars_fragment:bu,colorspace_fragment:Ru,colorspace_pars_fragment:yu,envmap_fragment:wu,envmap_common_pars_fragment:Cu,envmap_pars_fragment:Lu,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:Vu,envmap_vertex:Iu,fog_vertex:Uu,fog_pars_vertex:Du,fog_fragment:Nu,fog_pars_fragment:Fu,gradientmap_pars_fragment:Ou,lightmap_pars_fragment:Bu,lights_lambert_fragment:Hu,lights_lambert_pars_fragment:Gu,lights_pars_begin:ku,lights_toon_fragment:zu,lights_toon_pars_fragment:Wu,lights_phong_fragment:Xu,lights_phong_pars_fragment:qu,lights_physical_fragment:Yu,lights_physical_pars_fragment:Ku,lights_fragment_begin:$u,lights_fragment_maps:ju,lights_fragment_end:Zu,logdepthbuf_fragment:Ju,logdepthbuf_pars_fragment:Qu,logdepthbuf_pars_vertex:ed,logdepthbuf_vertex:td,map_fragment:nd,map_pars_fragment:id,map_particle_fragment:od,map_particle_pars_fragment:ad,metalnessmap_fragment:rd,metalnessmap_pars_fragment:sd,morphinstance_vertex:ld,morphcolor_vertex:cd,morphnormal_vertex:fd,morphtarget_pars_vertex:ud,morphtarget_vertex:dd,normal_fragment_begin:hd,normal_fragment_maps:pd,normal_pars_fragment:_d,normal_pars_vertex:md,normal_vertex:gd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:Sd,clearcoat_normal_fragment_maps:xd,clearcoat_pars_fragment:Ed,iridescence_pars_fragment:Td,opaque_fragment:Md,packing:Ad,premultiplied_alpha_fragment:bd,project_vertex:Rd,dithering_fragment:yd,dithering_pars_fragment:wd,roughnessmap_fragment:Cd,roughnessmap_pars_fragment:Ld,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Id,shadowmap_vertex:Ud,shadowmask_pars_fragment:Dd,skinbase_vertex:Nd,skinning_pars_vertex:Fd,skinning_vertex:Od,skinnormal_vertex:Bd,specularmap_fragment:Hd,specularmap_pars_fragment:Gd,tonemapping_fragment:kd,tonemapping_pars_fragment:Vd,transmission_fragment:zd,transmission_pars_fragment:Wd,uv_pars_fragment:Xd,uv_pars_vertex:qd,uv_vertex:Yd,worldpos_vertex:Kd,background_vert:$d,background_frag:jd,backgroundCube_vert:Zd,backgroundCube_frag:Jd,cube_vert:Qd,cube_frag:eh,depth_vert:th,depth_frag:nh,distanceRGBA_vert:ih,distanceRGBA_frag:oh,equirect_vert:ah,equirect_frag:rh,linedashed_vert:sh,linedashed_frag:lh,meshbasic_vert:ch,meshbasic_frag:fh,meshlambert_vert:uh,meshlambert_frag:dh,meshmatcap_vert:hh,meshmatcap_frag:ph,meshnormal_vert:_h,meshnormal_frag:mh,meshphong_vert:gh,meshphong_frag:vh,meshphysical_vert:Sh,meshphysical_frag:xh,meshtoon_vert:Eh,meshtoon_frag:Th,points_vert:Mh,points_frag:Ah,shadow_vert:bh,shadow_frag:Rh,sprite_vert:yh,sprite_frag:wh},xe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},cn={basic:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:jt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:jt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:jt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:jt([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:jt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:jt([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:jt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:jt([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:jt([xe.common,xe.displacementmap,{referencePosition:{value:new Ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:jt([xe.lights,xe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};cn.physical={uniforms:jt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Vi={r:0,b:0,g:0},Un=new Gs,Ch=new oi;function Lh(e,t,n,i,o,a,r){const s=new Mt(0);let c=a===!0?0:1,f,_,l=null,u=0,p=null;function v(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?n:t).get(w)),w}function x(y){let w=!1;const H=v(y);H===null?h(s,c):H&&H.isColor&&(h(H,1),w=!0);const I=e.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(y,w){const H=v(w);H&&(H.isCubeTexture||H.mapping===xo)?(_===void 0&&(_=new gn(new Hs(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:fr(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(I,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),Un.copy(w.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),_.material.uniforms.envMap.value=H,_.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Ch.makeRotationFromEuler(Un)),_.material.toneMapped=Pt.getTransfer(H.colorSpace)!==Tt,(l!==H||u!==H.version||p!==e.toneMapping)&&(_.material.needsUpdate=!0,l=H,u=H.version,p=e.toneMapping),_.layers.enableAll(),y.unshift(_,_.geometry,_.material,0,0,null)):H&&H.isTexture&&(f===void 0&&(f=new gn(new ua(2,2),new wn({name:"BackgroundMaterial",uniforms:fr(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=H,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.toneMapped=Pt.getTransfer(H.colorSpace)!==Tt,H.matrixAutoUpdate===!0&&H.updateMatrix(),f.material.uniforms.uvTransform.value.copy(H.matrix),(l!==H||u!==H.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,l=H,u=H.version,p=e.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null))}function h(y,w){y.getRGB(Vi,Bs(e)),i.buffers.color.setClear(Vi.r,Vi.g,Vi.b,w,r)}function b(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,w=1){s.set(y),c=w,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(s,c)},render:x,addToRenderList:g,dispose:b}}function Ph(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=u(null);let a=o,r=!1;function s(m,M,U,G,X){let q=!1;const k=l(G,U,M);a!==k&&(a=k,f(a.object)),q=p(m,G,U,X),q&&v(m,G,U,X),X!==null&&t.update(X,e.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,w(m,M,U,G),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return e.createVertexArray()}function f(m){return e.bindVertexArray(m)}function _(m){return e.deleteVertexArray(m)}function l(m,M,U){const G=U.wireframe===!0;let X=i[m.id];X===void 0&&(X={},i[m.id]=X);let q=X[M.id];q===void 0&&(q={},X[M.id]=q);let k=q[G];return k===void 0&&(k=u(c()),q[G]=k),k}function u(m){const M=[],U=[],G=[];for(let X=0;X<n;X++)M[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:U,attributeDivisors:G,object:m,attributes:{},index:null}}function p(m,M,U,G){const X=a.attributes,q=M.attributes;let k=0;const Q=U.getAttributes();for(const Z in Q)if(Q[Z].location>=0){const be=X[Z];let Ne=q[Z];if(Ne===void 0&&(Z==="instanceMatrix"&&m.instanceMatrix&&(Ne=m.instanceMatrix),Z==="instanceColor"&&m.instanceColor&&(Ne=m.instanceColor)),be===void 0||be.attribute!==Ne||Ne&&be.data!==Ne.data)return!0;k++}return a.attributesNum!==k||a.index!==G}function v(m,M,U,G){const X={},q=M.attributes;let k=0;const Q=U.getAttributes();for(const Z in Q)if(Q[Z].location>=0){let be=q[Z];be===void 0&&(Z==="instanceMatrix"&&m.instanceMatrix&&(be=m.instanceMatrix),Z==="instanceColor"&&m.instanceColor&&(be=m.instanceColor));const Ne={};Ne.attribute=be,be&&be.data&&(Ne.data=be.data),X[Z]=Ne,k++}a.attributes=X,a.attributesNum=k,a.index=G}function x(){const m=a.newAttributes;for(let M=0,U=m.length;M<U;M++)m[M]=0}function g(m){h(m,0)}function h(m,M){const U=a.newAttributes,G=a.enabledAttributes,X=a.attributeDivisors;U[m]=1,G[m]===0&&(e.enableVertexAttribArray(m),G[m]=1),X[m]!==M&&(e.vertexAttribDivisor(m,M),X[m]=M)}function b(){const m=a.newAttributes,M=a.enabledAttributes;for(let U=0,G=M.length;U<G;U++)M[U]!==m[U]&&(e.disableVertexAttribArray(U),M[U]=0)}function y(m,M,U,G,X,q,k){k===!0?e.vertexAttribIPointer(m,M,U,X,q):e.vertexAttribPointer(m,M,U,G,X,q)}function w(m,M,U,G){x();const X=G.attributes,q=U.getAttributes(),k=M.defaultAttributeValues;for(const Q in q){const Z=q[Q];if(Z.location>=0){let ce=X[Q];if(ce===void 0&&(Q==="instanceMatrix"&&m.instanceMatrix&&(ce=m.instanceMatrix),Q==="instanceColor"&&m.instanceColor&&(ce=m.instanceColor)),ce!==void 0){const be=ce.normalized,Ne=ce.itemSize,Xe=t.get(ce);if(Xe===void 0)continue;const ft=Xe.buffer,ee=Xe.type,pe=Xe.bytesPerElement,Ie=ee===e.INT||ee===e.UNSIGNED_INT||ce.gpuType===Us;if(ce.isInterleavedBufferAttribute){const Me=ce.data,ke=Me.stride,tt=ce.offset;if(Me.isInstancedInterleavedBuffer){for(let Ge=0;Ge<Z.locationSize;Ge++)h(Z.location+Ge,Me.meshPerAttribute);m.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ge=0;Ge<Z.locationSize;Ge++)g(Z.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let Ge=0;Ge<Z.locationSize;Ge++)y(Z.location+Ge,Ne/Z.locationSize,ee,be,ke*pe,(tt+Ne/Z.locationSize*Ge)*pe,Ie)}else{if(ce.isInstancedBufferAttribute){for(let Me=0;Me<Z.locationSize;Me++)h(Z.location+Me,ce.meshPerAttribute);m.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Me=0;Me<Z.locationSize;Me++)g(Z.location+Me);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let Me=0;Me<Z.locationSize;Me++)y(Z.location+Me,Ne/Z.locationSize,ee,be,Ne*pe,Ne/Z.locationSize*Me*pe,Ie)}}else if(k!==void 0){const be=k[Q];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(Z.location,be);break;case 3:e.vertexAttrib3fv(Z.location,be);break;case 4:e.vertexAttrib4fv(Z.location,be);break;default:e.vertexAttrib1fv(Z.location,be)}}}}b()}function H(){O();for(const m in i){const M=i[m];for(const U in M){const G=M[U];for(const X in G)_(G[X].object),delete G[X];delete M[U]}delete i[m]}}function I(m){if(i[m.id]===void 0)return;const M=i[m.id];for(const U in M){const G=M[U];for(const X in G)_(G[X].object),delete G[X];delete M[U]}delete i[m.id]}function L(m){for(const M in i){const U=i[M];if(U[m.id]===void 0)continue;const G=U[m.id];for(const X in G)_(G[X].object),delete G[X];delete U[m.id]}}function O(){S(),r=!0,a!==o&&(a=o,f(a.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:O,resetDefaultState:S,dispose:H,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Ih(e,t,n){let i;function o(f){i=f}function a(f,_){e.drawArrays(i,f,_),n.update(_,i,1)}function r(f,_,l){l!==0&&(e.drawArraysInstanced(i,f,_,l),n.update(_,i,l))}function s(f,_,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,_,0,l);let p=0;for(let v=0;v<l;v++)p+=_[v];n.update(p,i,1)}function c(f,_,l,u){if(l===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<f.length;v++)r(f[v],_[v],u[v]);else{p.multiDrawArraysInstancedWEBGL(i,f,0,_,0,u,0,l);let v=0;for(let x=0;x<l;x++)v+=_[x]*u[x];n.update(v,i,1)}}this.setMode=o,this.render=a,this.renderInstances=r,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Uh(e,t,n,i){let o;function a(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");o=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(L){return!(L!==rn&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(L){const O=L===vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==yn&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==bn&&!O)}function c(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=n.precision!==void 0?n.precision:"highp";const _=c(f);_!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",_,"instead."),f=_);const l=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),H=v>0,I=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:H,maxSamples:I}}function Dh(e){const t=this;let n=null,i=0,o=!1,a=!1;const r=new Zl,s=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const p=l.length!==0||u||i!==0||o;return o=u,i=l.length,p},this.beginShadows=function(){a=!0,_(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(l,u){n=_(l,u,0)},this.setState=function(l,u,p){const v=l.clippingPlanes,x=l.clipIntersection,g=l.clipShadows,h=e.get(l);if(!o||v===null||v.length===0||a&&!g)a?_(null):f();else{const b=a?0:i,y=b*4;let w=h.clippingState||null;c.value=w,w=_(v,u,y,p);for(let H=0;H!==y;++H)w[H]=n[H];h.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function f(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function _(l,u,p,v){const x=l!==null?l.length:0;let g=null;if(x!==0){if(g=c.value,v!==!0||g===null){const h=p+x*4,b=u.matrixWorldInverse;s.getNormalMatrix(b),(g===null||g.length<h)&&(g=new Float32Array(h));for(let y=0,w=p;y!==x;++y,w+=4)r.copy(l[y]).applyMatrix4(b,s),r.normal.toArray(g,w),g[w+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Nh(e){let t=new WeakMap;function n(r,s){return s===ta?r.mapping=Ri:s===na&&(r.mapping=ai),r}function i(r){if(r&&r.isTexture){const s=r.mapping;if(s===ta||s===na)if(t.has(r)){const c=t.get(r).texture;return n(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const f=new pc(c.height);return f.fromEquirectangularTexture(e,r),t.set(r,f),r.addEventListener("dispose",o),n(f.texture,r.mapping)}else return null}}return r}function o(r){const s=r.target;s.removeEventListener("dispose",o);const c=t.get(s);c!==void 0&&(t.delete(s),c.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const ii=4,Ir=[.125,.215,.35,.446,.526,.582],Fn=20,Go=new Vs,Ur=new Mt;let ko=null,Vo=0,zo=0,Wo=!1;const Nn=(1+Math.sqrt(5))/2,Zn=1/Nn,Dr=[new Ve(-Nn,Zn,0),new Ve(Nn,Zn,0),new Ve(-Zn,0,Nn),new Ve(Zn,0,Nn),new Ve(0,Nn,-Zn),new Ve(0,Nn,Zn),new Ve(-1,1,-1),new Ve(1,1,-1),new Ve(-1,1,1),new Ve(1,1,1)],Fh=new Ve;class Nr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,o=100,a={}){const{size:r=256,position:s=Fh}=a;ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,o,c,s),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Br(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Or(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Vo,zo),this._renderer.xr.enabled=Wo,t.scissorTest=!1,zi(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ri||t.mapping===ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:vo,format:rn,colorSpace:So,depthBuffer:!1},o=Fr(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fr(t,n,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oh(a)),this._blurMaterial=Bh(a,t,n)}return o}_compileMaterial(t){const n=new gn(this._lodPlanes[0],t);this._renderer.compile(n,Go)}_sceneToCubeUV(t,n,i,o,a){const c=new Zi(90,1,n,i),f=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,p=l.toneMapping;l.getClearColor(Ur),l.toneMapping=Rn,l.autoClear=!1;const v=new vc({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),x=new gn(new Hs,v);let g=!1;const h=t.background;h?h.isColor&&(v.color.copy(h),t.background=null,g=!0):(v.color.copy(Ur),g=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(c.up.set(0,f[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+_[b],a.y,a.z)):y===1?(c.up.set(0,0,f[b]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+_[b],a.z)):(c.up.set(0,f[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+_[b]));const w=this._cubeSize;zi(o,y*w,b>2?w:0,w,w),l.setRenderTarget(o),g&&l.render(x,c),l.render(t,c)}x.geometry.dispose(),x.material.dispose(),l.toneMapping=p,l.autoClear=u,t.background=h}_textureToCubeUV(t,n){const i=this._renderer,o=t.mapping===Ri||t.mapping===ai;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Br()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Or());const a=o?this._cubemapMaterial:this._equirectMaterial,r=new gn(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=t;const c=this._cubeSize;zi(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(r,Go)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Dr[(o-a-1)%Dr.length];this._blur(t,a-1,a,r,s)}n.autoClear=i}_blur(t,n,i,o,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,o,"latitudinal",a),this._halfBlur(r,t,i,i,o,"longitudinal",a)}_halfBlur(t,n,i,o,a,r,s){const c=this._renderer,f=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,l=new gn(this._lodPlanes[o],f),u=f.uniforms,p=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Fn-1),x=a/v,g=isFinite(a)?1+Math.floor(_*x):Fn;g>Fn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fn}`);const h=[];let b=0;for(let L=0;L<Fn;++L){const O=L/x,S=Math.exp(-O*O/2);h.push(S),L===0?b+=S:L<g&&(b+=2*S)}for(let L=0;L<h.length;L++)h[L]=h[L]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=h,u.latitudinal.value=r==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:y}=this;u.dTheta.value=v,u.mipInt.value=y-i;const w=this._sizeLods[o],H=3*w*(o>y-ii?o-y+ii:0),I=4*(this._cubeSize-w);zi(n,H,I,3*w,2*w),c.setRenderTarget(n),c.render(l,Go)}}function Oh(e){const t=[],n=[],i=[];let o=e;const a=e-ii+1+Ir.length;for(let r=0;r<a;r++){const s=Math.pow(2,o);n.push(s);let c=1/s;r>e-ii?c=Ir[r-e+ii-1]:r===0&&(c=0),i.push(c);const f=1/(s-2),_=-f,l=1+f,u=[_,_,l,_,l,l,_,_,l,l,_,l],p=6,v=6,x=3,g=2,h=1,b=new Float32Array(x*v*p),y=new Float32Array(g*v*p),w=new Float32Array(h*v*p);for(let I=0;I<p;I++){const L=I%3*2/3-1,O=I>2?0:-1,S=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];b.set(S,x*v*I),y.set(u,g*v*I);const m=[I,I,I,I,I,I];w.set(m,h*v*I)}const H=new ws;H.setAttribute("position",new Ji(b,x)),H.setAttribute("uv",new Ji(y,g)),H.setAttribute("faceIndex",new Ji(w,h)),t.push(H),o>ii&&o--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Fr(e,t,n){const i=new on(e,t,n);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zi(e,t,n,i,o){e.viewport.set(t,n,i,o),e.scissor.set(t,n,i,o)}function Bh(e,t,n){const i=new Float32Array(Fn),o=new Ve(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Fn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Or(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Br(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ma(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hh(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const c=s.mapping,f=c===ta||c===na,_=c===Ri||c===ai;if(f||_){let l=t.get(s);const u=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return n===null&&(n=new Nr(e)),l=f?n.fromEquirectangular(s,l):n.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,t.set(s,l),l.texture;if(l!==void 0)return l.texture;{const p=s.image;return f&&p&&p.height>0||_&&p&&o(p)?(n===null&&(n=new Nr(e)),l=f?n.fromEquirectangular(s):n.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,t.set(s,l),s.addEventListener("dispose",a),l.texture):null}}}return s}function o(s){let c=0;const f=6;for(let _=0;_<f;_++)s[_]!==void 0&&c++;return c===f}function a(s){const c=s.target;c.removeEventListener("dispose",a);const f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function Gh(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return t[i]=o,o}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const o=n(i);return o===null&&ji("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function kh(e,t,n,i){const o={},a=new WeakMap;function r(l){const u=l.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",r),delete o[u.id];const p=a.get(u);p&&(t.remove(p),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function s(l,u){return o[u.id]===!0||(u.addEventListener("dispose",r),o[u.id]=!0,n.memory.geometries++),u}function c(l){const u=l.attributes;for(const p in u)t.update(u[p],e.ARRAY_BUFFER)}function f(l){const u=[],p=l.index,v=l.attributes.position;let x=0;if(p!==null){const b=p.array;x=p.version;for(let y=0,w=b.length;y<w;y+=3){const H=b[y+0],I=b[y+1],L=b[y+2];u.push(H,I,I,L,L,H)}}else if(v!==void 0){const b=v.array;x=v.version;for(let y=0,w=b.length/3-1;y<w;y+=3){const H=y+0,I=y+1,L=y+2;u.push(H,I,I,L,L,H)}}else return;const g=new(Ec(u)?Sc:xc)(u,1);g.version=x;const h=a.get(l);h&&t.remove(h),a.set(l,g)}function _(l){const u=a.get(l);if(u){const p=l.index;p!==null&&u.version<p.version&&f(l)}else f(l);return a.get(l)}return{get:s,update:c,getWireframeAttribute:_}}function Vh(e,t,n){let i;function o(u){i=u}let a,r;function s(u){a=u.type,r=u.bytesPerElement}function c(u,p){e.drawElements(i,p,a,u*r),n.update(p,i,1)}function f(u,p,v){v!==0&&(e.drawElementsInstanced(i,p,a,u*r,v),n.update(p,i,v))}function _(u,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,u,0,v);let g=0;for(let h=0;h<v;h++)g+=p[h];n.update(g,i,1)}function l(u,p,v,x){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<u.length;h++)f(u[h]/r,p[h],x[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,a,u,0,x,0,v);let h=0;for(let b=0;b<v;b++)h+=p[b]*x[b];n.update(h,i,1)}}this.setMode=o,this.setIndex=s,this.render=c,this.renderInstances=f,this.renderMultiDraw=_,this.renderMultiDrawInstances=l}function zh(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,s){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=s*(a/3);break;case e.LINES:n.lines+=s*(a/2);break;case e.LINE_STRIP:n.lines+=s*(a-1);break;case e.LINE_LOOP:n.lines+=s*a;break;case e.POINTS:n.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:i}}function Wh(e,t,n){const i=new WeakMap,o=new Jt;function a(r,s,c){const f=r.morphTargetInfluences,_=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=_!==void 0?_.length:0;let u=i.get(s);if(u===void 0||u.count!==l){let S=function(){L.dispose(),i.delete(s),s.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const p=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],h=s.morphAttributes.normal||[],b=s.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),x===!0&&(y=3);let w=s.attributes.position.count*y,H=1;w>t.maxTextureSize&&(H=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const I=new Float32Array(w*H*4*l),L=new Os(I,w,H,l);L.type=bn,L.needsUpdate=!0;const O=y*4;for(let m=0;m<l;m++){const M=g[m],U=h[m],G=b[m],X=w*H*4*m;for(let q=0;q<M.count;q++){const k=q*O;p===!0&&(o.fromBufferAttribute(M,q),I[X+k+0]=o.x,I[X+k+1]=o.y,I[X+k+2]=o.z,I[X+k+3]=0),v===!0&&(o.fromBufferAttribute(U,q),I[X+k+4]=o.x,I[X+k+5]=o.y,I[X+k+6]=o.z,I[X+k+7]=0),x===!0&&(o.fromBufferAttribute(G,q),I[X+k+8]=o.x,I[X+k+9]=o.y,I[X+k+10]=o.z,I[X+k+11]=G.itemSize===4?o.w:1)}}u={count:l,texture:L,size:new yt(w,H)},i.set(s,u),s.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let x=0;x<f.length;x++)p+=f[x];const v=s.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",v),c.getUniforms().setValue(e,"morphTargetInfluences",f)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function Xh(e,t,n,i){let o=new WeakMap;function a(c){const f=i.render.frame,_=c.geometry,l=t.get(c,_);if(o.get(l)!==f&&(t.update(l),o.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),o.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),o.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;o.get(u)!==f&&(u.update(),o.set(u,f))}return l}function r(){o=new WeakMap}function s(c){const f=c.target;f.removeEventListener("dispose",s),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:r}}const Ks=new Is,Hr=new Rs(1,1),$s=new Os,js=new Ic,Zs=new Pc,Gr=[],kr=[],Vr=new Float32Array(16),zr=new Float32Array(9),Wr=new Float32Array(4);function li(e,t,n){const i=e[0];if(i<=0||i>0)return e;const o=t*n;let a=Gr[o];if(a===void 0&&(a=new Float32Array(o),Gr[o]=a),t!==0){i.toArray(a,0);for(let r=1,s=0;r!==t;++r)s+=n,e[r].toArray(a,s)}return a}function Ft(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ot(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Mo(e,t){let n=kr[t];n===void 0&&(n=new Int32Array(t),kr[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function qh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Yh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ft(n,t))return;e.uniform2fv(this.addr,t),Ot(n,t)}}function Kh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ft(n,t))return;e.uniform3fv(this.addr,t),Ot(n,t)}}function $h(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ft(n,t))return;e.uniform4fv(this.addr,t),Ot(n,t)}}function jh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ot(n,t)}else{if(Ft(n,i))return;Wr.set(i),e.uniformMatrix2fv(this.addr,!1,Wr),Ot(n,i)}}function Zh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ot(n,t)}else{if(Ft(n,i))return;zr.set(i),e.uniformMatrix3fv(this.addr,!1,zr),Ot(n,i)}}function Jh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ot(n,t)}else{if(Ft(n,i))return;Vr.set(i),e.uniformMatrix4fv(this.addr,!1,Vr),Ot(n,i)}}function Qh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ep(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ft(n,t))return;e.uniform2iv(this.addr,t),Ot(n,t)}}function tp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ft(n,t))return;e.uniform3iv(this.addr,t),Ot(n,t)}}function np(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ft(n,t))return;e.uniform4iv(this.addr,t),Ot(n,t)}}function ip(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function op(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ft(n,t))return;e.uniform2uiv(this.addr,t),Ot(n,t)}}function ap(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ft(n,t))return;e.uniform3uiv(this.addr,t),Ot(n,t)}}function rp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ft(n,t))return;e.uniform4uiv(this.addr,t),Ot(n,t)}}function sp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let a;this.type===e.SAMPLER_2D_SHADOW?(Hr.compareFunction=ys,a=Hr):a=Ks,n.setTexture2D(t||a,o)}function lp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture3D(t||js,o)}function cp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTextureCube(t||Zs,o)}function fp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture2DArray(t||$s,o)}function up(e){switch(e){case 5126:return qh;case 35664:return Yh;case 35665:return Kh;case 35666:return $h;case 35674:return jh;case 35675:return Zh;case 35676:return Jh;case 5124:case 35670:return Qh;case 35667:case 35671:return ep;case 35668:case 35672:return tp;case 35669:case 35673:return np;case 5125:return ip;case 36294:return op;case 36295:return ap;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return fp}}function dp(e,t){e.uniform1fv(this.addr,t)}function hp(e,t){const n=li(t,this.size,2);e.uniform2fv(this.addr,n)}function pp(e,t){const n=li(t,this.size,3);e.uniform3fv(this.addr,n)}function _p(e,t){const n=li(t,this.size,4);e.uniform4fv(this.addr,n)}function mp(e,t){const n=li(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gp(e,t){const n=li(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vp(e,t){const n=li(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sp(e,t){e.uniform1iv(this.addr,t)}function xp(e,t){e.uniform2iv(this.addr,t)}function Ep(e,t){e.uniform3iv(this.addr,t)}function Tp(e,t){e.uniform4iv(this.addr,t)}function Mp(e,t){e.uniform1uiv(this.addr,t)}function Ap(e,t){e.uniform2uiv(this.addr,t)}function bp(e,t){e.uniform3uiv(this.addr,t)}function Rp(e,t){e.uniform4uiv(this.addr,t)}function yp(e,t,n){const i=this.cache,o=t.length,a=Mo(n,o);Ft(i,a)||(e.uniform1iv(this.addr,a),Ot(i,a));for(let r=0;r!==o;++r)n.setTexture2D(t[r]||Ks,a[r])}function wp(e,t,n){const i=this.cache,o=t.length,a=Mo(n,o);Ft(i,a)||(e.uniform1iv(this.addr,a),Ot(i,a));for(let r=0;r!==o;++r)n.setTexture3D(t[r]||js,a[r])}function Cp(e,t,n){const i=this.cache,o=t.length,a=Mo(n,o);Ft(i,a)||(e.uniform1iv(this.addr,a),Ot(i,a));for(let r=0;r!==o;++r)n.setTextureCube(t[r]||Zs,a[r])}function Lp(e,t,n){const i=this.cache,o=t.length,a=Mo(n,o);Ft(i,a)||(e.uniform1iv(this.addr,a),Ot(i,a));for(let r=0;r!==o;++r)n.setTexture2DArray(t[r]||$s,a[r])}function Pp(e){switch(e){case 5126:return dp;case 35664:return hp;case 35665:return pp;case 35666:return _p;case 35674:return mp;case 35675:return gp;case 35676:return vp;case 5124:case 35670:return Sp;case 35667:case 35671:return xp;case 35668:case 35672:return Ep;case 35669:case 35673:return Tp;case 5125:return Mp;case 36294:return Ap;case 36295:return bp;case 36296:return Rp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Lp}}class Ip{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=up(n.type)}}class Up{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Pp(n.type)}}class Dp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const o=this.seq;for(let a=0,r=o.length;a!==r;++a){const s=o[a];s.setValue(t,n[s.id],i)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function Xr(e,t){e.seq.push(t),e.map[t.id]=t}function Np(e,t,n){const i=e.name,o=i.length;for(Xo.lastIndex=0;;){const a=Xo.exec(i),r=Xo.lastIndex;let s=a[1];const c=a[2]==="]",f=a[3];if(c&&(s=s|0),f===void 0||f==="["&&r+2===o){Xr(n,f===void 0?new Ip(s,e,t):new Up(s,e,t));break}else{let l=n.map[s];l===void 0&&(l=new Dp(s),Xr(n,l)),n=l}}}class eo{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(n,o),r=t.getUniformLocation(n,a.name);Np(a,r,this)}}setValue(t,n,i,o){const a=this.map[n];a!==void 0&&a.setValue(t,i,o)}setOptional(t,n,i){const o=n[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,n,i,o){for(let a=0,r=n.length;a!==r;++a){const s=n[a],c=i[s.id];c.needsUpdate!==!1&&s.setValue(t,c.value,o)}}static seqWithValue(t,n){const i=[];for(let o=0,a=t.length;o!==a;++o){const r=t[o];r.id in n&&i.push(r)}return i}}function qr(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const Fp=37297;let Op=0;function Bp(e,t){const n=e.split(`
`),i=[],o=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=o;r<a;r++){const s=r+1;i.push(`${s===t?">":" "} ${s}: ${n[r]}`)}return i.join(`
`)}const Yr=new ct;function Hp(e){Pt._getMatrix(Yr,Pt.workingColorSpace,e);const t=`mat3( ${Yr.elements.map(n=>n.toFixed(4))} )`;switch(Pt.getTransfer(e)){case ks:return[t,"LinearTransferOETF"];case Tt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Kr(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=e.getShaderInfoLog(t).trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const r=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+Bp(e.getShaderSource(t),r)}else return o}function Gp(e,t){const n=Hp(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function kp(e,t){let n;switch(t){case Lc:n="Linear";break;case Cc:n="Reinhard";break;case wc:n="Cineon";break;case yc:n="ACESFilmic";break;case Rc:n="AgX";break;case bc:n="Neutral";break;case Ac:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Wi=new Ve;function Vp(){Pt.getLuminanceCoefficients(Wi);const e=Wi.x.toFixed(4),t=Wi.y.toFixed(4),n=Wi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xi).join(`
`)}function Wp(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Xp(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=e.getActiveAttrib(t,o),r=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:s}}return n}function xi(e){return e!==""}function $r(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(e){return e.replace(qp,Kp)}const Yp=new Map;function Kp(e,t){let n=Ze[t];if(n===void 0){const i=Yp.get(t);if(i!==void 0)n=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sa(n)}const $p=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zr(e){return e.replace($p,jp)}function jp(e,t,n,i){let o="";for(let a=parseInt(t);a<parseInt(n);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Jr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zp(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Cs?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Jp(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ri:case ai:t="ENVMAP_TYPE_CUBE";break;case xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qp(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ai:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Fc:t="ENVMAP_BLENDING_MULTIPLY";break;case Nc:t="ENVMAP_BLENDING_MIX";break;case Dc:t="ENVMAP_BLENDING_ADD";break}return t}function t_(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function n_(e,t,n,i){const o=e.getContext(),a=n.defines;let r=n.vertexShader,s=n.fragmentShader;const c=Zp(n),f=Jp(n),_=Qp(n),l=e_(n),u=t_(n),p=zp(n),v=Wp(a),x=o.createProgram();let g,h,b=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(xi).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(xi).join(`
`),h.length>0&&(h+=`
`)):(g=[Jr(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xi).join(`
`),h=[Jr(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+_:"",n.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Rn?"#define TONE_MAPPING":"",n.toneMapping!==Rn?Ze.tonemapping_pars_fragment:"",n.toneMapping!==Rn?kp("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Gp("linearToOutputTexel",n.outputColorSpace),Vp(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xi).join(`
`)),r=sa(r),r=$r(r,n),r=jr(r,n),s=sa(s),s=$r(s,n),s=jr(s,n),r=Zr(r),s=Zr(s),n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",n.glslVersion===dr?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===dr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=b+g+r,w=b+h+s,H=qr(o,o.VERTEX_SHADER,y),I=qr(o,o.FRAGMENT_SHADER,w);o.attachShader(x,H),o.attachShader(x,I),n.index0AttributeName!==void 0?o.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function L(M){if(e.debug.checkShaderErrors){const U=o.getProgramInfoLog(x).trim(),G=o.getShaderInfoLog(H).trim(),X=o.getShaderInfoLog(I).trim();let q=!0,k=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,x,H,I);else{const Q=Kr(o,H,"vertex"),Z=Kr(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+U+`
`+Q+`
`+Z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(G===""||X==="")&&(k=!1);k&&(M.diagnostics={runnable:q,programLog:U,vertexShader:{log:G,prefix:g},fragmentShader:{log:X,prefix:h}})}o.deleteShader(H),o.deleteShader(I),O=new eo(o,x),S=Xp(o,x)}let O;this.getUniforms=function(){return O===void 0&&L(this),O};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let m=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=o.getProgramParameter(x,Fp)),m},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Op++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=H,this.fragmentShader=I,this}let i_=0;class o_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new a_(t),n.set(t,i)),i}}class a_{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}}function r_(e,t,n,i,o,a,r){const s=new Tc,c=new o_,f=new Set,_=[],l=o.logarithmicDepthBuffer,u=o.vertexTextures;let p=o.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return f.add(S),S===0?"uv":`uv${S}`}function g(S,m,M,U,G){const X=U.fog,q=G.geometry,k=S.isMeshStandardMaterial?U.environment:null,Q=(S.isMeshStandardMaterial?n:t).get(S.envMap||k),Z=Q&&Q.mapping===xo?Q.image.height:null,ce=v[S.type];S.precision!==null&&(p=o.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ne=be!==void 0?be.length:0;let Xe=0;q.morphAttributes.position!==void 0&&(Xe=1),q.morphAttributes.normal!==void 0&&(Xe=2),q.morphAttributes.color!==void 0&&(Xe=3);let ft,ee,pe,Ie;if(ce){const at=cn[ce];ft=at.vertexShader,ee=at.fragmentShader}else ft=S.vertexShader,ee=S.fragmentShader,c.update(S),pe=c.getVertexShaderID(S),Ie=c.getFragmentShaderID(S);const Me=e.getRenderTarget(),ke=e.state.buffers.depth.getReversed(),tt=G.isInstancedMesh===!0,Ge=G.isBatchedMesh===!0,dt=!!S.map,gt=!!S.matcap,Qe=!!Q,B=!!S.aoMap,zt=!!S.lightMap,et=!!S.bumpMap,Je=!!S.normalMap,Be=!!S.displacementMap,pt=!!S.emissiveMap,Fe=!!S.metalnessMap,C=!!S.roughnessMap,T=S.anisotropy>0,Y=S.clearcoat>0,oe=S.dispersion>0,se=S.iridescence>0,te=S.sheen>0,De=S.transmission>0,Ee=T&&!!S.anisotropyMap,Ce=Y&&!!S.clearcoatMap,nt=Y&&!!S.clearcoatNormalMap,he=Y&&!!S.clearcoatRoughnessMap,Le=se&&!!S.iridescenceMap,ze=se&&!!S.iridescenceThicknessMap,qe=te&&!!S.sheenColorMap,Pe=te&&!!S.sheenRoughnessMap,it=!!S.specularMap,$e=!!S.specularColorMap,lt=!!S.specularIntensityMap,V=De&&!!S.transmissionMap,Te=De&&!!S.thicknessMap,J=!!S.gradientMap,ne=!!S.alphaMap,fe=S.alphaTest>0,ve=!!S.alphaHash,re=!!S.extensions;let ht=Rn;S.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ht=e.toneMapping);const wt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:ft,fragmentShader:ee,defines:S.defines,customVertexShaderID:pe,customFragmentShaderID:Ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ge,batchingColor:Ge&&G._colorsTexture!==null,instancing:tt,instancingColor:tt&&G.instanceColor!==null,instancingMorph:tt&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:So,alphaToCoverage:!!S.alphaToCoverage,map:dt,matcap:gt,envMap:Qe,envMapMode:Qe&&Q.mapping,envMapCubeUVHeight:Z,aoMap:B,lightMap:zt,bumpMap:et,normalMap:Je,displacementMap:u&&Be,emissiveMap:pt,normalMapObjectSpace:Je&&S.normalMapType===gc,normalMapTangentSpace:Je&&S.normalMapType===mc,metalnessMap:Fe,roughnessMap:C,anisotropy:T,anisotropyMap:Ee,clearcoat:Y,clearcoatMap:Ce,clearcoatNormalMap:nt,clearcoatRoughnessMap:he,dispersion:oe,iridescence:se,iridescenceMap:Le,iridescenceThicknessMap:ze,sheen:te,sheenColorMap:qe,sheenRoughnessMap:Pe,specularMap:it,specularColorMap:$e,specularIntensityMap:lt,transmission:De,transmissionMap:V,thicknessMap:Te,gradientMap:J,opaque:S.transparent===!1&&S.blending===Qi&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:fe,alphaHash:ve,combine:S.combine,mapUv:dt&&x(S.map.channel),aoMapUv:B&&x(S.aoMap.channel),lightMapUv:zt&&x(S.lightMap.channel),bumpMapUv:et&&x(S.bumpMap.channel),normalMapUv:Je&&x(S.normalMap.channel),displacementMapUv:Be&&x(S.displacementMap.channel),emissiveMapUv:pt&&x(S.emissiveMap.channel),metalnessMapUv:Fe&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:Ee&&x(S.anisotropyMap.channel),clearcoatMapUv:Ce&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(S.sheenRoughnessMap.channel),specularMapUv:it&&x(S.specularMap.channel),specularColorMapUv:$e&&x(S.specularColorMap.channel),specularIntensityMapUv:lt&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:Te&&x(S.thicknessMap.channel),alphaMapUv:ne&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Je||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(dt||ne),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:ke,skinning:G.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Xe,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&M.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:dt&&S.map.isVideoTexture===!0&&Pt.getTransfer(S.map.colorSpace)===Tt,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(S.emissiveMap.colorSpace)===Tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mn,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:re&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&S.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=f.has(1),wt.vertexUv2s=f.has(2),wt.vertexUv3s=f.has(3),f.clear(),wt}function h(S){const m=[];if(S.shaderID?m.push(S.shaderID):(m.push(S.customVertexShaderID),m.push(S.customFragmentShaderID)),S.defines!==void 0)for(const M in S.defines)m.push(M),m.push(S.defines[M]);return S.isRawShaderMaterial===!1&&(b(m,S),y(m,S),m.push(e.outputColorSpace)),m.push(S.customProgramCacheKey),m.join()}function b(S,m){S.push(m.precision),S.push(m.outputColorSpace),S.push(m.envMapMode),S.push(m.envMapCubeUVHeight),S.push(m.mapUv),S.push(m.alphaMapUv),S.push(m.lightMapUv),S.push(m.aoMapUv),S.push(m.bumpMapUv),S.push(m.normalMapUv),S.push(m.displacementMapUv),S.push(m.emissiveMapUv),S.push(m.metalnessMapUv),S.push(m.roughnessMapUv),S.push(m.anisotropyMapUv),S.push(m.clearcoatMapUv),S.push(m.clearcoatNormalMapUv),S.push(m.clearcoatRoughnessMapUv),S.push(m.iridescenceMapUv),S.push(m.iridescenceThicknessMapUv),S.push(m.sheenColorMapUv),S.push(m.sheenRoughnessMapUv),S.push(m.specularMapUv),S.push(m.specularColorMapUv),S.push(m.specularIntensityMapUv),S.push(m.transmissionMapUv),S.push(m.thicknessMapUv),S.push(m.combine),S.push(m.fogExp2),S.push(m.sizeAttenuation),S.push(m.morphTargetsCount),S.push(m.morphAttributeCount),S.push(m.numDirLights),S.push(m.numPointLights),S.push(m.numSpotLights),S.push(m.numSpotLightMaps),S.push(m.numHemiLights),S.push(m.numRectAreaLights),S.push(m.numDirLightShadows),S.push(m.numPointLightShadows),S.push(m.numSpotLightShadows),S.push(m.numSpotLightShadowsWithMaps),S.push(m.numLightProbes),S.push(m.shadowMapType),S.push(m.toneMapping),S.push(m.numClippingPlanes),S.push(m.numClipIntersection),S.push(m.depthPacking)}function y(S,m){s.disableAll(),m.supportsVertexTextures&&s.enable(0),m.instancing&&s.enable(1),m.instancingColor&&s.enable(2),m.instancingMorph&&s.enable(3),m.matcap&&s.enable(4),m.envMap&&s.enable(5),m.normalMapObjectSpace&&s.enable(6),m.normalMapTangentSpace&&s.enable(7),m.clearcoat&&s.enable(8),m.iridescence&&s.enable(9),m.alphaTest&&s.enable(10),m.vertexColors&&s.enable(11),m.vertexAlphas&&s.enable(12),m.vertexUv1s&&s.enable(13),m.vertexUv2s&&s.enable(14),m.vertexUv3s&&s.enable(15),m.vertexTangents&&s.enable(16),m.anisotropy&&s.enable(17),m.alphaHash&&s.enable(18),m.batching&&s.enable(19),m.dispersion&&s.enable(20),m.batchingColor&&s.enable(21),S.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reverseDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),S.push(s.mask)}function w(S){const m=v[S.type];let M;if(m){const U=cn[m];M=_c.clone(U.uniforms)}else M=S.uniforms;return M}function H(S,m){let M;for(let U=0,G=_.length;U<G;U++){const X=_[U];if(X.cacheKey===m){M=X,++M.usedTimes;break}}return M===void 0&&(M=new n_(e,m,S,a),_.push(M)),M}function I(S){if(--S.usedTimes===0){const m=_.indexOf(S);_[m]=_[_.length-1],_.pop(),S.destroy()}}function L(S){c.remove(S)}function O(){c.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:w,acquireProgram:H,releaseProgram:I,releaseShaderCache:L,programs:_,dispose:O}}function s_(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let s=e.get(r);return s===void 0&&(s={},e.set(r,s)),s}function i(r){e.delete(r)}function o(r,s,c){e.get(r)[s]=c}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:o,dispose:a}}function l_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Qr(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function es(){const e=[];let t=0;const n=[],i=[],o=[];function a(){t=0,n.length=0,i.length=0,o.length=0}function r(l,u,p,v,x,g){let h=e[t];return h===void 0?(h={id:l.id,object:l,geometry:u,material:p,groupOrder:v,renderOrder:l.renderOrder,z:x,group:g},e[t]=h):(h.id=l.id,h.object=l,h.geometry=u,h.material=p,h.groupOrder=v,h.renderOrder=l.renderOrder,h.z=x,h.group=g),t++,h}function s(l,u,p,v,x,g){const h=r(l,u,p,v,x,g);p.transmission>0?i.push(h):p.transparent===!0?o.push(h):n.push(h)}function c(l,u,p,v,x,g){const h=r(l,u,p,v,x,g);p.transmission>0?i.unshift(h):p.transparent===!0?o.unshift(h):n.unshift(h)}function f(l,u){n.length>1&&n.sort(l||l_),i.length>1&&i.sort(u||Qr),o.length>1&&o.sort(u||Qr)}function _(){for(let l=t,u=e.length;l<u;l++){const p=e[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:o,init:a,push:s,unshift:c,finish:_,sort:f}}function c_(){let e=new WeakMap;function t(i,o){const a=e.get(i);let r;return a===void 0?(r=new es,e.set(i,[r])):o>=a.length?(r=new es,a.push(r)):r=a[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function f_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Ve,color:new Mt};break;case"SpotLight":n={position:new Ve,direction:new Ve,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ve,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ve,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":n={color:new Mt,position:new Ve,halfWidth:new Ve,halfHeight:new Ve};break}return e[t.id]=n,n}}}function u_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let d_=0;function h_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function p_(e){const t=new f_,n=u_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new Ve);const o=new Ve,a=new oi,r=new oi;function s(f){let _=0,l=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,v=0,x=0,g=0,h=0,b=0,y=0,w=0,H=0,I=0,L=0;f.sort(h_);for(let S=0,m=f.length;S<m;S++){const M=f[S],U=M.color,G=M.intensity,X=M.distance,q=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)_+=U.r*G,l+=U.g*G,u+=U.b*G;else if(M.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(M.sh.coefficients[k],G);L++}else if(M.isDirectionalLight){const k=t.get(M);if(k.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const Q=M.shadow,Z=n.get(M);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=M.shadow.matrix,b++}i.directional[p]=k,p++}else if(M.isSpotLight){const k=t.get(M);k.position.setFromMatrixPosition(M.matrixWorld),k.color.copy(U).multiplyScalar(G),k.distance=X,k.coneCos=Math.cos(M.angle),k.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),k.decay=M.decay,i.spot[x]=k;const Q=M.shadow;if(M.map&&(i.spotLightMap[H]=M.map,H++,Q.updateMatrices(M),M.castShadow&&I++),i.spotLightMatrix[x]=Q.matrix,M.castShadow){const Z=n.get(M);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=q,w++}x++}else if(M.isRectAreaLight){const k=t.get(M);k.color.copy(U).multiplyScalar(G),k.halfWidth.set(M.width*.5,0,0),k.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=k,g++}else if(M.isPointLight){const k=t.get(M);if(k.color.copy(M.color).multiplyScalar(M.intensity),k.distance=M.distance,k.decay=M.decay,M.castShadow){const Q=M.shadow,Z=n.get(M);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,i.pointShadow[v]=Z,i.pointShadowMap[v]=q,i.pointShadowMatrix[v]=M.shadow.matrix,y++}i.point[v]=k,v++}else if(M.isHemisphereLight){const k=t.get(M);k.skyColor.copy(M.color).multiplyScalar(G),k.groundColor.copy(M.groundColor).multiplyScalar(G),i.hemi[h]=k,h++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=_,i.ambient[1]=l,i.ambient[2]=u;const O=i.hash;(O.directionalLength!==p||O.pointLength!==v||O.spotLength!==x||O.rectAreaLength!==g||O.hemiLength!==h||O.numDirectionalShadows!==b||O.numPointShadows!==y||O.numSpotShadows!==w||O.numSpotMaps!==H||O.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=w+H-I,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,O.directionalLength=p,O.pointLength=v,O.spotLength=x,O.rectAreaLength=g,O.hemiLength=h,O.numDirectionalShadows=b,O.numPointShadows=y,O.numSpotShadows=w,O.numSpotMaps=H,O.numLightProbes=L,i.version=d_++)}function c(f,_){let l=0,u=0,p=0,v=0,x=0;const g=_.matrixWorldInverse;for(let h=0,b=f.length;h<b;h++){const y=f[h];if(y.isDirectionalLight){const w=i.directional[l];w.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),l++}else if(y.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),r.identity(),a.copy(y.matrixWorld),a.premultiply(g),r.extractRotation(a),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const w=i.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const w=i.hemi[x];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:s,setupView:c,state:i}}function ts(e){const t=new p_(e),n=[],i=[];function o(_){f.camera=_,n.length=0,i.length=0}function a(_){n.push(_)}function r(_){i.push(_)}function s(){t.setup(n)}function c(_){t.setupView(n,_)}const f={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:r}}function __(e){let t=new WeakMap;function n(o,a=0){const r=t.get(o);let s;return r===void 0?(s=new ts(e),t.set(o,[s])):a>=r.length?(s=new ts(e),r.push(s)):s=r[a],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function v_(e,t,n){let i=new bs;const o=new yt,a=new yt,r=new Jt,s=new Jl({depthPacking:Ql}),c=new ec,f={},_=n.maxTextureSize,l={[Mi]:an,[an]:Mi,[mn]:mn},u=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const v=new ws;v.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new gn(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let h=this.type;this.render=function(I,L,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;const S=e.getRenderTarget(),m=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),U=e.state;U.setBlending(Hn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const G=h!==pn&&this.type===pn,X=h===pn&&this.type!==pn;for(let q=0,k=I.length;q<k;q++){const Q=I[q],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const ce=Z.getFrameExtents();if(o.multiply(ce),a.copy(Z.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(a.x=Math.floor(_/ce.x),o.x=a.x*ce.x,Z.mapSize.x=a.x),o.y>_&&(a.y=Math.floor(_/ce.y),o.y=a.y*ce.y,Z.mapSize.y=a.y)),Z.map===null||G===!0||X===!0){const Ne=this.type!==pn?{minFilter:Bn,magFilter:Bn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new on(o.x,o.y,Ne),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}e.setRenderTarget(Z.map),e.clear();const be=Z.getViewportCount();for(let Ne=0;Ne<be;Ne++){const Xe=Z.getViewport(Ne);r.set(a.x*Xe.x,a.y*Xe.y,a.x*Xe.z,a.y*Xe.w),U.viewport(r),Z.updateMatrices(Q,Ne),i=Z.getFrustum(),w(L,O,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===pn&&b(Z,O),Z.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(S,m,M)};function b(I,L){const O=t.update(x);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new on(o.x,o.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(L,null,O,u,x,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(L,null,O,p,x,null)}function y(I,L,O,S){let m=null;const M=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(M!==void 0)m=M;else if(m=O.isPointLight===!0?c:s,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const U=m.uuid,G=L.uuid;let X=f[U];X===void 0&&(X={},f[U]=X);let q=X[G];q===void 0&&(q=m.clone(),X[G]=q,L.addEventListener("dispose",H)),m=q}if(m.visible=L.visible,m.wireframe=L.wireframe,S===pn?m.side=L.shadowSide!==null?L.shadowSide:L.side:m.side=L.shadowSide!==null?L.shadowSide:l[L.side],m.alphaMap=L.alphaMap,m.alphaTest=L.alphaTest,m.map=L.map,m.clipShadows=L.clipShadows,m.clippingPlanes=L.clippingPlanes,m.clipIntersection=L.clipIntersection,m.displacementMap=L.displacementMap,m.displacementScale=L.displacementScale,m.displacementBias=L.displacementBias,m.wireframeLinewidth=L.wireframeLinewidth,m.linewidth=L.linewidth,O.isPointLight===!0&&m.isMeshDistanceMaterial===!0){const U=e.properties.get(m);U.light=O}return m}function w(I,L,O,S,m){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&m===pn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);const G=t.update(I),X=I.material;if(Array.isArray(X)){const q=G.groups;for(let k=0,Q=q.length;k<Q;k++){const Z=q[k],ce=X[Z.materialIndex];if(ce&&ce.visible){const be=y(I,ce,S,m);I.onBeforeShadow(e,I,L,O,G,be,Z),e.renderBufferDirect(O,null,G,be,I,Z),I.onAfterShadow(e,I,L,O,G,be,Z)}}}else if(X.visible){const q=y(I,X,S,m);I.onBeforeShadow(e,I,L,O,G,q,null),e.renderBufferDirect(O,null,G,q,I,null),I.onAfterShadow(e,I,L,O,G,q,null)}}const U=I.children;for(let G=0,X=U.length;G<X;G++)w(U[G],L,O,S,m)}function H(I){I.target.removeEventListener("dispose",H);for(const O in f){const S=f[O],m=I.target.uuid;m in S&&(S[m].dispose(),delete S[m])}}}const S_={[ea]:Qo,[Jo]:$o,[Zo]:Ko,[so]:jo,[Qo]:ea,[$o]:Jo,[Ko]:Zo,[jo]:so};function x_(e,t){function n(){let V=!1;const Te=new Jt;let J=null;const ne=new Jt(0,0,0,0);return{setMask:function(fe){J!==fe&&!V&&(e.colorMask(fe,fe,fe,fe),J=fe)},setLocked:function(fe){V=fe},setClear:function(fe,ve,re,ht,wt){wt===!0&&(fe*=ht,ve*=ht,re*=ht),Te.set(fe,ve,re,ht),ne.equals(Te)===!1&&(e.clearColor(fe,ve,re,ht),ne.copy(Te))},reset:function(){V=!1,J=null,ne.set(-1,0,0,0)}}}function i(){let V=!1,Te=!1,J=null,ne=null,fe=null;return{setReversed:function(ve){if(Te!==ve){const re=t.get("EXT_clip_control");ve?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Te=ve;const ht=fe;fe=null,this.setClear(ht)}},getReversed:function(){return Te},setTest:function(ve){ve?Me(e.DEPTH_TEST):ke(e.DEPTH_TEST)},setMask:function(ve){J!==ve&&!V&&(e.depthMask(ve),J=ve)},setFunc:function(ve){if(Te&&(ve=S_[ve]),ne!==ve){switch(ve){case ea:e.depthFunc(e.NEVER);break;case Qo:e.depthFunc(e.ALWAYS);break;case Jo:e.depthFunc(e.LESS);break;case so:e.depthFunc(e.LEQUAL);break;case Zo:e.depthFunc(e.EQUAL);break;case jo:e.depthFunc(e.GEQUAL);break;case $o:e.depthFunc(e.GREATER);break;case Ko:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ne=ve}},setLocked:function(ve){V=ve},setClear:function(ve){fe!==ve&&(Te&&(ve=1-ve),e.clearDepth(ve),fe=ve)},reset:function(){V=!1,J=null,ne=null,fe=null,Te=!1}}}function o(){let V=!1,Te=null,J=null,ne=null,fe=null,ve=null,re=null,ht=null,wt=null;return{setTest:function(at){V||(at?Me(e.STENCIL_TEST):ke(e.STENCIL_TEST))},setMask:function(at){Te!==at&&!V&&(e.stencilMask(at),Te=at)},setFunc:function(at,Bt,nn){(J!==at||ne!==Bt||fe!==nn)&&(e.stencilFunc(at,Bt,nn),J=at,ne=Bt,fe=nn)},setOp:function(at,Bt,nn){(ve!==at||re!==Bt||ht!==nn)&&(e.stencilOp(at,Bt,nn),ve=at,re=Bt,ht=nn)},setLocked:function(at){V=at},setClear:function(at){wt!==at&&(e.clearStencil(at),wt=at)},reset:function(){V=!1,Te=null,J=null,ne=null,fe=null,ve=null,re=null,ht=null,wt=null}}}const a=new n,r=new i,s=new o,c=new WeakMap,f=new WeakMap;let _={},l={},u=new WeakMap,p=[],v=null,x=!1,g=null,h=null,b=null,y=null,w=null,H=null,I=null,L=new Mt(0,0,0),O=0,S=!1,m=null,M=null,U=null,G=null,X=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Q=0;const Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=Q>=2);let ce=null,be={};const Ne=e.getParameter(e.SCISSOR_BOX),Xe=e.getParameter(e.VIEWPORT),ft=new Jt().fromArray(Ne),ee=new Jt().fromArray(Xe);function pe(V,Te,J,ne){const fe=new Uint8Array(4),ve=e.createTexture();e.bindTexture(V,ve),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let re=0;re<J;re++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(Te,0,e.RGBA,1,1,ne,0,e.RGBA,e.UNSIGNED_BYTE,fe):e.texImage2D(Te+re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,fe);return ve}const Ie={};Ie[e.TEXTURE_2D]=pe(e.TEXTURE_2D,e.TEXTURE_2D,1),Ie[e.TEXTURE_CUBE_MAP]=pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[e.TEXTURE_2D_ARRAY]=pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ie[e.TEXTURE_3D]=pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),s.setClear(0),Me(e.DEPTH_TEST),r.setFunc(so),et(!1),Je(rr),Me(e.CULL_FACE),B(Hn);function Me(V){_[V]!==!0&&(e.enable(V),_[V]=!0)}function ke(V){_[V]!==!1&&(e.disable(V),_[V]=!1)}function tt(V,Te){return l[V]!==Te?(e.bindFramebuffer(V,Te),l[V]=Te,V===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=Te),V===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=Te),!0):!1}function Ge(V,Te){let J=p,ne=!1;if(V){J=u.get(Te),J===void 0&&(J=[],u.set(Te,J));const fe=V.textures;if(J.length!==fe.length||J[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,re=fe.length;ve<re;ve++)J[ve]=e.COLOR_ATTACHMENT0+ve;J.length=fe.length,ne=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,ne=!0);ne&&e.drawBuffers(J)}function dt(V){return v!==V?(e.useProgram(V),v=V,!0):!1}const gt={[hi]:e.FUNC_ADD,[Al]:e.FUNC_SUBTRACT,[Ml]:e.FUNC_REVERSE_SUBTRACT};gt[Oc]=e.MIN,gt[Bc]=e.MAX;const Qe={[Hl]:e.ZERO,[Bl]:e.ONE,[Ol]:e.SRC_COLOR,[Fl]:e.SRC_ALPHA,[Nl]:e.SRC_ALPHA_SATURATE,[Dl]:e.DST_COLOR,[Ul]:e.DST_ALPHA,[Il]:e.ONE_MINUS_SRC_COLOR,[Pl]:e.ONE_MINUS_SRC_ALPHA,[Ll]:e.ONE_MINUS_DST_COLOR,[Cl]:e.ONE_MINUS_DST_ALPHA,[wl]:e.CONSTANT_COLOR,[yl]:e.ONE_MINUS_CONSTANT_COLOR,[Rl]:e.CONSTANT_ALPHA,[bl]:e.ONE_MINUS_CONSTANT_ALPHA};function B(V,Te,J,ne,fe,ve,re,ht,wt,at){if(V===Hn){x===!0&&(ke(e.BLEND),x=!1);return}if(x===!1&&(Me(e.BLEND),x=!0),V!==hc){if(V!==g||at!==S){if((h!==hi||w!==hi)&&(e.blendEquation(e.FUNC_ADD),h=hi,w=hi),at)switch(V){case Qi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFunc(e.ONE,e.ONE);break;case lr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case sr:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Qi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case lr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case sr:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,H=null,I=null,L.set(0,0,0),O=0,g=V,S=at}return}fe=fe||Te,ve=ve||J,re=re||ne,(Te!==h||fe!==w)&&(e.blendEquationSeparate(gt[Te],gt[fe]),h=Te,w=fe),(J!==b||ne!==y||ve!==H||re!==I)&&(e.blendFuncSeparate(Qe[J],Qe[ne],Qe[ve],Qe[re]),b=J,y=ne,H=ve,I=re),(ht.equals(L)===!1||wt!==O)&&(e.blendColor(ht.r,ht.g,ht.b,wt),L.copy(ht),O=wt),g=V,S=!1}function zt(V,Te){V.side===mn?ke(e.CULL_FACE):Me(e.CULL_FACE);let J=V.side===an;Te&&(J=!J),et(J),V.blending===Qi&&V.transparent===!1?B(Hn):B(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),a.setMask(V.colorWrite);const ne=V.stencilWrite;s.setTest(ne),ne&&(s.setMask(V.stencilWriteMask),s.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),s.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function et(V){m!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),m=V)}function Je(V){V!==uc?(Me(e.CULL_FACE),V!==M&&(V===rr?e.cullFace(e.BACK):V===dc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ke(e.CULL_FACE),M=V}function Be(V){V!==U&&(k&&e.lineWidth(V),U=V)}function pt(V,Te,J){V?(Me(e.POLYGON_OFFSET_FILL),(G!==Te||X!==J)&&(e.polygonOffset(Te,J),G=Te,X=J)):ke(e.POLYGON_OFFSET_FILL)}function Fe(V){V?Me(e.SCISSOR_TEST):ke(e.SCISSOR_TEST)}function C(V){V===void 0&&(V=e.TEXTURE0+q-1),ce!==V&&(e.activeTexture(V),ce=V)}function T(V,Te,J){J===void 0&&(ce===null?J=e.TEXTURE0+q-1:J=ce);let ne=be[J];ne===void 0&&(ne={type:void 0,texture:void 0},be[J]=ne),(ne.type!==V||ne.texture!==Te)&&(ce!==J&&(e.activeTexture(J),ce=J),e.bindTexture(V,Te||Ie[V]),ne.type=V,ne.texture=Te)}function Y(){const V=be[ce];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function oe(){try{e.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{e.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{e.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{e.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{e.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{e.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{e.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(){try{e.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(V){ft.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),ft.copy(V))}function Pe(V){ee.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),ee.copy(V))}function it(V,Te){let J=f.get(Te);J===void 0&&(J=new WeakMap,f.set(Te,J));let ne=J.get(V);ne===void 0&&(ne=e.getUniformBlockIndex(Te,V.name),J.set(V,ne))}function $e(V,Te){const ne=f.get(Te).get(V);c.get(Te)!==ne&&(e.uniformBlockBinding(Te,ne,V.__bindingPointIndex),c.set(Te,ne))}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),_={},ce=null,be={},l={},u=new WeakMap,p=[],v=null,x=!1,g=null,h=null,b=null,y=null,w=null,H=null,I=null,L=new Mt(0,0,0),O=0,S=!1,m=null,M=null,U=null,G=null,X=null,ft.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),s.reset()}return{buffers:{color:a,depth:r,stencil:s},enable:Me,disable:ke,bindFramebuffer:tt,drawBuffers:Ge,useProgram:dt,setBlending:B,setMaterial:zt,setFlipSided:et,setCullFace:Je,setLineWidth:Be,setPolygonOffset:pt,setScissorTest:Fe,activeTexture:C,bindTexture:T,unbindTexture:Y,compressedTexImage2D:oe,compressedTexImage3D:se,texImage2D:Le,texImage3D:ze,updateUBOMapping:it,uniformBlockBinding:$e,texStorage2D:nt,texStorage3D:he,texSubImage2D:te,texSubImage3D:De,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ce,scissor:qe,viewport:Pe,reset:lt}}function E_(e,t,n,i,o,a,r){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new yt,_=new WeakMap;let l;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return p?new OffscreenCanvas(C,T):Uc("canvas")}function x(C,T,Y){let oe=1;const se=Fe(C);if((se.width>Y||se.height>Y)&&(oe=Y/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(oe*se.width),De=Math.floor(oe*se.height);l===void 0&&(l=v(te,De));const Ee=T?v(te,De):l;return Ee.width=te,Ee.height=De,Ee.getContext("2d").drawImage(C,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+te+"x"+De+")."),Ee}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function g(C){return C.generateMipmaps}function h(C){e.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(C,T,Y,oe,se=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=T;if(T===e.RED&&(Y===e.FLOAT&&(te=e.R32F),Y===e.HALF_FLOAT&&(te=e.R16F),Y===e.UNSIGNED_BYTE&&(te=e.R8)),T===e.RED_INTEGER&&(Y===e.UNSIGNED_BYTE&&(te=e.R8UI),Y===e.UNSIGNED_SHORT&&(te=e.R16UI),Y===e.UNSIGNED_INT&&(te=e.R32UI),Y===e.BYTE&&(te=e.R8I),Y===e.SHORT&&(te=e.R16I),Y===e.INT&&(te=e.R32I)),T===e.RG&&(Y===e.FLOAT&&(te=e.RG32F),Y===e.HALF_FLOAT&&(te=e.RG16F),Y===e.UNSIGNED_BYTE&&(te=e.RG8)),T===e.RG_INTEGER&&(Y===e.UNSIGNED_BYTE&&(te=e.RG8UI),Y===e.UNSIGNED_SHORT&&(te=e.RG16UI),Y===e.UNSIGNED_INT&&(te=e.RG32UI),Y===e.BYTE&&(te=e.RG8I),Y===e.SHORT&&(te=e.RG16I),Y===e.INT&&(te=e.RG32I)),T===e.RGB_INTEGER&&(Y===e.UNSIGNED_BYTE&&(te=e.RGB8UI),Y===e.UNSIGNED_SHORT&&(te=e.RGB16UI),Y===e.UNSIGNED_INT&&(te=e.RGB32UI),Y===e.BYTE&&(te=e.RGB8I),Y===e.SHORT&&(te=e.RGB16I),Y===e.INT&&(te=e.RGB32I)),T===e.RGBA_INTEGER&&(Y===e.UNSIGNED_BYTE&&(te=e.RGBA8UI),Y===e.UNSIGNED_SHORT&&(te=e.RGBA16UI),Y===e.UNSIGNED_INT&&(te=e.RGBA32UI),Y===e.BYTE&&(te=e.RGBA8I),Y===e.SHORT&&(te=e.RGBA16I),Y===e.INT&&(te=e.RGBA32I)),T===e.RGB&&Y===e.UNSIGNED_INT_5_9_9_9_REV&&(te=e.RGB9_E5),T===e.RGBA){const De=se?ks:Pt.getTransfer(oe);Y===e.FLOAT&&(te=e.RGBA32F),Y===e.HALF_FLOAT&&(te=e.RGBA16F),Y===e.UNSIGNED_BYTE&&(te=De===Tt?e.SRGB8_ALPHA8:e.RGBA8),Y===e.UNSIGNED_SHORT_4_4_4_4&&(te=e.RGBA4),Y===e.UNSIGNED_SHORT_5_5_5_1&&(te=e.RGB5_A1)}return(te===e.R16F||te===e.R32F||te===e.RG16F||te===e.RG32F||te===e.RGBA16F||te===e.RGBA32F)&&t.get("EXT_color_buffer_float"),te}function w(C,T){let Y;return C?T===null||T===bi||T===Ai?Y=e.DEPTH24_STENCIL8:T===bn?Y=e.DEPTH32F_STENCIL8:T===lo&&(Y=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===Ai?Y=e.DEPTH_COMPONENT24:T===bn?Y=e.DEPTH_COMPONENT32F:T===lo&&(Y=e.DEPTH_COMPONENT16),Y}function H(C,T){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bn&&C.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){const T=C.target;T.removeEventListener("dispose",I),O(T),T.isVideoTexture&&_.delete(T)}function L(C){const T=C.target;T.removeEventListener("dispose",L),m(T)}function O(C){const T=i.get(C);if(T.__webglInit===void 0)return;const Y=C.source,oe=u.get(Y);if(oe){const se=oe[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(C),Object.keys(oe).length===0&&u.delete(Y)}i.remove(C)}function S(C){const T=i.get(C);e.deleteTexture(T.__webglTexture);const Y=C.source,oe=u.get(Y);delete oe[T.__cacheKey],r.memory.textures--}function m(C){const T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let se=0;se<T.__webglFramebuffer[oe].length;se++)e.deleteFramebuffer(T.__webglFramebuffer[oe][se]);else e.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)e.deleteFramebuffer(T.__webglFramebuffer[oe]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Y=C.textures;for(let oe=0,se=Y.length;oe<se;oe++){const te=i.get(Y[oe]);te.__webglTexture&&(e.deleteTexture(te.__webglTexture),r.memory.textures--),i.remove(Y[oe])}i.remove(C)}let M=0;function U(){M=0}function G(){const C=M;return C>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+o.maxTextures),M+=1,C}function X(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function q(C,T){const Y=i.get(C);if(C.isVideoTexture&&Be(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){const oe=C.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Y,C,T);return}}n.bindTexture(e.TEXTURE_2D,Y.__webglTexture,e.TEXTURE0+T)}function k(C,T){const Y=i.get(C);if(C.version>0&&Y.__version!==C.version){ee(Y,C,T);return}n.bindTexture(e.TEXTURE_2D_ARRAY,Y.__webglTexture,e.TEXTURE0+T)}function Q(C,T){const Y=i.get(C);if(C.version>0&&Y.__version!==C.version){ee(Y,C,T);return}n.bindTexture(e.TEXTURE_3D,Y.__webglTexture,e.TEXTURE0+T)}function Z(C,T){const Y=i.get(C);if(C.version>0&&Y.__version!==C.version){pe(Y,C,T);return}n.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture,e.TEXTURE0+T)}const ce={[Vl]:e.REPEAT,[kl]:e.CLAMP_TO_EDGE,[Gl]:e.MIRRORED_REPEAT},be={[Bn]:e.NEAREST,[zl]:e.NEAREST_MIPMAP_NEAREST,[Oi]:e.NEAREST_MIPMAP_LINEAR,[An]:e.LINEAR,[Po]:e.LINEAR_MIPMAP_NEAREST,[vi]:e.LINEAR_MIPMAP_LINEAR},Ne={[jl]:e.NEVER,[$l]:e.ALWAYS,[Kl]:e.LESS,[ys]:e.LEQUAL,[Yl]:e.EQUAL,[ql]:e.GEQUAL,[Xl]:e.GREATER,[Wl]:e.NOTEQUAL};function Xe(C,T){if(T.type===bn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===Po||T.magFilter===Oi||T.magFilter===vi||T.minFilter===An||T.minFilter===Po||T.minFilter===Oi||T.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,ce[T.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ce[T.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,ce[T.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,be[T.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,be[T.minFilter]),T.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ne[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==Oi&&T.minFilter!==vi||T.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ft(C,T){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I));const oe=T.source;let se=u.get(oe);se===void 0&&(se={},u.set(oe,se));const te=X(T);if(te!==C.__cacheKey){se[te]===void 0&&(se[te]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),se[te].usedTimes++;const De=se[C.__cacheKey];De!==void 0&&(se[C.__cacheKey].usedTimes--,De.usedTimes===0&&S(T)),C.__cacheKey=te,C.__webglTexture=se[te].texture}return Y}function ee(C,T,Y){let oe=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=e.TEXTURE_3D);const se=ft(C,T),te=T.source;n.bindTexture(oe,C.__webglTexture,e.TEXTURE0+Y);const De=i.get(te);if(te.version!==De.__version||se===!0){n.activeTexture(e.TEXTURE0+Y);const Ee=Pt.getPrimaries(Pt.workingColorSpace),Ce=T.colorSpace===ti?null:Pt.getPrimaries(T.colorSpace),nt=T.colorSpace===ti||Ee===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let he=x(T.image,!1,o.maxTextureSize);he=pt(T,he);const Le=a.convert(T.format,T.colorSpace),ze=a.convert(T.type);let qe=y(T.internalFormat,Le,ze,T.colorSpace,T.isVideoTexture);Xe(oe,T);let Pe;const it=T.mipmaps,$e=T.isVideoTexture!==!0,lt=De.__version===void 0||se===!0,V=te.dataReady,Te=H(T,he);if(T.isDepthTexture)qe=w(T.format===ro,T.type),lt&&($e?n.texStorage2D(e.TEXTURE_2D,1,qe,he.width,he.height):n.texImage2D(e.TEXTURE_2D,0,qe,he.width,he.height,0,Le,ze,null));else if(T.isDataTexture)if(it.length>0){$e&&lt&&n.texStorage2D(e.TEXTURE_2D,Te,qe,it[0].width,it[0].height);for(let J=0,ne=it.length;J<ne;J++)Pe=it[J],$e?V&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Le,ze,Pe.data):n.texImage2D(e.TEXTURE_2D,J,qe,Pe.width,Pe.height,0,Le,ze,Pe.data);T.generateMipmaps=!1}else $e?(lt&&n.texStorage2D(e.TEXTURE_2D,Te,qe,he.width,he.height),V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,he.width,he.height,Le,ze,he.data)):n.texImage2D(e.TEXTURE_2D,0,qe,he.width,he.height,0,Le,ze,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$e&&lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,qe,it[0].width,it[0].height,he.depth);for(let J=0,ne=it.length;J<ne;J++)if(Pe=it[J],T.format!==rn)if(Le!==null)if($e){if(V)if(T.layerUpdates.size>0){const fe=ur(Pe.width,Pe.height,T.format,T.type);for(const ve of T.layerUpdates){const re=Pe.data.subarray(ve*fe/Pe.data.BYTES_PER_ELEMENT,(ve+1)*fe/Pe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ve,Pe.width,Pe.height,1,Le,re)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,he.depth,Le,Pe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,qe,Pe.width,Pe.height,he.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?V&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,he.depth,Le,ze,Pe.data):n.texImage3D(e.TEXTURE_2D_ARRAY,J,qe,Pe.width,Pe.height,he.depth,0,Le,ze,Pe.data)}else{$e&&lt&&n.texStorage2D(e.TEXTURE_2D,Te,qe,it[0].width,it[0].height);for(let J=0,ne=it.length;J<ne;J++)Pe=it[J],T.format!==rn?Le!==null?$e?V&&n.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Le,Pe.data):n.compressedTexImage2D(e.TEXTURE_2D,J,qe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?V&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Le,ze,Pe.data):n.texImage2D(e.TEXTURE_2D,J,qe,Pe.width,Pe.height,0,Le,ze,Pe.data)}else if(T.isDataArrayTexture)if($e){if(lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,qe,he.width,he.height,he.depth),V)if(T.layerUpdates.size>0){const J=ur(he.width,he.height,T.format,T.type);for(const ne of T.layerUpdates){const fe=he.data.subarray(ne*J/he.data.BYTES_PER_ELEMENT,(ne+1)*J/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,Le,ze,fe)}T.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,ze,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,qe,he.width,he.height,he.depth,0,Le,ze,he.data);else if(T.isData3DTexture)$e?(lt&&n.texStorage3D(e.TEXTURE_3D,Te,qe,he.width,he.height,he.depth),V&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,ze,he.data)):n.texImage3D(e.TEXTURE_3D,0,qe,he.width,he.height,he.depth,0,Le,ze,he.data);else if(T.isFramebufferTexture){if(lt)if($e)n.texStorage2D(e.TEXTURE_2D,Te,qe,he.width,he.height);else{let J=he.width,ne=he.height;for(let fe=0;fe<Te;fe++)n.texImage2D(e.TEXTURE_2D,fe,qe,J,ne,0,Le,ze,null),J>>=1,ne>>=1}}else if(it.length>0){if($e&&lt){const J=Fe(it[0]);n.texStorage2D(e.TEXTURE_2D,Te,qe,J.width,J.height)}for(let J=0,ne=it.length;J<ne;J++)Pe=it[J],$e?V&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,Le,ze,Pe):n.texImage2D(e.TEXTURE_2D,J,qe,Le,ze,Pe);T.generateMipmaps=!1}else if($e){if(lt){const J=Fe(he);n.texStorage2D(e.TEXTURE_2D,Te,qe,J.width,J.height)}V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Le,ze,he)}else n.texImage2D(e.TEXTURE_2D,0,qe,Le,ze,he);g(T)&&h(oe),De.__version=te.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function pe(C,T,Y){if(T.image.length!==6)return;const oe=ft(C,T),se=T.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+Y);const te=i.get(se);if(se.version!==te.__version||oe===!0){n.activeTexture(e.TEXTURE0+Y);const De=Pt.getPrimaries(Pt.workingColorSpace),Ee=T.colorSpace===ti?null:Pt.getPrimaries(T.colorSpace),Ce=T.colorSpace===ti||De===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const nt=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,Le=[];for(let ne=0;ne<6;ne++)!nt&&!he?Le[ne]=x(T.image[ne],!0,o.maxCubemapSize):Le[ne]=he?T.image[ne].image:T.image[ne],Le[ne]=pt(T,Le[ne]);const ze=Le[0],qe=a.convert(T.format,T.colorSpace),Pe=a.convert(T.type),it=y(T.internalFormat,qe,Pe,T.colorSpace),$e=T.isVideoTexture!==!0,lt=te.__version===void 0||oe===!0,V=se.dataReady;let Te=H(T,ze);Xe(e.TEXTURE_CUBE_MAP,T);let J;if(nt){$e&&lt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Te,it,ze.width,ze.height);for(let ne=0;ne<6;ne++){J=Le[ne].mipmaps;for(let fe=0;fe<J.length;fe++){const ve=J[fe];T.format!==rn?qe!==null?$e?V&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,ve.width,ve.height,qe,ve.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,it,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,ve.width,ve.height,qe,Pe,ve.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,it,ve.width,ve.height,0,qe,Pe,ve.data)}}}else{if(J=T.mipmaps,$e&&lt){J.length>0&&Te++;const ne=Fe(Le[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Te,it,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Le[ne].width,Le[ne].height,qe,Pe,Le[ne].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,Le[ne].width,Le[ne].height,0,qe,Pe,Le[ne].data);for(let fe=0;fe<J.length;fe++){const re=J[fe].image[ne].image;$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,re.width,re.height,qe,Pe,re.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,it,re.width,re.height,0,qe,Pe,re.data)}}else{$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,qe,Pe,Le[ne]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,qe,Pe,Le[ne]);for(let fe=0;fe<J.length;fe++){const ve=J[fe];$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,qe,Pe,ve.image[ne]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,it,qe,Pe,ve.image[ne])}}}g(T)&&h(e.TEXTURE_CUBE_MAP),te.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ie(C,T,Y,oe,se,te){const De=a.convert(Y.format,Y.colorSpace),Ee=a.convert(Y.type),Ce=y(Y.internalFormat,De,Ee,Y.colorSpace),nt=i.get(T),he=i.get(Y);if(he.__renderTarget=T,!nt.__hasExternalTextures){const Le=Math.max(1,T.width>>te),ze=Math.max(1,T.height>>te);se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY?n.texImage3D(se,te,Ce,Le,ze,T.depth,0,De,Ee,null):n.texImage2D(se,te,Ce,Le,ze,0,De,Ee,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),Je(T)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,se,he.__webglTexture,0,et(T)):(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,oe,se,he.__webglTexture,te),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(C,T,Y){if(e.bindRenderbuffer(e.RENDERBUFFER,C),T.depthBuffer){const oe=T.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,te=w(T.stencilBuffer,se),De=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=et(T);Je(T)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee,te,T.width,T.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,te,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,te,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,De,e.RENDERBUFFER,C)}else{const oe=T.textures;for(let se=0;se<oe.length;se++){const te=oe[se],De=a.convert(te.format,te.colorSpace),Ee=a.convert(te.type),Ce=y(te.internalFormat,De,Ee,te.colorSpace),nt=et(T);Y&&Je(T)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt,Ce,T.width,T.height):Je(T)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt,Ce,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,Ce,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=i.get(T.depthTexture);oe.__renderTarget=T,(!oe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);const se=oe.__webglTexture,te=et(T);if(T.depthTexture.format===fa)Je(T)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(T.depthTexture.format===ro)Je(T)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function tt(C){const T=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const oe=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=oe}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ke(T.__webglFramebuffer,C)}else if(Y){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=e.createRenderbuffer(),Me(T.__webglDepthbuffer[oe],C,!1);else{const se=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,te)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Me(T.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,se)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ge(C,T,Y){const oe=i.get(C);T!==void 0&&Ie(oe.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Y!==void 0&&tt(C)}function dt(C){const T=C.texture,Y=i.get(C),oe=i.get(T);C.addEventListener("dispose",L);const se=C.textures,te=C.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture()),oe.__version=T.version,r.memory.textures++),te){Y.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[Ee]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)Y.__webglFramebuffer[Ee][Ce]=e.createFramebuffer()}else Y.__webglFramebuffer[Ee]=e.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)Y.__webglFramebuffer[Ee]=e.createFramebuffer()}else Y.__webglFramebuffer=e.createFramebuffer();if(De)for(let Ee=0,Ce=se.length;Ee<Ce;Ee++){const nt=i.get(se[Ee]);nt.__webglTexture===void 0&&(nt.__webglTexture=e.createTexture(),r.memory.textures++)}if(C.samples>0&&Je(C)===!1){Y.__webglMultisampledFramebuffer=e.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ee=0;Ee<se.length;Ee++){const Ce=se[Ee];Y.__webglColorRenderbuffer[Ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Y.__webglColorRenderbuffer[Ee]);const nt=a.convert(Ce.format,Ce.colorSpace),he=a.convert(Ce.type),Le=y(Ce.internalFormat,nt,he,Ce.colorSpace,C.isXRRenderTarget===!0),ze=et(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ze,Le,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,Y.__webglColorRenderbuffer[Ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=e.createRenderbuffer(),Me(Y.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){n.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),Xe(e.TEXTURE_CUBE_MAP,T);for(let Ee=0;Ee<6;Ee++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)Ie(Y.__webglFramebuffer[Ee][Ce],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ce);else Ie(Y.__webglFramebuffer[Ee],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);g(T)&&h(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(De){for(let Ee=0,Ce=se.length;Ee<Ce;Ee++){const nt=se[Ee],he=i.get(nt);n.bindTexture(e.TEXTURE_2D,he.__webglTexture),Xe(e.TEXTURE_2D,nt),Ie(Y.__webglFramebuffer,C,nt,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,0),g(nt)&&h(e.TEXTURE_2D)}n.unbindTexture()}else{let Ee=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Ee,oe.__webglTexture),Xe(Ee,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)Ie(Y.__webglFramebuffer[Ce],C,T,e.COLOR_ATTACHMENT0,Ee,Ce);else Ie(Y.__webglFramebuffer,C,T,e.COLOR_ATTACHMENT0,Ee,0);g(T)&&h(Ee),n.unbindTexture()}C.depthBuffer&&tt(C)}function gt(C){const T=C.textures;for(let Y=0,oe=T.length;Y<oe;Y++){const se=T[Y];if(g(se)){const te=b(C),De=i.get(se).__webglTexture;n.bindTexture(te,De),h(te),n.unbindTexture()}}}const Qe=[],B=[];function zt(C){if(C.samples>0){if(Je(C)===!1){const T=C.textures,Y=C.width,oe=C.height;let se=e.COLOR_BUFFER_BIT;const te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,De=i.get(C),Ee=T.length>1;if(Ee)for(let Ce=0;Ce<T.length;Ce++)n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=e.STENCIL_BUFFER_BIT)),Ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const nt=i.get(T[Ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,nt,0)}e.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,se,e.NEAREST),c===!0&&(Qe.length=0,B.length=0,Qe.push(e.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Qe.push(te),B.push(te),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,B)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ee)for(let Ce=0;Ce<T.length;Ce++){n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const nt=i.get(T[Ce]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,nt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const T=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function et(C){return Math.min(o.maxSamples,C.samples)}function Je(C){const T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(C){const T=r.render.frame;_.get(C)!==T&&(_.set(C,T),C.update())}function pt(C,T){const Y=C.colorSpace,oe=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==So&&Y!==ti&&(Pt.getTransfer(Y)===Tt?(oe!==rn||se!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(f.width=C.naturalWidth||C.width,f.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(f.width=C.displayWidth,f.height=C.displayHeight):(f.width=C.width,f.height=C.height),f}this.allocateTextureUnit=G,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=Ge,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Je}function T_(e,t){function n(i,o=ti){let a;const r=Pt.getTransfer(o);if(i===yn)return e.UNSIGNED_BYTE;if(i===Ls)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ps)return e.UNSIGNED_SHORT_5_5_5_1;if(i===tc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===nc)return e.BYTE;if(i===ic)return e.SHORT;if(i===lo)return e.UNSIGNED_SHORT;if(i===Us)return e.INT;if(i===bi)return e.UNSIGNED_INT;if(i===bn)return e.FLOAT;if(i===vo)return e.HALF_FLOAT;if(i===oc)return e.ALPHA;if(i===ac)return e.RGB;if(i===rn)return e.RGBA;if(i===rc)return e.LUMINANCE;if(i===sc)return e.LUMINANCE_ALPHA;if(i===fa)return e.DEPTH_COMPONENT;if(i===ro)return e.DEPTH_STENCIL;if(i===lc)return e.RED;if(i===Ds)return e.RED_INTEGER;if(i===cc)return e.RG;if(i===Ns)return e.RG_INTEGER;if(i===Fs)return e.RGBA_INTEGER;if(i===Io||i===Uo||i===Do||i===No)if(r===Tt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Do)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Do)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Da||i===Na||i===Fa||i===Oa)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Da)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Na)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oa)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ba||i===Ha||i===Ga)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ba||i===Ha)return r===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ga)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ka||i===Va||i===za||i===Wa||i===Xa||i===qa||i===Ya||i===Ka||i===$a||i===ja||i===Za||i===Ja||i===Qa||i===er)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ka)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Va)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===za)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wa)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xa)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qa)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ya)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ka)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$a)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Za)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ja)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qa)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===er)return r===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===tr||i===nr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Fo)return r===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fc||i===ir||i===or||i===ar)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Fo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ir)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ar)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ai?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class b_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const o=new Is,a=t.properties.get(o);a.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new wn({vertexShader:M_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gn(new ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R_ extends xl{constructor(t,n){super();const i=this;let o=null,a=1,r=null,s="local-floor",c=1,f=null,_=null,l=null,u=null,p=null,v=null;const x=new b_,g=n.getContextAttributes();let h=null,b=null;const y=[],w=[],H=new yt;let I=null;const L=new Zi;L.viewport=new Jt;const O=new Zi;O.viewport=new Jt;const S=[L,O],m=new El;let M=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=y[ee];return pe===void 0&&(pe=new Lo,y[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=y[ee];return pe===void 0&&(pe=new Lo,y[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=y[ee];return pe===void 0&&(pe=new Lo,y[ee]=pe),pe.getHandSpace()};function G(ee){const pe=w.indexOf(ee.inputSource);if(pe===-1)return;const Ie=y[pe];Ie!==void 0&&(Ie.update(ee.inputSource,ee.frame,f||r),Ie.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){o.removeEventListener("select",G),o.removeEventListener("selectstart",G),o.removeEventListener("selectend",G),o.removeEventListener("squeeze",G),o.removeEventListener("squeezestart",G),o.removeEventListener("squeezeend",G),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",q);for(let ee=0;ee<y.length;ee++){const pe=w[ee];pe!==null&&(w[ee]=null,y[ee].disconnect(pe))}M=null,U=null,x.reset(),t.setRenderTarget(h),p=null,u=null,l=null,o=null,b=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||r},this.setReferenceSpace=function(ee){f=ee},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return l},this.getFrame=function(){return v},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(h=t.getRenderTarget(),o.addEventListener("select",G),o.addEventListener("selectstart",G),o.addEventListener("selectend",G),o.addEventListener("squeeze",G),o.addEventListener("squeezestart",G),o.addEventListener("squeezeend",G),o.addEventListener("end",X),o.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await n.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(H),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Me=null,ke=null;g.depth&&(ke=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ie=g.stencil?ro:fa,Me=g.stencil?Ai:bi);const tt={colorFormat:n.RGBA8,depthFormat:ke,scaleFactor:a};l=new XRWebGLBinding(o,n),u=l.createProjectionLayer(tt),o.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new on(u.textureWidth,u.textureHeight,{format:rn,type:yn,depthTexture:new Rs(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(o,n,Ie),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new on(p.framebufferWidth,p.framebufferHeight,{format:rn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),f=null,r=await o.requestReferenceSpace(s),ft.setContext(o),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(ee){for(let pe=0;pe<ee.removed.length;pe++){const Ie=ee.removed[pe],Me=w.indexOf(Ie);Me>=0&&(w[Me]=null,y[Me].disconnect(Ie))}for(let pe=0;pe<ee.added.length;pe++){const Ie=ee.added[pe];let Me=w.indexOf(Ie);if(Me===-1){for(let tt=0;tt<y.length;tt++)if(tt>=w.length){w.push(Ie),Me=tt;break}else if(w[tt]===null){w[tt]=Ie,Me=tt;break}if(Me===-1)break}const ke=y[Me];ke&&ke.connect(Ie)}}const k=new Ve,Q=new Ve;function Z(ee,pe,Ie){k.setFromMatrixPosition(pe.matrixWorld),Q.setFromMatrixPosition(Ie.matrixWorld);const Me=k.distanceTo(Q),ke=pe.projectionMatrix.elements,tt=Ie.projectionMatrix.elements,Ge=ke[14]/(ke[10]-1),dt=ke[14]/(ke[10]+1),gt=(ke[9]+1)/ke[5],Qe=(ke[9]-1)/ke[5],B=(ke[8]-1)/ke[0],zt=(tt[8]+1)/tt[0],et=Ge*B,Je=Ge*zt,Be=Me/(-B+zt),pt=Be*-B;if(pe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(pt),ee.translateZ(Be),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ke[10]===-1)ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Fe=Ge+Be,C=dt+Be,T=et-pt,Y=Je+(Me-pt),oe=gt*dt/C*Fe,se=Qe*dt/C*Fe;ee.projectionMatrix.makePerspective(T,Y,oe,se,Fe,C),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ce(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let pe=ee.near,Ie=ee.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(Ie=x.depthFar)),m.near=O.near=L.near=pe,m.far=O.far=L.far=Ie,(M!==m.near||U!==m.far)&&(o.updateRenderState({depthNear:m.near,depthFar:m.far}),M=m.near,U=m.far),L.layers.mask=ee.layers.mask|2,O.layers.mask=ee.layers.mask|4,m.layers.mask=L.layers.mask|O.layers.mask;const Me=ee.parent,ke=m.cameras;ce(m,Me);for(let tt=0;tt<ke.length;tt++)ce(ke[tt],Me);ke.length===2?Z(m,L,O):m.projectionMatrix.copy(L.projectionMatrix),be(ee,m,Me)};function be(ee,pe,Ie){Ie===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(Ie.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Tl*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ee){c=ee,u!==null&&(u.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(m)};let Ne=null;function Xe(ee,pe){if(_=pe.getViewerPose(f||r),v=pe,_!==null){const Ie=_.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Me=!1;Ie.length!==m.cameras.length&&(m.cameras.length=0,Me=!0);for(let Ge=0;Ge<Ie.length;Ge++){const dt=Ie[Ge];let gt=null;if(p!==null)gt=p.getViewport(dt);else{const B=l.getViewSubImage(u,dt);gt=B.viewport,Ge===0&&(t.setRenderTargetTextures(b,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(b))}let Qe=S[Ge];Qe===void 0&&(Qe=new Zi,Qe.layers.enable(Ge),Qe.viewport=new Jt,S[Ge]=Qe),Qe.matrix.fromArray(dt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(dt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(gt.x,gt.y,gt.width,gt.height),Ge===0&&(m.matrix.copy(Qe.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),Me===!0&&m.cameras.push(Qe)}const ke=o.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&l){const Ge=l.getDepthInformation(Ie[0]);Ge&&Ge.isValid&&Ge.texture&&x.init(t,Ge,o.renderState)}}for(let Ie=0;Ie<y.length;Ie++){const Me=w[Ie],ke=y[Ie];Me!==null&&ke!==void 0&&ke.update(Me,pe,f||r)}Ne&&Ne(ee,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}const ft=new Ys;ft.setAnimationLoop(Xe),this.setAnimationLoop=function(ee){Ne=ee},this.dispose=function(){}}}const Dn=new Gs,y_=new oi;function w_(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Bs(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function o(g,h,b,y,w){h.isMeshBasicMaterial||h.isMeshLambertMaterial?a(g,h):h.isMeshToonMaterial?(a(g,h),l(g,h)):h.isMeshPhongMaterial?(a(g,h),_(g,h)):h.isMeshStandardMaterial?(a(g,h),u(g,h),h.isMeshPhysicalMaterial&&p(g,h,w)):h.isMeshMatcapMaterial?(a(g,h),v(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),x(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&s(g,h)):h.isPointsMaterial?c(g,h,b,y):h.isSpriteMaterial?f(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===an&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===an&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const b=t.get(h),y=b.envMap,w=b.envMapRotation;y&&(g.envMap.value=y,Dn.copy(w),Dn.x*=-1,Dn.y*=-1,Dn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Dn.y*=-1,Dn.z*=-1),g.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Dn)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function s(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,b,y){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*b,g.scale.value=y*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function _(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function l(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,b){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===an&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function x(g,h){const b=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function C_(e,t,n,i){let o={},a={},r=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){const w=y.program;i.uniformBlockBinding(b,w)}function f(b,y){let w=o[b.id];w===void 0&&(v(b),w=_(b),o[b.id]=w,b.addEventListener("dispose",g));const H=y.program;i.updateUBOMapping(b,H);const I=t.render.frame;a[b.id]!==I&&(u(b),a[b.id]=I)}function _(b){const y=l();b.__bindingPointIndex=y;const w=e.createBuffer(),H=b.__size,I=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,H,I),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,w),w}function l(){for(let b=0;b<s;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const y=o[b.id],w=b.uniforms,H=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let I=0,L=w.length;I<L;I++){const O=Array.isArray(w[I])?w[I]:[w[I]];for(let S=0,m=O.length;S<m;S++){const M=O[S];if(p(M,I,S,H)===!0){const U=M.__offset,G=Array.isArray(M.value)?M.value:[M.value];let X=0;for(let q=0;q<G.length;q++){const k=G[q],Q=x(k);typeof k=="number"||typeof k=="boolean"?(M.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,U+X,M.__data)):k.isMatrix3?(M.__data[0]=k.elements[0],M.__data[1]=k.elements[1],M.__data[2]=k.elements[2],M.__data[3]=0,M.__data[4]=k.elements[3],M.__data[5]=k.elements[4],M.__data[6]=k.elements[5],M.__data[7]=0,M.__data[8]=k.elements[6],M.__data[9]=k.elements[7],M.__data[10]=k.elements[8],M.__data[11]=0):(k.toArray(M.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,U,M.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(b,y,w,H){const I=b.value,L=y+"_"+w;if(H[L]===void 0)return typeof I=="number"||typeof I=="boolean"?H[L]=I:H[L]=I.clone(),!0;{const O=H[L];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return H[L]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function v(b){const y=b.uniforms;let w=0;const H=16;for(let L=0,O=y.length;L<O;L++){const S=Array.isArray(y[L])?y[L]:[y[L]];for(let m=0,M=S.length;m<M;m++){const U=S[m],G=Array.isArray(U.value)?U.value:[U.value];for(let X=0,q=G.length;X<q;X++){const k=G[X],Q=x(k),Z=w%H,ce=Z%Q.boundary,be=Z+ce;w+=ce,be!==0&&H-be<Q.storage&&(w+=H-be),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=Q.storage}}}const I=w%H;return I>0&&(w+=H-I),b.__size=w,b.__cache={},this}function x(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){const y=b.target;y.removeEventListener("dispose",g);const w=r.indexOf(y.__bindingPointIndex);r.splice(w,1),e.deleteBuffer(o[y.id]),delete o[y.id],delete a[y.id]}function h(){for(const b in o)e.deleteBuffer(o[b]);r=[],o={},a={}}return{bind:c,update:f,dispose:h}}class L_{constructor(t={}){const{canvas:n=hl(),context:i=null,depth:o=!0,stencil:a=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,h=null;const b=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let H=!1;this._outputColorSpace=pl;let I=0,L=0,O=null,S=-1,m=null;const M=new Jt,U=new Jt;let G=null;const X=new Mt(0);let q=0,k=n.width,Q=n.height,Z=1,ce=null,be=null;const Ne=new Jt(0,0,k,Q),Xe=new Jt(0,0,k,Q);let ft=!1;const ee=new bs;let pe=!1,Ie=!1;const Me=new oi,ke=new oi,tt=new Ve,Ge=new Jt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Qe(){return O===null?Z:1}let B=i;function zt(A,z){return n.getContext(A,z)}try{const A={alpha:!0,depth:o,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:_,failIfMajorPerformanceCaveat:l};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${_l}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",fe,!1),n.addEventListener("webglcontextcreationerror",ve,!1),B===null){const z="webgl2";if(B=zt(z,A),B===null)throw zt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,Je,Be,pt,Fe,C,T,Y,oe,se,te,De,Ee,Ce,nt,he,Le,ze,qe,Pe,it,$e,lt,V;function Te(){et=new Gh(B),et.init(),$e=new T_(B,et),Je=new Uh(B,et,t,$e),Be=new x_(B,et),Je.reverseDepthBuffer&&u&&Be.buffers.depth.setReversed(!0),pt=new zh(B),Fe=new s_,C=new E_(B,et,Be,Fe,Je,$e,pt),T=new Nh(w),Y=new Hh(w),oe=new $f(B),lt=new Ph(B,oe),se=new kh(B,oe,pt,lt),te=new Xh(B,se,oe,pt),qe=new Wh(B,Je,C),he=new Dh(Fe),De=new r_(w,T,Y,et,Je,lt,he),Ee=new w_(w,Fe),Ce=new c_,nt=new __(et),ze=new Lh(w,T,Y,Be,te,p,c),Le=new v_(w,te,Je),V=new C_(B,pt,Je,Be),Pe=new Ih(B,et,pt),it=new Vh(B,et,pt),pt.programs=De.programs,w.capabilities=Je,w.extensions=et,w.properties=Fe,w.renderLists=Ce,w.shadowMap=Le,w.state=Be,w.info=pt}Te();const J=new R_(w,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(k,Q,!1))},this.getSize=function(A){return A.set(k,Q)},this.setSize=function(A,z,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,Q=z,n.width=Math.floor(A*Z),n.height=Math.floor(z*Z),$===!0&&(n.style.width=A+"px",n.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(k*Z,Q*Z).floor()},this.setDrawingBufferSize=function(A,z,$){k=A,Q=z,Z=$,n.width=Math.floor(A*$),n.height=Math.floor(z*$),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(M)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,z,$,j){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,z,$,j),Be.viewport(M.copy(Ne).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,z,$,j){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,z,$,j),Be.scissor(U.copy(Xe).multiplyScalar(Z).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){Be.setScissorTest(ft=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,$=!0){let j=0;if(A){let W=!1;if(O!==null){const de=O.texture.format;W=de===Fs||de===Ns||de===Ds}if(W){const de=O.texture.type,me=de===yn||de===bi||de===lo||de===Ai||de===Ls||de===Ps,Re=ze.getClearColor(),we=ze.getClearAlpha(),Se=Re.r,Ye=Re.g,He=Re.b;me?(v[0]=Se,v[1]=Ye,v[2]=He,v[3]=we,B.clearBufferuiv(B.COLOR,0,v)):(x[0]=Se,x[1]=Ye,x[2]=He,x[3]=we,B.clearBufferiv(B.COLOR,0,x))}else j|=B.COLOR_BUFFER_BIT}z&&(j|=B.DEPTH_BUFFER_BIT),$&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",fe,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),ze.dispose(),Ce.dispose(),nt.dispose(),Fe.dispose(),T.dispose(),Y.dispose(),te.dispose(),lt.dispose(),V.dispose(),De.dispose(),J.dispose(),J.removeEventListener("sessionstart",Sn),J.removeEventListener("sessionend",kn),sn.stop()};function ne(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const A=pt.autoReset,z=Le.enabled,$=Le.autoUpdate,j=Le.needsUpdate,W=Le.type;Te(),pt.autoReset=A,Le.enabled=z,Le.autoUpdate=$,Le.needsUpdate=j,Le.type=W}function ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){const z=A.target;z.removeEventListener("dispose",re),ht(z)}function ht(A){wt(A),Fe.remove(A)}function wt(A){const z=Fe.get(A).programs;z!==void 0&&(z.forEach(function($){De.releaseProgram($)}),A.isShaderMaterial&&De.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,$,j,W,de){z===null&&(z=dt);const me=W.isMesh&&W.matrixWorld.determinant()<0,Re=Ii(A,z,$,j,W);Be.setMaterial(j,me);let we=$.index,Se=1;if(j.wireframe===!0){if(we=se.getWireframeAttribute($),we===void 0)return;Se=2}const Ye=$.drawRange,He=$.attributes.position;let ot=Ye.start*Se,rt=(Ye.start+Ye.count)*Se;de!==null&&(ot=Math.max(ot,de.start*Se),rt=Math.min(rt,(de.start+de.count)*Se)),we!==null?(ot=Math.max(ot,0),rt=Math.min(rt,we.count)):He!=null&&(ot=Math.max(ot,0),rt=Math.min(rt,He.count));const At=rt-ot;if(At<0||At===1/0)return;lt.setup(W,j,Re,$,we);let Et,st=Pe;if(we!==null&&(Et=oe.get(we),st=it,st.setIndex(Et)),W.isMesh)j.wireframe===!0?(Be.setLineWidth(j.wireframeLinewidth*Qe()),st.setMode(B.LINES)):st.setMode(B.TRIANGLES);else if(W.isLine){let Oe=j.linewidth;Oe===void 0&&(Oe=1),Be.setLineWidth(Oe*Qe()),W.isLineSegments?st.setMode(B.LINES):W.isLineLoop?st.setMode(B.LINE_LOOP):st.setMode(B.LINE_STRIP)}else W.isPoints?st.setMode(B.POINTS):W.isSprite&&st.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))st.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Oe=W._multiDrawStarts,It=W._multiDrawCounts,ut=W._multiDrawCount,Qt=we?oe.get(we).bytesPerElement:1,ln=Fe.get(j).currentProgram.getUniforms();for(let Lt=0;Lt<ut;Lt++)ln.setValue(B,"_gl_DrawID",Lt),st.render(Oe[Lt]/Qt,It[Lt])}else if(W.isInstancedMesh)st.renderInstances(ot,At,W.count);else if($.isInstancedBufferGeometry){const Oe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,Oe);st.renderInstances(ot,At,It)}else st.render(ot,At)};function at(A,z,$){A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,zn(A,z,$),A.side=Mi,A.needsUpdate=!0,zn(A,z,$),A.side=mn):zn(A,z,$)}this.compile=function(A,z,$=null){$===null&&($=A),h=nt.get($),h.init(z),y.push(h),$.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),h.setupLights();const j=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const de=W.material;if(de)if(Array.isArray(de))for(let me=0;me<de.length;me++){const Re=de[me];at(Re,$,W),j.add(Re)}else at(de,$,W),j.add(de)}),h=y.pop(),j},this.compileAsync=function(A,z,$=null){const j=this.compile(A,z,$);return new Promise(W=>{function de(){if(j.forEach(function(me){Fe.get(me).currentProgram.isReady()&&j.delete(me)}),j.size===0){W(A);return}setTimeout(de,10)}et.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Bt=null;function nn(A){Bt&&Bt(A)}function Sn(){sn.stop()}function kn(){sn.start()}const sn=new Ys;sn.setAnimationLoop(nn),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(A){Bt=A,J.setAnimationLoop(A),A===null?sn.stop():sn.start()},J.addEventListener("sessionstart",Sn),J.addEventListener("sessionend",kn),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,z,O),h=nt.get(A,y.length),h.init(z),y.push(h),ke.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ee.setFromProjectionMatrix(ke),Ie=this.localClippingEnabled,pe=he.init(this.clippingPlanes,Ie),g=Ce.get(A,b.length),g.init(),b.push(g),J.enabled===!0&&J.isPresenting===!0){const de=w.xr.getDepthSensingMesh();de!==null&&Vn(de,z,-1/0,w.sortObjects)}Vn(A,z,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(ce,be),gt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,gt&&ze.addToRenderList(g,A),this.info.render.frame++,pe===!0&&he.beginShadows();const $=h.state.shadowsArray;Le.render($,A,z),pe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,W=g.transmissive;if(h.setupLights(),z.isArrayCamera){const de=z.cameras;if(W.length>0)for(let me=0,Re=de.length;me<Re;me++){const we=de[me];Li(j,W,A,we)}gt&&ze.render(A);for(let me=0,Re=de.length;me<Re;me++){const we=de[me];Cn(g,A,we,we.viewport)}}else W.length>0&&Li(j,W,A,z),gt&&ze.render(A),Cn(g,A,z);O!==null&&L===0&&(C.updateMultisampleRenderTarget(O),C.updateRenderTargetMipmap(O)),A.isScene===!0&&A.onAfterRender(w,A,z),lt.resetDefaultState(),S=-1,m=null,y.pop(),y.length>0?(h=y[y.length-1],pe===!0&&he.setGlobalState(w.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Vn(A,z,$,j){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)h.pushLight(A),A.castShadow&&h.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ee.intersectsSprite(A)){j&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ke);const me=te.update(A),Re=A.material;Re.visible&&g.push(A,me,Re,$,Ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ee.intersectsObject(A))){const me=te.update(A),Re=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ge.copy(me.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(ke)),Array.isArray(Re)){const we=me.groups;for(let Se=0,Ye=we.length;Se<Ye;Se++){const He=we[Se],ot=Re[He.materialIndex];ot&&ot.visible&&g.push(A,me,ot,$,Ge.z,He)}}else Re.visible&&g.push(A,me,Re,$,Ge.z,null)}}const de=A.children;for(let me=0,Re=de.length;me<Re;me++)Vn(de[me],z,$,j)}function Cn(A,z,$,j){const W=A.opaque,de=A.transmissive,me=A.transparent;h.setupLightsView($),pe===!0&&he.setGlobalState(w.clippingPlanes,$),j&&Be.viewport(M.copy(j)),W.length>0&&Ln(W,z,$),de.length>0&&Ln(de,z,$),me.length>0&&Ln(me,z,$),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Li(A,z,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[j.id]===void 0&&(h.state.transmissionRenderTarget[j.id]=new on(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?vo:yn,minFilter:vi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const de=h.state.transmissionRenderTarget[j.id],me=j.viewport||M;de.setSize(me.z*w.transmissionResolutionScale,me.w*w.transmissionResolutionScale);const Re=w.getRenderTarget();w.setRenderTarget(de),w.getClearColor(X),q=w.getClearAlpha(),q<1&&w.setClearColor(16777215,.5),w.clear(),gt&&ze.render($);const we=w.toneMapping;w.toneMapping=Rn;const Se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),h.setupLightsView(j),pe===!0&&he.setGlobalState(w.clippingPlanes,j),Ln(A,$,j),C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let He=0,ot=z.length;He<ot;He++){const rt=z[He],At=rt.object,Et=rt.geometry,st=rt.material,Oe=rt.group;if(st.side===mn&&At.layers.test(j.layers)){const It=st.side;st.side=an,st.needsUpdate=!0,ci(At,$,j,Et,st,Oe),st.side=It,st.needsUpdate=!0,Ye=!0}}Ye===!0&&(C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de))}w.setRenderTarget(Re),w.setClearColor(X,q),Se!==void 0&&(j.viewport=Se),w.toneMapping=we}function Ln(A,z,$){const j=z.isScene===!0?z.overrideMaterial:null;for(let W=0,de=A.length;W<de;W++){const me=A[W],Re=me.object,we=me.geometry,Se=me.group;let Ye=me.material;Ye.allowOverride===!0&&j!==null&&(Ye=j),Re.layers.test($.layers)&&ci(Re,z,$,we,Ye,Se)}}function ci(A,z,$,j,W,de){A.onBeforeRender(w,z,$,j,W,de),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(w,z,$,j,A,de),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,w.renderBufferDirect($,z,j,W,A,de),W.side=Mi,W.needsUpdate=!0,w.renderBufferDirect($,z,j,W,A,de),W.side=mn):w.renderBufferDirect($,z,j,W,A,de),A.onAfterRender(w,z,$,j,W,de)}function zn(A,z,$){z.isScene!==!0&&(z=dt);const j=Fe.get(A),W=h.state.lights,de=h.state.shadowsArray,me=W.state.version,Re=De.getParameters(A,W.state,de,z,$),we=De.getProgramCacheKey(Re);let Se=j.programs;j.environment=A.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(A.isMeshStandardMaterial?Y:T).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Se===void 0&&(A.addEventListener("dispose",re),Se=new Map,j.programs=Se);let Ye=Se.get(we);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===me)return fi(A,Re),Ye}else Re.uniforms=De.getUniforms(A),A.onBeforeCompile(Re,w),Ye=De.acquireProgram(Re,we),Se.set(we,Ye),j.uniforms=Re.uniforms;const He=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=he.uniform),fi(A,Re),j.needsLights=Ao(A),j.lightsStateVersion=me,j.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ye,j.uniformsList=null,Ye}function Pi(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=eo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function fi(A,z){const $=Fe.get(A);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Ii(A,z,$,j,W){z.isScene!==!0&&(z=dt),C.resetTextureUnits();const de=z.fog,me=j.isMeshStandardMaterial?z.environment:null,Re=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:So,we=(j.isMeshStandardMaterial?Y:T).get(j.envMap||me),Se=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),He=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,rt=!!$.morphAttributes.color;let At=Rn;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(At=w.toneMapping);const Et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,st=Et!==void 0?Et.length:0,Oe=Fe.get(j),It=h.state.lights;if(pe===!0&&(Ie===!0||A!==m)){const Ht=A===m&&j.id===S;he.setState(j,A,Ht)}let ut=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==It.state.version||Oe.outputColorSpace!==Re||W.isBatchedMesh&&Oe.batching===!1||!W.isBatchedMesh&&Oe.batching===!0||W.isBatchedMesh&&Oe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Oe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Oe.instancing===!1||!W.isInstancedMesh&&Oe.instancing===!0||W.isSkinnedMesh&&Oe.skinning===!1||!W.isSkinnedMesh&&Oe.skinning===!0||W.isInstancedMesh&&Oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Oe.instancingMorph===!1&&W.morphTexture!==null||Oe.envMap!==we||j.fog===!0&&Oe.fog!==de||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==he.numPlanes||Oe.numIntersection!==he.numIntersection)||Oe.vertexAlphas!==Se||Oe.vertexTangents!==Ye||Oe.morphTargets!==He||Oe.morphNormals!==ot||Oe.morphColors!==rt||Oe.toneMapping!==At||Oe.morphTargetsCount!==st)&&(ut=!0):(ut=!0,Oe.__version=j.version);let Qt=Oe.currentProgram;ut===!0&&(Qt=zn(j,z,W));let ln=!1,Lt=!1,Pn=!1;const vt=Qt.getUniforms(),Xt=Oe.uniforms;if(Be.useProgram(Qt.program)&&(ln=!0,Lt=!0,Pn=!0),j.id!==S&&(S=j.id,Lt=!0),ln||m!==A){Be.buffers.depth.getReversed()?(Me.copy(A.projectionMatrix),ml(Me),gl(Me),vt.setValue(B,"projectionMatrix",Me)):vt.setValue(B,"projectionMatrix",A.projectionMatrix),vt.setValue(B,"viewMatrix",A.matrixWorldInverse);const Vt=vt.map.cameraPosition;Vt!==void 0&&Vt.setValue(B,tt.setFromMatrixPosition(A.matrixWorld)),Je.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),m!==A&&(m=A,Lt=!0,Pn=!0)}if(W.isSkinnedMesh){vt.setOptional(B,W,"bindMatrix"),vt.setOptional(B,W,"bindMatrixInverse");const Ht=W.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),vt.setValue(B,"boneTexture",Ht.boneTexture,C))}W.isBatchedMesh&&(vt.setOptional(B,W,"batchingTexture"),vt.setValue(B,"batchingTexture",W._matricesTexture,C),vt.setOptional(B,W,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",W._indirectTexture,C),vt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",W._colorsTexture,C));const $t=$.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&qe.update(W,$,Qt),(Lt||Oe.receiveShadow!==W.receiveShadow)&&(Oe.receiveShadow=W.receiveShadow,vt.setValue(B,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xt.envMap.value=we,Xt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(Xt.envMapIntensity.value=z.environmentIntensity),Lt&&(vt.setValue(B,"toneMappingExposure",w.toneMappingExposure),Oe.needsLights&&ui(Xt,Pn),de&&j.fog===!0&&Ee.refreshFogUniforms(Xt,de),Ee.refreshMaterialUniforms(Xt,j,Z,Q,h.state.transmissionRenderTarget[A.id]),eo.upload(B,Pi(Oe),Xt,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(eo.upload(B,Pi(Oe),Xt,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(B,"center",W.center),vt.setValue(B,"modelViewMatrix",W.modelViewMatrix),vt.setValue(B,"normalMatrix",W.normalMatrix),vt.setValue(B,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ht=j.uniformsGroups;for(let Vt=0,xn=Ht.length;Vt<xn;Vt++){const un=Ht[Vt];V.update(un,Qt),V.bind(un,Qt)}}return Qt}function ui(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Ao(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,z,$){const j=Fe.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=z,Fe.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const $=Fe.get(A);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0};const di=B.createFramebuffer();this.setRenderTarget=function(A,z=0,$=0){O=A,I=z,L=$;let j=!0,W=null,de=!1,me=!1;if(A){const we=Fe.get(A);if(we.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(we.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(we.__hasExternalTextures)C.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const He=A.depthTexture;if(we.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);const Ye=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[z])?W=Ye[z][$]:W=Ye[z],de=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?W=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?W=Ye[$]:W=Ye,M.copy(A.viewport),U.copy(A.scissor),G=A.scissorTest}else M.copy(Ne).multiplyScalar(Z).floor(),U.copy(Xe).multiplyScalar(Z).floor(),G=ft;if($!==0&&(W=di),Be.bindFramebuffer(B.FRAMEBUFFER,W)&&j&&Be.drawBuffers(A,W),Be.viewport(M),Be.scissor(U),Be.setScissorTest(G),de){const we=Fe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,$)}else if(me){const we=Fe.get(A.texture),Se=z;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.__webglTexture,$,Se)}else if(A!==null&&$!==0){const we=Fe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(A,z,$,j,W,de,me){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(Re=Re[me]),Re){Be.bindFramebuffer(B.FRAMEBUFFER,Re);try{const we=A.texture,Se=we.format,Ye=we.type;if(!Je.textureFormatReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-j&&$>=0&&$<=A.height-W&&B.readPixels(z,$,j,W,$e.convert(Se),$e.convert(Ye),de)}finally{const we=O!==null?Fe.get(O).__webglFramebuffer:null;Be.bindFramebuffer(B.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(A,z,$,j,W,de,me){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(Re=Re[me]),Re)if(z>=0&&z<=A.width-j&&$>=0&&$<=A.height-W){Be.bindFramebuffer(B.FRAMEBUFFER,Re);const we=A.texture,Se=we.format,Ye=we.type;if(!Je.textureFormatReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.bufferData(B.PIXEL_PACK_BUFFER,de.byteLength,B.STREAM_READ),B.readPixels(z,$,j,W,$e.convert(Se),$e.convert(Ye),0);const ot=O!==null?Fe.get(O).__webglFramebuffer:null;Be.bindFramebuffer(B.FRAMEBUFFER,ot);const rt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vl(B,rt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,de),B.deleteBuffer(He),B.deleteSync(rt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,$=0){const j=Math.pow(2,-$),W=Math.floor(A.image.width*j),de=Math.floor(A.image.height*j),me=z!==null?z.x:0,Re=z!==null?z.y:0;C.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,me,Re,W,de),Be.unbindTexture()};const fn=B.createFramebuffer(),bo=B.createFramebuffer();this.copyTextureToTexture=function(A,z,$=null,j=null,W=0,de=null){de===null&&(W!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=W,W=0):de=0);let me,Re,we,Se,Ye,He,ot,rt,At;const Et=A.isCompressedTexture?A.mipmaps[de]:A.image;if($!==null)me=$.max.x-$.min.x,Re=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,Se=$.min.x,Ye=$.min.y,He=$.isBox3?$.min.z:0;else{const $t=Math.pow(2,-W);me=Math.floor(Et.width*$t),Re=Math.floor(Et.height*$t),A.isDataArrayTexture?we=Et.depth:A.isData3DTexture?we=Math.floor(Et.depth*$t):we=1,Se=0,Ye=0,He=0}j!==null?(ot=j.x,rt=j.y,At=j.z):(ot=0,rt=0,At=0);const st=$e.convert(z.format),Oe=$e.convert(z.type);let It;z.isData3DTexture?(C.setTexture3D(z,0),It=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),It=B.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),It=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const ut=B.getParameter(B.UNPACK_ROW_LENGTH),Qt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ln=B.getParameter(B.UNPACK_SKIP_PIXELS),Lt=B.getParameter(B.UNPACK_SKIP_ROWS),Pn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Se),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),B.pixelStorei(B.UNPACK_SKIP_IMAGES,He);const vt=A.isDataArrayTexture||A.isData3DTexture,Xt=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const $t=Fe.get(A),Ht=Fe.get(z),Vt=Fe.get($t.__renderTarget),xn=Fe.get(Ht.__renderTarget);Be.bindFramebuffer(B.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let un=0;un<we;un++)vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,W,He+un),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(z).__webglTexture,de,At+un)),B.blitFramebuffer(Se,Ye,me,Re,ot,rt,me,Re,B.DEPTH_BUFFER_BIT,B.NEAREST);Be.bindFramebuffer(B.READ_FRAMEBUFFER,null),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Fe.has(A)){const $t=Fe.get(A),Ht=Fe.get(z);Be.bindFramebuffer(B.READ_FRAMEBUFFER,fn),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,bo);for(let Vt=0;Vt<we;Vt++)vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.__webglTexture,W,He+Vt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$t.__webglTexture,W),Xt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,de,At+Vt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,de),W!==0?B.blitFramebuffer(Se,Ye,me,Re,ot,rt,me,Re,B.COLOR_BUFFER_BIT,B.NEAREST):Xt?B.copyTexSubImage3D(It,de,ot,rt,At+Vt,Se,Ye,me,Re):B.copyTexSubImage2D(It,de,ot,rt,Se,Ye,me,Re);Be.bindFramebuffer(B.READ_FRAMEBUFFER,null),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xt?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(It,de,ot,rt,At,me,Re,we,st,Oe,Et.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(It,de,ot,rt,At,me,Re,we,st,Et.data):B.texSubImage3D(It,de,ot,rt,At,me,Re,we,st,Oe,Et):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,de,ot,rt,me,Re,st,Oe,Et.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,de,ot,rt,Et.width,Et.height,st,Et.data):B.texSubImage2D(B.TEXTURE_2D,de,ot,rt,me,Re,st,Oe,Et);B.pixelStorei(B.UNPACK_ROW_LENGTH,ut),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ln),B.pixelStorei(B.UNPACK_SKIP_ROWS,Lt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Pn),de===0&&z.generateMipmaps&&B.generateMipmap(It),Be.unbindTexture()},this.copyTextureToTexture3D=function(A,z,$=null,j=null,W=0){return ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,$,j,W)},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Be.unbindTexture()},this.resetState=function(){I=0,L=0,O=null,Be.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Pt._getUnpackColorSpace()}}const Gt=0,Ct=1,Nt=2,Kt=3,_i=180,Gn=12,P_=.02,Yt=.6,Jn=.4,Qn=.2,I_=1.4,U_=.8,D_=1,Js=.8,ga=.9,Qs={[Ct]:I_,[Nt]:U_,[Kt]:D_,[Gt]:ga},N_=.08,F_=Gn*Gn,O_=.5,B_=2.2,H_=Gn*2.2,el=2048,to=.25,G_=.94,k_=.45,V_=1.6,z_=1,Ei=!(typeof location<"u"&&new URLSearchParams(location.search).get("signal")==="dark"),W_=240/255,X_=400/255,q_=.2,Y_=.75,K_=0,$_={[Ct]:[.839,1,.49],[Nt]:[1,.984,.471],[Kt]:[1,.529,.345]},j_=.35,Z_="imgs/signal_cmyk_lut.png";let po=typeof location<"u"&&new URLSearchParams(location.search).get("curve")==="cmyk"?"cmyk":"rgb";function d0(e){return po=e==="cmyk"?"cmyk":"rgb",po}const h0=()=>po,no=[[0,0],[21,255],[112,109],[209,191],[255,255]];function J_(e){const t=e.length,n=e.map(s=>s[0]),i=e.map(s=>s[1]),o=n.slice(1).map((s,c)=>s-n[c]),a=new Array(t).fill(0);if(t>2){const s=[],c=[],f=[],_=[];for(let l=1;l<t-1;l++)s.push(o[l-1]),c.push(2*(o[l-1]+o[l])),f.push(o[l]),_.push(6*((i[l+1]-i[l])/o[l]-(i[l]-i[l-1])/o[l-1]));for(let l=1;l<c.length;l++){const u=s[l]/c[l-1];c[l]-=u*f[l-1],_[l]-=u*_[l-1]}for(let l=c.length-1;l>=0;l--)a[l+1]=(_[l]-(l+1<c.length?f[l]*a[l+2]:0))/c[l]}const r=[];for(let s=0;s<256;s++){let c;if(s<=n[0])c=i[0];else if(s>=n[t-1])c=i[t-1];else{let f=0;for(;s>=n[f+1];)f++;const _=s-n[f],l=o[f];c=i[f]+((i[f+1]-i[f])/l-l*(2*a[f]+a[f+1])/6)*_+a[f]/2*_*_+(a[f+1]-a[f])/(6*l)*_*_*_}r.push(Math.min(255,Math.max(0,Math.floor(c+.5))))}return r}const Q_=.55,em=2.2,tm=10.85,nm=0,im=1.2,om=1.5,am=1.25,ns=.99,rm=.01,sm=1.05,Xi=.16,is=3;function lm(e,t){const n=Math.sqrt(e*e+t*t);if(n<1e-6)return[0,0];const i=Math.min(1,n/am),o=ns+(rm-ns)*i,r=Math.pow(n,o)*sm/n;return[e*r,t*r]}function os(e,t){const i=.12*Math.pow(2*(e<.12?e:1-e),t);return e<.12?i:1-i}const cm=.12,fm=3,um=1,dm=2,hm=1,pm=3,_m=1,mm=2,gm=4,vm=2,Sm=5,xm=3,as=2,Em=3,_o=5e3,va=1200,Tm=3e3,tl=_o+va+Tm,Mm=400,Am=1200,bm=1e3,Rm=3e4,ym=7,wm=0,Cm=1,nl=2,Lm=.04,Pm=.04,Im=.08,mo=[1,1],Um=.95,Dm=.2,rs=[.45,1],ss=[.9,.5],ls=[0,.95],Nm=1,Ti={[Ct]:[..."$%#&+÷-"],[Nt]:[..."8965023471"],[Kt]:[..."WBRNSCXLI"],[Gt]:[..."?!:·"]},il=Math.max(...Object.values(Ti).map(e=>e.length)),io=[300,400,500,600,700],ol="Zalando Sans Expanded",Fm="fonts/ZalandoSansExpanded-VariableFont_wght.ttf",cs=`'${ol}', sans-serif`,fs=1.1,Om=1.4,Mn={px:.2,tile:256,img:"imgs/grunge.jpg",imgScale:.5,gOffset:[.37,.61],colorPx:.3},Bm=.3,Hm=.7,Gm=64,Zt=48;function km(e,t,n){let i=Gt;return e==="vertical"?(n<Yt&&t>=Qn&&t<Qn+Yt&&(i=Ct),t>=Yt&&(i=Nt)):e==="horizontal"?(n>=Qn&&n<Qn+Yt&&t<Yt&&(i=Ct),n>=Yt&&(i=Nt)):e==="per75"?(n<Yt&&t<Yt&&(i=Ct),i!==Ct&&(i=Nt)):e==="right_click"?(n<Yt&&t<Yt&&(i=Ct),n>=Yt&&(i=Kt),n<Yt&&t>=Yt&&(i=Nt)):e==="hamburger"?(n<Jn&&t>=Qn&&t<Qn+Yt&&(i=Ct),n>=Jn&&n<1-Jn&&(i=Nt),n>=1-Jn&&(i=Kt)):e==="bed"&&(n<Jn&&t<Yt&&(i=Ct),n>=1-Jn&&(i=Kt),i===Gt&&(i=Nt)),i}function Vm(e,t){if(e===Gt)return[255,255,255];const n=t?.pos??[.5,.5,.5];let i,o,a;return t?.type==="jung"?(i=Math.round((n[0]-250)/650*200+30),o=Math.round((n[1]-580)/2020*200+30),a=Math.round((n[2]-2080)/1120*200+30)):(i=Math.round(n[0]*200+30),o=Math.round(n[1]*200+30),a=Math.round(n[2]*200+30)),e===Ct&&(o=Math.min(255,Math.round(o*1.7))),e===Nt&&(i=Math.min(255,Math.round(i*1.7)),o=Math.min(255,Math.round(o*1.7))),e===Kt&&(i=Math.min(255,Math.round(i*1.7))),[i,o,a]}const us=[[255,49,30],[25,248,0],[255,242,0]],zm=[Kt,Ct,Nt];function Wm(e,t){if(e.isSignal)return e.signalColor;const n=Xm(e),[i,o,a]=Vm(e.state,n),r=Math.min(e.brightness,2.5),s=e.flash;if(s===0)return[Math.min(255,Math.round(i*r)),Math.min(255,Math.round(o*r)),Math.min(255,Math.round(a*r))];if(s===1){const _=.5+.5*Math.sin(t*2);return[Math.min(255,Math.round(255+(i*r-255)*_)),Math.min(255,Math.round(255+(o*r-255)*_)),Math.min(255,Math.round(255+(a*r-255)*_))]}const c=1+3*(.5+.5*Math.sin(t*.3)),f=.5+.5*Math.sin(t*c);return[Math.min(255,Math.round(255+(i*r-255)*f)),Math.min(255,Math.round(255+(o*r-255)*f)),Math.min(255,Math.round(255+(a*r-255)*f))]}function Xm(e){const t=e.sylMeta;return t?e.state===Ct?t.choEntry:e.state===Nt?t.jungEntry:e.state===Kt?t.jongEntry??t.choEntry:null:null}function qm(e,t,n,i,o=Math.random){const a=Math.max(1,Math.round(e/n)),r=Math.max(1,Math.round(t/n)),s=e/a,c=t/r,f=[];for(let _=0;_<r;_++)for(let l=0;l<a;l++){const u=(l+.5)*s,p=(_+.5)*c,v=(o()-.5)*i*s,x=(o()-.5)*i*c;f.push([u+v,p+x])}return f}function Ym(){return{syllables:[],points:[],delaunay:null,cols:0,_glTex:null,_needsUpload:!0,_sylPhaseStart:new Float32Array(Zt),_sylCount:0}}function Sa(e){let t=0;for(const n of e.syllables)t=Math.max(t,n.x+n.w);return t}function Km(e){let t=0;for(const n of e.syllables)n.h>t&&(t=n.h);return t}function ds(e,t,n,i,o,a,r,s){a=a??o,r=r??o;const c=i[t.jung],f=i[t.cho]?.cho??i[t.cho],_=t.jong?i[t.jong+"_jong"]??i[t.jong]:null,l=Hc(t.jung,t.jong),u={choEntry:f,jungEntry:c,jongEntry:_,type:l,cho:t.cho,jung:t.jung,jong:t.jong,w:a,h:r};u.cyclePhaseStart=performance.now()+n*Mm;const p=s??Sa(e);u.x=p,e.syllables.push(u);const v=uo("signal",e.seedKey??0,n,t.cho,t.jung,t.jong??""),x=qm(a,r,Gn,P_,v),g=[];for(const[w,H]of x){const I=w+p,L=H;let O=!0;for(const S of e.points){const m=S.localX-I,M=S.localY-L;if(m*m+M*M<Gn*Gn){O=!1;break}}O&&g.push([I,L])}const h=Em-as+1,b=Math.min(as+Math.floor(v()*h),g.length),y=new Set;for(;y.size<b;)y.add(Math.floor(v()*g.length));g.forEach(([w,H],I)=>{const L=(w-p)/a,O=H/r,S=km(l,L,O),m=S===Gt,M=y.has(I);let U=S,G=null;if(M){const pe=Math.floor(v()*us.length);G=us[pe],U=zm[pe]}const X=M?Js:Qs[U]??ga,q=L*2-1,k=O*2-1,Q=Math.max(0,(Math.abs(q)-Xi)/(1-Xi)),Z=Math.max(0,(Math.abs(k)-Xi)/(1-Xi)),ce=1-os(Math.min(1,Q),is),be=1-os(Math.min(1,Z),is),[Ne,Xe]=lm(q,k),ft=p+(Ne+1)/2*a,ee=(Xe+1)/2*r;e.points.push({localX:ft,localY:ee,cellCx:ce,cellCy:be,sylIndex:n,sylMeta:u,state:U,originalState:S,isBackground:m,blankStreak:0,changedThisStep:!1,isSignal:M,signalColor:G,brightness:1,flash:0,flashTimer:0,currentScale:X,targetScale:X,neighbors:null})})}function hs(e,t){const n=e.points;if(n.length===0){e.delaunay=null;return}const i=Sa(e),o=_a.from(n,a=>a.localX,a=>a.localY);e.delaunay=o,e.cols=i;for(let a=0;a<n.length;a++)n[a].neighbors=Array.from(o.neighbors(a));e._needsUpload=!0}const qo=.5;function $m(e,t,n,i,o){let a=e.get(t);const r=n.length;let s=null;if(a){let f=0;const _=Math.min(a.syllables.length,r);for(;f<_;f++){const l=a.syllables[f],u=n[f].syl;if(l.cho!==u.cho||l.jung!==u.jung||l.jong!==u.jong)break}s=a.syllables.slice(0,f).map(l=>l.cyclePhaseStart);for(let l=0;l<f;l++){const u=a.syllables[l],p=n[l];if(Math.abs(u.w-p.w)>qo||Math.abs(u.h-p.h)>qo||Math.abs(u.x-p.x)>qo){f=-1;break}}if(f===a.syllables.length){if(r>f){for(let l=f;l<r;l++)ds(a,n[l].syl,l,i,o,n[l].w,n[l].h,n[l].x);hs(a)}return a}}const c=a?._glTex??null;a=Ym(),a.seedKey=t,a._glTex=c;for(let f=0;f<r;f++)ds(a,n[f].syl,f,i,o,n[f].w,n[f].h,n[f].x),s?.[f]!==void 0&&(a.syllables[f].cyclePhaseStart=s[f]);return hs(a),e.set(t,a),a}function mi(e,t,n){return n.some(i=>i==="E"?t.localX>e.localX:i==="W"?t.localX<e.localX:i==="S"?t.localY>e.localY:i==="N"?t.localY<e.localY:!1)}function jm(e,t){const i=Math.max(0,e-t)%tl;return i<_o?wm:i<_o+va?Cm:nl}function qi(e,t){return!!e&&jm(t,e.cyclePhaseStart)===nl}function Zm(e,t){const n=e.points,i=n.length;if(i===0)return;const o=new Array(i);for(let a=0;a<i;a++){const r=n[a];if(o[a]=r.state,r.changedThisStep=!1,qi(r.sylMeta,t))continue;const s=r.neighbors??[],c=r.state;if(c!==Gt&&s.some(_=>n[_].state===Gt)&&(r.brightness=Math.min(r.brightness*1.1,2.5)),!r.isSignal){if(c===Ct){let f=0,_=0;for(const l of s){const u=n[l];u.state===Nt&&(f++,mi(r,u,["E","S"])&&_++)}(f>=fm||_>=um)&&(o[a]=Nt,r.changedThisStep=!0)}else if(c===Nt){const f=!!r.sylMeta?.jongEntry;let _=0,l=0;if(f)for(const u of s){const p=n[u];p.state===Kt&&(_++,mi(r,p,["S"])&&l++)}if(f&&(_>=dm||l>=hm))o[a]=Kt,r.changedThisStep=!0;else{let u=!1;for(const p of s){const v=n[p];if((v.state===Ct||v.state===Gt)&&mi(r,v,["E"])){u=!0;break}}u&&(o[a]=Ct,r.changedThisStep=!0)}}else if(c===Kt){let f=0,_=0;for(const l of s){const u=n[l];u.state===Ct&&(f++,mi(r,u,["E","N"])&&_++)}(f>=pm||_>=_m)&&(o[a]=Ct,r.changedThisStep=!0)}else if(c===Gt&&!r.isBackground){const f=s.reduce((_,l)=>_+(n[l].state===Gt?1:0),0);r.blankStreak=f>=xm?r.blankStreak+1:0,r.blankStreak>=Sm&&(o[a]=r.originalState,r.changedThisStep=!0,r.blankStreak=0)}}}for(let a=0;a<i;a++){const r=n[a];if(r.isSignal||r.isBackground||qi(r.sylMeta,t))continue;const s=r.neighbors??[],c=r.state;if(s.reduce((v,x)=>v+(n[x].state===Gt?1:0),0)<(c===Gt?mm:gm))continue;const l=[],u=[];for(const v of s)n[v].isSignal||qi(n[v].sylMeta,t)||(mi(r,n[v],["W","N"])?l.push(v):u.push(v));const p=l.concat(u).slice(0,vm);for(const v of p)n[v].changedThisStep||(o[v]=Gt);c===Gt&&(o[a]=r.originalState)}for(let a=0;a<i;a++){const r=n[a];qi(r.sylMeta,t)||(r.state!==o[a]&&(r.state=o[a],r.targetScale=r.isSignal?Js:Qs[r.state]??ga),r.state!==Gt&&(r.blankStreak=0),r.brightness+=(1-r.brightness)*.05)}e._needsUpload=!0}const Jm=`#version 300 es
in vec2 a_pos;
uniform vec2 u_resolution;
uniform vec2 u_origin; // 단어 사각형의 화면상 좌상단(px, y-down)
uniform vec2 u_size;   // 단어 사각형 크기(px)
out vec2 v_local;      // 0..u_size, point 좌표와 같은 로컬 px 공간(y-down)
void main() {
    v_local = a_pos * u_size;
    vec2 screenPx = u_origin + v_local;
    vec2 clip = (screenPx / u_resolution) * 2.0 - 1.0;
    clip.y = -clip.y;
    gl_Position = vec4(clip, 0.0, 1.0);
}
`,Qm=`#version 300 es
precision highp float;
in vec2 v_local;
uniform sampler2D u_data; // width=count, height=3 (row0: x,y,weight,cellCx / row1: r,g,b,cellCy / row2: state,brightness01,-,-)
uniform sampler2D u_ascii; // ascii 모노 글자 아틀라스 — buildAsciiAtlas()
uniform sampler2D u_grunge; // ascii 모노 displacement 맵 — ASCII_DISPLACE
uniform vec2 u_grungeTile; // 맵 한 장이 덮는 화면 크기(CSS px)
uniform vec2 u_grungeMid;  // 이동 0인 값(맵 R/G 평균)
uniform vec2 u_origin; // 단어 사각형 화면 좌상단(px) — vertex와 같은 값, 그런지를 화면에 고정하려고
uniform vec2 u_size;    // 단어 사각형 크기(px) — 바깥 테두리를 가상의 변으로 취급할 때 씀
uniform int u_count;
uniform float u_gapPx;
uniform float u_corner; // 모서리 라운딩 반경(px) — smooth-min의 k
uniform float u_cutoff; // 이 거리보다 먼 site는 모서리 계산에서 제외(smin 처짐 방지)
uniform float u_sylSize;   // 음절 기준 크기(px, base) — 이웃 음절 정보가 없을 때 fallback
// 음절별 lattice 기하 — (1) 픽셀이 어느 음절에 속하는지(누적 오프셋 구간 탐색, 신호등
// 플래싱용) (2) 음절 센터 배경 radial gradient의 중심/반경 계산용. 음절마다 폭/높이가
// 달라서 나눗셈 한 번으로는 안 됨.
uniform float u_sylOffsetX[${Zt}]; // 각 음절 왼쪽 경계 x (누적합)
uniform float u_sylWidth[${Zt}];
uniform float u_sylHeight[${Zt}];
uniform float u_cellSize; // squircle 박스 클리핑 — site 하나가 그릴 수 있는 최대 폭/높이(px, MIN_DIST 기준). 모노 도형 크기 기준으로도 씀
uniform float u_time; // 신호등 플래싱용 wall-clock(ms) — JS의 rAF timestamp(performance.now()와 같은 시계)
// 신호등 플래싱 사이클 타이밍 — 음절(=sylIdx) 단위 uniform 배열. 사이클 시작 시각은 음절
// 전체가 공유하는 값이라 점(셀) 개수만큼 중복 저장할 필요 없이 배열 인덱싱이면 충분.
// (BLINK 때 어떤 "도형"을 그릴지는 셀 단위라 이 배열이 아니라 u_data의 row2에서 읽음.)
uniform float u_sylPhaseStart[${Zt}];
uniform vec3 u_sylHalo[${Zt}]; // light 변형 — 음절별 halo 색(메인 컬러 계열)
uniform int u_sylCount;
// 셀 바깥(배경)의 알파. 1.0 = 자기 배경(BG_GRAY)을 칠하는 원래 모드,
// 0.0 = 투명 출력(TD 합성). 1.0이면 아래 식이 전부 예전 그대로로 접힌다.
uniform float u_bgAlpha;
uniform highp sampler3D u_cmykLut; // light CMYK 곡선 룩 3D LUT (TEXTURE3)
uniform float u_curveMode;         // 0 = RGB 곡선(LIGHT_CURVE_LUT), 1 = CMYK 곡선(u_cmykLut)
#define HALO_ALPHA ${z_.toFixed(4)}
out vec4 outColor;

#define MAX_PTS ${el}
#define MAX_SYL_UNIFORM ${Zt}
// 신호등 플래싱 사이클 상수 — JS 상단 CYCLE_*/MONO_* 상수와 항상 동일해야 함(단일 소스: JS)
#define CYCLE_NORMAL ${_o.toFixed(1)}
#define CYCLE_BLINK ${va.toFixed(1)}
#define CYCLE_TOTAL ${tl.toFixed(1)}
#define CYCLE_BLINK_RATE ${Am.toFixed(1)}
#define CYCLE_BLINK_MONO ${bm.toFixed(1)}
#define MONO_LINE_RATIO ${Lm.toFixed(3)}
#define MONO_DOT_RATIO ${Pm.toFixed(3)}
#define MONO_BORDER_RATIO ${Im.toFixed(3)}
#define MONO_ASCII 1
#define ASCII_PITCH vec2(${mo[0].toFixed(3)}, ${mo[1].toFixed(3)})
#define ASCII_LEVELS ${io.length.toFixed(1)}
#define ASCII_FILL ${Um.toFixed(3)}
#define ASCII_MIN_SIZE ${Dm.toFixed(3)}
#define ASCII_WEIGHT_PICK 1
#define ASCII_INK_SHARP ${Bm.toFixed(3)}
#define ASCII_INK_LOD ${Hm.toFixed(3)}
#define ASCII_DISPLACE_ON 1
#define ASCII_DISPLACE_PX ${Mn.px.toFixed(3)}
#define COLOR_DISPLACE_ON 1
#define COLOR_DISPLACE_PX ${Mn.colorPx.toFixed(3)}
#define ASCII_DISPLACE_GOFF vec2(${Mn.gOffset.map(e=>e.toFixed(3)).join(", ")})
#define ASCII_PICK_DIST 1
#define ASCII_DIST_LO ${ls[0].toFixed(3)}
#define ASCII_DIST_HI ${ls[1].toFixed(3)}
#define ASCII_DIST_CURVE ${Nm.toFixed(3)}
#define ASCII_SPLIT_AT ${ss[0].toFixed(3)}
#define ASCII_SPLIT_SHARE ${ss[1].toFixed(3)}
#define ASCII_SCALE_OUT ${rs[0].toFixed(3)}
#define ASCII_SCALE_IN ${rs[1].toFixed(3)}
#define ASCII_MAX_GLYPHS ${il.toFixed(1)}
// state(BLANK, CHO, JUNG, JONG)별 글자 개수
#define ASCII_COUNTS vec4(${[Gt,Ct,Nt,Kt].map(e=>Ti[e].length.toFixed(1)).join(", ")})
// 음절 센터 radial gradient — JS 상단 BG_GRAY/SYL_GRADIENT_* 상수와 동일(단일 소스: JS)
#define BG_GRAY ${to.toFixed(4)}
#define SYL_GRAD_STRENGTH ${G_.toFixed(4)}
#define SYL_GRAD_RADIUS_RATIO ${k_.toFixed(4)}
#define SYL_GRAD_FALLOFF ${V_.toFixed(4)}
#define SIGNAL_LIGHT ${Ei?1:0}
#define LIGHT_BLANK_IN ${W_.toFixed(4)}
#define LIGHT_BLANK_OUT ${X_.toFixed(4)}
#define LIGHT_BORDER_PX ${q_.toFixed(4)}
#define LIGHT_BORDER_DARKEN ${Y_.toFixed(4)}
#define LIGHT_WHITE_MIN ${K_.toFixed(4)}
#define LIGHT_CURVE_ON ${Ei&&no?1:0}
#define LIGHT_ASCII_BLANK_GRAY ${j_.toFixed(4)}
${Ei&&no?`const float LIGHT_CURVE_LUT[256] = float[256](${J_(no).map(e=>(e/255).toFixed(6)).join(", ")});`:""}
#if LIGHT_CURVE_ON
// light 색 곡선 — RGB: 8비트로 끊어 LUT를 읽는다(PNG에 Photoshop 곡선을 건 것과 같은 계단).
// CMYK: 3D LUT를 칸 중심 기준으로 삼선형 보간(64³라 RGB 곡선처럼 8비트 계단을 따로 끊지 않음)
vec3 lightCurve(vec3 c) {
    if (u_curveMode > 0.5) return texture(u_cmykLut, clamp(c, 0.0, 1.0) * (63.0 / 64.0) + 0.5 / 64.0).rgb;
    ivec3 ci = ivec3(clamp(floor(c * 255.0 + 0.5), 0.0, 255.0));
    return vec3(LIGHT_CURVE_LUT[ci.r], LIGHT_CURVE_LUT[ci.g], LIGHT_CURVE_LUT[ci.b]);
}
#endif
#define NAVY_RADIUS_RATIO ${Q_.toFixed(4)}
#define NAVY_FALLOFF ${em.toFixed(4)}
// 셀 내부 미세 radial gradient — JS 상단 CELL_GRADIENT_* 상수와 동일(단일 소스: JS)
#define CELL_GRAD_SAT ${tm.toFixed(4)}
#define CELL_GRAD_DEPTH ${nm.toFixed(4)}
#define CELL_GRAD_RADIUS_RATIO ${im.toFixed(4)}
#define CELL_GRAD_FALLOFF ${om.toFixed(4)}
#if SIGNAL_LIGHT
// light ASCII 글자 색 — 그 셀이 화면에 내는 색(셀 내부 gradient를 중심 → 가장자리로 훑고, 곡선까지 건 뒤) 중
// 가장 어두운 것. 셀 가장자리 = 반대각선(√2/2 × 셀 크기)까지, 테두리 색은 뺌. BLANK는 LIGHT_ASCII_BLANK_GRAY.
// 곡선은 main() 끝과 같은 8비트 LUT 읽기를 여기서도 한다(컬러 경로 코드는 안 건드림)
vec3 lightCellDarkest(vec3 c, float st) {
    if (st < 0.5) return vec3(LIGHT_ASCII_BLANK_GRAY);
    float tMax = pow(min(1.0, 0.7071 / CELL_GRAD_RADIUS_RATIO), CELL_GRAD_FALLOFF);
    float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
    vec3 best = vec3(1.0);
    float bestL = 2.0;
    for (int k = 0; k <= 12; k++) {
        float t = tMax * float(k) / 12.0;
        vec3 v = clamp(mix(vec3(luma), c, 1.0 + CELL_GRAD_SAT * t) * (1.0 - CELL_GRAD_DEPTH * t), 0.0, 1.0);
#if LIGHT_CURVE_ON
        v = lightCurve(v);
#endif
        float l = dot(v, vec3(0.2126, 0.7152, 0.0722));
        if (l < bestL) { bestL = l; best = v; }
    }
    return best;
}
#endif

// polynomial smooth-min — a,b가 비슷할수록 더 깊이 둥글게 파고듦(k=반경).
// "여러 제약을 동시에 만족해야 하는" 교집합(intersection) 용도 — 여기서는
// site 경계(bisector)들 + 단어 사각형 테두리 + 내 음절의 원, 이렇게 "전부
// 만족해야 안쪽"인 조건들을 합칠 때 씀.
float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
}

// polynomial smooth-max — smin의 반대. "여러 도형 중 하나에라도 속하면" 안쪽인
// 합집합(union) 용도. 옆 음절 원과 부드럽게 겹쳐 이어붙이려면 이게 필요함 —
// ⚠️ 처음엔 실수로 여기도 smin을 썼는데, 그러면 "내 원 밖 = 무조건 바깥"이 되는
// 교집합 조건이 되어버려서, 옆 원 중심에서 멀리 떨어진(=거의 모든) 픽셀이
// 옆 원 항 때문에 큰 음수로 끌려 내려가 화면 전체가 하얗게 사라지는 버그가 남.
float smax(float a, float b, float k) {
    return -smin(-a, -b, k);
}

// gain() 셰이핑 함수(Iñigo Quilez류 bias/gain 커브) — 사용자가 p5.js에서 검증한
// squircle 크기 축소 곡선을 그대로 포팅. x=0→0, x=1→1이면서 k가 클수록
// x=0.5 부근에서 더 급격하게 꺾이는 S자 커브.
float gain(float x, float k) {
    float p = 0.16;
    float a = p * pow(2.0 * ((x < p) ? x : 1.0 - x), k);
    return (x < p) ? a : 1.0 - a;
}

// 이 x가 속한 음절 — main() 첫머리와 같은 누적 오프셋 구간 탐색
int sylIndexAt(float x) {
    int sylI = 0;
    for (int s = 0; s < MAX_SYL_UNIFORM; s++) {
        if (s >= u_sylCount) break;
        if (x >= u_sylOffsetX[s]) sylI = s;
    }
    return sylI;
}

// 그 음절이 지금 모노를 보일 차례인지 — 아래 showMono와 같은 식
bool monoAt(int sylI) {
    int i = clamp(sylI, 0, u_sylCount - 1);
    float ph = mod(max(0.0, u_time - u_sylPhaseStart[i]), CYCLE_TOTAL);
    return ph >= CYCLE_NORMAL && ph < CYCLE_NORMAL + CYCLE_BLINK && ph - CYCLE_NORMAL < CYCLE_BLINK_MONO;
}

void main() {
    // 컬러(와 shape 모노) 그런지 displacement — 위 ASCII와 같은 맵을 컬러 렌더링 전체(음절·site·halo)를 읽는
    // 좌표에 건다. 아래 컬러 경로는 전부 v_local 대신 cL. ASCII 모노는 자기 aP를 v_local에서 따로 민다
#if COLOR_DISPLACE_ON
    vec2 cGUV = (u_origin + v_local) / u_grungeTile;
    vec2 cL = v_local + (vec2(texture(u_grunge, cGUV).r, texture(u_grunge, cGUV + ASCII_DISPLACE_GOFF).g) - u_grungeMid)
        * 2.0 * COLOR_DISPLACE_PX;
#else
    vec2 cL = v_local;
#endif
    // 이 픽셀이 속한 음절 — 음절 폭이 제각각이라 나눗셈 대신 누적 오프셋 구간 탐색.
    // (음절 수는 MAX_SYL_UNIFORM 이하로 적어서 선형 순회 비용 무시 가능.)
    int sylI = 0;
    for (int s = 0; s < MAX_SYL_UNIFORM; s++) {
        if (s >= u_sylCount) break;
        if (cL.x >= u_sylOffsetX[s]) sylI = s;
    }
    float sylIdx = float(sylI);
    float sylW_i = u_sylWidth[sylI] > 0.0 ? u_sylWidth[sylI] : u_sylSize;
    float sylH_i = u_sylHeight[sylI] > 0.0 ? u_sylHeight[sylI] : u_sylSize;
    // point 생성 시 py = ((wy+1)/2)*sylH — 음절은 단어 박스 상단 정렬. 중심 y = sylH_i*0.5.
    vec2 sylCenter = vec2(u_sylOffsetX[sylI] + sylW_i * 0.5, sylH_i * 0.5);

    // 음절 센터 radial gradient — 셀 뒤에 깔리는 배경. 중심이 BG_GRAY보다 밝고
    // 바깥으로 페이드(격자를 그리기 전 단계). 셀 색은 아래에서 이 bg 위에 mix됨.
#if SIGNAL_LIGHT
    // light 변형 — 흰 glow 대신 음절 메인 컬러 계열 색. 불투명이면 BG_GRAY → 그 색으로, 투명이면 그 색이 gradT 알파로 얹힌다
    vec3 haloCol = u_sylHalo[sylI];
    float gradR = max(min(sylW_i, sylH_i) * NAVY_RADIUS_RATIO, 1.0);
    float gradT = pow(clamp(1.0 - length(cL - sylCenter) / gradR, 0.0, 1.0), NAVY_FALLOFF);
    vec3 bg = mix(vec3(BG_GRAY), haloCol, gradT);
    vec3 bgCol = mix(haloCol, bg, u_bgAlpha);
#else
    float gradR = max(min(sylW_i, sylH_i) * SYL_GRAD_RADIUS_RATIO, 1.0);
    float gradT = pow(clamp(1.0 - length(cL - sylCenter) / gradR, 0.0, 1.0), SYL_GRAD_FALLOFF);
    vec3 bg = vec3(BG_GRAY + SYL_GRAD_STRENGTH * gradT);
    // 투명 출력에선 어두운 바탕(BG_GRAY)을 빼고 **halo만** 남긴다. 아래 alpha가 gradT라
    // "흰 glow가 뒤 배경 위에 얹히는" 합성이 되고, 멀리서는 알파가 0이라 배경이 그대로 비친다.
    // u_bgAlpha=1.0이면 bg 그대로 — 불투명 모드의 룩은 1비트도 안 바뀐다.
    vec3 bgCol = mix(vec3(1.0), bg, u_bgAlpha);
#endif

    // 1st pass — power distance가 가장 작은 site(best) 찾기
    float best = 1e12;
    int bestIdx = 0;
    vec2 bestPos = vec2(0.0);
    float bestW = 0.0;
    for (int i = 0; i < MAX_PTS; i++) {
        if (i >= u_count) break;
        vec3 pw = texelFetch(u_data, ivec2(i, 0), 0).xyz; // x, y, weight
        vec2 d = cL - pw.xy;
        float dist = dot(d, d) - pw.z; // power distance
        if (dist < best) {
            best = dist;
            bestIdx = i;
            bestPos = pw.xy;
            bestW = pw.z;
        }
    }

    // 2nd pass — best와 각 이웃 사이의 power-diagram 경계선(radical axis)까지
    // 실제 수직거리를 구해서 smooth-min으로 합침 (모서리 라운딩의 핵심).
    // 경계선 공식: dot(p - mid, n̂) = -(w_j - w_best) / (2*|s_j - s_best|)
    // 인 직선이 site best/j의 power-diagram bisector — 그 직선까지의
    // signed 거리(양수 = p가 best 쪽 안에 있음)를 아래 d로 계산.
    float edgeDist = 1e12;
    for (int i = 0; i < MAX_PTS; i++) {
        if (i >= u_count) break;
        if (i == bestIdx) continue;
        vec3 pw = texelFetch(u_data, ivec2(i, 0), 0).xyz;
        if (length(pw.xy - texelFetch(u_data, ivec2(bestIdx, 0), 0).xy) > u_cutoff) continue;
        vec2 n = pw.xy - bestPos;
        float nlen = length(n);
        if (nlen < 1e-4) continue;
        vec2 nHat = n / nlen;
        vec2 mid = 0.5 * (bestPos + pw.xy);
        float d = dot(mid - cL, nHat) - (pw.z - bestW) / (2.0 * nlen);
        edgeDist = smin(edgeDist, d, u_corner);
    }

    // 단어 사각형의 4변 — 이건 두 스타일 공통(교집합 조건, smin).
    edgeDist = smin(edgeDist, cL.x, u_corner);
    edgeDist = smin(edgeDist, u_size.x - cL.x, u_corner);
    edgeDist = smin(edgeDist, cL.y, u_corner);
    edgeDist = smin(edgeDist, u_size.y - cL.y, u_corner);

    vec4 bestRow0 = texelFetch(u_data, ivec2(bestIdx, 0), 0);
    vec4 bestRow1 = texelFetch(u_data, ivec2(bestIdx, 1), 0);
    vec3 color = bestRow1.rgb;

    // ── squircle 실루엣 (2026-08-27 최종안) — p5.js 레퍼런스의 "가로/세로 독립
    // 축소". Cx(너비 배율)/Cy(높이 배율)는 여기서 다시 계산하지 않고 CPU에서 압축
    // "전" 원본 격자 좌표로 미리 계산해 텍스처에 실어둔 값을 그대로 읽는다
    // (row0.w, row1.w — appendSyllable() 참고. 압축된 site 위치 기준으로 다시 계산하면
    // 바깥쪽 셀이 과하게 사라짐). "이 site는 최대 Cx*u_cellSize 너비 / Cy*u_cellSize
    // 높이짜리 상자 안에서만 그려질 수 있다"는 축(axis)별 박스 클리핑을 edgeDist에
    // smin으로 접어 넣음 — Voronoi 셀 모양 자체를 안 건드리고 위에 상자를 겹쳐
    // 씌우는 방식이라, |x_g|만 threshold를 넘으면 너비만, 둘 다 넘는 모서리 site는
    // 상자 자체가 작아져서 상하좌우 다 줄어든다.
    float Cx = bestRow0.w * 1.4;
    float Cy = bestRow1.w * 1.4;
    float halfW = u_cellSize * 0.5 * Cx;
    float halfH = u_cellSize * 0.5 * Cy;
    float boxClipX = halfW - abs(cL.x - bestPos.x);
    float boxClipY = halfH - abs(cL.y - bestPos.y);
    edgeDist = smin(edgeDist, boxClipX, u_corner);
    edgeDist = smin(edgeDist, boxClipY, u_corner);

    // 경계에 가까울수록(=edgeDist가 작을수록) 배경 쪽으로 섞어서 LED 픽셀 같은
    // 셀 간 gap을 만듦 (CPU 폴리곤 축소 대신 per-pixel로 처리)
    float edge = smoothstep(0.0, u_gapPx, edgeDist);
    // ── 셀 내부 미세 radial gradient (컬러 모드 전용) — site 중심은 원래 색,
    // 바깥으로 갈수록 채도↑(CELL_GRAD_SAT) 그리고/또는 명도↓(CELL_GRAD_DEPTH).
    // 낱개 셀에 볼륨감을 줌. 셀 크기는 제각각(weight)이라 기준 반경을
    // sqrt(bestW)(≈currentScale×MIN_DIST)에 맞춤. mono(BLINK) 모드는 아래에서
    // finalColor를 통째로 덮으므로 영향 없음.
    float cellRef = max(sqrt(max(bestW, 1.0)) * CELL_GRAD_RADIUS_RATIO, 1.0);
    float cellT = pow(clamp(length(cL - bestPos) / cellRef, 0.0, 1.0), CELL_GRAD_FALLOFF);
    // 채도: luma(무채색)에서 color를 밀어냄 — factor>1이면 채도↑. 명도: 곱 감쇠.
    float cellLuma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    vec3 cellShaded = mix(vec3(cellLuma), color, 1.0 + CELL_GRAD_SAT * cellT);
    cellShaded *= (1.0 - CELL_GRAD_DEPTH * cellT);
#if SIGNAL_LIGHT
    // light 변형 — 흰 BLANK 셀(row2.x = state 0)을 연회색 + 가장자리로 어두워지는 회색으로
    // 얇은 테두리 — gap(edge 페이드)이 끝나는 자리부터 LIGHT_BORDER_PX 안쪽까지. fwidth로 1px 안티에일리어싱
    float borderAA = max(fwidth(edgeDist), 1e-3);
    float border = 1.0 - smoothstep(u_gapPx + LIGHT_BORDER_PX - borderAA, u_gapPx + LIGHT_BORDER_PX + borderAA, edgeDist);
    // 테두리는 BLANK뿐 아니라 흰 셀 전부(밝기가 올라 하얗게 포화된 셀 등) — 판정은 site 색(셀마다 하나라 테두리가 끊기지 않게)
    if (texelFetch(u_data, ivec2(bestIdx, 2), 0).x < 0.5)
        cellShaded = vec3(mix(mix(LIGHT_BLANK_IN, LIGHT_BLANK_OUT, cellT), LIGHT_BLANK_IN * LIGHT_BORDER_DARKEN, border));
    else if (min(color.r, min(color.g, color.b)) >= LIGHT_WHITE_MIN)
        cellShaded = mix(cellShaded, color * LIGHT_BORDER_DARKEN, border);
#endif
    cellShaded = clamp(cellShaded, 0.0, 1.0);

    vec3 finalColor = mix(bgCol, cellShaded, edge); // bgCol = 음절 센터 radial gradient (NORMAL/FREEZE 구간엔 이대로)

    // ── 신호등 플래싱 — sylIdx(이 픽셀이 속한 음절)의 NORMAL/BLINK/FREEZE를
    // u_sylPhaseStart[]로 계산. FREEZE는 별도 오버레이 없음(멈춘 순간의 CA 렌더링
    // 자체가 신호이므로 위 finalColor 그대로 노출). BLINK만 아래 모노 카드와 교차
    // 노출됨. now < 시작시각이면(=아직 그 위상 순번이 안 됨) elapsed를 0에 고정 —
    // JS getCyclePhase()와 동일한 공식(다른 소스 두 곳이 어긋나지 않게 유지).
    int sylIdxI = clamp(int(sylIdx), 0, u_sylCount - 1);
    float elapsed = max(0.0, u_time - u_sylPhaseStart[sylIdxI]);
    float cyclePhase = mod(elapsed, CYCLE_TOTAL);
    bool isBlink = cyclePhase >= CYCLE_NORMAL && cyclePhase < CYCLE_NORMAL + CYCLE_BLINK;
    // bool showMono = isBlink && mod(cyclePhase, CYCLE_BLINK_RATE * 2.0) < CYCLE_BLINK_RATE; // 예전 — 기준점이 사이클 0이라 NORMAL 길이에 따라 결과가 바뀌었다
    bool showMono = isBlink && cyclePhase - CYCLE_NORMAL < CYCLE_BLINK_MONO;
#if MONO_ASCII
    // 칸 하나가 음절 경계에 걸쳐도 글자가 반쪽만 바뀌지 않게, 모노 차례는 칸 중심의 음절로 판정
    vec2 asciiPitch = u_cellSize * ASCII_PITCH;
    // 그런지 displacement — ASCII 이미지 전체를 이 밀린 좌표로 읽는다(칸·site·글자 모두). 미분(mip)은 v_local로
#if ASCII_DISPLACE_ON
    // vec2 aP = v_local + (texture(u_grunge, (u_origin + v_local) / ASCII_DISPLACE_TILE).rg - 0.5) * 2.0 * ASCII_DISPLACE_PX; // (임시 맵 시절)
    vec2 gUV = (u_origin + v_local) / u_grungeTile;
    vec2 gDisp = vec2(texture(u_grunge, gUV).r, texture(u_grunge, gUV + ASCII_DISPLACE_GOFF).g) - u_grungeMid;
    vec2 aP = v_local + gDisp * 2.0 * ASCII_DISPLACE_PX;
#else
    vec2 aP = v_local;
#endif
    vec2 asciiC = (floor(aP / asciiPitch) + 0.5) * asciiPitch;
    showMono = monoAt(sylIndexAt(asciiC.x));
#endif

    bool skipCurve = false; // light ASCII 글자는 이미 곡선을 건(또는 곡선 밖 회색) 색이라 마지막 곡선을 또 타지 않게
#if MONO_ASCII
    if (showMono) {
        // ASCII 격자 — 칸 중심에서 power distance가 가장 작은 site를 다시 찾는다(위 1st pass와 같은 식,
        // 픽셀이 아니라 칸 중심 기준이라 칸 전체가 한 글자). 모노 차례(약 1초)에만 도는 추가 루프
        float aBest = 1e12;
        int aIdx = 0;
        float aNear = 1e12; // 가장 가까운 site까지 거리² (weight 없이) — 아래 inside 판정용
        for (int i = 0; i < MAX_PTS; i++) {
            if (i >= u_count) break;
            vec3 pw = texelFetch(u_data, ivec2(i, 0), 0).xyz;
            vec2 d = asciiC - pw.xy;
            float d2 = dot(d, d);
            float dist = d2 - pw.z;
            if (dist < aBest) {
                aBest = dist;
                aIdx = i;
            }
            aNear = min(aNear, d2);
        }
        vec4 a0 = texelFetch(u_data, ivec2(aIdx, 0), 0);
        vec4 a1 = texelFetch(u_data, ivec2(aIdx, 1), 0);
        vec4 a2 = texelFetch(u_data, ivec2(aIdx, 2), 0);
        // (처음안) 실루엣 = 위 squircle 박스 클리핑(Cx/Cy × 1.4)을 칸 중심에서만 판정. 박스가 |g|≈0.35부터
        // 셀 간격(MIN_DIST)의 절반보다 좁아져서, 격자 줄이 site 줄과 엇박인 곳은 줄·열이 통째로 빠졌다
        // bool inside = abs(asciiC.x - a0.x) < u_cellSize * 0.5 * a0.w * 1.4
        //     && abs(asciiC.y - a0.y) < u_cellSize * 0.5 * a1.w * 1.4
        //     && asciiC.x > 0.0 && asciiC.y > 0.0 && asciiC.x < u_size.x && asciiC.y < u_size.y;
        // 지금: 가장 가까운 site가 ASCII_FILL × MIN_DIST 안이면 채움 — site가 있는 자리는 꽉 찬 글자 덩어리,
        // 크기 축소는 글자 고르기(cellM)에만 남는다
        bool inside = aNear < pow(ASCII_FILL * u_cellSize, 2.0)
            && asciiC.x > 0.0 && asciiC.y > 0.0 && asciiC.x < u_size.x && asciiC.y < u_size.y;
        float st = clamp(floor(a2.x + 0.5), 0.0, 3.0);
        float lv = clamp(floor(a2.y * ASCII_LEVELS), 0.0, ASCII_LEVELS - 1.0);
        // 셀 크기(squircle 축소, 위 inside 판정과 같은 ×1.4) → 글자 번호. 큰 셀 = 0번(왼쪽)
        float cellM = sqrt(clamp(a0.w * 1.4, 0.0, 1.0) * clamp(a1.w * 1.4, 0.0, 1.0));
        float nG = ASCII_COUNTS[int(st)];
        // float gi = clamp(floor((1.0 - cellM) * nG), 0.0, nG - 1.0); // (ASCII_MIN_SIZE 전) 0~1 전체를 나눔
        // float gi = clamp(floor((1.0 - cellM) / (1.0 - ASCII_MIN_SIZE) * nG), 0.0, nG - 1.0); // (균등 분할)
        // 비대칭 분할 — gu: 0 = 가장 큰 셀 … 1 = ASCII_MIN_SIZE. 경계 위는 앞쪽 SHARE만큼, 아래는 나머지
        float gu = cellM >= ASCII_SPLIT_AT
            ? (1.0 - cellM) / (1.0 - ASCII_SPLIT_AT) * ASCII_SPLIT_SHARE
            : ASCII_SPLIT_SHARE + (ASCII_SPLIT_AT - cellM) / (ASCII_SPLIT_AT - ASCII_MIN_SIZE) * (1.0 - ASCII_SPLIT_SHARE);
#if ASCII_PICK_DIST
        // 거리 기반 — site가 속한 음절의 중심(main 첫머리 sylCenter와 같은 식)에서 반폭/반높이로 정규화한 반경
        int dI = sylIndexAt(a0.x);
        float dW = u_sylWidth[dI] > 0.0 ? u_sylWidth[dI] : u_sylSize;
        float dH = u_sylHeight[dI] > 0.0 ? u_sylHeight[dI] : u_sylSize;
        float dR = length((a0.xy - vec2(u_sylOffsetX[dI] + dW * 0.5, dH * 0.5)) / (0.5 * vec2(dW, dH)));
        gu = pow(clamp((dR - ASCII_DIST_LO) / (ASCII_DIST_HI - ASCII_DIST_LO), 0.0, 1.0), ASCII_DIST_CURVE);
#endif
        float gi = clamp(floor(gu * nG), 0.0, nG - 1.0);
#if ASCII_WEIGHT_PICK
        lv = clamp(floor((1.0 - gu) * ASCII_LEVELS), 0.0, ASCII_LEVELS - 1.0); // 안쪽(gu 0) = 가장 굵게
#endif
        inside = inside && cellM >= ASCII_MIN_SIZE; // 너무 작은 셀(바깥 고리)은 빈칸
        vec2 atlasN = vec2(ASCII_LEVELS * ASCII_MAX_GLYPHS, 4.0);
        vec2 cellUV = aP / asciiPitch;
        vec2 cellD = v_local / asciiPitch; // mip 선택용 — 밀린 좌표는 그런지 때문에 미분이 튀어서
        // fract가 칸 경계에서 튀므로 mip 선택은 연속인 cellUV의 미분으로(textureGrad) — 안 하면 칸마다 이음선
        // float ink = textureGrad(u_ascii, (vec2(gi * ASCII_LEVELS + lv, st) + fract(cellUV)) / atlasN,
        //                         dFdx(cellUV) / atlasN, dFdy(cellUV) / atlasN).a; // (크기 차이 전) 늘 칸 꽉 채움
        // 글자 크기 — 셀이 클수록(안쪽) 크게. 칸 가운데 기준으로 칸 안 좌표를 1/gs배로 늘려 읽고,
        // 0~1을 벗어난 자리는 잉크 0(옆 글자를 읽지 않게)
        float gs = mix(ASCII_SCALE_OUT, ASCII_SCALE_IN, clamp((cellM - ASCII_MIN_SIZE) / (1.0 - ASCII_MIN_SIZE), 0.0, 1.0));
        vec2 inUV = (fract(cellUV) - 0.5) / gs + 0.5;
        float inTile = step(0.0, inUV.x) * step(inUV.x, 1.0) * step(0.0, inUV.y) * step(inUV.y, 1.0);
        float ink = inTile * textureGrad(u_ascii, (vec2(gi * ASCII_LEVELS + lv, st) + clamp(inUV, 0.0, 1.0)) / atlasN,
                                         ASCII_INK_LOD * dFdx(cellD) / (gs * atlasN), ASCII_INK_LOD * dFdy(cellD) / (gs * atlasN)).a;
        // 선명도 — 0.5 기준으로 가장자리 폭을 (1 − SHARP)배로 좁힌다
        ink = smoothstep(0.5 * ASCII_INK_SHARP, 1.0 - 0.5 * ASCII_INK_SHARP, ink);
        // edge = inside ? 1.0 : 0.0; // (처음안) 흰 칸 + 검은 글자 — 칸 안은 불투명
        // finalColor = mix(bgCol, vec3(1.0 - ink), edge);
        // 칸 바탕 없이 흰 글자만 — 잉크만큼만 불투명, 나머지는 바깥과 같은 배경(투명 모드면 halo 알파만)
        edge = inside ? ink : 0.0; // 아래 알파도 이걸 따른다
        // 모노 동안은 음절 센터 halo를 끈다 — 흰 글자가 흰 glow에 묻혀 가운데가 안 보였다.
        // 바탕 = halo 없는 bgCol(불투명이면 BG_GRAY, 투명이면 색 무관), gradT = 0이라 아래 알파도 halo 없이
        gradT = 0.0;
        finalColor = mix(mix(vec3(1.0), vec3(BG_GRAY), u_bgAlpha), vec3(1.0), edge);
#if SIGNAL_LIGHT
        // light — 흰 글자 대신 그 셀의 가장 어두운 색. 바탕은 위 그대로(투명 모드면 알파 0이라 색 무관)
        finalColor = mix(mix(vec3(1.0), vec3(BG_GRAY), u_bgAlpha), lightCellDarkest(a1.rgb, st), edge);
        skipCurve = true;
#endif
    }
#else
    if (showMono) {
        // 모노 도형 — 셀(점) 하나하나가 색 대신 흑백 도형으로 바뀜. NORMAL 모드와 정확히
        // 같은 입자 단위(bestIdx가 가리키는 그 site) 유지 — 즉 지금 컬러풀한 모자이크가
        // 나오는 자리에 그대로 겹쳐서 색만 무채색+도형으로 바뀌는 것. bestPos(이 셀의 site
        // 위치) 기준 로컬 좌표로 그리고, state는 u_data row2에서 이 site의 실제 CA 상태를
        // 읽음(u_sylPhaseStart와 달리 이건 음절 전체가 아니라 셀마다 다름).
        // 셀 사이 구분: NORMAL과 같은 edge(gap 블렌드) 위에, 참고 이미지의 "둥근 사각형
        // 타일" 느낌을 살리려고 아주 얇은 테두리(MONO_BORDER_RATIO)를 셀 경계(edgeDist≈0)에
        // 추가로 얹음. 첫 시도 때는 이 테두리가 두꺼워서(그리고 도형 자체도 두꺼워서) 수십~
        // 백여 개가 겹쳐 노이즈가 됐었는데, 지금은 도형/테두리 둘 다 셀 크기 대비 훨씬
        // 얇게 잡아서 낱개 타일처럼 또렷하게 보이는 쪽을 노림.
        vec3 stateRow = texelFetch(u_data, ivec2(bestIdx, 2), 0).xyz;
        float st = stateRow.x;
        vec2 local = cL - bestPos;
        float linePx = MONO_LINE_RATIO * u_cellSize;
        float shape;
        if (st < 0.5) {
            shape = length(local) - MONO_DOT_RATIO * u_cellSize;
        } else if (st < 1.5) {
            shape = abs(dot(local, normalize(vec2(1.0, -1.0))));
        } else if (st < 2.5) {
            shape = abs(dot(local, normalize(vec2(1.0, 1.0))));
        } else {
            float d1 = abs(dot(local, normalize(vec2(1.0, 1.0))));
            float d2 = abs(dot(local, normalize(vec2(1.0, -1.0))));
            shape = min(d1, d2);
        }
        float shapeMask = 1.0 - smoothstep(0.0, linePx, shape);
        float borderPx = MONO_BORDER_RATIO * u_cellSize;
        float borderMask = 1.0 - smoothstep(0.0, borderPx, abs(edgeDist));
        vec3 cellBG = vec3(1.0);
        vec3 cellMono = mix(cellBG, vec3(0.0), max(shapeMask, borderMask));
        finalColor = mix(bgCol, cellMono, edge); // NORMAL과 동일한 gap 블렌딩 재사용
    }
#endif

    // 셀 안(edge=1)은 늘 불투명, 바깥은 배경 알파. 투명 모드에선 halo가 알파를 만든다.
    // 캔버스가 premultipliedAlpha:true 라 RGB를 알파로 미리 곱해서 내보낸다
    // (u_bgAlpha=1.0이면 alpha=1.0이라 곱해도 그대로 — 예전 출력과 동일).
    float bgA = max(u_bgAlpha, clamp(gradT * HALO_ALPHA, 0.0, 1.0));
    float alpha = mix(bgA, 1.0, edge);
#if LIGHT_CURVE_ON
    // light 색 곡선(lightCurve — RGB / CMYK) — 프리멀티플라이 전 색에
    if (u_bgAlpha < 1.0 && !skipCurve) finalColor = lightCurve(finalColor);
#endif
    outColor = vec4(finalColor * alpha, alpha);
}
`;function ps(e,t,n){const i=e.createShader(t);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){const o=e.getShaderInfoLog(i);throw e.deleteShader(i),new Error("signal shader compile error: "+o)}return i}function eg(e){const t=ps(e,e.VERTEX_SHADER,Jm),n=ps(e,e.FRAGMENT_SHADER,Qm),i=e.createProgram();if(e.attachShader(i,t),e.attachShader(i,n),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){const o=e.getProgramInfoLog(i);throw new Error("signal program link error: "+o)}return e.deleteShader(t),e.deleteShader(n),i}function tg(e=256){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d"),i=n.createImageData(e,e),o=(s,c,f)=>{const _=Math.sin(s*127.1+c*311.7+f*74.7)*43758.5453;return _-Math.floor(_)},a=(s,c,f,_)=>{const l=s*f,u=c*f,p=Math.floor(l),v=Math.floor(u),x=l-p,g=u-v,h=x*x*(3-2*x),b=g*g*(3-2*g),y=(I,L)=>o((I%f+f)%f,(L%f+f)%f,_),w=y(p,v)+(y(p+1,v)-y(p,v))*h,H=y(p,v+1)+(y(p+1,v+1)-y(p,v+1))*h;return w+(H-w)*b},r=(s,c,f)=>.45*a(s,c,4,f)+.3*a(s,c,16,f+1)+.25*a(s,c,64,f+2);for(let s=0;s<e;s++)for(let c=0;c<e;c++){const f=c/e,_=s/e,l=o(c,s,9)>.985?(o(c,s,3)-.5)*.8:0,u=(s*e+c)*4;i.data[u]=Math.round(255*Math.min(1,Math.max(0,r(f,_,0)+l))),i.data[u+1]=Math.round(255*Math.min(1,Math.max(0,r(f,_,5)+l))),i.data[u+2]=128,i.data[u+3]=255}return n.putImageData(i,0,0),t}let Yi=null;function ng(){return typeof FontFace>"u"||!document.fonts?Promise.resolve():(Yi||(Yi=new FontFace(ol,`url(/asemic/${Fm})`,{weight:"100 900"}),document.fonts.add(Yi)),Yi.load())}function ig(){const e=Gm,t=Math.round(e*mo[0]/mo[1]),n=io.length,i=document.createElement("canvas");i.width=t*n*il,i.height=e*4;const o=i.getContext("2d");let a=Math.round(e*Om);o.font=`${Math.max(...io)} ${a}px ${cs}`;const r=Math.max(...Object.values(Ti).flat().map(s=>o.measureText(s).width));r>t*fs&&(a=Math.floor(a*(t*fs/r))),o.textAlign="center",o.textBaseline="alphabetic",o.fillStyle=o.strokeStyle="#fff",o.lineJoin="round";for(const s of[Gt,Ct,Nt,Kt])for(let c=0;c<n*Ti[s].length;c++){const f=c%n,_=Ti[s][Math.floor(c/n)];o.font=`${io[f]} ${a}px ${cs}`;const l=o.measureText(_),u=(c+.5)*t,p=(s+.5)*e+(l.actualBoundingBoxAscent-l.actualBoundingBoxDescent)/2;o.save(),o.beginPath(),o.rect(c*t,s*e,t,e),o.clip(),o.fillText(_,u,p),o.restore()}return i}function og(e,t,n){const i=t.points,o=i.length;if(o===0)return;const a=new Float32Array(o*3*4);for(let s=0;s<o;s++){const c=i[s];a[s*4+0]=c.localX,a[s*4+1]=c.localY,a[s*4+2]=c.currentScale*F_,a[s*4+3]=c.cellCx??1;const[f,_,l]=Wm(c,n),u=o*4+s*4;a[u+0]=f/255,a[u+1]=_/255,a[u+2]=l/255,a[u+3]=c.cellCy??1;const p=o*8+s*4;a[p+0]=c.state,a[p+1]=Math.min(Math.max((c.brightness-1)/1.5,0),1),a[p+2]=0,a[p+3]=0}t._glTex||(t._glTex=e.createTexture()),e.bindTexture(e.TEXTURE_2D,t._glTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,o,3,0,e.RGBA,e.FLOAT,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t._texCount=o;const r=Math.min(t.syllables.length,Zt);t._sylPhaseStart=new Float32Array(Zt);for(let s=0;s<r;s++)t._sylPhaseStart[s]=t.syllables[s].cyclePhaseStart;t._sylCount=r}function ag(e,t){const n=new Uint16Array(t*4);for(const o of e.points)o.sylIndex<t&&n[o.sylIndex*4+o.state]++;const i=new Float32Array(Zt*3);for(let o=0;o<t;o++){const a=e.syllables[o];let r=a.haloState??Nt;for(const s of[Ct,Nt,Kt])n[o*4+s]>n[o*4+r]&&(r=s);a.haloState=r,i.set($_[r],o*3)}return i}class rg{constructor(t={}){this._transparent=!!t.transparentOutput,this.lineHeightRatio=1.4,this._canvas=null,this._gl=null,this._prog=null,this._quadBuf=null,this._uniforms=null,this._raf=null,this._rows=[],this._wordCache=new Map,this._JAMO=null,this._sylItems=[],this._positions=[],this._sylSize=_i,this._stepCount=0,this._lastStep=0,this._STEP_INTERVAL=140,this._lastFrame=0,this._FRAME_INTERVAL=1e3/24,this._flashPhase=0,this._active=!1,this._lastActivity=0,this._paused=!1,this._pausedAt=0,this._rect=null,this._scrollAxis="y",this._scrollBase=0,this._slide=0,this._scrollJump=!0,this.sylSize=_i,this.wrapStep=_i,this.minSpacing=.96,this.knobRange={spacing:[this.minSpacing,1.3],leading:[1/1.4,1.8/1.4]},this.wrapMargin=0}async init(t){this._canvas=t??document.createElement("canvas"),this._ownCanvas=!t,t||(Object.assign(this._canvas.style,{position:"fixed",top:"0",left:"0",width:"100vw",height:"100vh"}),document.body.appendChild(this._canvas));const n=this._canvas.getContext("webgl2",{preserveDrawingBuffer:!0});if(!n)throw new Error("signal: WebGL2 not available");this._gl=n,this._prog=eg(n),this._quadBuf=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,this._quadBuf),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),n.STATIC_DRAW);const i=n.getAttribLocation(this._prog,"a_pos");n.enableVertexAttribArray(i),n.vertexAttribPointer(i,2,n.FLOAT,!1,0,0),this._uniforms={resolution:n.getUniformLocation(this._prog,"u_resolution"),origin:n.getUniformLocation(this._prog,"u_origin"),size:n.getUniformLocation(this._prog,"u_size"),data:n.getUniformLocation(this._prog,"u_data"),count:n.getUniformLocation(this._prog,"u_count"),gapPx:n.getUniformLocation(this._prog,"u_gapPx"),corner:n.getUniformLocation(this._prog,"u_corner"),cutoff:n.getUniformLocation(this._prog,"u_cutoff"),sylSize:n.getUniformLocation(this._prog,"u_sylSize"),sylOffsetX:n.getUniformLocation(this._prog,"u_sylOffsetX"),sylWidth:n.getUniformLocation(this._prog,"u_sylWidth"),sylHeight:n.getUniformLocation(this._prog,"u_sylHeight"),cellSize:n.getUniformLocation(this._prog,"u_cellSize"),time:n.getUniformLocation(this._prog,"u_time"),sylPhaseStart:n.getUniformLocation(this._prog,"u_sylPhaseStart"),sylHalo:n.getUniformLocation(this._prog,"u_sylHalo"),sylCount:n.getUniformLocation(this._prog,"u_sylCount"),bgAlpha:n.getUniformLocation(this._prog,"u_bgAlpha"),ascii:n.getUniformLocation(this._prog,"u_ascii"),grunge:n.getUniformLocation(this._prog,"u_grunge"),cmykLut:n.getUniformLocation(this._prog,"u_cmykLut"),curveMode:n.getUniformLocation(this._prog,"u_curveMode"),grungeTile:n.getUniformLocation(this._prog,"u_grungeTile"),grungeMid:n.getUniformLocation(this._prog,"u_grungeMid")},this._asciiTex=n.createTexture(),this._uploadAscii(),this._grungeTex=n.createTexture(),this._uploadGrunge(tg(),[Mn.tile,Mn.tile]);{const o=new Image;o.onload=()=>this._gl&&this._uploadGrunge(o,[o.naturalWidth*Mn.imgScale,o.naturalHeight*Mn.imgScale]),o.src=`/asemic/${Mn.img}`}if(this._cmykLutTex=n.createTexture(),this._cmykLutReady=!1,Ei&&no){const o=new Image;o.onload=()=>this._gl&&this._uploadCmykLut(o),o.src=`/asemic/${Z_}`}ng().then(()=>this._gl&&this._uploadAscii(),()=>{}),this._resize(),this._onResize=()=>{this._wake(),this._resize()},window.addEventListener("resize",this._onResize),this._lastActivity=performance.now(),this._raf=requestAnimationFrame(this._animate)}update(t,n,i,o,a,r){if(this._wake(),this._JAMO=i,this._sylItems=t,this._positions=n,this._sylSize=o??this._estimateSylSize(n),this._widths=a??null,this._heights=r??null,!i||t.length===0){this._rows=[],this._wordCache.clear(),this._active=!1;return}this._syncRows(t,n,i),this._active=!0}setRect(t){this._rect=t??null}setScrollAxis(t){t!==this._scrollAxis&&(this._scrollAxis=t,this._scrollBase=this._slide=0,this._scrollJump=!0)}scrollTo(t){t=Math.max(0,t);const n=t-this._scrollBase;this._scrollJump||n<0?this._slide=0:this._slide+=n,this._scrollJump=!1,this._scrollBase=t,this._slide&&this._wake()}get scrollBase(){return this._scrollBase}get shownScrollBase(){return this._scrollBase-this._slide}async flushQueue(){this._wake(),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t)))}captureFrame(){if(!this._gl||!this._canvas)return null;const t=this._time;return this._time=0,this._draw(),this._time=t,this._canvas.toDataURL("image/png")}clearAccum(){const t=this._gl;if(t)for(const n of this._wordCache.values())n._glTex&&t.deleteTexture(n._glTex);this._wordCache.clear(),this._rows=[],this._sylItems=[],this._positions=[],this._widths=null,this._heights=null,this._stepCount=0,this._active=!1,this._scrollBase=this._slide=0,this._scrollJump=!0,this._draw()}dispose(){cancelAnimationFrame(this._raf),window.removeEventListener("resize",this._onResize);const t=this._gl;if(t){for(const n of this._wordCache.values())n._glTex&&t.deleteTexture(n._glTex);this._quadBuf&&t.deleteBuffer(this._quadBuf),this._asciiTex&&t.deleteTexture(this._asciiTex),this._grungeTex&&t.deleteTexture(this._grungeTex),this._cmykLutTex&&t.deleteTexture(this._cmykLutTex),this._prog&&t.deleteProgram(this._prog)}this._ownCanvas&&this._canvas?.parentNode&&this._canvas.parentNode.removeChild(this._canvas),this._wordCache.clear()}_resize(){if(!this._canvas)return;const t=Eo(2);this._cssWidth=window.innerWidth,this._cssHeight=window.innerHeight,this._canvas.width=Math.round(this._cssWidth*t),this._canvas.height=Math.round(this._cssHeight*t),this._gl?.viewport(0,0,this._canvas.width,this._canvas.height)}_estimateSylSize(t){if(t.length<2)return _i;const n=Math.abs(t[1][0]-t[0][0])*window.innerWidth;return n>10?n:_i}_syncRows(t,n,i){const o=[];let a=[],r=-1/0;const s=this._cssWidth??window.innerWidth,c=this._cssHeight??window.innerHeight;for(let _=0;_<t.length;_++){const l=n[_][0]*s;l<=r+.5&&(o.push(a),a=[]);const u=this._widths?.[_]??this._sylSize,p=this._heights?.[_]??this._sylSize;a.push({syl:t[_],left:l-u*.5,top:n[_][1]*c-p*.5,w:u,h:p}),r=l}a.length>0&&o.push(a);const f=new Set;this._rows=o.map((_,l)=>{const u=[];let p=[];for(const v of _)p.length>0&&v.syl.wordId!==p[p.length-1].syl.wordId&&(u.push(p),p=[]),p.push(v);return p.length>0&&u.push(p),u.map(v=>{const x=v[0].left,g=v[0].top;for(const y of v)y.x=y.left-x;const h=`${v[0].syl.wordId}:${l}`;f.add(h);const b=$m(this._wordCache,h,v,i,this._sylSize);return b._origin=[x,g],b})});for(const[_,l]of Array.from(this._wordCache.entries()))f.has(_)||(l._glTex&&this._gl?.deleteTexture(l._glTex),this._wordCache.delete(_))}_animate=t=>{this._raf=requestAnimationFrame(this._animate);const i=t-this._lastActivity>Rm?1e3/ym:this._FRAME_INTERVAL;if(!(t-this._lastFrame<i)){if(this._lastFrame=t,this._flashPhase+=.08,this._time=t,this._active&&t-this._lastStep>=this._STEP_INTERVAL){this._lastStep=t,this._stepCount++;for(const o of this._rows)for(const a of o)Zm(a,t)}for(const o of this._rows)for(const a of o){let r=a._needsUpload;for(const s of a.points){const c=s.currentScale;s.currentScale+=(s.targetScale-s.currentScale)*N_,Math.abs(s.currentScale-c)>.001&&(r=!0)}r&&(og(this._gl,a,this._flashPhase),a._needsUpload=!1)}this._slide&&(this._slide*=1-cm,Math.abs(this._slide)<.3&&(this._slide=0)),this._draw()}};_wake(){const t=performance.now();if(this._paused){const n=t-this._pausedAt;for(const i of this._rows)for(const o of i){for(const a of o.syllables)a.cyclePhaseStart+=n;o._needsUpload=!0}this._lastFrame=0,this._lastStep=t,this._paused=!1,this._raf=requestAnimationFrame(this._animate)}this._lastActivity=t}_uploadCmykLut(t){const n=this._gl,i=document.createElement("canvas");i.width=i.height=512;const o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);const a=o.getImageData(0,0,512,512).data,r=64,s=new Uint8Array(r*r*r*4);for(let c=0;c<r;c++)for(let f=0;f<r;f++)for(let _=0;_<r;_++){const l=(((c>>3)*r+f)*512+(c&7)*r+_)*4;s.set(a.subarray(l,l+4),((c*r+f)*r+_)*4)}n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_3D,this._cmykLutTex),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage3D(n.TEXTURE_3D,0,n.RGBA8,r,r,r,0,n.RGBA,n.UNSIGNED_BYTE,s);for(const c of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T,n.TEXTURE_WRAP_R])n.texParameteri(n.TEXTURE_3D,c,n.CLAMP_TO_EDGE);n.texParameteri(n.TEXTURE_3D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_3D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.activeTexture(n.TEXTURE0),this._cmykLutReady=!0}_uploadGrunge(t,n){const i=this._gl;this._grungeTile=n;const o=document.createElement("canvas");o.width=o.height=64;const a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,64,64);const r=a.getImageData(0,0,64,64).data;let s=0,c=0;for(let f=0;f<r.length;f+=4)s+=r[f],c+=r[f+1];this._grungeMid=[s/(255*4096),c/(255*4096)],i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,this._grungeTex),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.MIRRORED_REPEAT),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.MIRRORED_REPEAT),i.activeTexture(i.TEXTURE0)}_uploadAscii(){const t=this._gl;t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._asciiTex),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,ig()),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.activeTexture(t.TEXTURE0)}_draw(){const t=this._gl;if(!t)return;const n=this._transparent?0:1;t.clearColor(to*n,to*n,to*n,n),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(this._prog),t.bindBuffer(t.ARRAY_BUFFER,this._quadBuf),t.uniform2f(this._uniforms.resolution,this._cssWidth??this._canvas.width,this._cssHeight??this._canvas.height),t.uniform1f(this._uniforms.gapPx,this._gapPxOverride??O_),t.uniform1f(this._uniforms.corner,B_),t.uniform1f(this._uniforms.cutoff,H_),t.uniform1f(this._uniforms.sylSize,this._sylSize),t.uniform1f(this._uniforms.cellSize,Gn),t.uniform1f(this._uniforms.time,this._time??0),t.uniform1f(this._uniforms.bgAlpha,n),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._asciiTex),t.uniform1i(this._uniforms.ascii,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this._grungeTex),t.uniform1i(this._uniforms.grunge,2),t.uniform2f(this._uniforms.grungeTile,...this._grungeTile??[256,256]),t.uniform2f(this._uniforms.grungeMid,...this._grungeMid??[.5,.5]),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_3D,this._cmykLutTex),t.uniform1i(this._uniforms.cmykLut,3),t.uniform1f(this._uniforms.curveMode,po==="cmyk"&&this._cmykLutReady?1:0),t.activeTexture(t.TEXTURE0),t.uniform1i(this._uniforms.data,0);for(const i of this._rows)for(const o of i){const[a,r]=o._origin??[0,0],s=this._scrollAxis==="x"?this._slide:0,c=this._scrollAxis==="y"?this._slide:0;this._drawWord(t,o,a+s,r+c)}}_drawWord(t,n,i,o){const a=n.points.length;if(a===0||!n._glTex)return;const r=Sa(n),s=Km(n),c=n.syllables,f=Math.min(c.length,Zt),_=new Float32Array(Zt),l=new Float32Array(Zt),u=new Float32Array(Zt);for(let p=0;p<f;p++)_[p]=c[p].x,l[p]=c[p].w,u[p]=c[p].h;t.bindTexture(t.TEXTURE_2D,n._glTex),t.uniform2f(this._uniforms.origin,i,o),t.uniform2f(this._uniforms.size,r,s),t.uniform1i(this._uniforms.count,Math.min(a,el)),t.uniform1fv(this._uniforms.sylOffsetX,_),t.uniform1fv(this._uniforms.sylWidth,l),t.uniform1fv(this._uniforms.sylHeight,u),t.uniform1fv(this._uniforms.sylPhaseStart,n._sylPhaseStart),Ei&&t.uniform3fv(this._uniforms.sylHalo,ag(n,f)),t.uniform1i(this._uniforms.sylCount,Math.max(n._sylCount,1)),t.drawArrays(t.TRIANGLE_STRIP,0,4)}}function _s(e,t,n,i){const o=e.createShader(t);return e.shaderSource(o,n),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS)||console.error(`[${i}] ${e.getShaderInfoLog(o)}`),o}function yi(e,t,n,i){const o=e.createProgram();return e.attachShader(o,_s(e,e.VERTEX_SHADER,t,i+".vert")),e.attachShader(o,_s(e,e.FRAGMENT_SHADER,n,i+".frag")),e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS)||console.error(`[${i}] ${e.getProgramInfoLog(o)}`),o}function wi(e,t){const n=new Map;return i=>(n.has(i)||n.set(i,e.getUniformLocation(t,i)),n.get(i))}function ri(e,t,n,i={}){const o=i.internal??e.RGBA16F,a=i.type??e.HALF_FLOAT,r=i.filter??e.LINEAR,s=i.data??null,c=e.createTexture();e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,o,t,n,0,e.RGBA,a,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const f=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE&&console.error(`[glutil] FBO incomplete (${t}x${n})`),e.bindFramebuffer(e.FRAMEBUFFER,null),{tex:c,fbo:f,w:t,h:n}}function si(e,t){t&&(e.deleteTexture(t.tex),e.deleteFramebuffer(t.fbo))}const sg=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]);function lg(e){const t=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,sg,e.STATIC_DRAW),t}function xa(e,t){const n=e.createVertexArray();return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),n}function cg(e,t,n,i){let o=ri(e,t,n,i),a=ri(e,t,n,i);return{get read(){return o},get write(){return a},swap(){const r=o;o=a,a=r},drop(){si(e,o),si(e,a)}}}var fg=`#version 300 es

precision highp float;

layout(location = 0) in vec2 a_corner;  
layout(location = 1) in vec4 a_seg;     
layout(location = 2) in vec4 a_meta;    

uniform vec2 u_cssSize;                 

out vec2 v_px;                          
flat out vec4 v_seg;
flat out vec3 v_meta;                   
flat out float v_w;                     
flat out float v_kind;                  

const float KERNEL_NORM = 1.55;

void main() {
    vec2 a = a_seg.xy;
    vec2 b = a_seg.zw;
    float R = a_meta.x;

    vec2 ab = b - a;
    float L = length(ab);
    vec2 d = L > 1e-5 ? ab / L : vec2(1.0, 0.0);
    vec2 n = vec2(-d.y, d.x);

    
    float along = (a_corner.x * 0.5 + 0.5) * (L + 2.0 * R) - R;
    vec2 p = a + d * along + n * a_corner.y * R;

    v_px = p;
    v_seg = a_seg;
    v_meta = a_meta.xyz;
    v_kind = a_meta.w;
    
    v_w = KERNEL_NORM * (L / max(R, 1e-5));

    
    gl_Position = vec4(p.x / u_cssSize.x * 2.0 - 1.0, 1.0 - p.y / u_cssSize.y * 2.0, 0.0, 1.0);
}`,ug=`#version 300 es

precision highp float;

in vec2 v_px;
flat in vec4 v_seg;
flat in vec3 v_meta;
flat in float v_w;
flat in float v_kind;

out vec4 outField;

float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h);
}

void main() {
    float R = v_meta.x;
    float d = sdSegment(v_px, v_seg.xy, v_seg.zw);

    float q = clamp(1.0 - d / R, 0.0, 1.0);
    float k = q * q * q * v_w;   
    if (k <= 0.0) discard;

    outField = v_kind > 0.5 ? vec4(0.0, 0.0, 0.0, k) : vec4(k, k * v_meta.y, k * v_meta.z, 0.0);
}`,Ea=`#version 300 es

precision highp float;

layout(location = 0) in vec2 a_position;

out vec2 v_uv;

void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
}`,dg=`#version 300 es

precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_baked;
uniform sampler2D u_live;
uniform sampler2D u_growth;  

uniform vec2 u_texel;       
uniform float u_pxPerTexel; 

uniform float u_th;
uniform float u_compCap;    
uniform float u_edge;

uniform vec3 u_paper;
uniform vec3 u_ink;

uniform int u_shade;
uniform vec3 u_light;       
uniform float u_normalZ;    
uniform float u_amb;
uniform float u_diff;
uniform float u_spec;
uniform float u_specPow;
uniform float u_fres;
uniform float u_bands;      

uniform vec3 u_growInk;     
uniform float u_growGain;   
uniform float u_growOpacity;

uniform vec2 u_cssSize;     
uniform float u_pixel;      
uniform float u_pixelHi;    
uniform vec2 u_pixelVar;    
uniform vec2 u_origin;      
uniform vec4 u_grain;       
uniform float u_grainWidth; 

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
    return vnoise(p) * 0.6 + vnoise(p * 2.03) * 0.3 + vnoise(p * 4.01) * 0.1;
}

vec2 curlWind(vec2 p, float t) {
    const float e = 0.09;
    
    
    
    vec2 d = 6.0 * vec2(sin(t * 0.13), cos(t * 0.11));
    float n1 = fbm(p + vec2(0.0, e) + d);
    float n2 = fbm(p - vec2(0.0, e) + d);
    float n3 = fbm(p + vec2(e, 0.0) + d);
    float n4 = fbm(p - vec2(e, 0.0) + d);
    return vec2(n1 - n2, -(n3 - n4)) / (2.0 * e);
}

vec2 hash22(vec2 p) {
    return vec2(hash21(p), hash21(p + vec2(19.19, 7.77)));
}

uint pcg(uint v) {
    v = v * 747796405u + 2891336453u;
    uint w = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
    return (w >> 22u) ^ w;
}

vec2 randUint2(uvec3 s) {
    uint h = pcg(s.x ^ pcg(s.y ^ pcg(s.z)));
    uint k = pcg(h);
    return vec2(float(h), float(k)) / 4294967296.0;
}

const float GRAD = 1.5;     

float capComp(float c) {
    if (u_compCap <= 0.0) return c;
    float r = c / u_compCap;
    return c / pow(1.0 + r * r * r * r, 0.25);
}

float fieldAt(vec2 uv) {
    vec4 b = texture(u_baked, uv);
    vec4 l = texture(u_live, uv);
    return b.r + l.r + capComp(b.a + l.a);
}

float grainCut(float f, vec2 css) {
    if (u_grain.x <= 0.0) return 0.0;
    float b = f * u_grain.y + u_grain.z * (vnoise((css - u_origin) * u_grain.w) * 2.0 - 1.0);
    float d = abs(fract(b + 0.5) - 0.5) * 2.0;     
    return u_grain.x * (1.0 - smoothstep(u_grainWidth * 0.5, u_grainWidth, d));
}

void main() {
    
    vec2 css = vec2(v_uv.x, 1.0 - v_uv.y) * u_cssSize;
    vec2 uv = v_uv;
    float px = u_pixel;
    vec2 org = u_origin;
    if (u_pixel > 0.0 && u_pixelHi > u_pixel) {
        
        vec2 blk = floor((css - u_origin) / u_pixelVar.x);
        float n = u_pixelVar.y > 0.0 ? vnoise((blk + 0.5) * u_pixelVar.x * u_pixelVar.y) : hash21(blk);
        px = min(u_pixelHi, u_pixel + floor(clamp(n, 0.0, 0.999) * (u_pixelHi - u_pixel + 1.0)));
        org = u_origin + blk * u_pixelVar.x;
    }
    if (px > 0.0) {
        css = (floor((css - org) / px) + 0.5) * px + org;
        uv = vec2(css.x / u_cssSize.x, 1.0 - css.y / u_cssSize.y);
    }
    float f0 = fieldAt(uv);
    if (px > 0.0) {
        
        vec2 s = vec2(px / 3.0) / u_cssSize * vec2(1.0, -1.0);
        for (int j = -1; j <= 1; j++)
            for (int i = -1; i <= 1; i++)
                if (i != 0 || j != 0) f0 = max(f0, fieldAt(uv + vec2(float(i), float(j)) * s));
    }
    float f = f0 - grainCut(f0, css);

    
    
    if (u_shade == 3) {
        vec3 c = mix(u_paper, vec3(0.06, 0.06, 0.09), clamp(f / 3.0, 0.0, 1.0));
        float iso = abs(fract(f * 2.0) - 0.5) * 2.0;             
        float onField = step(0.05, f);                           
        c = mix(c, vec3(0.25, 0.55, 1.0), smoothstep(0.9, 1.0, iso) * 0.55 * onField);
        c = mix(c, vec3(1.0, 0.35, 0.1), (1.0 - smoothstep(0.0, max(u_edge, 1e-4), abs(f - u_th))) * onField);
        
        c = mix(c, vec3(0.3, 0.9, 0.4), clamp(texture(u_growth, v_uv).r * u_growGain, 0.0, 1.0) * 0.7);
        outColor = vec4(c, 1.0);
        return;
    }

    float a = smoothstep(u_th - u_edge, u_th + u_edge, f);

    vec3 col = u_ink;

    if (a > 0.0) {
        if (u_shade != 0) {
            
            
            vec2 t = u_texel * GRAD;
            vec2 g = vec2(
                fieldAt(uv + vec2(t.x, 0.0)) - fieldAt(uv - vec2(t.x, 0.0)),
                fieldAt(uv + vec2(0.0, t.y)) - fieldAt(uv - vec2(0.0, t.y))
            ) / (2.0 * GRAD * u_pxPerTexel);

            vec3 n = normalize(vec3(-g * u_normalZ, 1.0));
            vec3 L = normalize(u_light);

            float diff = max(dot(n, L), 0.0);
            if (u_shade == 2) diff = floor(diff * u_bands) / max(u_bands - 1.0, 1.0);

            vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
            float spec = pow(max(dot(n, H), 0.0), u_specPow);
            if (u_shade == 2) spec = step(0.5, spec);

            float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);

            col = u_ink * (u_amb + u_diff * diff) + vec3(spec * u_spec) + vec3(fres * u_fres);
        }
    }
    col = clamp(col, 0.0, 1.0);

    
    float ag = clamp(texture(u_growth, v_uv).r * u_growGain, 0.0, 1.0) * (1.0 - a) * u_growOpacity;

    
    
    
    
    
    float alpha = clamp(a + ag, 0.0, 1.0);
    vec3 rgb = alpha > 1e-4 ? (col * a + u_growInk * ag) / alpha : col;

    outColor = vec4(rgb, alpha);
}`;const oo=8;function hg(e,t){!e.getExtension("EXT_color_buffer_half_float")&&!e.getExtension("EXT_color_buffer_float")&&console.warn("[field] float 렌더타겟 확장이 없습니다 — 밀도 누적이 8bit 로 깎입니다");const n=yi(e,fg,ug,"stamp"),i=yi(e,Ea,dg,"composite"),o=wi(e,n),a=wi(e,i),r=e.createBuffer();let s=0;const c=e.createVertexArray();e.bindVertexArray(c),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,r);const f=oo*4;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,f,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,f,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null);const _=xa(e,t);let l=1,u=1,p=1,v=1,x=1,g=null,h=null;function b(U,G,X,q){p=U,v=G,l=Math.max(1,X),u=Math.max(1,q),x=p/l,si(e,g),si(e,h),g=ri(e,l,u),h=ri(e,l,u)}function y(U){const G=U==="baked"?g:h;e.bindFramebuffer(e.FRAMEBUFFER,G.fbo),e.viewport(0,0,l,u),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null)}function w(U,G,X){if(!X)return;const q=U==="baked"?g:h;e.bindBuffer(e.ARRAY_BUFFER,r),G.length>s?(e.bufferData(e.ARRAY_BUFFER,G,e.DYNAMIC_DRAW),s=G.length):e.bufferSubData(e.ARRAY_BUFFER,0,G),e.bindFramebuffer(e.FRAMEBUFFER,q.fbo),e.viewport(0,0,l,u),e.useProgram(n),e.bindVertexArray(c),e.uniform2f(o("u_cssSize"),p,v),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.drawArraysInstanced(e.TRIANGLES,0,6,X),e.disable(e.BLEND),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}function H(U,G,X){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,G,X),e.disable(e.BLEND),e.useProgram(i),e.bindVertexArray(_),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,g.tex),e.uniform1i(a("u_baked"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,h.tex),e.uniform1i(a("u_live"),1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,U.growthTex??g.tex),e.uniform1i(a("u_growth"),2),e.uniform2f(a("u_texel"),1/l,1/u),e.uniform1f(a("u_pxPerTexel"),x),e.uniform1f(a("u_th"),U.th),e.uniform1f(a("u_compCap"),U.compCap??0),e.uniform1f(a("u_edge"),U.edge),e.uniform3fv(a("u_paper"),U.paper),e.uniform3fv(a("u_ink"),U.ink),e.uniform1i(a("u_shade"),U.shade),e.uniform3fv(a("u_light"),U.light),e.uniform1f(a("u_normalZ"),U.normalZ),e.uniform1f(a("u_amb"),U.amb),e.uniform1f(a("u_diff"),U.diff),e.uniform1f(a("u_spec"),U.spec),e.uniform1f(a("u_specPow"),U.specPow),e.uniform1f(a("u_fres"),U.fres),e.uniform1f(a("u_bands"),U.bands),e.uniform3fv(a("u_growInk"),U.growInk),e.uniform1f(a("u_growGain"),U.growGain),e.uniform1f(a("u_growOpacity"),U.growOpacity),e.uniform2f(a("u_cssSize"),p,v);const q=Array.isArray(U.pixel)?U.pixel:[U.pixel??0,U.pixel??0];e.uniform1f(a("u_pixel"),q[0]),e.uniform1f(a("u_pixelHi"),q[1]),e.uniform2f(a("u_pixelVar"),U.pixelVar?.block??12,U.pixelVar?.scale??.02),e.uniform2fv(a("u_origin"),U.origin??[0,0]);const k=U.grain??{};e.uniform4f(a("u_grain"),k.amount??0,k.freq??1,k.warp??0,k.scale??.03),e.uniform1f(a("u_grainWidth"),k.width??.35),e.drawArrays(e.TRIANGLES,0,6),e.bindVertexArray(null)}function I(U){const G=(U&32768)>>15,X=(U&31744)>>10,q=U&1023;return X===0?(G?-1:1)*Math.pow(2,-14)*(q/1024):X===31?q?NaN:(G?-1:1)*(1/0):(G?-1:1)*Math.pow(2,X-15)*(1+q/1024)}const L=new Float32Array(4),O=new Uint16Array(4);function S(U,G,X="baked"){const q=X==="baked"?g:h,k=Math.round(U/p*l),Q=Math.round((1-G/v)*u);e.bindFramebuffer(e.FRAMEBUFFER,q.fbo);const Z=e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE);let ce;Z===e.HALF_FLOAT?(e.readPixels(k,Q,1,1,e.RGBA,e.HALF_FLOAT,O),ce=Array.from(O,I)):(e.readPixels(k,Q,1,1,e.RGBA,e.FLOAT,L),ce=Array.from(L)),e.bindFramebuffer(e.FRAMEBUFFER,null);const[be,Ne,Xe,ft]=ce;return{density:be,comp:ft,strokeId:be>1e-4?Ne/be:0,birth:be>1e-4?Xe/be:0}}return{resize:b,clear:y,stamp:w,composite:H,probe:S,textures:()=>({baked:g.tex,live:h.tex}),texel:()=>[1/l,1/u]}}var pg=`#version 300 es

precision highp float;

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
    return vnoise(p) * 0.6 + vnoise(p * 2.03) * 0.3 + vnoise(p * 4.01) * 0.1;
}

vec2 curlWind(vec2 p, float t) {
    const float e = 0.09;
    
    
    
    vec2 d = 6.0 * vec2(sin(t * 0.13), cos(t * 0.11));
    float n1 = fbm(p + vec2(0.0, e) + d);
    float n2 = fbm(p - vec2(0.0, e) + d);
    float n3 = fbm(p + vec2(e, 0.0) + d);
    float n4 = fbm(p - vec2(e, 0.0) + d);
    return vec2(n1 - n2, -(n3 - n4)) / (2.0 * e);
}

vec2 hash22(vec2 p) {
    return vec2(hash21(p), hash21(p + vec2(19.19, 7.77)));
}

uint pcg(uint v) {
    v = v * 747796405u + 2891336453u;
    uint w = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
    return (w >> 22u) ^ w;
}

vec2 randUint2(uvec3 s) {
    uint h = pcg(s.x ^ pcg(s.y ^ pcg(s.z)));
    uint k = pcg(h);
    return vec2(float(h), float(k)) / 4294967296.0;
}

in vec2 v_uv;
out vec4 outGrowth;

uniform sampler2D u_prev;    
uniform sampler2D u_baked;
uniform sampler2D u_live;

uniform vec2 u_fieldTexel;   
uniform vec2 u_cssSize;      
uniform float u_time;
uniform float u_dt;

uniform float u_th;          
uniform float u_compCap;    
uniform float u_decay;       
uniform float u_outward;     
uniform float u_curlAmp;     
uniform float u_curlScale;   
uniform float u_curlSpeed;
uniform float u_source;      
uniform float u_bandLo;      
uniform float u_bandHi;
uniform float u_nowMin;      
uniform float u_ageDelay;    

float capComp(float c) {
    if (u_compCap <= 0.0) return c;
    float r = c / u_compCap;
    return c / pow(1.0 + r * r * r * r, 0.25);
}

float fieldAt(vec2 uv) {
    vec4 b = texture(u_baked, uv);
    vec4 l = texture(u_live, uv);
    return b.r + l.r + capComp(b.a + l.a);
}

void main() {
    vec2 px = v_uv * u_cssSize;

    
    vec2 g = vec2(
        fieldAt(v_uv + vec2(u_fieldTexel.x, 0.0)) - fieldAt(v_uv - vec2(u_fieldTexel.x, 0.0)),
        fieldAt(v_uv + vec2(0.0, u_fieldTexel.y)) - fieldAt(v_uv - vec2(0.0, u_fieldTexel.y))
    );
    vec2 outward = length(g) > 1e-6 ? -normalize(g) : vec2(0.0);

    vec2 vel = outward * u_outward + curlWind(px * u_curlScale, u_time * u_curlSpeed) * u_curlAmp;
    vec2 back = v_uv - vel * u_dt / u_cssSize;   
    float prev = texture(u_prev, back).r * pow(u_decay, u_dt * 60.0);

    
    float f = fieldAt(v_uv);
    float band = smoothstep(u_th - u_bandLo, u_th, f) * (1.0 - smoothstep(u_th, u_th + u_bandHi, f));

    
    vec4 bk = texture(u_baked, v_uv);
    float birth = bk.r > 1e-4 ? bk.b / bk.r : u_nowMin;
    float age = max(u_nowMin - birth, 0.0);
    float gate = smoothstep(u_ageDelay, u_ageDelay * 2.5, age);

    float src = band * u_source * gate;

    outGrowth = vec4(max(prev, src), 0.0, 0.0, 0.0);
}`;function _g(e,t){const n=yi(e,Ea,pg,"growth"),i=wi(e,n),o=xa(e,t);let a=null,r=1,s=1,c=1,f=1;function _(v,x,g,h){c=v,f=x,r=Math.max(1,g),s=Math.max(1,h),a&&a.drop(),a=cg(e,r,s),l()}function l(){for(let v=0;v<2;v++)e.bindFramebuffer(e.FRAMEBUFFER,a.write.fbo),e.viewport(0,0,r,s),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a.swap();e.bindFramebuffer(e.FRAMEBUFFER,null)}function u(v){e.bindFramebuffer(e.FRAMEBUFFER,a.write.fbo),e.viewport(0,0,r,s),e.disable(e.BLEND),e.useProgram(n),e.bindVertexArray(o),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a.read.tex),e.uniform1i(i("u_prev"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v.bakedTex),e.uniform1i(i("u_baked"),1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,v.liveTex),e.uniform1i(i("u_live"),2),e.uniform2fv(i("u_fieldTexel"),v.fieldTexel),e.uniform2f(i("u_cssSize"),c,f),e.uniform1f(i("u_time"),v.time),e.uniform1f(i("u_dt"),v.dt),e.uniform1f(i("u_th"),v.th),e.uniform1f(i("u_compCap"),v.compCap??0),e.uniform1f(i("u_decay"),v.decay),e.uniform1f(i("u_outward"),v.outward),e.uniform1f(i("u_curlAmp"),v.curlAmp),e.uniform1f(i("u_curlScale"),v.curlScale),e.uniform1f(i("u_curlSpeed"),v.curlSpeed),e.uniform1f(i("u_source"),v.source),e.uniform1f(i("u_bandLo"),v.bandLo),e.uniform1f(i("u_bandHi"),v.bandHi),e.uniform1f(i("u_nowMin"),v.nowMin),e.uniform1f(i("u_ageDelay"),v.ageDelay),e.drawArrays(e.TRIANGLES,0,6),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),a.swap()}return{resize:_,clear:l,step:u,texture:()=>a.read.tex}}var mg=`#version 300 es

precision highp float;

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
    return vnoise(p) * 0.6 + vnoise(p * 2.03) * 0.3 + vnoise(p * 4.01) * 0.1;
}

vec2 curlWind(vec2 p, float t) {
    const float e = 0.09;
    
    
    
    vec2 d = 6.0 * vec2(sin(t * 0.13), cos(t * 0.11));
    float n1 = fbm(p + vec2(0.0, e) + d);
    float n2 = fbm(p - vec2(0.0, e) + d);
    float n3 = fbm(p + vec2(e, 0.0) + d);
    float n4 = fbm(p - vec2(e, 0.0) + d);
    return vec2(n1 - n2, -(n3 - n4)) / (2.0 * e);
}

vec2 hash22(vec2 p) {
    return vec2(hash21(p), hash21(p + vec2(19.19, 7.77)));
}

uint pcg(uint v) {
    v = v * 747796405u + 2891336453u;
    uint w = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
    return (w >> 22u) ^ w;
}

vec2 randUint2(uvec3 s) {
    uint h = pcg(s.x ^ pcg(s.y ^ pcg(s.z)));
    uint k = pcg(h);
    return vec2(float(h), float(k)) / 4294967296.0;
}

in vec2 v_uv;
out vec4 outState;

uniform sampler2D u_prev;
uniform sampler2D u_baked;
uniform sampler2D u_live;

uniform vec2 u_fieldTexel;
uniform vec2 u_cssSize;
uniform float u_time;
uniform uint u_frame;       
uniform float u_dt;

uniform float u_th;
uniform float u_compCap;    
uniform float u_spawnTol;   
uniform float u_spawnRate;  
                            
uniform float u_lifespan;   
uniform float u_lifeVar;    
uniform float u_curlAmp;    
uniform float u_curlScale;
uniform float u_curlSpeed;
uniform float u_flow;       
uniform float u_repel;      

const int SPAWN_TRIES = 8;

vec2 fieldUV(vec2 px) {
    return vec2(px.x / u_cssSize.x, 1.0 - px.y / u_cssSize.y);
}

float capComp(float c) {
    if (u_compCap <= 0.0) return c;
    float r = c / u_compCap;
    return c / pow(1.0 + r * r * r * r, 0.25);
}

float fieldAt(vec2 uv) {
    vec4 b = texture(u_baked, uv);
    vec4 l = texture(u_live, uv);
    return b.r + l.r + capComp(b.a + l.a);
}

vec2 gradPx(vec2 px) {
    vec2 uv = fieldUV(px);
    float fx = fieldAt(uv + vec2(u_fieldTexel.x, 0.0)) - fieldAt(uv - vec2(u_fieldTexel.x, 0.0));
    float fy = fieldAt(uv + vec2(0.0, u_fieldTexel.y)) - fieldAt(uv - vec2(0.0, u_fieldTexel.y));
    return vec2(fx, -fy);
}

void main() {
    vec4 s = texture(u_prev, v_uv);
    vec2 p = s.xy;
    float life = s.z;
    float seed = s.w;

    if (life <= 0.0) {
        
        
        uvec2 cell = uvec2(gl_FragCoord.xy);

        
        if (randUint2(uvec3(cell, u_frame + 77777u)).x > u_spawnRate) {
            outState = vec4(p, 0.0, seed);
            return;
        }

        float bestErr = 1e9;
        vec2 best = vec2(0.0);
        for (int i = 0; i < SPAWN_TRIES; i++) {
            vec2 r = randUint2(uvec3(cell, u_frame * uint(SPAWN_TRIES) + uint(i)));
            float err = abs(fieldAt(r) - u_th);
            if (err < bestErr) {
                bestErr = err;
                best = r;
            }
        }
        seed = randUint2(uvec3(cell, u_frame)).x;
        if (bestErr < u_spawnTol) {
            p = vec2(best.x * u_cssSize.x, (1.0 - best.y) * u_cssSize.y);
            life = 1.0;
        }
        outState = vec4(p, life, seed);
        return;
    }

    
    vec2 g = gradPx(p);
    vec2 outward = length(g) > 1e-6 ? -normalize(g) : vec2(0.0);
    vec2 tangent = length(g) > 1e-6 ? normalize(vec2(-g.y, g.x)) : vec2(0.0);

    vec2 vel = curlWind(p * u_curlScale, u_time * u_curlSpeed) * u_curlAmp
             + tangent * u_flow
             + outward * u_repel;

    p += vel * u_dt;
    
    float lifeScale = 1.0 + u_lifeVar * (seed * 2.0 - 1.0);
    life -= u_dt / max(u_lifespan * lifeScale, 1e-3);

    
    if (p.x < -20.0 || p.y < -20.0 || p.x > u_cssSize.x + 20.0 || p.y > u_cssSize.y + 20.0)
        life = 0.0;

    outState = vec4(p, max(life, 0.0), seed);
}`,gg=`#version 300 es

precision highp float;

uniform sampler2D u_state;
uniform ivec2 u_stateSize;
uniform vec2 u_cssSize;
uniform float u_size;       
uniform float u_dpr;

out float v_life;

void main() {
    int i = gl_VertexID;
    ivec2 t = ivec2(i % u_stateSize.x, i / u_stateSize.x);
    vec4 s = texelFetch(u_state, t, 0);

    v_life = s.z;

    if (s.z <= 0.0) {
        
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 1.0;
        return;
    }

    
    float fade = smoothstep(0.0, 0.15, s.z) * smoothstep(1.0, 0.85, s.z);
    gl_PointSize = max(u_size * u_dpr * (0.35 + 0.65 * fade), 1.0);
    gl_Position = vec4(s.x / u_cssSize.x * 2.0 - 1.0, 1.0 - s.y / u_cssSize.y * 2.0, 0.0, 1.0);
}`,vg=`#version 300 es

precision highp float;

in float v_life;
out vec4 outColor;

uniform vec3 u_ink;
uniform float u_opacity;

void main() {
    
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float mask = 1.0 - smoothstep(0.55, 1.0, d);
    if (mask <= 0.0) discard;

    
    float fade = smoothstep(0.0, 0.2, v_life) * smoothstep(1.0, 0.8, v_life);
    outColor = vec4(u_ink, mask * fade * u_opacity);
}`;function Sg(e,t,n=128){const i=!!e.getExtension("EXT_color_buffer_float");i||console.warn("[particles] EXT_color_buffer_float 없음 — 16F 로 대체(위치 정밀도 저하)");const o=i?{internal:e.RGBA32F,type:e.FLOAT,filter:e.NEAREST}:{internal:e.RGBA16F,type:e.HALF_FLOAT,filter:e.NEAREST},a=yi(e,Ea,mg,"pupdate"),r=yi(e,gg,vg,"particle"),s=wi(e,a),c=wi(e,r),f=xa(e,t),_=e.createVertexArray(),l=n*n;let u=null,p=null,v=1,x=1,g=0;function h(){const L=new Float32Array(l*4);for(let O=0;O<l;O++)L[O*4+0]=0,L[O*4+1]=0,L[O*4+2]=0,L[O*4+3]=Math.random();return L}function b(){si(e,u),si(e,p),u=ri(e,n,n,{...o,data:h()}),p=ri(e,n,n,o)}function y(L,O){v=L,x=O,u||b()}function w(L){e.bindFramebuffer(e.FRAMEBUFFER,p.fbo),e.viewport(0,0,n,n),e.disable(e.BLEND),e.useProgram(a),e.bindVertexArray(f),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,u.tex),e.uniform1i(s("u_prev"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,L.bakedTex),e.uniform1i(s("u_baked"),1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,L.liveTex),e.uniform1i(s("u_live"),2),e.uniform2fv(s("u_fieldTexel"),L.fieldTexel),e.uniform2f(s("u_cssSize"),v,x),e.uniform1f(s("u_time"),L.time),e.uniform1ui(s("u_frame"),g++>>>0),e.uniform1f(s("u_dt"),L.dt),e.uniform1f(s("u_th"),L.th),e.uniform1f(s("u_compCap"),L.compCap??0),e.uniform1f(s("u_spawnTol"),L.spawnTol),e.uniform1f(s("u_spawnRate"),L.spawnRate),e.uniform1f(s("u_lifespan"),L.lifespan),e.uniform1f(s("u_lifeVar"),L.lifeVar),e.uniform1f(s("u_curlAmp"),L.curlAmp),e.uniform1f(s("u_curlScale"),L.curlScale),e.uniform1f(s("u_curlSpeed"),L.curlSpeed),e.uniform1f(s("u_flow"),L.flow),e.uniform1f(s("u_repel"),L.repel),e.drawArrays(e.TRIANGLES,0,6),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null);const O=u;u=p,p=O}function H(L,O,S,m){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,O,S),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(r),e.bindVertexArray(_),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,u.tex),e.uniform1i(c("u_state"),0),e.uniform2i(c("u_stateSize"),n,n),e.uniform2f(c("u_cssSize"),v,x),e.uniform1f(c("u_size"),L.size),e.uniform1f(c("u_dpr"),m),e.uniform3fv(c("u_ink"),L.ink),e.uniform1f(c("u_opacity"),L.opacity),e.drawArrays(e.POINTS,0,l),e.bindVertexArray(null),e.disable(e.BLEND)}function I(){const L=new Float32Array(l*4);e.bindFramebuffer(e.FRAMEBUFFER,u.fbo),e.readPixels(0,0,n,n,e.RGBA,e.FLOAT,L),e.bindFramebuffer(e.FRAMEBUFFER,null);let O=0,S=1/0,m=-1/0;for(let U=0;U<l;U++)L[U*4+2]>0&&(O++,S=Math.min(S,L[U*4]),m=Math.max(m,L[U*4]));const M=[];for(let U=0;U<3;U++)M.push(Array.from(L.slice(U*4,U*4+4),G=>+G.toFixed(4)));return{alive:O,count:l,xRange:O?[S,m]:null,sample:M}}return{resize:y,reset:b,step:w,draw:H,count:l,stats:I}}const xg=1.55;function al(e,t,n,i,o,a){const r=e-n,s=t-i,c=o-n,f=a-i,_=c*c+f*f,l=_>1e-9?Math.max(0,Math.min(1,(r*c+s*f)/_)):0,u=r-c*l,p=s-f*l;return Math.sqrt(u*u+p*p)}function Eg(e,t){if(!(t>0))return e;const n=e/t;return e/Math.pow(1+n*n*n*n,.25)}function Ta(e,t,n,i,o,a,r){const s=Math.max(1,Math.ceil((a-i)/t)),c=Math.max(1,Math.ceil((r-o)/t)),f=Array.from({length:s*c},()=>[]),_=(l,u)=>u*s+l;for(let l=0;l<e.length;l++){const u=e[l],p=t+(u.r??0),v=Math.max(0,Math.floor((Math.min(u.ax,u.bx)-p-i)/t)),x=Math.min(s-1,Math.floor((Math.max(u.ax,u.bx)+p-i)/t)),g=Math.max(0,Math.floor((Math.min(u.ay,u.by)-p-o)/t)),h=Math.min(c-1,Math.floor((Math.max(u.ay,u.by)+p-o)/t));for(let b=g;b<=h;b++)for(let y=v;y<=x;y++)f[_(y,b)].push(l)}return(l,u)=>{const p=Math.max(0,Math.min(s-1,Math.floor((l-i)/t))),v=Math.max(0,Math.min(c-1,Math.floor((u-o)/t)));let x=0,g=0;for(const h of f[_(p,v)]){const b=e[h];let y=al(l,u,b.ax,b.ay,b.bx,b.by);if(b.r){if(y=Math.max(0,y-b.r),y>=t)continue;const L=1-y/t;x+=L*L*L*b.w;continue}if(y>=t)continue;const w=1-y/t,H=Math.hypot(b.bx-b.ax,b.by-b.ay),I=w*w*w*(xg*H/t);b.c&&n>0?g+=I:x+=I}return x+Eg(g,n)}}function Ma(e,t){let n=1/0,i=1/0,o=-1/0,a=-1/0;for(const r of e){const s=r.r??0;n=Math.min(n,r.ax-s,r.bx-s),o=Math.max(o,r.ax+s,r.bx+s),i=Math.min(i,r.ay-s,r.by-s),a=Math.max(a,r.ay+s,r.by+s)}return[n-t,i-t,o+t,a+t]}function ms(e,{reach:t=28,th:n=.5,cell:i=10,compCap:o=0,ox:a=0,oy:r=0}={}){if(!e||e.length===0)return new Int32Array(0);const[s,c,f,_]=Ma(e,t),l=Ta(e,t,o,s,c,f,_),u=Math.floor((s-a)/i),p=Math.floor((f-a)/i),v=Math.floor((c-r)/i),x=Math.floor((_-r)/i);if((p-u+1)*(x-v+1)>4e6)return new Int32Array(0);const g=[];for(let h=v;h<=x;h++)for(let b=u;b<=p;b++)l(a+(b+.5)*i,r+(h+.5)*i)>n&&g.push(b,h);return new Int32Array(g)}function gs(e,{reach:t=28,th:n=.5,cell:i=4,compCap:o=0}={}){const a=rl(e,{reach:t,cell:i,compCap:o});return a?ll(a,n):[]}function Tg(e,{reach:t=28,compCap:n=0}={}){if(!e||e.length===0)return()=>0;const[i,o,a,r]=Ma(e,t);return Ta(e,t,n,i,o,a,r)}function rl(e,{reach:t=28,cell:n=4,compCap:i=0,extra:o=null}={}){if(!e||e.length===0)return null;let[a,r,s,c]=Ma(e,t);o&&(a=Math.min(a,o[0]),r=Math.min(r,o[1]),s=Math.max(s,o[2]),c=Math.max(c,o[3]));const f=Math.ceil((s-a)/n)+1,_=Math.ceil((c-r)/n)+1;if(f<2||_<2||f*_>4e6)return null;const l=new Float32Array(f*_),u=Ta(e,t,i,a,r,s,c);for(let p=0;p<_;p++)for(let v=0;v<f;v++)l[p*f+v]=u(a+v*n,r+p*n);return{f:l,x0:a,y0:r,nx:f,ny:_,cell:n,reach:t}}function sl(e,t,n,i){let o=0;for(const a of e){const r=a.reach??t,s=Math.max(0,al(n,i,a.ax,a.ay,a.bx,a.by)-a.r);if(s>=r)continue;const c=1-s/r;o+=c*c*c*a.w}return o}function Mg(e,t){const{f:n,x0:i,y0:o,nx:a,ny:r,cell:s,reach:c}=e,f=n.slice();if(!t.length)return{...e,f};let _=1/0,l=1/0,u=-1/0,p=-1/0;for(const b of t){const y=(b.reach??c)+b.r;_=Math.min(_,b.ax-y,b.bx-y),l=Math.min(l,b.ay-y,b.by-y),u=Math.max(u,b.ax+y,b.bx+y),p=Math.max(p,b.ay+y,b.by+y)}const v=Math.max(0,Math.floor((_-i)/s)),x=Math.min(a-1,Math.ceil((u-i)/s)),g=Math.max(0,Math.floor((l-o)/s)),h=Math.min(r-1,Math.ceil((p-o)/s));for(let b=g;b<=h;b++)for(let y=v;y<=x;y++)f[b*a+y]+=sl(t,c,i+y*s,o+b*s);return{...e,f}}function ll({f:e,x0:t,y0:n,nx:i,ny:o,cell:a},r){const s=(l,u)=>e[u*i+l],c=(l,u,p)=>{const v=s(l,u),x=s(p,u),g=Math.abs(x-v)<1e-9?.5:(r-v)/(x-v);return{x:t+(l+(p-l)*g)*a,y:n+u*a}},f=(l,u,p)=>{const v=s(l,u),x=s(l,p),g=Math.abs(x-v)<1e-9?.5:(r-v)/(x-v);return{x:t+l*a,y:n+(u+(p-u)*g)*a}},_=[];for(let l=0;l<o-1;l++)for(let u=0;u<i-1;u++){const p=s(u,l)>r,v=s(u+1,l)>r,x=s(u+1,l+1)>r,g=s(u,l+1)>r;let h=(p?8:0)|(v?4:0)|(x?2:0)|(g?1:0);if(h===0||h===15)continue;const b=()=>c(u,l,u+1),y=()=>c(u,l+1,u+1),w=()=>f(u,l,l+1),H=()=>f(u+1,l,l+1);if(h===5||h===10){const L=(s(u,l)+s(u+1,l)+s(u+1,l+1)+s(u,l+1))*.25>r;h===5===L?_.push({a:w(),b:b()},{a:y(),b:H()}):_.push({a:w(),b:y()},{a:b(),b:H()});continue}switch(h){case 1:case 14:_.push({a:w(),b:y()});break;case 2:case 13:_.push({a:y(),b:H()});break;case 3:case 12:_.push({a:w(),b:H()});break;case 4:case 11:_.push({a:b(),b:H()});break;case 6:case 9:_.push({a:b(),b:y()});break;case 7:case 8:_.push({a:w(),b:b()});break}}return Ag(_,a*.5)}function Ag(e,t){const n=s=>`${Math.round(s.x/t)},${Math.round(s.y/t)}`,i=new Map,o=(s,c)=>{i.has(s)||i.set(s,[]),i.get(s).push(c)};e.forEach((s,c)=>{o(n(s.a),c),o(n(s.b),c)});const a=new Uint8Array(e.length),r=[];for(let s=0;s<e.length;s++){if(a[s])continue;a[s]=1;const c=[e[s].a,e[s].b];for(let f=0;f<2;f++)for(;;){const _=f===0?c[c.length-1]:c[0],l=(i.get(n(_))||[]).find(x=>!a[x]);if(l===void 0)break;a[l]=1;const u=e[l],v=Math.hypot(u.a.x-_.x,u.a.y-_.y)<=Math.hypot(u.b.x-_.x,u.b.y-_.y)?u.b:u.a;f===0?c.push(v):c.unshift(v)}c.length>=3&&r.push(c)}return r}const bg=60,Rg=2,Ki=e=>[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255];function yg(e={}){const t={seed:Math.random()*4294967295>>>0,spacing:6,spineSmooth:12,minDist:4,maxRaw:12e3,companions:[1,1],wanderAmp:[6,18],wanderLen:[500,950],weaveAmp:[16,32],weaveLen:[340,560],noSwirlChance:.1,maxSwirls:40,eventGap:[210,450],eventProb:.8,swirlSpan:[66,78],swirlRadius:[35,45],swirlTurns:[1,1.7],compBaseSmooth:96,compStep:3.6,compSmooth:11,headLag:12,segBlend:24,spineFx:{target:"ink",roughen:{on:!1,size:2,gap:8,mode:"smooth"},puckerBloat:{on:!1,amount:4,gap:24}},bead:{on:!1,gap:[40,90],radius:[1.5,3.5],speed:30,fill:"rgb(0, 0, 0)",stroke:null,lineWidth:.75,shape:"circle",star:{arms:6,scale:1.6,width:1,turn:0},glyph:{kinds:["sparkle","teardrop","balloon"],scale:2.4,turn:0},cluster:{on:!1,size:[2,5],gap:[6,14]},walker:{on:!1,speed:35,size:7,fill:"rgb(0, 0, 0)",morph:2.4,every:2,prob:.6,count:[2,5],gap:14,max:12,turn:0},main:{on:!1,radius:4,speed:40,fill:"rgb(0, 0, 0)",stroke:null,lineWidth:.75,glow:{on:!1,core:.45,falloff:1.4},fps:0,waitLive:!1}},orb:{on:!1,gap:[90,200],prob:.7,radius:[6,22],spread:26,fill:"#ffe83d",ring:null,ringWidth:.6,bulge:0,style:"disc",fan:{rays:13,width:2,len:2,near:40,far:320,min:.06,cap:"butt",reach:8,budget:2,heart:{on:!1,tint:"rgb(200, 40, 10)",amount:.5,extent:.8}},spike:{on:!1,spread:1.35,depth:.16,jitter:.7,fill:"rgb(255, 255, 255)",border:"rgb(0, 0, 0)",borderWidth:1},flow:{cell:2.6,dash:2.2,scale:.05,turns:1,follow:.85,falloff:220,drift:.6,style:"rgba(60, 45, 0, 0.7)",width:.5}},growPx:14,lineWidth:.5,baseStyle:"rgb(0, 0, 0)",spineCasing:{on:!1,width:2.5,borderWidth:1,fill:"rgb(255, 255, 255)",border:"rgb(0, 0, 0)"},companionStyle:"rgb(0, 0, 0)",companionDash:[3,4],arrowSize:7,decor:!0,decorGap:[20,80],decorSpread:30,decorRadius:[1.5,4],decorStyle:"rgb(0, 0, 0)",decorLineWidth:.75,decorFill:null,outline:{on:!0,reach:30,th:.55,cell:4,style:"rgba(0,0,0,0.45)",width:.6,dash:[],anim:{on:!1,speed:450},live:{on:!1,interval:60},glow:{on:!1,color:"rgb(120, 190, 180)",width:14,edge:.9,steps:8},stipple:{on:!1,color:"rgb(120, 190, 180)",width:18,gap:0,edge:1,gamma:1.6,cell:2.6,size:[.5,1.5],stretch:[1,1.9],interval:100,px:0}},base:{on:!1,fill:"rgb(255, 255, 255)",pad:null,shape:"outline",offset:[0,0],gradient:null},halo:{on:!1,cell:10,reach:null,th:null,fill:"rgb(214, 212, 208)",opacity:1,edge:{on:!1,color:"rgb(76, 159, 76)",width:1.5},ox:0,oy:0,interval:60,gradient:{on:!1,whole:!1,perSyl:!1,angle:90,stops:[[0,"rgb(214, 212, 208)"],[1,"rgb(180, 178, 172)"]]}},goo:{reach:18,reachLen:140,compCap:0,th:1.3,edge:.005,spine:!0,companion:!1,fieldScale:1.5,pixel:0,pixelVar:{block:12,scale:.02},grain:{amount:0,freq:1.2,warp:.6,scale:.035,width:.35}},paper:"#ffffff",ink:"#0a0a0a",shade:2,light:[-.45,.6,.66],normalZ:34,amb:.55,diff:.75,spec:.5,specPow:28,fres:.22,bands:3,grow:{on:!1,scale:.75,decay:.965,outward:26,curlAmp:55,curlScale:.006,curlSpeed:.06,source:1,bandLo:.35,bandHi:.12,ageDelay:.02,ink:"#6e6e66",gain:1.4,opacity:.5},part:{on:!1,side:128,spawnTol:.08,spawnRate:.04,lifespan:4.5,lifeVar:.5,curlAmp:34,curlScale:.0075,curlSpeed:.09,flow:26,repel:14,size:2.6,ink:"#141414",opacity:.55}},n=d=>d&&typeof d=="object"&&!Array.isArray(d),i=(d,E)=>{for(const[D,R]of Object.entries(E))n(R)&&n(d[D])?i(d[D],R):d[D]=R};e.cfg&&i(t,e.cfg);const o=!e.canvas&&!document.getElementById("c"),a=e.canvas??document.getElementById("c")??document.createElement("canvas");o&&document.body.appendChild(a);const r=document.createElement("canvas");a.parentNode?a.parentNode.insertBefore(r,a):document.body.prepend(r);const s=document.createElement("canvas");document.body.appendChild(s);for(const d of[r,a,s])d.style.position="fixed",d.style.left="0",d.style.top="0";r.style.background=e.paperBg===!1?"transparent":t.paper,a.style.background="transparent",r.style.pointerEvents="none",s.style.touchAction="none",e.mouse&&(s.style.cursor="crosshair"),e.mouse||(s.style.pointerEvents="none");const c=document.body.style.background;e.bodyBg!==!1&&(document.body.style.background=t.paper);const f=a.getContext("webgl2",{antialias:!1,alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!f){console.error("WebGL2 를 쓸 수 없습니다");return}const _=lg(f),l=hg(f,_),u=_g(f,_),p=Sg(f,_,t.part.side),v=document.createElement("canvas"),x=v.getContext("2d"),g=document.createElement("canvas"),h=g.getContext("2d"),b=document.createElement("canvas"),y=b.getContext("2d"),w=document.createElement("canvas"),H=w.getContext("2d"),I=document.createElement("canvas"),L=I.getContext("2d"),O=s.getContext("2d"),S=r.getContext("2d");let m=0,M=0,U=1;function G(){m=Math.max(1,Math.round(window.innerWidth*(e.widthScale??1))),M=Math.max(1,window.innerHeight),U=e.dprCap?Math.min(window.devicePixelRatio||1,e.dprCap):Eo(Rg,m,M);for(const d of[a,s,v,r,b,w,g,I])d.width=Math.round(m*U),d.height=Math.round(M*U);for(const d of[r,a,s])d.style.width=m+"px",d.style.height=M+"px";for(const d of[x,O,S,y,H,h,L])d.setTransform(U,0,0,U,0,0);l.resize(m,M,Math.round(m*U*t.goo.fieldScale),Math.round(M*U*t.goo.fieldScale)),u.resize(m,M,Math.round(m*U*t.grow.scale),Math.round(M*U*t.grow.scale)),p.resize(m,M),Re()}function X(d,E,D,R,P,N,F){for(let K=1;K<E.length;K++){const ie=E[K-1],ae=E[K];d.push(ie.x,ie.y,ae.x,ae.y,D((K-.5)*R),P,N,F)}}const q=d=>t.spineFx?.target==="all"&&d.spineInk||d.spine;function k(d,E){const D=!Array.isArray(t.goo.reach),R=F=>D?()=>t.goo.reach:K=>pf(d,F,K,t),P=t.goo.compCap>0?1:0;if(t.goo.companion)for(const F of d.compPolys)X(E,F,R("comp"),t.compStep,d.id,d.birth,P);const N=q(d);t.goo.spine&&N&&X(E,N,R("spine"),t.spacing,d.id,d.birth,0)}function Q(d,E,D,R,P){if(!(E.length<2)){d.strokeStyle=D,d.lineWidth=R,d.lineJoin="round",d.lineCap="round",d.setLineDash(P||[]),d.beginPath(),d.moveTo(E[0].x,E[0].y);for(let N=1;N<E.length;N++)d.lineTo(E[N].x,E[N].y);d.stroke(),d.setLineDash([])}}function Z(d,E,D,R){if(!E||!D||!(R>0))return;const P=Math.atan2(E.y-D.y,E.x-D.x);d.fillStyle="rgb(0, 0, 0)",d.beginPath(),d.moveTo(E.x,E.y),d.lineTo(E.x-Math.cos(P-.4)*R,E.y-Math.sin(P-.4)*R),d.lineTo(E.x-Math.cos(P+.4)*R,E.y-Math.sin(P+.4)*R),d.closePath(),d.fill()}function ce(d){if(!d?.outline?.length)return null;if(d._olSrc===d.outline)return d._olPath;const E=new Path2D;for(const D of d.outline)if(!(D.length<2)){E.moveTo(D[0].x,D[0].y);for(let R=1;R<D.length;R++)E.lineTo(D[R].x,D[R].y)}return d._olSrc=d.outline,d._olPath=E,E}function be(){const d=t.base;if(d.pad!=null)return d.pad;const E=t.outline;return E.stipple?.on?(E.stipple.gap??0)+E.stipple.width:E.glow?.on?E.glow.width:0}function Ne(d,E){const[D,R]=t.base.offset??[0,0];if(t.base.shape==="halo"){const N=E?.halo;if(!N?.length)return;const{cell:F,ox:K,oy:ie}=t.halo,ae=t.base.gradient;d.save(),d.translate(D,R),d.fillStyle=ae?.on?Cn(d,null,ae.angle??90,null,ae):t.base.fill,d.beginPath();for(let le=0;le<N.length;le+=2)d.rect(K+N[le]*F,ie+N[le+1]*F,F,F);d.fill(),d.restore();return}if(!E?.outline?.length)return;E._baseSrc!==E.outline&&(E._baseSrc=E.outline,E._basePaths=E.outline.filter(N=>N.length>2).map(N=>{const F=new Path2D;F.moveTo(N[0].x,N[0].y);for(let K=1;K<N.length;K++)F.lineTo(N[K].x,N[K].y);return F.closePath(),F}));const P=be();d.save(),d.translate(D,R),d.fillStyle=d.strokeStyle=t.base.fill,d.lineJoin="round",d.lineWidth=2*P;for(const N of E._basePaths)d.fill(N),P>0&&d.stroke(N);d.restore()}const Xe=(d,E,D)=>{let R=Math.imul(d,668265261)^Math.imul(E,374761393)^Math.imul(D+1,2654435769);return R=Math.imul(R^R>>>15,2246822507),R=Math.imul(R^R>>>13,3266489909),((R^R>>>16)>>>0)/4294967296};function ft(d,E,D,R,P,N,F){const K=N.cell,ie=E+(R+Xe(R,P,1+F))*K,ae=D+(P+Xe(R,P,2+F))*K,le=N.size[0]+(N.size[1]-N.size[0])*Xe(R,P,3+F),ue=N.stretch[0]+(N.stretch[1]-N.stretch[0])*Xe(R,P,4+F),ge=Xe(R,P,5+F)*Math.PI,_e=Math.cos(ge)*(ue-1)*le*.5,ye=Math.sin(ge)*(ue-1)*le*.5;d.moveTo(ie+_e+le,ae+ye),d.arc(ie+_e,ae+ye,le,0,Math.PI*2),ue>1.05&&(d.moveTo(ie-_e+le,ae-ye),d.arc(ie-_e,ae-ye,le,0,Math.PI*2))}function ee(d,E){const D=d.getImageData(0,0,E.width,E.height),R=D.data;for(let P=3;P<R.length;P+=4)R[P]=R[P]>=110?255:0;d.putImageData(D,0,0)}function pe(d){const E=t.outline.stipple,D=E.gap??0,R=E.cell,P=E.width+D,N=t.halo.ox??0,F=t.halo.oy??0;let K=1/0,ie=1/0,ae=-1/0,le=-1/0;for(const bt of d.outline)for(const _t of bt)_t.x<K&&(K=_t.x),_t.x>ae&&(ae=_t.x),_t.y<ie&&(ie=_t.y),_t.y>le&&(le=_t.y);const ue=Math.floor((K-P-N)/R),ge=Math.floor((ie-P-F)/R),_e=Math.floor((ae+P-N)/R)-ue+1,ye=Math.floor((le+P-F)/R)-ge+1;if(_e*ye>4e6)return;const Ae=new Float32Array(_e*ye).fill(P);for(const bt of d.outline)for(let _t=1;_t<bt.length;_t++){const mt=bt[_t-1],Dt=bt[_t],dn=Math.max(0,Math.floor((Math.min(mt.x,Dt.x)-P-N)/R)-ue),En=Math.min(_e-1,Math.floor((Math.max(mt.x,Dt.x)+P-N)/R)-ue),yo=Math.max(0,Math.floor((Math.min(mt.y,Dt.y)-P-F)/R)-ge),wo=Math.min(ye-1,Math.floor((Math.max(mt.y,Dt.y)+P-F)/R)-ge),hn=Dt.x-mt.x,Tn=Dt.y-mt.y,dl=hn*hn+Tn*Tn||1e-9;for(let Ni=yo;Ni<=wo;Ni++){const wa=F+(ge+Ni+.5)*R-mt.y;for(let Fi=dn;Fi<=En;Fi++){const Ca=N+(ue+Fi+.5)*R-mt.x,La=Math.max(0,Math.min(1,(Ca*hn+wa*Tn)/dl)),Pa=Ca-hn*La,Ia=wa-Tn*La,Ua=Pa*Pa+Ia*Ia,Co=Ni*_e+Fi;Ua<Ae[Co]*Ae[Co]&&(Ae[Co]=Math.sqrt(Ua))}}}const Ue=new Uint8Array(_e*ye),We=Array.from({length:ye},()=>[]);for(const bt of d.outline)for(let _t=1;_t<bt.length;_t++){const mt=bt[_t-1],Dt=bt[_t];if(mt.y===Dt.y)continue;const dn=Math.min(mt.y,Dt.y),En=Math.max(mt.y,Dt.y),yo=Math.max(0,Math.ceil((dn-F)/R-.5)-ge),wo=Math.min(ye-1,Math.ceil((En-F)/R-.5)-ge-1);for(let hn=yo;hn<=wo;hn++){const Tn=F+(ge+hn+.5)*R;Tn<dn||Tn>=En||We[hn].push(mt.x+(Tn-mt.y)/(Dt.y-mt.y)*(Dt.x-mt.x))}}for(let bt=0;bt<ye;bt++){const _t=We[bt].sort((mt,Dt)=>mt-Dt);for(let mt=0;mt+1<_t.length;mt+=2){const Dt=Math.max(0,Math.ceil((_t[mt]-N)/R-.5)-ue),dn=Math.min(_e-1,Math.floor((_t[mt+1]-N)/R-.5)-ue);for(let En=Dt;En<=dn;En++)Ue[bt*_e+En]=1}}const je=E.size[1]*E.stretch[1]+1,Ke=E.px>0?E.px:0,St=bt=>Ke?Math.floor(bt/Ke)*Ke:bt,Ut=St(N+ue*R-je),en=St(F+ge*R-je),Ui=Math.ceil((_e*R+je*2)/(Ke||1))*(Ke||1),Di=Math.ceil((ye*R+je*2)/(Ke||1))*(Ke||1),Wn=Ke?1/Ke:U,Xn=d._st??{cv:document.createElement("canvas")};Xn.cv.width=Math.max(1,Math.round(Ui*Wn)),Xn.cv.height=Math.max(1,Math.round(Di*Wn));const qn=Xn.cv.getContext("2d",{willReadFrequently:!!Ke});qn.setTransform(Wn,0,0,Wn,-Ut*Wn,-en*Wn),qn.fillStyle=E.color,qn.beginPath();for(let bt=0;bt<ye;bt++)for(let _t=0;_t<_e;_t++){const mt=Ae[bt*_e+_t];if(mt>=P||mt<D||Ue[bt*_e+_t])continue;const Dt=ue+_t,dn=ge+bt;Xe(Dt,dn,0)>=E.edge*Math.pow(1-(mt-D)/E.width,E.gamma)||ft(qn,N,F,Dt,dn,E,0)}qn.fill(),Ke&&ee(qn,Xn.cv),Object.assign(Xn,{x:Ut,y:en,w:Ui,h:Di,src:d.outline,t:performance.now()}),d._st=Xn}function Ie(d,E){const D=t.outline.glow,R=t.outline.stipple;if(R?.on){if(!E.some(ae=>ae?.outline?.length))return;h.clearRect(0,0,m,M),h.save(),h.imageSmoothingEnabled=!(R.px>0);let K=1;const ie=performance.now();for(const ae of E){if(!ae.outline?.length)continue;const le=ae._st?.src!==ae.outline;(!ae._st||le&&K>0&&ie-ae._st.t>=(R.interval??100))&&(ae._st&&K--,pe(ae)),ae._st&&h.drawImage(ae._st.cv,ae._st.x,ae._st.y,ae._st.w,ae._st.h)}h.restore(),d.drawImage(g,0,0,m,M);return}const P=E.map(ce).filter(Boolean);if(!P.length)return;if(!D?.on){d.strokeStyle=t.outline.style,d.lineWidth=t.outline.width,d.lineJoin="round",d.setLineDash(t.outline.dash||[]);for(const K of P)d.stroke(K);d.setLineDash([]);return}const N=Math.max(1,Math.round(D.steps)),F=K=>K>N?0:D.edge*(1-(K-1)/N);h.clearRect(0,0,m,M),h.save(),h.strokeStyle=D.color,h.lineJoin="round",h.lineCap="round";for(let K=N;K>=1;K--){h.globalAlpha=1-(1-F(K))/(1-F(K+1)),h.lineWidth=2*D.width*K/N;for(const ie of P)h.stroke(ie)}h.globalAlpha=1,h.globalCompositeOperation="destination-out";for(const K of P)h.fill(K,"evenodd");h.restore(),d.drawImage(g,0,0,m,M)}function Me(d,E){const D=t.orb.spike;if(!D?.on||!t.orb.on)return[];const R=[],P=t.spacing;for(const N of d.orbs){if(!N.spikes)continue;const F=_n(Math.min(N.px,(E.length-1)*P)/P,E);if(!F)continue;const K=N.off>=0?-1:1,ie=Math.atan2(F.ny*K,F.nx*K),ae=tn(kt(N.seed,"spike")),le=Math.max(3,Math.round(N.spikes.n)),ue=N.spikes.len,ge=2*D.spread/le,_e=new Path2D;_e.moveTo(F.x,F.y);for(let Ae=0;Ae<le;Ae++){const Ue=ie-D.spread+ge*(Ae+.5)+(ae()-.5)*ge*D.jitter,We=ue*(1-D.jitter*.6*ae())*(ae()<.2?1.35:1),je=ie-D.spread+ge*Ae,Ke=ue*D.depth*(.6+.8*ae());_e.lineTo(F.x+Math.cos(je)*Ke,F.y+Math.sin(je)*Ke),_e.lineTo(F.x+Math.cos(Ue)*We,F.y+Math.sin(Ue)*We)}const ye=ie+D.spread;_e.lineTo(F.x+Math.cos(ye)*ue*D.depth,F.y+Math.sin(ye)*ue*D.depth),_e.closePath(),R.push(_e)}return R}function ke(d,E,D=!0){D&&Ie(d,[E]);const R=E.spineInk??E.spine;if(R){const P=t.spineCasing,N=Me(E,R),F=P?.on?P.border:t.orb.spike.border,K=P?.on?P.borderWidth:t.orb.spike.borderWidth,ie=P?.on?P.fill:t.orb.spike.fill;if(N.length){d.lineJoin="miter",d.miterLimit=30,d.fillStyle=d.strokeStyle=F,d.lineWidth=2*K;for(const ae of N)d.fill(ae),d.stroke(ae)}if(P?.on?(Q(d,R,P.border,P.width+2*P.borderWidth),Q(d,R,P.fill,P.width)):Q(d,R,t.baseStyle,t.lineWidth),N.length){d.fillStyle=ie;for(const ae of N)d.fill(ae)}}for(const P of E.decor)t.decorFill&&(d.fillStyle=t.decorFill,d.fillRect(P.x-P.r,P.y-P.r,P.r*2,P.r*2)),t.decorStyle&&t.decorLineWidth>0&&(d.strokeStyle=t.decorStyle,d.lineWidth=t.decorLineWidth,d.strokeRect(P.x-P.r,P.y-P.r,P.r*2,P.r*2));for(const P of E.compPolys)Q(d,P,t.companionStyle,t.lineWidth,t.companionDash),Z(d,P.at(-1),P.at(-3)||P.at(-2),t.arrowSize)}let tt=0;const Ge=new Map,dt=new Map,gt=4;function Qe(d,E){if(d._mainFrame===tt)return d._main;d._mainFrame=tt,d._main=null;const D=t.bead.main,R=d.spineInk??d.spine;if(!D?.on||!R||R.length<2)return null;const P=t.spacing,N=(R.length-1)*P;if(D.waitLive){let ue=N;if(d!==re){const _e=fe.indexOf(d);let ye=0;for(let St=0;St<_e;St++)fe[St].seed===d.seed&&ye++;const Ae=d.seed+"#"+ye+"#"+Math.round(N);let Ue=Ge.get(Ae);Ue===void 0&&(Ge.set(Ae,Ue=E),Ge.size>600&&Ge.delete(Ge.keys().next().value));const We=D.fps>0?Math.floor((E-Ue)*D.fps)/D.fps:E-Ue,je=(D.speed*We+N)%(2*N);ue=je<N?je:2*N-je;const Ke=_n(ue/P,R);if(!Ke)return null;if(d._main={x:Ke.x,y:Ke.y,ang:Ke.angle},e.onMainStep){const St=Math.floor((E-Ue)*(D.fps>0?D.fps:gt)),Ut=dt.get(Ae);if(!Ut||Ut.step!==St){const en=je<N?1:-1;if(dt.set(Ae,{step:St,pos:ue,ang:Ke.angle,dir:en}),dt.size>600&&dt.delete(dt.keys().next().value),Ut){const Ui=fe.length+(re&&!fe.includes(re)?1:0),Di=fe.length-1-_e-(re&&fe.indexOf(re)>_e?1:0);e.onMainStep(d,{pos:ue,prevPos:Ut.pos,x:Ke.x,y:Ke.y,ang:Ke.angle,prevAng:Ut.ang,dir:en,turned:en!==Ut.dir,len:N,rank:Di,walking:Ui,width:m})}}}return d._main}const ge=_n(ue/P,R);if(!ge)return null;if(d._main={x:ge.x,y:ge.y,ang:ge.angle},e.onMainStep){const _e="live#"+d.id,ye=Math.floor(E*(D.fps>0?D.fps:gt)),Ae=dt.get(_e);if(!Ae||Ae.step!==ye){const Ue=Ae&&ue>Ae.pos+.5;if(dt.set(_e,{step:ye,pos:Ae&&!Ue&&ue>=Ae.pos?Ae.pos:ue,ang:Ae&&!Ue?Ae.ang:ge.angle,dir:1}),Ue){const We=fe.length+(fe.includes(d)?0:1);e.onMainStep(d,{pos:ue,prevPos:Ae.pos,x:ge.x,y:ge.y,ang:ge.angle,prevAng:Ae.ang,dir:1,turned:!1,len:N,rank:0,walking:We,width:m,live:!0})}}}return d._main}const F=tn(kt(d.seed,"main"))()*2*N,K=D.fps>0?(Math.floor(E*D.fps+F)-F)/D.fps:E,ie=(D.speed*K+F)%(2*N),ae=ie<N?ie:2*N-ie,le=_n(ae/P,R);return le?(d._main={x:le.x,y:le.y,ang:le.angle},d._main):null}const B=document.createElement("canvas").getContext("2d"),zt=new Map;function et(d){if(zt.has(d))return zt.get(d);B.fillStyle="#000",B.fillStyle=d;const E=B.fillStyle,D=E.startsWith("#")?[1,3,5].map(R=>parseInt(E.slice(R,R+2),16)):E.match(/[\d.]+/g).slice(0,3).map(Number);return zt.set(d,D),D}let Je=null;function Be(){const d=t.bead.main,E={...t.outline.stipple,...d.stipple??{}},D=JSON.stringify([d.radius,d.fill,d.glow,E,U]);if(Je?.key===D)return Je;const R=d.radius,P=Math.min(Math.max(d.glow?.core??.45,0),.99),N=E.px>0?E.px:0,F=E.size[1]*E.stretch[1]+1,K=Math.ceil((R+F)/(N||1))*(N||1),ie=N?1/N:U,ae=Math.max(-Math.ceil(R/E.cell),-1e4),le=[];for(let ue=0;ue<Math.max(1,E.frames??1);ue++){const ge=document.createElement("canvas");ge.width=ge.height=Math.max(1,Math.round(K*2*ie));const _e=ge.getContext("2d",{willReadFrequently:!!N});_e.setTransform(ie,0,0,ie,K*ie,K*ie),_e.fillStyle=d.fill,_e.beginPath();const ye=ue*7;for(let Ae=ae-1;Ae<=-ae;Ae++)for(let Ue=ae-1;Ue<=-ae;Ue++){const We=Math.hypot((Ue+.5)*E.cell,(Ae+.5)*E.cell)/R;if(We>=1)continue;const je=We<=P?1:Math.pow(1-(We-P)/(1-P),d.glow?.falloff??1.4);Xe(Ue,Ae,ye)>=(E.edge??1)*je||ft(_e,0,0,Ue,Ae,E,ye)}_e.fill(),N&&ee(_e,ge),le.push(ge)}return Je={key:D,frames:le,half:K,px:N},Je}function pt(d,E,D){const R=Qe(E,D);if(!R)return;const P=t.bead.main;if(P.stipple?.on&&P.fill){const N=Be(),F=P.stipple.fps??6,K=(Math.floor(D*F)+(E.seed>>>0))%N.frames.length,ie=le=>N.px?Math.round(le/N.px)*N.px:le,ae=d.imageSmoothingEnabled;d.imageSmoothingEnabled=!N.px,d.drawImage(N.frames[K],ie(R.x)-N.half,ie(R.y)-N.half,N.half*2,N.half*2),d.imageSmoothingEnabled=ae;return}if(P.glow?.on&&P.fill){const[N,F,K]=et(P.fill),ie=Math.min(Math.max(P.glow.core,0),.99),ae=d.createRadialGradient(R.x,R.y,0,R.x,R.y,P.radius);ae.addColorStop(0,`rgba(${N},${F},${K},1)`),ae.addColorStop(ie,`rgba(${N},${F},${K},1)`);const le=8;for(let ue=1;ue<=le;ue++){const ge=ue/le,_e=Math.pow(1-ge,P.glow.falloff);ae.addColorStop(ie+(1-ie)*ge,`rgba(${N},${F},${K},${_e.toFixed(4)})`)}d.beginPath(),d.arc(R.x,R.y,P.radius,0,Math.PI*2),d.fillStyle=ae,d.fill();return}d.beginPath(),d.arc(R.x,R.y,P.radius,0,Math.PI*2),P.fill&&(d.fillStyle=P.fill,d.fill()),P.stroke&&(d.strokeStyle=P.stroke,d.lineWidth=P.lineWidth,d.stroke())}function Fe(d){const E=(d>>>0)%9973,D=(R,P)=>{const N=Math.sin(R*127.1+P*311.7+E*74.7)*43758.5453;return N-Math.floor(N)};return(R,P)=>{const N=Math.floor(R),F=Math.floor(P),K=R-N,ie=P-F,ae=K*K*(3-2*K),le=ie*ie*(3-2*ie),ue=D(N,F)+(D(N+1,F)-D(N,F))*ae,ge=D(N,F+1)+(D(N+1,F+1)-D(N,F+1))*ae;return ue+(ge-ue)*le}}const C=d=>d-Math.PI*Math.round(d/Math.PI),T=()=>t.orb.on&&t.orb.style==="fan";function Y(d,E){if(d._fanFrame===tt)return d._fan;d._fanFrame=tt;const D=t.orb,R=D.fan,P=Qe(d,E),N=[];for(const F of d.orbs){if(F.ang===void 0)continue;const K=F.off<0?-1:1,ie=Math.cos(F.ang+Math.PI/2)*K,ae=Math.sin(F.ang+Math.PI/2)*K,le=F.x-ie*F.r,ue=F.y-ae*F.r;let ge=R.min;if(P){const je=Math.hypot(le-P.x,ue-P.y),Ke=Math.min(1,Math.max(0,(R.far-je)/Math.max(R.far-R.near,1e-6)));ge=R.min+(1-R.min)*Ke*Ke*(3-2*Ke)}const _e=Math.max(2,Math.round(F.rays??R.rays)),ye=Math.PI/(_e-1),Ae=F.r*R.len,Ue=[];let We=-1;for(let je=0;je<_e;je++){const Ke=Math.min(je*ye,ge*Math.PI);if(Ke===We)continue;We=Ke;const St=F.ang+Math.PI-K*Ke;Ue.push({x:le+Math.cos(St)*Ae,y:ue+Math.sin(St)*Ae})}N.push({px:le,py:ue,L:Ae,open:ge,tips:Ue,width:F.width??R.width,fill:F.fill??D.fill})}return d._fan=N,N}function oe(d,E,D){d.lineCap=t.orb.fan.cap;for(const R of Y(E,D)){d.beginPath();for(const P of R.tips)d.moveTo(R.px,R.py),d.lineTo(P.x,P.y);d.strokeStyle=se(d,R),d.lineWidth=R.width,d.stroke()}}function se(d,E){const D=t.orb.fan.heart;if(!D?.on||!E.tips.length)return E.fill;let R=0;for(const ie of E.tips)R=Math.max(R,Math.hypot(ie.x-E.px,ie.y-E.py));if(!(R>0))return E.fill;const P=et(E.fill),N=et(D.tint),F=P.map((ie,ae)=>Math.round(ie+(N[ae]-ie)*D.amount)),K=d.createRadialGradient(E.px,E.py,0,E.px,E.py,R);return K.addColorStop(0,`rgb(${F[0]}, ${F[1]}, ${F[2]})`),K.addColorStop(Math.min(1,Math.max(0,D.extent)),E.fill),K}function te(d,E){const D=[];for(const R of Y(d,E))for(const P of R.tips)D.push({ax:R.px,ay:R.py,bx:P.x,by:P.y,r:R.width/2,w:t.orb.bulge,reach:t.orb.fan.reach});return D}function De(d,E){let D=null;for(const R of d.orbs){const P=R.r*t.orb.fan.len+(R.width??t.orb.fan.width)+E+R.r,N=[R.x-P,R.y-P,R.x+P,R.y+P];D=D?[Math.min(D[0],N[0]),Math.min(D[1],N[1]),Math.max(D[2],N[2]),Math.max(D[3],N[3])]:N}return D}const Ee=d=>(d._fan??[]).map(E=>Math.round(E.open*240)).join(",");function Ce(d,E){d._grid||(d._grid=rl(Bt(d),{...t.outline,compCap:t.goo.compCap,extra:De(d,t.outline.reach)})),d._grid&&(Y(d,E),d._fanKey=Ee(d),d.outline=ll(Mg(d._grid,te(d,E)),t.outline.th))}let nt=0;function he(d){if(!T()||!t.outline.on)return;const E=fe.filter(R=>R.orbs.length&&R._grid);re?.orbs.length&&re._grid&&E.push(re);let D=0;for(let R=0;R<E.length&&D<t.orb.fan.budget;R++){const P=E[(nt+R)%E.length];Y(P,d),Ee(P)!==P._fanKey&&(Ce(P,d),D++)}nt=E.length?(nt+1)%E.length:0}function Le(d,E,D){if(!E.orbs.length)return;const R=kn();E._haloSample||(E._haloSample=Tg(Bt(E),R));const P=te(E,D);if(!P.length)return;const{cell:N,ox:F,oy:K}=R;let ie=1/0,ae=1/0,le=-1/0,ue=-1/0;for(const ye of P){const Ae=(ye.reach??R.reach)+ye.r;ie=Math.min(ie,ye.ax-Ae,ye.bx-Ae),ae=Math.min(ae,ye.ay-Ae,ye.by-Ae),le=Math.max(le,ye.ax+Ae,ye.bx+Ae),ue=Math.max(ue,ye.ay+Ae,ye.by+Ae)}const ge=ci(E),_e=[];ge||(d.fillStyle=Cn(d,Ln(E.halo)),d.beginPath());for(let ye=Math.floor((ae-K)/N);ye<=Math.floor((ue-K)/N);ye++)for(let Ae=Math.floor((ie-F)/N);Ae<=Math.floor((le-F)/N);Ae++){const Ue=F+(Ae+.5)*N,We=K+(ye+.5)*N;E._haloSample(Ue,We)+sl(P,R.reach,Ue,We)>R.th&&(ge?_e.push(F+Ae*N,K+ye*N):d.rect(F+Ae*N,K+ye*N,N,N))}ge?Ii(d,E,fi(E,_e)):d.fill()}function ze(d,E,D){if(!t.orb.on||!E.orbs.length)return;if(t.orb.style==="fan")return oe(d,E,D);const R=t.orb,P=R.flow,N=Qe(E,D);for(const F of E.orbs){F._nz||(F._nz=Fe(F.seed));const K=F._nz,ie=N?Math.hypot(F.x-N.x,F.y-N.y):0,ae=N?P.follow*(P.falloff>0?Math.exp(-ie/P.falloff):1):0,le=N?N.x*P.drift:0,ue=N?N.y*P.drift:0;d.save(),d.translate(F.x,F.y),d.beginPath(),d.arc(0,0,F.r,0,Math.PI*2),d.fillStyle=F.fill??R.fill,d.fill(),d.clip(),d.beginPath();const ge=F.r,_e=P.dash*.5,ye=ge+_e;let Ae=0;for(let Ue=-ge;Ue<=ge;Ue+=P.cell,Ae++){const We=-ge+(Ae%2?P.cell*.5:0);for(let je=We;je<=ge;je+=P.cell){if(je*je+Ue*Ue>ye*ye)continue;const Ke=K((je-le)*P.scale+17.3,(Ue-ue)*P.scale-5.1)*Math.PI*2*P.turns,St=N?Ke+ae*C(N.ang-Ke):Ke,Ut=Math.cos(St)*_e,en=Math.sin(St)*_e;d.moveTo(je-Ut,Ue-en),d.lineTo(je+Ut,Ue+en)}}d.strokeStyle=P.style,d.lineWidth=P.width,d.lineCap="butt",d.stroke(),d.restore(),R.ring&&(d.beginPath(),d.arc(F.x,F.y,F.r,0,Math.PI*2),d.strokeStyle=R.ring,d.lineWidth=R.ringWidth,d.stroke())}}function qe(d,E,D){const R=t.bead,P=E.spineInk??E.spine;if(!P||P.length<2)return;const N=t.spacing,F=(P.length-1)*N,K=tn(kt(E.seed,"bead")),ie=tn(kt(E.seed,"beadKind")),ae=R.speed*D%Math.max(F,1);let le=ne(K,R.gap);const ue=R.cluster?.on?R.cluster:null;let ge=ue?Math.round(ne(K,ue.size)):0;for(d.fillStyle=R.fill,R.stroke&&(d.strokeStyle=R.stroke,d.lineWidth=R.lineWidth);le<F;){const _e=ne(K,R.radius),ye=(le+ae)%F,Ae=Math.min(1,ye/(_e*4),(F-ye)/(_e*4)),Ue=_n(ye/N,P);if(Ue&&Ae>.05)if(R.shape==="star"){const We=R.star??{},je=Math.max(2,Math.round(We.arms??6)),Ke=_e*Ae*(We.scale??1.6);d.beginPath();for(let St=0;St<je;St++){const Ut=Ue.angle+(We.turn??0)+St*Math.PI*2/je;d.moveTo(Ue.x,Ue.y),d.lineTo(Ue.x+Math.cos(Ut)*Ke,Ue.y+Math.sin(Ut)*Ke)}d.strokeStyle=R.fill,d.lineWidth=We.width??1,d.lineCap="butt",d.stroke()}else if(R.shape==="glyph"){const We=R.glyph??{},je=We.kinds?.length?We.kinds:["sparkle"],Ke=je[Math.floor(ie()*je.length)%je.length];J(d,Ke,Ue.x,Ue.y,Ue.angle+(We.turn??0),_e*Ae*(We.scale??2.4)),d.fillStyle=R.fill,d.fill()}else d.beginPath(),d.arc(Ue.x,Ue.y,_e*Ae,0,Math.PI*2),R.fill&&d.fill(),R.stroke&&d.stroke();ue&&--ge>0?le+=ne(K,ue.gap):(le+=ne(K,R.gap),ue&&(ge=Math.round(ne(K,ue.size))))}}const Pe=[.28,-.28,.45,-.12,.78,-.03,1,0],it=[.05,-.05,.3,-.02,1,-.8,1,0];function $e(d,E,D,R,P,N){const F=Pe.map((K,ie)=>K+(it[ie]-K)*N);d.beginPath();for(let K=0;K<4;K++){const ie=R+K*Math.PI/2,ae=Math.cos(ie),le=Math.sin(ie),ue=(ge,_e)=>[E+(ae*ge-le*_e)*P,D+(le*ge+ae*_e)*P];K===0&&d.moveTo(...ue(F[0],F[1])),d.bezierCurveTo(...ue(F[2],F[3]),...ue(F[4],F[5]),...ue(F[6],F[7])),d.bezierCurveTo(...ue(F[4],-F[5]),...ue(F[2],-F[3]),...ue(F[0],-F[1]))}d.closePath()}const lt=new Map,V=(d,E,D)=>{const R=tn(kt(E,"morph"))()*Math.PI*2;return .5-.5*Math.cos(D/d.morph*Math.PI*2+R)};function Te(d,E,D,R){const P=t.bead.walker,N=E.spineInk??E.spine;if(!N||N.length<2)return;const F=t.spacing,K=(N.length-1)*F;R+="#"+Math.round(K);let ie=lt.get(R);ie===void 0&&(lt.set(R,ie=D),lt.size>600&&lt.delete(lt.keys().next().value));const ae=tn(kt(E.seed,"walker"))()*2*K,{plan:le}=E,ue=Ue=>{const We=(P.speed*Ue+ae)%(2*K),je=We<K?We:2*K-We,Ke=_n(je/F,N);if(!Ke)return null;let St=0;for(;St+1<le.length&&le[St+1].px0<=je;)St++;return{x:Ke.x,y:Ke.y,angle:Ke.angle,R:le[St]?.walkerSize??P.size}},ge=P.turn??0;d.fillStyle=P.fill;const _e=P.gap/Math.max(P.speed,.001),ye=[];for(let Ue=Math.floor(D/P.every),We=0;ye.length<P.max&&(Ue+1)*P.every>=ie&&We<4e3;Ue--,We++){const je=tn(kt(E.seed,"stamp",Ue));if(je()>=P.prob)continue;const Ke=(Ue+je()*.6)*P.every,St=Math.round(ne(je,P.count));for(let Ut=St-1;Ut>=0&&ye.length<P.max;Ut--){const en=Ke+Ut*_e;en<=D&&en>=ie&&ye.push(en)}}for(const Ue of ye){const We=ue(Ue);We&&($e(d,We.x,We.y,We.angle+ge,We.R,V(P,E.seed,Ue)),d.fill())}const Ae=ue(D);Ae&&($e(d,Ae.x,Ae.y,Ae.angle+ge,Ae.R,V(P,E.seed,D)),d.fill())}function J(d,E,D,R,P,N){d.beginPath();for(let F=0;F<4;F++){const K=P+F*Math.PI/2,ie=Math.cos(K),ae=Math.sin(K),le=(ue,ge)=>[D+ie*ue*N-ae*ge*N,R+ae*ue*N+ie*ge*N];if(E==="sparkle"){const ue=K+Math.PI/2,[ge,_e]=[D+ie*N,R+ae*N],[ye,Ae]=[D+Math.cos(ue)*N,R+Math.sin(ue)*N],Ue=D+Math.cos(K+Math.PI/4)*N*.12,We=R+Math.sin(K+Math.PI/4)*N*.12;F===0&&d.moveTo(ge,_e),d.quadraticCurveTo(Ue,We,ye,Ae)}else E==="teardrop"?(d.moveTo(D,R),d.bezierCurveTo(...le(.3,-.36),...le(1,-.32),...le(1,0)),d.bezierCurveTo(...le(1,.32),...le(.3,.36),D,R)):(d.moveTo(D,R),d.bezierCurveTo(...le(.25,-.07),...le(.4,-.34),...le(.7,-.3)),d.bezierCurveTo(...le(1.02,-.26),...le(1.02,.26),...le(.7,.3)),d.bezierCurveTo(...le(.4,.34),...le(.25,.07),D,R))}E==="sparkle"&&d.closePath()}const ne=(d,[E,D])=>E+d()*(D-E),fe=[];let ve=1,re=null,ht=!1;const wt=performance.now(),at=()=>(performance.now()-wt)/1e3/bg;function Bt(d){const E=[],D=(P,N)=>{for(let F=1;F<P.length;F++)E.push({ax:P[F-1].x,ay:P[F-1].y,bx:P[F].x,by:P[F].y,c:N})},R=q(d);if(t.goo.companion)for(const P of d.compPolys)D(P,!0);if(t.goo.spine&&R&&D(R,!1),!E.length&&R&&D(R,!1),t.orb.on&&t.orb.bulge>0&&t.orb.style!=="fan")for(const P of d.orbs)E.push({ax:P.x,ay:P.y,bx:P.x,by:P.y,r:P.r,w:t.orb.bulge});return E}function nn(d){if(!(!t.outline.on||d.outline)){if(T()&&d.orbs.length)return Ce(d,(performance.now()-wt)/1e3);d.outline=gs(Bt(d),{...t.outline,compCap:t.goo.compCap})}}const Sn=()=>!(T()&&t.outline.on),kn=()=>{const d=t.halo;return{...d,reach:d.reach??t.outline.reach,th:d.th??t.outline.th,compCap:t.goo.compCap}};function sn(d){t.halo.on&&!d.halo&&(d.halo=ms(Bt(d),kn()))}const Vn=new Map;function Cn(d,E,D,R=null,P=t.halo.gradient){const N=t.halo;if(!P?.on)return N.fill;if(D==null&&(D=P.angle??90),P.whole&&E){const le=(P.angle??90)*Math.PI/180,ue=(E[0]+E[2])/2,ge=(E[1]+E[3])/2,_e=(Math.abs(Math.cos(le))*(E[2]-E[0])+Math.abs(Math.sin(le))*(E[3]-E[1]))/2,ye=d.createLinearGradient(ue-Math.cos(le)*_e,ge-Math.sin(le)*_e,ue+Math.cos(le)*_e,ge+Math.sin(le)*_e);for(const[Ae,Ue]of P.stops)ye.addColorStop(Ae,Ue);return ye}const F=JSON.stringify([N.cell,P,U]),K=(P===N.gradient?"":"g:"+JSON.stringify(P.stops)+"|")+(R?`${D}|${R.h??0}|${R.s??0}|${R.l??0}`:D);let ie=Vn.get(K);if(ie?.key!==F){const le=Math.max(1,Math.round(N.cell*U)),ue=document.createElement("canvas");ue.width=ue.height=le;const ge=ue.getContext("2d"),_e=D*Math.PI/180,ye=(Math.abs(Math.cos(_e))+Math.abs(Math.sin(_e)))*le/2,Ae=ge.createLinearGradient(le/2-Math.cos(_e)*ye,le/2-Math.sin(_e)*ye,le/2+Math.cos(_e)*ye,le/2+Math.sin(_e)*ye);for(const[Ue,We]of P.stops)Ae.addColorStop(Ue,R?Li(We,R):We);ge.fillStyle=Ae,ge.fillRect(0,0,le,le),ie={key:F,tile:ue,n:le},Vn.set(K,ie)}const ae=d.createPattern(ie.tile,"repeat");return ae.setTransform(new DOMMatrix().translate(N.ox??0,N.oy??0).scale(N.cell/ie.n)),ae}function Li(d,{h:E=0,s:D=0,l:R=0}){const[P,N,F]=et(d).map(ye=>ye/255),K=Math.max(P,N,F),ie=Math.min(P,N,F),ae=(K+ie)/2,le=K-ie;let ue=0,ge=0;le>0&&(ge=le/(1-Math.abs(2*ae-1)),ue=K===P?(N-F)/le%6:K===N?(F-P)/le+2:(P-N)/le+4,ue*=60);const _e=ye=>Math.min(100,Math.max(0,ye));return`hsl(${((ue+E)%360+360)%360}, ${_e(ge*100+D)}%, ${_e(ae*100+R)}%)`}function Ln(d){if(!d?.length)return null;const{cell:E,ox:D,oy:R}=t.halo;let P=1/0,N=1/0,F=-1/0,K=-1/0;for(let ie=0;ie<d.length;ie+=2)d[ie]<P&&(P=d[ie]),d[ie]>F&&(F=d[ie]),d[ie+1]<N&&(N=d[ie+1]),d[ie+1]>K&&(K=d[ie+1]);return[D+P*E,R+N*E,D+(F+1)*E,R+(K+1)*E]}const ci=d=>{const E=t.halo.gradient;return E?.on&&!E.whole&&E.perSyl&&d?.plan?.some(D=>D.haloAngle!=null||D.haloTone)};function zn(d){const E=d.spine;if(!E?.length)return null;if(d._angPts?.n===E.length&&d._angPts.plan===d.plan)return d._angPts.pts;const{plan:D}=d,R=[];let P=0;for(let N=0;N<E.length;N+=2){const F=N*t.spacing;for(;P+1<D.length&&D[P+1].px0<=F;)P++;R.push(E[N].x,E[N].y,P)}return d._angPts={n:E.length,plan:d.plan,pts:R},R}function Pi(d,E,D){let R=1/0,P=d[2];for(let N=0;N<d.length;N+=3){const F=(d[N]-E)**2+(d[N+1]-D)**2;F<R&&(R=F,P=d[N+2])}return P}function fi(d,E){const D=new Map,R=zn(d),P=t.halo.cell/2;for(let N=0;N<E.length;N+=2){const F=R?Pi(R,E[N]+P,E[N+1]+P):-1;let K=D.get(F);K||D.set(F,K=[]),K.push(E[N],E[N+1])}return D}function Ii(d,E,D){const{cell:R}=t.halo;for(const[P,N]of D){const F=E.plan[P];d.fillStyle=Cn(d,null,F?.haloAngle??t.halo.gradient.angle??90,F?.haloTone??null),d.beginPath();for(let K=0;K<N.length;K+=2)d.rect(N[K],N[K+1],R,R);d.fill()}}function ui(d,E,D=null){if(!E?.length)return;const{cell:R,ox:P,oy:N}=t.halo;if(ci(D)){if(D._haloGroups?.src!==E||D._haloGroups.ox!==P||D._haloGroups.oy!==N){const F=new Float32Array(E.length);for(let K=0;K<E.length;K+=2)F[K]=P+E[K]*R,F[K+1]=N+E[K+1]*R;D._haloGroups={src:E,ox:P,oy:N,groups:fi(D,F)}}return Ii(d,D,D._haloGroups.groups)}d.fillStyle=Cn(d,Ln(E)),d.beginPath();for(let F=0;F<E.length;F+=2)d.rect(P+E[F]*R,N+E[F+1]*R,R,R);d.fill()}function Ao(d,E){const D=t.outline.on&&t.outline.live?.on,R=t.halo.on;!D&&!R||(D&&E-(d._outT??-1/0)>=t.outline.live.interval&&(d._outT=E,T()&&d.orbs.length?(d._grid=null,d._haloSample=null,Ce(d,(E-wt)/1e3)):d.outline=gs(Bt(d),{...t.outline,compCap:t.goo.compCap})),R&&E-(d._haloT??-1/0)>=t.halo.interval&&(d._haloT=E,d.halo=ms(Bt(d),kn())))}function di(d){d.outline=null,d.halo=null,d._grid=null,d._haloSample=null,d._fanKey=null}const fn=[];function bo(d,E){const D=F=>Math.hypot(F.x-E.x,F.y-E.y),R=d.length>3&&Math.hypot(d[0].x-d.at(-1).x,d[0].y-d.at(-1).y)<=t.outline.cell;let P;if(R){const F=d.slice(0,-1);let K=0;for(let ie=1;ie<F.length;ie++)D(F[ie])<D(F[K])&&(K=ie);P=F.slice(K).concat(F.slice(0,K)),P.push(P[0])}else P=D(d.at(-1))<D(d[0])?d.slice().reverse():d;const N=[0];for(let F=1;F<P.length;F++)N.push(N[F-1]+Math.hypot(P[F].x-P[F-1].x,P[F].y-P[F-1].y));return{pts:P,cum:N,total:N.at(-1)}}function A(d){const E=d.spine?.[0]??d.raw[0];fn.push({stroke:d,polys:d.outline.map(D=>bo(D,E)),drawn:0})}function z(d,E,D){if(D<=0||E.pts.length<2)return;if(D>=E.total)return Q(d,E.pts,t.outline.style,t.outline.width,t.outline.dash);let R=1;for(;R<E.pts.length&&E.cum[R]<D;)R++;const P=E.pts[R-1],N=E.pts[R],F=(D-E.cum[R-1])/Math.max(E.cum[R]-E.cum[R-1],1e-6),K=E.pts.slice(0,R);K.push({x:P.x+(N.x-P.x)*F,y:P.y+(N.y-P.y)*F}),Q(d,K,t.outline.style,t.outline.width,t.outline.dash)}function $(d){Ie(x,[d.stroke])}function j(d){for(let E=fn.length-1;E>=0;E--){const D=fn[E];if(D.drawn+=t.outline.anim.speed*d,D.polys.every(R=>D.drawn>=R.total))$(D),fn.splice(E,1);else for(const R of D.polys)z(O,R,D.drawn)}}function W(){for(const d of fn)$(d);fn.length=0}function de(d){nn(d),sn(d),ui(y,d.halo,d);const E=Sn()&&t.outline.anim?.on&&!t.outline.live?.on&&d.outline?.length>0;ke(x,d,!E&&Sn()),E&&A(d);const D=[];k(d,D),l.stamp("baked",new Float32Array(D),D.length/oo)}function me(){we.length=0,Se=null,re=null,ht=!1,l.clear("live")}function Re(){fn.length=0,x.clearRect(0,0,m,M),y.clearRect(0,0,m,M);for(const E of fe)di(E);l.clear("baked"),l.clear("live"),u.clear();const d=[];for(const E of fe)nn(E),sn(E),ui(y,E.halo,E),ke(x,E,Sn()),k(E,d);l.stamp("baked",new Float32Array(d),d.length/oo)}const we=[];let Se=null;function Ye(d){const E=[0];for(let D=1;D<d.length;D++)E.push(E[D-1]+Math.hypot(d[D].x-d[D-1].x,d[D].y-d[D-1].y));return E}function He(d,E,{hold:D=!1,plan:R=null,at:P=0,stretch:N=null}={}){!d||d.length<2||(we.push({pts:d,cum:Ye(d),seed:E,hold:D,plan:R,at:P,stretch:N}),P>0&&!Se&&we.length===1&&rt())}function ot(d){if(!Se||!d?.length)return!1;const E=Se;let D=E.pts.length?E.pts[E.pts.length-1]:null;for(const R of d){const P=D?Math.hypot(R.x-D.x,R.y-D.y):0;E.pts.push(R),E.cum.push((E.cum.length?E.cum[E.cum.length-1]:0)+P),D=R}return!0}function rt(){const d=we.shift();if(!d)return!1;if(re=Bi(t,ve++,at(),d.seed,d.plan),re.stretch=d.stretch,Se={pts:d.pts,cum:d.cum,i:0,walked:0,hold:!!d.hold,plan:d.plan},d.at>0){const E=Se;for(E.walked=Math.min(d.at,E.cum[E.cum.length-1]);E.i<E.pts.length&&E.cum[E.i]<=E.walked;)In(re,t,E.pts[E.i].x,E.pts[E.i].y),E.i++}return!0}function At(){if(!re)return;const d=re;re=null,Se=null,Kn(d,t),di(d),l.clear("live"),d.spine&&(d.compPolys.length||d.decor.length)&&(fe.push(d),de(d))}function Et(){if(!Se&&!rt())return;const d=Se,E=d.cum[d.cum.length-1];for(d.walked=Math.min(d.walked+t.growPx,E);d.i<d.pts.length&&d.cum[d.i]<=d.walked;)In(re,t,d.pts[d.i].x,d.pts[d.i].y),d.i++;d.i>=d.pts.length&&d.walked>=E&&!d.hold&&At()}function st(d,E,D=void 0){if(!Se||!re)return;const R=Se;D!==void 0&&(R.plan=D),d=Math.max(0,Math.min(d,R.pts.length)),R.pts.length=d,R.cum.length=d;let P=d?R.pts[d-1]:null;for(const ue of E||[]){const ge=P?Math.hypot(ue.x-P.x,ue.y-P.y):0;R.pts.push(ue),R.cum.push((R.cum.length?R.cum[R.cum.length-1]:0)+ge),P=ue}const N=R.pts.length,F=Math.min(R.i,N),K=re,{id:ie,birth:ae,seed:le}=K;re=Bi(t,ie,ae,le,R.plan),re.stretch=K.stretch,re.outline=K.outline,re.halo=K.halo,re._outT=K._outT,re._haloT=K._haloT;for(let ue=0;ue<F;ue++)In(re,t,R.pts[ue].x,R.pts[ue].y);Kn(re,t),R.i=F,R.walked=N?Math.min(R.walked,R.cum[N-1]):0}function Oe(){if(!Se)return;const d=Se;for(d.hold=!1;d.i<d.pts.length;)In(re,t,d.pts[d.i].x,d.pts[d.i].y),d.i++;At()}function It(){Se&&(Se.hold=!1);for(const d of we)d.hold=!1}async function ut(){for(Oe();rt();)Oe();W()}function Qt(d,E,{step:D=1/0,plan:R=null,stretch:P=null}={}){const N=Bi(t,ve++,at(),E,R);N.stretch=P;for(let F=0;F<d.length;F++)In(N,t,d[F].x,d[F].y),(F+1)%D===0&&Kn(N,t);return Kn(N,t),N.spine&&(N.compPolys.length||N.decor.length)&&(fe.push(N),de(N)),N}const ln=[],Lt=(d,E,D,R)=>{d.addEventListener(E,D,R),ln.push([d,E,D,R])},Pn=d=>{Oe(),ht=!0;const E=ve++;re=Bi(t,E,at(),kt(t.seed,"mouse",E)),In(re,t,d.clientX,d.clientY);try{s.setPointerCapture?.(d.pointerId)}catch{}d.preventDefault()},vt=d=>{!ht||!re||In(re,t,d.clientX,d.clientY)};function Xt(){if(!ht||!re)return;ht=!1;const d=re;re=null,Kn(d,t),di(d),l.clear("live"),d.spine&&(d.compPolys.length||d.decor.length)&&(fe.push(d),de(d))}e.mouse&&(Lt(s,"pointerdown",Pn),Lt(window,"pointermove",vt),Lt(window,"pointerup",Xt),Lt(window,"pointercancel",Xt));const $t=d=>{const E=d.key.toLowerCase();E==="1"?t.shade=0:E==="2"?t.shade=1:E==="3"?t.shade=2:E==="4"?t.shade=3:E==="z"?(fe.pop(),Re()):E==="c"?(me(),fe.length=0,Re(),p.reset()):E==="g"?(t.grow.on=!t.grow.on,t.grow.on||u.clear()):E==="p"?(t.part.on=!t.part.on,t.part.on&&p.reset()):E==="s"&&Vt()};e.keys&&Lt(window,"keydown",$t);function Ht(){const d=document.createElement("canvas");d.width=a.width,d.height=a.height;const E=d.getContext("2d");return E.drawImage(r,0,0),E.drawImage(a,0,0),E.drawImage(s,0,0),d}function Vt(){Ht().toBlob(d=>{const E=document.createElement("a");E.href=URL.createObjectURL(d),E.download=`trail_${Date.now()}.png`,E.click(),URL.revokeObjectURL(E.href)})}const xn=[],un=(()=>{const[d,E,D]=t.light,R=Math.hypot(d,E,D)||1;return[d/R,E/R,D/R]})();let Aa=performance.now();function ba(d){requestAnimationFrame(ba);const E=Math.min((d-Aa)/1e3,1/20);Aa=d;const D=(d-wt)/1e3;ht||Et(),re&&(Kn(re,t),xn.length=0,k(re,xn),l.clear("live"),l.stamp("live",new Float32Array(xn),xn.length/oo),Ao(re,d));const R=l.textures(),P=l.texel(),N={bakedTex:R.baked,liveTex:R.live,fieldTexel:P,th:t.goo.th,compCap:t.goo.compCap,time:D,dt:E};if(t.grow.on&&u.step({...N,nowMin:at(),decay:t.grow.decay,outward:t.grow.outward,curlAmp:t.grow.curlAmp,curlScale:t.grow.curlScale,curlSpeed:t.grow.curlSpeed,source:t.grow.source,bandLo:t.grow.bandLo,bandHi:t.grow.bandHi,ageDelay:t.grow.ageDelay}),l.composite({th:t.goo.th,compCap:t.goo.compCap,edge:t.goo.edge,paper:Ki(t.paper),ink:Ki(t.ink),shade:t.shade,light:un,normalZ:t.normalZ,amb:t.amb,diff:t.diff,spec:t.spec,specPow:t.specPow,fres:t.fres,bands:t.bands,growthTex:u.texture(),growInk:Ki(t.grow.ink),growGain:t.grow.on?t.grow.gain:0,growOpacity:t.grow.opacity,pixel:t.goo.pixel??0,pixelVar:t.goo.pixelVar,origin:[t.halo.ox??0,t.halo.oy??0],grain:t.goo.grain},a.width,a.height),t.part.on&&(p.step({...N,spawnTol:t.part.spawnTol,spawnRate:t.part.spawnRate,lifespan:t.part.lifespan,lifeVar:t.part.lifeVar,curlAmp:t.part.curlAmp,curlScale:t.part.curlScale,curlSpeed:t.part.curlSpeed,flow:t.part.flow,repel:t.part.repel}),p.draw({size:t.part.size,ink:Ki(t.part.ink),opacity:t.part.opacity},a.width,a.height,U)),tt++,he(D),t.orb.on||t.halo.on||t.base?.on||Ra){if(S.clearRect(0,0,m,M),t.base?.on){for(const F of fe)Ne(S,F);re&&Ne(S,re)}if(t.halo.on){let F=b;const K=T();if(re?.halo?.length||K){if(H.clearRect(0,0,m,M),H.drawImage(b,0,0,m,M),re&&ui(H,re.halo,re),K){for(const ae of fe)Le(H,ae,D);re&&Le(H,re,D)}F=w}S.globalAlpha=t.halo.opacity;const ie=t.halo.edge;if(ie?.on&&ie.width>0){L.clearRect(0,0,m,M),L.drawImage(F,0,0,m,M),L.globalCompositeOperation="source-in",L.fillStyle=ie.color,L.fillRect(0,0,m,M),L.globalCompositeOperation="source-over";const ae=ie.width;for(const[le,ue]of[[ae,0],[-ae,0],[0,ae],[0,-ae],[ae,ae],[ae,-ae],[-ae,ae],[-ae,-ae]])S.drawImage(I,le,ue,m,M)}S.drawImage(F,0,0,m,M),S.globalAlpha=1}for(const F of fe)ze(S,F,D);re&&ze(S,re,D),Ra=t.orb.on||t.halo.on||!!t.base?.on}if(O.clearRect(0,0,m,M),Sn()||Ie(O,re?[...fe,re]:fe),O.drawImage(v,0,0,m,M),re&&ke(O,re,Sn()),j(E),t.bead.on){for(const F of fe)qe(O,F,D);re&&qe(O,re,D)}if(t.bead.walker?.on){const F=new Map,K=ie=>{const ae=F.get(ie.seed)??0;return F.set(ie.seed,ae+1),ie.seed+"#"+ae};for(const ie of fe)Te(O,ie,D,K(ie));re&&(!Se||Se.i>=Se.pts.length-1)&&Te(O,re,D,K(re))}if(t.bead.main?.on){for(const F of fe)pt(O,F,D);re&&pt(O,re,D)}}let Ra=!0;Lt(window,"resize",G),G();let ya=requestAnimationFrame(ba);function ul(){cancelAnimationFrame(ya),ya=0;for(const[d,E,D,R]of ln)d.removeEventListener(E,D,R);ln.length=0,me(),fe.length=0,s.remove(),r.remove(),o&&a.remove(),e.bodyBg!==!1&&(document.body.style.background=c),e.global&&window.TRAIL===Ro&&delete window.TRAIL}const Ro={CFG:t,strokes:fe,dispose:ul,canvases:{gl:a,overlay:s,ink2d:v,underlay:r},captureCanvas:()=>Ht(),replay:Re,rebuild:G,clear:()=>(me(),fe.length=0,Re(),p.reset()),resetStamps:()=>(lt.clear(),Ge.clear(),dt.clear()),save:Vt,probe:(d,E)=>l.probe(d,E),pstats:()=>p.stats(),hashSeed:kt,addStroke:Qt,queueStroke:He,extendGrowing:ot,replaceTail:st,finishGrowing:Oe,releaseHold:It,flushQueue:ut,pending:()=>({queued:we.length,growing:Se?Se.i:null,points:Se?Se.pts.length:0,hold:Se?!!Se.hold:!1,walked:Se?Se.walked:0,total:Se?Se.cum[Se.cum.length-1]:0}),step:(d=1)=>{for(let E=0;E<d;E++)Et()}};return e.global&&(window.TRAIL=Ro),Ro}const wg="turtle",vs=2,Ss=110,Cg=100,Lg=1.8,Pg=.12,Ig=1.25,Ug=1e3/30,Yo={at:.93,off:22,f1:[250,900],radius:[7,22],hue:[44,60],sat:[78,100],light:[68,56],rays:[5,15],walkerSize:[3,7],spikeN:[12,20],spikeLen:[18,38],width:[2,7]},Dg={ㅏ:0,ㅑ:0,ㅐ:0,ㅒ:0,ㅓ:180,ㅕ:180,ㅔ:180,ㅖ:180,ㅗ:270,ㅛ:270,ㅘ:270,ㅙ:270,ㅚ:270,ㅜ:90,ㅠ:90,ㅝ:90,ㅞ:90,ㅟ:90},Ng=[0,90,180,270],Fg={hue:[-24,24],sat:[-6,6],light:[4,-5]},Og=typeof location<"u"&&new URLSearchParams(location.search).get("dandelion")==="invert",Bg="#4c9f4c";function xs(){if(!Og)return la;const e=la,t=e.halo.gradient;return{...e,ink:Bg,halo:{...e.halo,fill:"rgb(255, 255, 255)",gradient:{...t,on:!1},edge:{on:!0,color:t.stops.at(-1)[1],width:.3}},base:{...e.base,gradient:{...t,on:!0,whole:!1}}}}const Hg="#cfcfcc",la={ink:"#ffffff",shade:0,spacing:4,spineSmooth:-8,wanderAmp:[1,100],wanderLen:[120,240],weaveAmp:[6,14],weaveLen:[80,500],eventGap:[55,60],swirlSpan:[18,26],swirlRadius:[6,24],compBaseSmooth:28,compStep:2.5,compSmooth:2,headLag:5,decorGap:[5,70],decorSpread:12,decorRadius:[2,5],decorLineWidth:.75,decorStyle:null,decorFill:"rgb(255, 253, 222)",arrowSize:0,companionStyle:"rgb(255, 255, 255)",spineCasing:{on:!0,width:8,borderWidth:.3,fill:"rgb(255, 255, 255)",border:"rgb(0, 0, 0)"},growPx:14,goo:{reach:[3,10],reachLen:140,th:1.8,edge:.004,spine:!0,companion:!0,fieldScale:1.5,compCap:0,pixel:[1,3],pixelVar:{block:12,scale:.02},grain:{amount:8.9,freq:1.2,warp:.6,scale:.035,width:.55}},grow:{on:!1},part:{on:!1},outline:{anim:{on:!0,speed:850},live:{on:!0,interval:60},glow:{on:!0,color:"rgb(196, 140, 140)",width:14,edge:.9,steps:8},stipple:{on:!0,color:"rgb(76, 159, 76)",width:22,gap:10,edge:1,gamma:2.6,cell:2.6,size:[.3,1.2],stretch:[1,1.9],px:.5}},base:{on:!0,fill:"rgb(255, 255, 255)",pad:0,shape:"halo",offset:[7,7]},halo:{on:!0,cell:9,reach:null,th:null,fill:"rgb(211, 221, 209)",opacity:1,interval:60,gradient:{on:!0,whole:!1,perSyl:!0,angle:180,stops:[[0,"rgb(121, 211, 121)"],[1,"rgb(76, 159, 76)"]]}},spineFx:{target:"ink",roughen:{on:!0,size:6,gap:6,mode:"smooth"},puckerBloat:{on:!0,amount:12,gap:2}},bead:{on:!1,gap:[140,260],radius:[1.5,3.5],speed:30,fill:"rgb(0, 0, 0)",stroke:null,star:{arms:4,scale:1.8,width:2.5,turn:0},shape:"glyph",glyph:{kinds:["sparkle","teardrop","balloon"],scale:2.4,turn:0},cluster:{on:!0,size:[2,5],gap:[6,14]},walker:{on:!1,speed:35,size:9,morph:2.4,every:2,prob:.5,count:[2,5],gap:20,max:12},main:{on:!0,radius:32,speed:30,fill:"hsl(59, 100%, 81%)",stroke:null,glow:{on:!0,core:.15,falloff:6.4},fps:2,waitLive:!0,stipple:{on:!0,frames:4,fps:6,size:[.3,1],cell:1.2}}},orb:{on:!0,spike:{on:!0,spread:1.55,depth:.4,jitter:.7},gap:[90,200],prob:.7,radius:[10,22],spread:26,fill:"#fff07e",bulge:3,style:"fan",fan:{len:2,near:40,far:320,min:.06,cap:"butt",reach:8,heart:{on:!0,tint:"rgb(228, 102, 80)",amount:.5,extent:.3}},flow:{cell:8.6,dash:8.2,scale:.05,turns:1,follow:.85,falloff:220,drift:.6,style:"rgba(60, 45, 0, 0.7)",width:.75}}};class Gg{constructor(t={}){this._opts=t,this.soundByBead=!0,this._trail=null,this._canvas=null,this._ownCanvas=!1,this._JAMO=null,this._groups=[],this._holdingIdx=-1,this._sampleStep=Math.max(la.spacing+1,5),this._generator=wg,this.sylSize=Ss,this._step=Cg,this.knobFields={spacing:"_step"},this.wrapMargin=Ss*.6,this.lineHeightRatio=Lg,this._sylDrop=[],this._scrollAxis="y",this._scrollBase=0,this._scrollBaseRef=0,this._slide=0,this._slideRaf=0,this._scrollJump=!0,this._drawnScale=null,this._preview=null,this._settleTimer=0,this._settleArgs=null}async init(t){t?this._canvas=t:(this._canvas=document.createElement("canvas"),this._ownCanvas=!0,document.body.appendChild(this._canvas)),this._trail=yg({canvas:this._canvas,mouse:!1,keys:!1,global:!1,cfg:this._opts.transparentOutput?xs():{...xs(),paper:Hg},bodyBg:!this._opts.transparentOutput,paperBg:!this._opts.transparentOutput,dprCap:this._opts.dprCap,widthScale:this._opts.transparentOutput?Ig:1,onMainStep:(o,a)=>this._readStep(o,a)});const{gl:n,overlay:i}=this._trail?.canvases??{};n?.parentNode&&i&&i.parentNode!==n.parentNode&&n.parentNode.insertBefore(i,n.nextSibling)}_sizeMult(){return this.sylSize/(this._ctlBase?.sylSize??this.sylSize)}_spacingMult(){return this._step/(this._ctlBase?._step??this._step)}get wrapStep(){return this._step*this._sizeMult()}set wrapStep(t){this._step=t/this._sizeMult()}setScrollAxis(t){t!==this._scrollAxis&&(this._scrollAxis=t,this._resetScroll())}scrollTo(t){t=Math.max(0,t);const n=this._sizeMult(),i=(t/n-this._scrollBaseRef)*n;if(this._scrollBaseRef=t/n,this._scrollJump||i<0?this._slide=0:this._slide+=i,this._scrollJump=!1,this._scrollBase=t,this._applySlide(),this._slide&&!this._slideRaf){let o=performance.now();const a=r=>{this._slide*=Math.pow(1-Pg,Math.min(r-o,Ug)*24/1e3),o=r,Math.abs(this._slide)<.3&&(this._slide=0),this._applySlide(),this._slideRaf=this._slide?requestAnimationFrame(a):0};this._slideRaf=requestAnimationFrame(a)}}get scrollBase(){return this._scrollBase}sylDrop(t){const n=this._sylDrop[t];return Number.isFinite(n)?n*this._sizeMult():null}setRect(t){this._rect=t}_sizeOrigin(){const t=this._rect;return t?[t.x,t.y+t.h]:[0,window.innerHeight]}get shownScrollBase(){return this._scrollBase-this._slide}_applySlide(){const t=this._slide?`translate${this._scrollAxis==="x"?"X":"Y"}(${this._slide.toFixed(1)}px)`:"",n=this._sizeMult(),i=this._preview;for(const o of Object.values(this._trail?.canvases??{})){if(!o.parentNode)continue;if(n===1&&!i){o.style.transform=t,o.style.transformOrigin="";continue}o.style.transform="";const a=o.getBoundingClientRect(),r=(f,_,l,u)=>`translate(${f.toFixed(1)}px, ${_.toFixed(1)}px) scale(${l.toFixed(4)}, ${u.toFixed(4)}) translate(${(-f).toFixed(1)}px, ${(-_).toFixed(1)}px)`,[s,c]=this._sizeOrigin();o.style.transformOrigin="0 0",o.style.transform=[t,n!==1?r(s-a.left,c-a.top,n,n):"",i?r(i.ox,i.oy,i.sx,i.sy):""].filter(Boolean).join(" ")}}_endPreview(){clearTimeout(this._settleTimer),this._settleTimer=0,this._settleArgs=null,this._preview&&(this._preview=null,this._applySlide())}_resetScroll(){cancelAnimationFrame(this._slideRaf),this._slideRaf=0,this._scrollBase=this._slide=this._scrollBaseRef=0,this._scrollJump=!0,this._applySlide()}update(t,n,i){if(i&&(this._JAMO=i),!this._JAMO||!this._trail)return;if(!t?.length){this.clearAccum();return}const o=window.innerWidth,a=window.innerHeight,r=this._trail.CFG.halo;r&&(r.ox=this._scrollAxis==="x"?-this._scrollBaseRef:0,r.oy=this._scrollAxis==="y"?-this._scrollBaseRef:0);const s=this._sizeMult(),[c,f]=this._sizeOrigin();s!==this._shownSize&&(this._shownSize=s,this._applySlide());const _=[];for(let m=0;m<t.length;m++){const M=t[m],U=n?.[m]??[.5,.5],G=[(c+(U[0]*o-c)/s)/o,(f+(U[1]*a-f)/s)/a],X=_[_.length-1];X&&X.wordId===M.wordId&&Math.abs(X.anchor[1]-G[1])<1e-4?(X.syls.push(M),X.keys.push(`${M.cho}${M.jung}${M.jong??""}`)):_.push({wordId:M.wordId,i0:m,anchor:[G[0],G[1]],syls:[M],keys:[`${M.cho}${M.jung}${M.jong??""}`]})}const l=`${(this._step/this._spacingMult()).toFixed(4)}x${this._spacingMult().toFixed(4)}`,u=m=>`${m.wordId}@${m.anchor[0].toFixed(5)},${m.anchor[1].toFixed(5)}@${l}`,p=(m,M=m.syls,U=null)=>ef(this._JAMO,M,m.anchor[0]*o,m.anchor[1]*a,this._step/this._spacingMult(),this._sampleStep,U),v=m=>this._trail.hashSeed("syl",m.cho,m.jung,m.jong??""),x=(m,M=m.syls)=>{const U={},G=p(m,M,U);let X=0;for(let k=1;k<G.length;k++)X+=Math.hypot(G[k].x-G[k-1].x,G[k].y-G[k-1].y);if(m.i0!=null){let k=0,Q=0;const Z=m.anchor[1]*a;for(let ce=0;ce<U.starts.length;ce++)this._sylDrop[m.i0+ce]=-1/0;for(let ce=0;ce<G.length;ce++){for(ce&&(k+=Math.hypot(G[ce].x-G[ce-1].x,G[ce].y-G[ce-1].y));Q+1<U.starts.length&&k>=U.starts[Q+1].px0;)Q++;const be=G[ce].y-Z;be>this._sylDrop[m.i0+Q]&&(this._sylDrop[m.i0+Q]=be)}}const q=U.starts.map((k,Q)=>{const Z=(U.starts[Q+1]?.px0??X)-k.px0;return{px0:k.px0,seed:v(k.syl),syl:k.syl,orbs:this._sylOrbs(k.syl,Z),haloAngle:this._sylHaloAngle(k.syl),haloTone:this._sylHaloTone(k.syl),walkerSize:this._sylWalkerSize(k.syl)}});return{pts:G,plan:q}},g=m=>this._trail.hashSeed("word",...m.keys),h=m=>this._spacingMult()===1?null:{x0:m.anchor[0]*o,sx:this._spacingMult()},b=this._step/this._spacingMult(),y=this._spacingMult(),w=this._groups;w.length===_.length&&w.every((m,M)=>m.keys.join("")===_[M].keys.join("")),this._drawnScale,this._endPreview(),this._drawnScale={key:l,advance:b,stretch:y},this._sylDrop.length=t.length;const H=this._groups;let I=0;for(;I<H.length&&I<_.length&&H[I].sig===u(_[I])+"|"+_[I].keys.join("");)I++;if(I===H.length-1&&I===_.length-1&&this._holdingIdx===I){const m=H[I],M=_[I],U=Math.max(0,M.keys.length-vs),G=M.keys.slice(0,U);if(m.anchorKey===u(M)&&G.length<=m.keys.length&&m.keys.slice(0,G.length).join("\0")===G.join("\0")){const q=U>0?p(M,M.syls.slice(0,U)):[],{pts:k,plan:Q}=x(M);this._trail.replaceTail(q.length,k.slice(q.length),Q),m.keys=M.keys.slice(),m.stableKeys=G,m.sig=u(M)+"|"+M.keys.join(""),m.pointCount=k.length;return}}if(I===H.length&&I===_.length)return;const L=I<H.length;let O=null;if(L&&H.length){const m=this._trail.pending(),M=m.queued?0:m.growing!=null?m.total?m.walked/m.total:0:1,U=H[H.length-1],G=H.filter(X=>X.wordId===U.wordId).flatMap(X=>X.keys);O={wordId:U.wordId,keys:G,drawn:G.length-U.keys.length*(1-M)}}L&&(this._trail.clear(),this._groups=[]);const S=L?0:I;L||this._trail.releaseHold(),this._holdingIdx=-1;for(let m=S;m<_.length;m++){const M=_[m],{pts:U,plan:G}=x(M);if(U.length<2)continue;const X=m===_.length-1;if(L&&!X){const q=this._trail.CFG.outline.anim,k=q.on;q.on=!1,this._trail.addStroke(U,g(M),{plan:G,stretch:h(M)}),q.on=k}else{let q=0;if(L&&X&&O?.wordId===M.wordId&&O.drawn>0){const Q=_.filter(Ne=>Ne.wordId===M.wordId).flatMap(Ne=>Ne.keys),Z=Q.length-M.keys.length;let ce=0;for(;ce<Q.length&&ce<O.keys.length&&Q[ce]===O.keys[ce];)ce++;const be=Math.min(M.keys.length,Math.min(O.drawn,ce)-Z);if(be>0){const Ne=Math.ceil(be),Xe=Ne>=M.keys.length?U:p(M,M.syls.slice(0,Ne));let ft=0;for(let ee=1;ee<Xe.length;ee++)ft+=Math.hypot(Xe[ee].x-Xe[ee-1].x,Xe[ee].y-Xe[ee-1].y);q=ft*(be/Ne)}}this._trail.queueStroke(U,g(M),{hold:X,plan:G,at:q,stretch:h(M)})}X&&(this._holdingIdx=m),this._groups.push({wordId:M.wordId,sig:u(M)+"|"+M.keys.join(""),anchorKey:u(M),keys:M.keys.slice(),stableKeys:M.keys.slice(0,Math.max(0,M.keys.length-vs)),pointCount:U.length})}}finishGrowing(){this._trail?.finishGrowing()}async flushQueue(){this._trail&&(await this._trail.flushQueue(),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))))}captureFrame(){return this._trail?this._trail.captureCanvas().toDataURL("image/png"):null}clearAccum(){this._endPreview(),this._drawnScale=null,this._trail?.clear(),this._trail?.resetStamps(),this._groups=[],this._sylDrop=[],this._holdingIdx=-1,this._resetScroll()}dispose(){this._endPreview(),this._resetScroll();for(const t of Object.values(this._trail?.canvases??{}))t.style.transform="",t.style.transformOrigin="";this._trail?.dispose(),this._trail=null,this._ownCanvas&&this._canvas?.parentNode&&this._canvas.parentNode.removeChild(this._canvas),this._canvas=null}setGenerator(t){this._generator=t==="anchor"?"anchor":"turtle",this._trail?.clear(),this._groups=[],this._holdingIdx=-1}_readStep(t,n){if(!this.onBeadStep)return;const i=t.plan??[],o=p=>{let v=0;for(;v+1<i.length&&i[v+1].px0<=p;)v++;return i[v]?.syl??null},a=o(n.pos);if(!a)return;const r=this._trail.CFG.orb.fan;let s=null,c=1/0;const f=[],_=Math.min(n.pos,n.prevPos),l=Math.max(n.pos,n.prevPos);for(const p of t.orbs??[]){const v=Math.hypot(p.x-n.x,p.y-n.y);v<c&&(c=v,s=p),p.px>_&&p.px<=l&&f.push({rays:p.rays,spikes:p.spikes})}const u=s?Math.min(1,Math.max(0,(r.far-c)/(r.far-r.near))):0;this.onBeadStep({syl:a,prevSyl:o(n.prevPos),turn:Math.atan2(Math.sin(n.ang-n.prevAng),Math.cos(n.ang-n.prevAng)),fan:s?{open:u,rays:s.rays,dist:c}:null,crossed:f,turned:n.turned,dir:n.dir,live:!!n.live,x:n.x/n.width,rank:n.rank,walking:n.walking})}_sylOrbs(t,n){const i=this._JAMO,o=da(i,t.jong);if(!o)return[];const[a,r,s]=i[t.cho]?.cho?.pos??[.5,.5,.33],c=i[t.jung]?.pos?.[0]??500,f=Yo,_=Math.min(1,Math.max(0,(c-f.f1[0])/(f.f1[1]-f.f1[0]))),l=f.hue[0]+(f.hue[1]-f.hue[0])*a,u=f.sat[0]+(f.sat[1]-f.sat[0])*r,p=f.light[0]+(f.light[1]-f.light[0])*s,v=f.radius[0]+(f.radius[1]-f.radius[0])*_;return[{at:n*f.at,r:v,fill:`hsl(${l.toFixed(1)}, ${u.toFixed(1)}%, ${p.toFixed(1)}%)`,off:v+f.off,auto:!0,rays:Math.round(f.rays[0]+(f.rays[1]-f.rays[0])*r),width:f.width[0]+(f.width[1]-f.width[0])*s,spikes:this._jongSpikes(o)}]}_jongSpikes(t){const[n,,i]=t.pos;if(!(i>0))return null;const o=Yo;return{n:o.spikeN[0]+(o.spikeN[1]-o.spikeN[0])*n,len:o.spikeLen[0]+(o.spikeLen[1]-o.spikeLen[0])*i}}_sylWalkerSize(t){const n=this._JAMO[t.cho]?.cho?.pos?.[2]??.33,[i,o]=Yo.walkerSize;return i+(o-i)*n}_sylHaloTone(t){const[n,i,o]=this._JAMO[t.cho]?.cho?.pos??[.5,.5,.33],a=Fg,r=([s,c],f)=>+(s+(c-s)*f).toFixed(1);return{h:r(a.hue,n),s:r(a.sat,i),l:r(a.light,o)}}_sylHaloAngle(t){const n=Dg[t.jung];if(n!=null)return n;const i=this._JAMO[t.cho]?.cho?.pos?.[0]??0;return Ng[Math.round(i*4)%4]}cfg(){return this._trail?.CFG}engine(){return this._trail}}const kg=!0,Vg=`
vec3 orbitalPoint(float r, float freq, float angle, float theta, float phi, float e) {
    vec3 axis = vec3(sin(phi)*cos(theta), sin(phi)*sin(theta), cos(phi));
    vec3 up   = abs(axis.z) < 0.99 ? vec3(0,0,1) : vec3(1,0,0);
    vec3 u    = normalize(cross(axis, up));
    vec3 v    = cross(axis, u) * 1.2;  // #임의 조정
    float a   = freq * (1.0/3200.0) * angle;
    return r * cos(a)*u + r*(1.0-e) * sin(a)*v;
}

vec3 syllablePath(vec3 start, vec3 center, vec3 cho, float f1, float f2, float f3,
                float amp, float t, float yang, float diph) {
    float angle = t * TWO_PI * 5.0; // 에피사이클 회전 3.0 ~12. default 5
    float r1 = amp*(1.0/1.75), r2=r1*0.5, r3=r1*0.25;

    vec3 ep1 = orbitalPoint(r1, f1, angle, cho.x * TWO_PI,           cho.y * PI, 0.03); //0.3
    vec3 ep2 = orbitalPoint(r2, f2, angle, cho.y * TWO_PI + yang*PI, cho.z * PI, 0.25); //0.25
    vec3 ep3 = orbitalPoint(r3, f3, angle, cho.z * TWO_PI + diph*PI, yang  * PI, 0.65); //0.65

    vec3 ep4 = orbitalPoint(r3*0.4, f1*1.7, angle*1.3, cho.x*PI, cho.z*TWO_PI, 0.99);

    return center + ep1 + ep2 + ep3 - ep4*1.3; //임의 조정
}
`;function $i(e,t,n,i,o,a){const r=new Ve(Math.sin(o)*Math.cos(i),Math.sin(o)*Math.sin(i),Math.cos(o)),s=Math.abs(r.z)<.99?new Ve(0,0,1):new Ve(1,0,0),c=new Ve().crossVectors(r,s).normalize(),f=new Ve().crossVectors(r,c).multiplyScalar(1.2),_=t*(1/3200)*n;return c.multiplyScalar(e*Math.cos(_)).addScaledVector(f,e*(1-a)*Math.sin(_))}function zg(e,t,n,i,o,a,r,s,c){const l=r*6.28318*5,u=a*(1/1.75),p=u*.5,v=u*.25,x=$i(u,n,l,t.x*6.28318,t.y*3.14159,.03),g=$i(p,i,l,t.y*6.28318+s*3.14159,t.z*3.14159,.25),h=$i(v,o,l,t.z*6.28318+c*3.14159,s*3.14159,.65),b=$i(v*.4,n*1.7,l*1.3,t.x*3.14159,t.z*6.28318,.99);return e.clone().add(x).add(g).add(h).addScaledVector(b,-1.3)}const Wg=.08,ei=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}
`,cl=`
#define MAX_STEPS 20
#define MAX_DIST  20.0
#define EPS       5e-3
#define PI        3.14159
#define TWO_PI    6.28318
#define MAX_SYL   1

uniform vec2  u_resolution;
uniform float u_time;

uniform vec3  u_ro;
uniform mat3  u_camMat;
uniform float u_fov;

uniform vec3  u_start;
uniform vec3  u_center;
uniform vec3  u_cho;
uniform vec3  u_end;
uniform vec3  u_jung;
uniform vec3  u_hubCenters[2]; // mother tree 허브 center들 (연결 실 타겟, 최대 2개)
uniform float u_connCount;     // 활성 연결 개수 (0~2)
uniform float u_amp;
// 글자 전체 균일 스케일(음절 중심 기준). 모양은 늘 기준 크기(1단계)로 계산하고 여기서만
// 줄인다 → 작아져도 굵기·혹·노이즈 결이 같은 비율로 줄어 "같은 글자가 작아진 것"으로 보인다.
// map(p) = s · map_ref(center + (p-center)/s) — SDF의 정확한 균일 스케일.
uniform float u_glyphScale;
uniform float u_yangseong;
uniform float u_diphthong;
uniform float u_growT;
uniform float u_d3Displace;   // d3(고주파 노이즈) 처리 방식: 0=bump map만(가벼움), 1=거리장 displacement(디테일↑)

// 재질 ID: 0=경로(body), 1=혹(lump) — map()에서 기록, growFrag 컬러링에서 사용
float g_matID;

float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
    vec3 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * (h*1.0)) - r; //약간 끊김 0.95
}

// HSL → RGB
vec3 hsl2rgb(vec3 c) {
    vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0,4,2),6.0)-3.0)-1.0, 0.0, 1.0);
    return c.z + c.y*(rgb-0.5)*(1.0-abs(2.0*c.z-1.0));
}

// 초성 좌표 → HSL 기반 컬러
// x(조음위치): hue 0=빨강(양순) → 0.7=파랑(후두)
// z(긴장도):   채도  울림=0.15 → 거센=0.9
// y(조음방법): 명도 미세조정
vec3 choToColor(vec3 cho) {
    float h = cho.x * 0.70;
    float s = 0.15 + cho.z * 0.75;
    float l = 0.45 + (cho.y - 0.5) * 0.12;
    return hsl2rgb(vec3(h, s, l));
}

float sdSphere(vec3 p, float r) { return length(p) - r; }

float opSmoothUnion(float d1, float d2, float k) {
    float h = max(k - abs(d1 - d2), 0.0);
    return min(d1, d2) - h * h * 0.25 / k;
}

vec3 opTwistPoint(vec3 p) {
    const float k = 0.5;
    float c = cos(k * p.y);
    float s = sin(k * p.y);
    mat2 m = mat2(c, -s, s, c);
    return vec3(m * p.xz, p.y);
}

float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * (3.0 - 2.0 * f); // smoothstep

    return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), u.x),
                   mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), u.x), u.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), u.x),
                   mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), u.x), u.y), u.z);
}

float displacement(vec3 p) {
    //return 0.1 * noise(p * 5.0);
    return sin(p.y * 10.0) * 0.1;
}

${Vg}

// ── 경로 사전계산 텍스처 (2026-09-26) ──────────────────────────────────────────
// 경로 점/테이퍼 노이즈/혹 위치는 음절 uniform만의 함수라 픽셀·스텝마다 다시 계산할
// 이유가 없다. 음절이 바뀔 때 pathFrag가 151×5 float 텍스처에 한 번 구워 두고 map()은
// 읽기만 한다(같은 GPU·같은 GLSL 식). u_usePathTex=0 이면 예전처럼 직접 계산.
//   row0: i=0..150 → (syllablePath(i/150), taperNoise(i/150))
//   row1: j=0..53  → (lumpPos, lumpR)      row2: j → (lt, 0, 0, 0)
uniform sampler2D u_pathTex;
uniform float     u_usePathTex;
//   row3: c=0..29  → 구간 묶음 c(구간 5개 = 경로 점 6개)를 감싸는 구 (중심, 반경)   row4: (경로 점 |P| 최댓값)
#define PATH_TEX_W 151.0
#define PATH_TEX_H 5.0
vec4 pathTexel(float i, float row) {
  return texture2D(u_pathTex, vec2((i + 0.5) / PATH_TEX_W, (row + 0.5) / PATH_TEX_H));
}

// ── 먼 구간 묶음 건너뛰기 (2026-11-10, 최적화) ─────────────────────────────────
// **CHUNK_CULL 0 이면 끔**(구간 150개를 전부 계산 — 예전 그대로). 결과는 켜나 끄나 같아야 한다:
// 구간 하나가 d에 하는 일은 opSmoothUnion(d, displaced, k)와 min(d, thinD)뿐이고, smooth union은 상대가
// 폭(k)보다 멀면 d를 그대로 돌려준다. 그래서 묶음을 감싸는 구까지의 거리로 "이 묶음의 어떤 구간도
// d를 못 바꾼다"가 증명되면 묶음째 건너뛴다. 다 자란 음절(growT = 1 — 재굽기·확정 음절)에만 건다.
// 마지막 묶음은 끝점을 u_center + u_end로 당기는 구간이 있어 늘 계산한다.
// ⚠ map()의 구간 식(rad·taper 범위, thinD의 45·0.8·0.008, k)을 바꾸면 아래 건너뛰는 조건도 같이 고칠 것 —
//   헷갈리면 CHUNK_CULL 0. 조건이 틀리면 글자 일부가 얇아지거나 빠져 보인다
#define CHUNK_CULL 1
#define CHUNK_N    5      // 묶음 하나의 구간 수 (150 / 5 = 30묶음 — pathFrag row3와 맞출 것)
#define CULL_EPS   1e-4

float taperNoiseAt(float t0) {
  return 0.8 + 0.6 * noise(vec3(t0 * 18.0, u_cho.x * 7.0, u_cho.z * 3.0));
}

// 혹 j 하나 — map()에 있던 식 그대로 옮김(growT 조건만 호출부에 남김)
void lumpAt(int j, out float lt, out vec3 lumpPos, out float lumpR) {
  float f1 = u_jung.x, f2 = u_jung.y, f3 = u_jung.z;
  float amp = u_amp, yang = u_yangseong, diph = u_diphthong;
  float k = 0.08, rad = 0.007;
  float seed = u_cho.x * 13.7 + u_cho.z * 5.3 + f1 * 0.01;
  float numLumps = 20.0 + u_cho.z * 34.0;
  float fj = float(j) * 91.7;

    // 문제2: 무작위 lt 대신 j마다 구간을 나눠 고르게 분산 (stratified) + 약간의 지터
    float jitter = hash(vec3(fj + seed * 3.1, seed, fj * 0.37));
    lt = (float(j) + 0.15 + jitter * 0.05) / numLumps;

    float dt = 0.01;
    vec3 pathPos = syllablePath(u_start, u_center, u_cho, f1, f2, f3, amp, lt, yang, diph);

    // tangent 기반 프레임 대신, 월드 기준 랜덤 방향 + 위/아래 알터네이션
    // side: 위(+y) / 아래(-y) 절반씩 분배
    float side = hash(vec3(fj * 1.7 + seed, fj, seed * 0.9)) > 0.5 ? 1.0 : -1.0;
    vec3 perpDir = normalize(vec3(
      hash(vec3(fj * 2.3 + seed, 1.0, fj)) * 2.0 - 1.0,
      side * (0.6 + 0.4 * hash(vec3(fj * 4.1 + seed, 2.0, fj))), // 위/아래 쪽으로 치우침
      hash(vec3(fj * 5.1 + seed, 3.0, fj)) * 2.0 - 1.0
    ));

// lump 크기
    // 문제1: 본체 표면 반경 추정에 smooth-union bulge(k) 보정 추가
    // taper에 노이즈도 반영해 실제 map()의 d1 반경과 더 가깝게
    float taperBaseAtLt  = 0.1 + 0.9 * sin(lt * PI);
    float taperNoiseAtLt = 0.85 + 0.05 * noise(vec3(lt * 18.0, u_cho.x * 7.0, u_cho.z * 3.0));
    float bodyR = rad * taperBaseAtLt * taperNoiseAtLt + k * 0.75; // k*0.5: 관절 bulge 보정

    lumpR  = rad * (1.0 + hash(vec3(fj * 13.7 + seed, seed, 1.0)) * 1.8) * 2.2; // 크기 0.8배
    // lump 중심을 본체 표면 근처에 배치 → 절반은 묻히고 절반은 튀어나오는 혹 형태
    lumpPos = pathPos + perpDir * bodyR;
}

float map(vec3 p) {
  p = u_center + (p - u_center) / u_glyphScale; // 기준 크기 공간으로 (끝에서 d에 s를 곱해 되돌림)
  float f1   = u_jung.x;
  float f2   = u_jung.y;
  float f3   = u_jung.z;
  float amp  = u_amp;
  float yang = u_yangseong;
  float diph = u_diphthong;
  float num  = 150.0;
  float k    = 0.08; //0.06
  float rad  = 0.007; // 0.02
  float d    = MAX_DIST;

  // ── 구간과 무관한 값은 루프 밖에서 한 번만 (2026-11-10, 최적화 — 식·더하는 순서는 그대로라 결과 동일) ──
  // map()은 픽셀당 최대 27번, 그 안에서 구간 150개를 돈다. 아래 값들은 p만의 함수인데 구간마다 다시 계산하고 있었다
  // (특히 d3 noise = 해시 8번). 되돌려 비교하려면 이 블록을 루프 안 원래 자리로 옮기면 된다
  float d2 = sin(p.y * 10.0) * 0.1 * 0.175-0.0155; //for 태양 material
  float d3 = u_d3Displace > 0.5 ? 0.008 * noise(p * 95.0) : 0.0; //진폭(돌출), 주파수(촘촘함)
  // 납작한 캡슐 트릭 (불안정) 지금 사용 안하는 중 - 적용 시 필기체 같은 비주얼 나옴.
  vec3 twistedP = opTwistPoint(p);
  twistedP *= 0.85;
  twistedP.y = twistedP.y + 4.0; //4
  twistedP.xz = twistedP.xz * 1.1;
  // 경로 텍스처: 구간 i의 끝점 = 구간 i+1의 시작점 → 읽은 걸 다음 구간으로 넘긴다(구간당 읽기 2번 → 1번)
  vec4 pathA = pathTexel(0.0, 0.0);

#if CHUNK_CULL
  bool  cull  = u_growT >= 1.0 && u_usePathTex > 0.5;
  // thinD 캡슐은 a·b를 좌표 원점 기준으로 쓴다 → 그 길이의 상한(경로 점 전체 + 당겨 붙는 끝점)
  float cullM = max(pathTexel(0.0, 4.0).x, length(u_center + u_end));
#endif
  for (int c = 0; c < int(num) / CHUNK_N; c++) {
    if (float(c * CHUNK_N) / num > u_growT) break;
#if CHUNK_CULL
    if (cull && c < int(num) / CHUNK_N - 1) {
      vec4  S  = pathTexel(float(c), 3.0);
      float dc = length(p - S.xyz) - S.w; // 이 묶음의 어느 구간까지든 거리는 이보다 크다
      // ① displaced = d1 + d2 + d3 ≥ (dc − rad·taper 최대 1.4) + d2 + d3 가 d + k 이상이면 smooth union이 d 그대로
      // ② thinD: sdCapsule((p − a)·45, a, b, 0.8) ≥ 45·dc − |a,b| − 0.8 가 d + 0.008 이상이면 d 그대로
      if (dc - rad * 1.4 + d2 + d3 >= d + k + CULL_EPS && 45.0 * dc - cullM - 0.8 >= d + 0.008 + CULL_EPS) continue;
    }
#endif
    pathA = pathTexel(float(c * CHUNK_N), 0.0); // 앞 묶음을 건너뛰었을 수 있으니 묶음 첫 점은 다시 읽는다
  for (int j = 0; j < CHUNK_N; j++) {
    int i = c * CHUNK_N + j;
    float t0  = float(i)     / num;
    float t1  = float(i + 1) / num;
    if (t0 > u_growT) break;
    float t1c = min(t1, u_growT);
    vec3 a, b;
    float taperNoise;
    if (u_usePathTex > 0.5) {
      a = pathA.xyz;
      taperNoise = pathA.w;
      // t1 <= growT 이면 t1c == t1 → 다음 점 그대로. 자라는 끝 구간 하나만 직접 계산
      // (그 구간이 마지막이다 — 다음 구간은 t0 > growT로 끊긴다)
      if (t1 <= u_growT) {
        pathA = pathTexel(float(i + 1), 0.0);
        b = pathA.xyz;
      } else {
        b = syllablePath(u_start, u_center, u_cho, f1, f2, f3, amp, t1c, yang, diph);
      }
    } else {
      a = syllablePath(u_start, u_center, u_cho, f1, f2, f3, amp, t0,  yang, diph);
      b = syllablePath(u_start, u_center, u_cho, f1, f2, f3, amp, t1c, yang, diph);
      taperNoise = taperNoiseAt(t0);
    }
    float pull = step(0.99, u_growT);
    b = mix(b, u_center + u_end, pull * step(u_growT - 0.001, t1));

    // (twistedP는 루프 밖으로 옮김)
    float twistedCapsule = sdCapsule(twistedP, a, b, rad);
    //d = opSmoothUnion(d, twistedCapsule, k);
    
    //thinD 얇은 점선 같은 똑같은 경로 옆에 하나 더 그리는 것 - 그냥 밀도용
    //p.x = p.x * 0.999;
    vec3 p1 = p;
    p1 = (p1 - a) * 45.0;
    float thinD = opSmoothUnion(d, sdCapsule(p1, a, b, 0.8), 0.008);
    
    // taper: 경로 중간(t=0.5)에서 가장 굵고 양 끝에서 얇아짐
    // + 노이즈로 불규칙한 굵기 변화 추가 (균사 매듭/잘록함 느낌, mycelium 전용)
    float taperBase  = 0.7 + 0.3 * sin(t0 * PI);  // 0.3~1.0 범위
    // taperNoise: 위에서 텍스처(또는 taperNoiseAt)로 — 식은 taperNoiseAt 참고
    float taper = taperBase * taperNoise;
    float d1 = sdCapsule(p, a, b, rad * taper);

    // d2 = sin(p.y * 10.0) * 0.1 * 0.175-0.0155 — 루프 밖으로 옮김
    // d3(고주파 노이즈): 기본은 실루엣/거리장에서 제외하고 bump map으로만 사용(가벼움).
    //   u_d3Displace > 0.5 이면 예전처럼 거리장에 직접 더해 실루엣까지 우글거리게 함(무거움, 디테일 look용).
    //   이땐 이중 적용 방지를 위해 growFrag의 applyBump를 끔.
    float displaced = d1 + d2;
    if (u_d3Displace > 0.5) displaced += d3; // d3 = 0.008 * noise(p * 95.0) — 루프 밖으로 옮김

    d = opSmoothUnion(d, displaced, k);
    //d = opSmoothUnion(d, sdCapsule(p, a, b, rad), k); //displacement 없는 기본 캡슐
    
    d = min(d, thinD); //얇은 부분 추가
    
  }
  }

  // ── lump (혹) — 경로 위 임의 위치에 작은 구를 붙여 포자/혹 같은 질감 추가 ──
  // 자모값을 시드로 사용해 음절마다 분포가 달라짐.
  // u_growT에 맞춰 점진적으로 등장(이미 그려진 경로 범위 내에서만).
  // -- connection thread (mother tree hub) --
  // trigger: tense consonant (cho.z>=0.65) / yeonum (prev jong + cur cho==ieung) / 종성 존재
  // grows together with pull, at growT>=0.99, thinner than body
  float seed = u_cho.x * 13.7 + u_cho.z * 5.3 + f1 * 0.01;
  float numLumps = 20.0 + u_cho.z * 34.0; // lump 개수
  float dLump = MAX_DIST;

  vec3 placed[54];
  int  placedCount = 0;

  for (int c = 0; c < 2; c++) {
    if (float(c) >= u_connCount) break;
    float connOn = step(0.99, u_growT);
    if (connOn > 0.5) {
        vec3 hub = u_center + (u_hubCenters[c] - u_center) / u_glyphScale; // 허브(실제 위치)도 기준 공간으로
        float cSeed = seed + float(c) * 7.0; // 두 연결선이 다르게 휘도록 시드 분리

        vec3 mid = mix(u_center, hub, 0.5);
        mid += vec3(hash(vec3(cSeed, 1.0, 2.0)) - 0.5, hash(vec3(cSeed, 3.0, 4.0)) - 0.5, 0.0) * 0.8; // 0.3 = 휘어짐 강도, 조절 포인트

        float dConn = min(
            sdCapsule(p, u_center, mid, rad * 1.8),
            sdCapsule(p, mid, hub, rad * 0.3)
        );

        // 타겟 쪽 작은 앵커 blop
        float dAnchor = sdSphere(p - hub, rad * 0.2);
        dConn = opSmoothUnion(dConn, dAnchor, k * 1.6); // 앵커 쪽 melt 강도

        d = opSmoothUnion(d, dConn, k * 1.4);
    }
  }

  for (int j = 0; j < 54; j++) {
    if (float(j) >= numLumps * u_growT) break;
    float lt, lumpR;
    vec3 lumpPos;
    if (u_usePathTex > 0.5) {
      vec4 L = pathTexel(float(j), 1.0);
      lumpPos = L.xyz;
      lumpR = L.w;
      lt = pathTexel(float(j), 2.0).x;
    } else {
      lumpAt(j, lt, lumpPos, lumpR);
    }
    if (lt > u_growT) continue; // 아직 도달 안 한 위치 — 스킵 (트레일 방지)

    placed[placedCount] = lumpPos;
    placedCount++;

    float dl = sdSphere(p - lumpPos, lumpR);
    dLump = min(dLump, dl);
  }

  // body(d)와 lump(dLump) 블렌딩 + 재질 ID(g_matID) 계산
  float lumpK = 0.012;
  float h = clamp(0.5 + 0.5 * (dLump - d) / lumpK, 0.0, 1.0);
  g_matID = 1.0 - h; // 0=경로(body), 1=혹(lump)
  d = mix(dLump, d, h) - lumpK * h * (1.0 - h);

  return d * u_glyphScale;
}


// ── 경계 판정 (2026-09-26) ─────────────────────────────────────────────────────
// 레이마칭은 전체 화면 픽셀마다 map()(캡슐 150개 + 혹 최대 54개)을 최대 20번 부른다.
// 음절은 화면의 일부만 차지하므로, 광선이 음절 경계에 아예 안 닿는 픽셀은 레이마칭 전에
// 버린다(TD 실측: growT=1 한 패스 482ms → TD fps 1~5). 닿는 픽셀은 예전과 똑같이 t=0부터
// 레이마칭하므로 룩은 그대로 — 버려지는 픽셀은 원래도 아무것도 안 맞던 픽셀이어야 한다.
//   경로 반경 ≤ 1.2·(r1+r2+r3) + ep4 ≈ 1.29·amp,  끝점 pull = u_center + u_end
//   BOUND_MARGIN: 혹(≤0.11) + d2 변형(0.033) + thinD 오프셋(|a|/45 ≈ 0.13) + smooth-union
//   부풀음 + noise — 전부 합쳐도 0.35 안쪽. 글자 끝이 잘려 보이면 이 값을 올릴 것
#define BOUND_MARGIN 0.45
// 연결 실: center→mid→hub, mid는 center-hub 중점에서 xy로 최대 ±0.4 → 선분에서 ≤0.57
#define CONN_MARGIN  0.75

bool hitSphere(vec3 ro, vec3 rd, vec3 c, float r) {
  vec3 oc = ro - c;
  float b = dot(oc, rd);
  float h = b * b - (dot(oc, oc) - r * r);
  return h >= 0.0 && (-b + sqrt(h)) > 0.0;
}

// 광선과 선분(pa-pb) 사이 최단거리 < r 인가 (캡슐 판정)
bool hitCapsule(vec3 ro, vec3 rd, vec3 pa, vec3 pb, float r) {
  vec3 ba = pb - pa, oa = ro - pa;
  float baba = dot(ba, ba), bard = dot(ba, rd), baoa = dot(ba, oa), rdoa = dot(rd, oa), oaoa = dot(oa, oa);
  float a = baba - bard * bard;
  float b = baba * rdoa - baoa * bard;
  float c = baba * oaoa - baoa * baoa - r * r * baba;
  float h = b * b - a * c;
  if (h >= 0.0 && a > 1e-6) {
    float t = (-b - sqrt(h)) / a;
    float y = baoa + t * bard;
    if (y > 0.0 && y < baba) return true;
  }
  return hitSphere(ro, rd, pa, r) || hitSphere(ro, rd, pb, r);
}

bool hitSyllableBounds(vec3 ro, vec3 rd) {
  float R = (max(1.3 * u_amp, length(u_end)) + BOUND_MARGIN) * u_glyphScale;
  if (hitSphere(ro, rd, u_center, R)) return true;
  if (u_growT >= 0.99) {
    for (int c = 0; c < 2; c++) {
      if (float(c) >= u_connCount) break;
      if (hitCapsule(ro, rd, u_center, u_hubCenters[c], CONN_MARGIN * u_glyphScale)) return true;
    }
  }
  return false;
}

float raymarch(vec3 ro, vec3 rd) {
  float t = 0.0;
  for (int i = 0; i < MAX_STEPS; i++) {
    float d = map(ro + rd * t);
    if (d < EPS * u_glyphScale) return t; // 명중 임계도 같이 스케일 — 안 하면 작을수록 뚱뚱해짐
    t += d;
    if (t > MAX_DIST) break;
  }
  return -1.0;
}

vec3 estimateNormal(vec3 p) {
  vec2 e = vec2(0.005 * u_glyphScale, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

// d3를 raymarch용 map()에서 빼고 여기서 bump map으로만 적용 (테스트)
// -- map()/raymarch 루프에서 noise(p*95.0)를 반복 호출하지 않아도 되므로 훨씬 가벼움.
float bumpMap(vec3 p) {
  return 0.05 * noise(p * 105.0); //진폭(돌출) 주파수(촘촘함 정도)
}

vec3 applyBump(vec3 p, vec3 n) {
  p = u_center + (p - u_center) / u_glyphScale; // bump 결도 기준 공간에서
  vec2 e = vec2(0.005, 0.0);
  vec3 grad = vec3(
    bumpMap(p + e.xyy) - bumpMap(p - e.xyy),
    bumpMap(p + e.yxy) - bumpMap(p - e.yxy),
    bumpMap(p + e.yyx) - bumpMap(p - e.yyx)
  );
  return normalize(n + grad * 12.0);
}

float rand(vec3 p){
  float sd  = dot(p, vec3(13.4545, 17.1717, 31.3131));
  float sd2 = dot(p, vec3(23.4545, 27.1717, 11.3131));
  return fract(sin(sd + sd2) * 45678.54321);
}
`,Xg=`
#ifdef GL_ES
precision highp float;
#endif

${cl}

void main() {
    float i   = floor(gl_FragCoord.x);
    float row = floor(gl_FragCoord.y);
    if (row < 0.5) {
        float t0 = i / 150.0;
        vec3 P = syllablePath(u_start, u_center, u_cho, u_jung.x, u_jung.y, u_jung.z, u_amp, t0, u_yangseong, u_diphthong);
        gl_FragColor = vec4(P, taperNoiseAt(t0));
    } else if (row < 2.5) {
        float lt, lumpR;
        vec3 lumpPos;
        lumpAt(int(i), lt, lumpPos, lumpR);
        gl_FragColor = row < 1.5 ? vec4(lumpPos, lumpR) : vec4(lt, 0.0, 0.0, 0.0);
    } else if (row < 3.5) {
        // row3 — 구간 묶음 i(구간 CHUNK_N개 = 경로 점 CHUNK_N+1개)를 감싸는 구. map()의 CHUNK_CULL이 읽는다
        vec3 lo = vec3(1e9), hi = vec3(-1e9);
        vec3 P[CHUNK_N + 1];
        for (int n = 0; n <= CHUNK_N; n++) {
            float t0 = min((i * float(CHUNK_N) + float(n)) / 150.0, 1.0);
            P[n] = syllablePath(u_start, u_center, u_cho, u_jung.x, u_jung.y, u_jung.z, u_amp, t0, u_yangseong, u_diphthong);
            lo = min(lo, P[n]);
            hi = max(hi, P[n]);
        }
        vec3 C = (lo + hi) * 0.5;
        float R = 0.0;
        for (int n = 0; n <= CHUNK_N; n++) R = max(R, length(P[n] - C));
        gl_FragColor = vec4(C, R + 0.002); // 여유 — row0에 구운 점과의 float 오차
    } else {
        // row4 — 경로 점 전체의 |P| 최댓값(thinD 조건용)
        float M = 0.0;
        for (int n = 0; n <= 150; n++) {
            M = max(M, length(syllablePath(u_start, u_center, u_cho, u_jung.x, u_jung.y, u_jung.z, u_amp, float(n) / 150.0, u_yangseong, u_diphthong)));
        }
        gl_FragColor = vec4(M + 0.002);
    }
}
`,qg=`
#ifdef GL_ES
precision highp float;
#endif

${cl}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    uv = uv * 2.0 - 1.0;
    uv.x *= u_resolution.x / u_resolution.y;

    vec3 rd = normalize(
        u_camMat[0] * uv.x +
        u_camMat[1] * uv.y -
        u_camMat[2] * u_fov
    );

    float t = hitSyllableBounds(u_ro, rd) ? raymarch(u_ro, rd) : -1.0;

    if (t < 0.0) {
        gl_FragColor = vec4(0.0);
        return;
    }

    vec3 pos = u_ro + rd * t;

    vec3 nor = estimateNormal(pos);
    // d3 처리 방식 분기: displacement 모드(u_d3Displace>0.5)면 map()이 이미 디테일을 갖고 있으므로 bump 생략
    if (u_d3Displace < 0.5) nor = applyBump(pos, nor);
    // 표면 지점에서의 재질 ID(g_matID) 확정 (estimateNormal의 마지막 호출값은 오프셋 지점이므로 재계산)
    float _surfD = map(pos);

    vec3 V      = normalize(-rd);
    vec3 choCol = u_cho;//choToColor(u_cho);
    vec3 col    = vec3(0.0);

    //vec3 L = vec3(1., 1., 0.8);

    vec3 L = vec3(1.0, -1.0, -0.2);
    float shk_a = rand(vec3(uv, .0)) * 1.2 * PI;
    float shk_r = rand(vec3(uv, 1.)) * 1.;
    vec2 shk = vec2(cos(shk_a), sin(shk_a)) * shk_r;
    L.xz += shk;

    float diff      = max(dot(nor, L), 0.0);
    float toonSteps = 4.0;
    float diffQ     = floor(diff * toonSteps) / toonSteps;
    float band      = floor(diffQ * (toonSteps - 1.0) + 1e-3);
    vec3 baseCol = vec3(0.999) * (0.85 + 0.15 * diff);
    vec3 monoCol = mix(vec3(0.48), baseCol, (toonSteps - 1.0) - band) * 1.2 + 0.3;
    baseCol = mix(choCol, baseCol, (toonSteps - 1.0) - band) * 1.2;

    // 경로(body) / 혹(lump) 색 분리 — 옵션 A: 현재는 동일색,
    // 추후 lumpCol만 따로 조정해 혹에 강조색 부여 가능
    vec3 bodyCol = monoCol;
    vec3 lumpCol = baseCol * 0.95;
    col = mix(bodyCol, lumpCol, g_matID);

    // 외곽 발광 — 검은 edge glow로 적용
    float rim = pow(1.0 - max(dot(nor, V), 0.0), 1.2);
    float flareStr = 1.4;//0.6 + choCol.z * 0.8;
    col = mix(col, vec3(0.0), rim * rim * flareStr * 1.2);

    gl_FragColor = vec4(col, 1.0);
}
`,Yg=`
#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D u_growTex;
uniform sampler2D u_bckbuffer;
uniform vec2      u_resolution;
uniform float     u_isFirst;

void main() {
    vec2 uv  = gl_FragCoord.xy / u_resolution;
    vec4 grow = texture2D(u_growTex,   uv);
    vec4 prev = texture2D(u_bckbuffer, uv);

    vec4 col = (grow.a > 0.5)
        ? grow
        : (u_isFirst > 0.5 ? vec4(0.0) : prev);

    gl_FragColor = col;
}
`,Kg=1600,fl=`
uniform sampler2D u_accumTex;
uniform sampler2D u_ghostTex;
uniform float     u_ghostT;
uniform vec2      u_resolution;

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}
float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}

vec4 ghostAt(vec2 uv) {
    float p = u_ghostT;
    if (p >= 1.0) return vec4(0.0);
    vec2 asp = vec2(u_resolution.x / u_resolution.y, 1.0);
    // 덩어리(저주파)마다 다른 방향으로 흘러가고 전체는 조금 떠오른다(uv.y 위 = +)
    vec2 dir = vec2(vnoise(uv * asp * 6.0 + 3.1), vnoise(uv * asp * 6.0 + 7.7)) - 0.5;
    vec2 suv = uv - (dir * 0.06 + vec2(0.0, 0.025)) * p * p; // #disperse 흩어지는 거리
    vec4 g = texture2D(u_ghostTex, suv);
    // 침식 — 고주파 알갱이 + 중간 덩어리. 문턱이 -0.1→1.05로 올라가며 전부 사라진다
    vec2 sq = suv * asp;
    float n = vnoise(sq * 160.0) * 0.55 + vnoise(sq * 22.0) * 0.45; // #disperse 알갱이 크기
    float th = mix(-0.1, 1.05, p);
    g.a *= smoothstep(th, th + 0.08, n);
    return g;
}

// accum over ghost (straight alpha)
vec4 compose(vec2 uv) {
    vec4 a = texture2D(u_accumTex, uv);
    vec4 g = ghostAt(uv);
    float outA = a.a + g.a * (1.0 - a.a);
    vec3 rgb = outA > 0.0 ? (a.rgb * a.a + g.rgb * g.a * (1.0 - a.a)) / outA : vec3(0.0);
    return vec4(rgb, outA);
}
`,$g=`
#ifdef GL_ES
precision highp float;
#endif
${fl}
void main() {
    gl_FragColor = compose(gl_FragCoord.xy / u_resolution);
}
`,jg=e=>`
#ifdef GL_ES
precision highp float;
#endif
${fl}
// 버퍼를 화면보다 먼저 민 양(디바이스 px) — 그만큼 되돌려 보여 주며 따라간다(scrollTo 뒤처짐 보정, 2026-11-10)
uniform vec2 u_view;
void main() {
    vec2 uv  = (gl_FragCoord.xy + u_view) / u_resolution;
    vec4 acc = uv.x >= 0.0 && uv.x < 1.0 && uv.y >= 0.0 && uv.y < 1.0 ? compose(uv) : vec4(0.0);

    ${e?"gl_FragColor = vec4(acc.rgb, acc.a);":"gl_FragColor = vec4(mix(vec3(0.7), acc.rgb, acc.a), 1.0);// #bg color"}
}
`,Zg=`
#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D u_src;
uniform vec2      u_resolution;
uniform vec2      u_shift;

void main() {
    vec2 uv = (gl_FragCoord.xy + u_shift) / u_resolution;
    bool inside = uv.x >= 0.0 && uv.x < 1.0 && uv.y >= 0.0 && uv.y < 1.0;
    gl_FragColor = inside ? texture2D(u_src, uv) : vec4(0.0);
}
`,Jg=!(typeof location<"u"&&new URLSearchParams(location.search).get("bake")==="old"),Qg=10,e0=.12;class t0{constructor(t={}){this.emitsSyllableStart=!0,this._transparent=!!t.transparentOutput,this._maxAspect=t.maxAspect??null,this._fastBake=t.fastBake??Jg,this._pendingUpdate=null,this._syncPx=new Uint8Array(4),this._renderer=null,this._clock=null,this._raf=null,this._lastTime=0,this._FRAME_INTERVAL=1e3/24,this._camPos=new Ve(.3,.5,7),this._camTarget=new Ve(0,0,0),this._growTarget=null,this._accumTarget=null,this._prevTarget=null,this._growScene=null,this._accumScene=null,this._dispScene=null,this._growUniforms=null,this._accumUniforms=null,this._dispUniforms=null,this._quadCam=null,this._queue=[],this._growing=!1,this._instantBake=!1,this._growStart=0,this._isFirstGlyph=!0,this._prevSylCount=0,this._forceComplete=!1,this._forceFinish=!1,this._hubs=new Map,this._curScale=1,this._sylHubIds=[],this._bakedCenters=[],this._bakedScale=1,this._rebaking=!1,this.lineHeightRatio=2.3,this.sylSize=100,this.wrapStep=165,this.wrapMargin=0,this.glyphExtent=1.5,this.opticalGap=.05,this.opticalLineGap=0,this.opticalTop=.9,this.refHeight=859,this.layoutScale={x:1.28,y:1},this.displayScale=1.2,this._scrollTarget=0,this._scrollPos=0,this._scrollBase=0,this._shownScrollBase=0,this._scrollJump=!0,this._scrollAxis="x",this._rect=null,this._ghostStart=null,this._d3Displace=kg}async init(t){const n=window.innerWidth,i=window.innerHeight,o=Eo(2);this._renderer=new L_({antialias:!0,canvas:t??void 0,alpha:this._transparent,premultipliedAlpha:!this._transparent}),this._renderer.setSize(n,i),this._transparent&&this._renderer.setClearColor(0,0),this._renderer.setPixelRatio(o),this._ownCanvas=!t,t||(this._renderer.domElement.style.cssText="position:fixed;top:0;left:0;width:100vw;height:100vh;",document.body.appendChild(this._renderer.domElement)),this._clock=new Gc,this._quadCam=new Vs(-1,1,1,-1,0,1);const a={minFilter:An,magFilter:An,format:rn,type:yn},r=n*o,s=i*o;this._growTarget=new on(r,s,a),this._accumTarget=new on(r,s,a),this._prevTarget=new on(r,s,a),this._pathTarget=new on(151,5,{minFilter:Bn,magFilter:Bn,format:rn,type:bn,depthBuffer:!1});const{ro:c,camMat:f,fov:_}=this._calcCamera();this._growUniforms={u_resolution:{value:new yt(r,s)},u_time:{value:0},u_ro:{value:c},u_camMat:{value:f},u_fov:{value:_},u_start:{value:new Ve},u_center:{value:new Ve},u_cho:{value:new Ve},u_end:{value:new Ve},u_jung:{value:new Ve},u_hubCenters:{value:[new Ve,new Ve]},u_connCount:{value:0},u_amp:{value:0},u_yangseong:{value:0},u_diphthong:{value:0},u_growT:{value:0},u_d3Displace:{value:this._d3Displace?1:0},u_glyphScale:{value:1},u_pathTex:{value:this._pathTarget.texture},u_usePathTex:{value:1}},this._growScene=this._makeQuadScene(ei,qg,this._growUniforms);const{u_pathTex:l,...u}=this._growUniforms;this._pathScene=this._makeQuadScene(ei,Xg,u),this._accumUniforms={u_growTex:{value:this._growTarget.texture},u_bckbuffer:{value:this._prevTarget.texture},u_resolution:{value:new yt(r,s)},u_isFirst:{value:1}},this._accumScene=this._makeQuadScene(ei,Yg,this._accumUniforms),this._ghostTarget=new on(r,s,a),this._ghostTarget2=new on(r,s,a),this._dispUniforms={u_accumTex:{value:this._accumTarget.texture},u_ghostTex:{value:this._ghostTarget.texture},u_ghostT:{value:1},u_resolution:{value:new yt(r,s)},u_view:{value:new yt}},this._dispScene=this._makeQuadScene(ei,jg(this._transparent),this._dispUniforms),this._ghostUniforms={u_accumTex:{value:null},u_ghostTex:{value:null},u_ghostT:{value:1},u_resolution:{value:new yt(r,s)}},this._ghostScene=this._makeQuadScene(ei,$g,this._ghostUniforms),this._shiftUniforms={u_src:{value:null},u_resolution:{value:new yt(r,s)},u_shift:{value:new yt}},this._shiftScene=this._makeQuadScene(ei,Zg,this._shiftUniforms),window.addEventListener("resize",this._onResize),this._raf=requestAnimationFrame(this._animate)}forceRebake(t,n){if(!t||n===0)return;const{starts:i,centers:o,chos:a,ends:r,jungs:s,amps:c,yangseong:f,diphthong:_}=t;this._curScale=t.scale??1,this._queue=[],this._growing=!1,this._isFirstGlyph=!0;for(let l=0;l<n;l++)this._queue.push(this._makeItem(i[l],o[l],a[l],r[l],s[l],c[l],f[l],_[l],!0));this._prevSylCount=n,this._dequeue()}update(t,n=0,i=null){if(!t)return;if(this._fastBake&&this._rebaking&&(this._growing||this._queue.length>0)){this._pendingUpdate=[t,n,i];return}const{starts:o,centers:a,chos:r,ends:s,jungs:c,amps:f,yangseong:_,diphthong:l,confirmed:u}=t,p=this._prevSylCount;if(this._curScale=t.scale??1,n>=p&&(this._bakedCenters.some((x,g)=>g<p&&x.distanceToSquared(a[g])>1e-8)||p>0&&Math.abs(this._curScale-this._bakedScale)>1e-6)&&this._rebake(t,p),this._bakedCenters=a.slice(0,n).map(x=>x.clone()),this._bakedScale=this._curScale,n<p){this._queue=[],this._growing=!1,this._isFirstGlyph=!0,this._hubs=new Map,this._sylHubIds=[];for(let x=0;x<n;x++)this._queue.push(this._makeItem(o[x],a[x],r[x],s[x],c[x],f[x],_[x],l[x],!0))}else{for(let x=p;x<n;x++){x>0&&this._maybeRegisterHub(x-1,t);let g=[];if(i&&i[x]){const w=r[x].z>=.65,H=i[x-1],I=i[x],L=x>0&&!!H?.jong&&I.cho==="ㅇ",O=!!I.jong,S=[w,L,O].filter(Boolean).length,m=S>=2?2:S>=1?1:0;if(m>0){const M=this._pickHubTargets(m,x);g=M.map(U=>U.center),this._sylHubIds[x]=M.map(U=>U.id)}}const h=u?u[x]:!1,b=this._makeItem(o[x],a[x],r[x],s[x],c[x],f[x],_[x],l[x],h,g,g.length);b.syl=i?.[x]??null,this._queue.push(b)}n>p&&p>0&&this._growing&&(this._growUniforms.u_end.value.copy(s[p-1]),this._forceComplete=!0)}this._prevSylCount=n,this._growing||this._dequeue()}_maybeRegisterHub(t,n){const i=n.chos[t];if(i.y>=.75)return;const o=n.amps[t],a=new Ve((i.x-.5)*2,(i.y-.5)*2,(i.z-.5)*2).multiplyScalar(o*.6*(n.scale??1)),r=n.centers[t].clone().add(a);this._hubs.set(t,{id:t,center:r,connections:0})}_rebake(t,n){const{starts:i,centers:o,chos:a,ends:r,jungs:s,amps:c,yangseong:f,diphthong:_}=t;for(const[l,u]of this._hubs){const p=a[l],v=new Ve((p.x-.5)*2,(p.y-.5)*2,(p.z-.5)*2).multiplyScalar(c[l]*.6*(t.scale??1));u.center=o[l].clone().add(v)}this._queue=[],this._growing=!1,this._forceComplete=!1,this._isFirstGlyph=!0,this._rebaking=n>0;for(let l=0;l<n;l++){const u=(this._sylHubIds[l]??[]).map(p=>this._hubs.get(p)?.center).filter(Boolean);this._queue.push(this._makeItem(i[l],o[l],a[l],r[l],s[l],c[l],f[l],_[l],!0,u,u.length))}}_pickHubTargets(t,n=0){const i=uo("myc-hub",n),o=[],a=new Set;for(let r=0;r<t;r++){const s=[...this._hubs.entries()].filter(([v])=>!a.has(v));if(s.length===0)break;const c=s.map(([,v])=>v.connections+1),f=c.reduce((v,x)=>v+x,0);let _=i()*f,l=s[s.length-1];for(let v=0;v<s.length;v++)if(_-=c[v],_<=0){l=s[v];break}const[u,p]=l;p.connections++,a.add(u),o.push(p)}return o}dispose(){cancelAnimationFrame(this._raf),window.removeEventListener("resize",this._onResize),this._growTarget?.dispose(),this._accumTarget?.dispose(),this._prevTarget?.dispose(),this._pathTarget?.dispose(),this._ghostTarget?.dispose(),this._ghostTarget2?.dispose(),this._renderer?.dispose();const t=this._renderer?.domElement;this._ownCanvas&&t?.parentNode&&t.parentNode.removeChild(t)}screenToWorld(t,n){const i=window.innerWidth,o=window.innerHeight,{ro:a,camMat:r,fov:s}=this._calcCamera(),c=new Ve((t*2-1)*(i/o),1-n*2,-s).applyMatrix3(r).normalize();return a.clone().addScaledVector(c,-a.z/c.z)}pathBox(t){const n=window.innerWidth,i=window.innerHeight,o=this._toScreen(t.center);let a=0,r=0,s=0,c=0;for(let _=0;_<=151;_++){const l=_<=150?zg(t.center,t.cho,t.jung.x,t.jung.y,t.jung.z,t.amp,_/150,t.yang,t.diph):t.center.clone().add(t.end),u=this._toScreen(l),p=(u.u-o.u)*n,v=(u.v-o.v)*i;a=Math.max(a,-p),r=Math.max(r,p),s=Math.max(s,-v),c=Math.max(c,v)}const f=(this._toScreen(t.center.clone().add(new Ve(Wg,0,0))).u-o.u)*n;return{l:a+f,r:r+f,t:s+f,b:c+f}}_toScreen(t){const n=window.innerWidth,i=window.innerHeight,{ro:o,camMat:a,fov:r}=this._calcCamera(),s=t.clone().sub(o).applyMatrix3(a.clone().transpose()),c=-s.z/r;return{u:(s.x/c/(n/i)+1)/2,v:(1-s.y/c)/2,t:c}}_shiftAtDepth(t,n,i=0){const{camMat:o}=this._calcCamera(),{t:a}=this._toScreen(t),r=window.innerWidth,s=window.innerHeight;return t.clone().add(new Ve(-2*n*(r/s)*a,2*i*a,0).applyMatrix3(o))}setScrollAxis(t){t!==this._scrollAxis&&(this._scrollAxis=t,this._scrollTarget=this._scrollPos=this._scrollBase=0,this._scrollJump=!0)}scrollTo(t){const n=Math.max(0,t)*this._renderer.getPixelRatio();if(this._scrollTarget=n,this._scrollJump||n<this._scrollPos){this._scrollJump=!1,this._scrollPos=n,this._scrollBase=Math.round(n);return}const i=window.innerWidth,o=window.innerHeight,a=this._scrollAxis==="y"?this._rect?o-(this._rect.y+this._rect.h):o*.1:this._rect?i-(this._rect.x+this._rect.w):i*.1,r=Math.max(1,a*.8*this._renderer.getPixelRatio()),s=Math.round(n-r)-this._scrollBase;s>0&&this._shiftAccum(s)}disperse(){const t=this._renderer,n=this._ghostUniforms;n.u_accumTex.value=this._accumTarget.texture,n.u_ghostTex.value=this._ghostTarget.texture,n.u_ghostT.value=this._dispUniforms.u_ghostT.value,t.setRenderTarget(this._ghostTarget2),t.render(this._ghostScene,this._quadCam),t.setRenderTarget(null),[this._ghostTarget,this._ghostTarget2]=[this._ghostTarget2,this._ghostTarget],this._dispUniforms.u_ghostTex.value=this._ghostTarget.texture,this._dispUniforms.u_ghostT.value=0,this._ghostStart=performance.now()}get scrollBase(){return this._scrollBase/(this._renderer?.getPixelRatio()??1)}get shownScrollBase(){return this._shownScrollBase/(this._renderer?.getPixelRatio()??1)}get rebaking(){return this._rebaking}setRect(t){this._rect=t}setD3Displace(t){this._d3Displace=!!t,this._growUniforms&&(this._growUniforms.u_d3Displace.value=this._d3Displace?1:0)}isIdle(){return!this._growing&&this._queue.length===0&&!this._pendingUpdate}finishGrowing(){(this._growing||this._queue.length>0)&&(this._forceFinish=!0)}flushQueue(){const t=n=>requestAnimationFrame(()=>requestAnimationFrame(n));return this.finishGrowing(),!this._growing&&this._queue.length===0?new Promise(t):new Promise(n=>{const i=()=>{!this._growing&&this._queue.length===0?t(n):requestAnimationFrame(i)};requestAnimationFrame(i)})}captureFrame(){const t=this._accumTarget.width,n=this._accumTarget.height,i=new Uint8Array(t*n*4);this._renderer.readRenderTargetPixels(this._accumTarget,0,0,t,n,i);const o=document.createElement("canvas");o.width=t,o.height=n;const a=o.getContext("2d"),r=a.createImageData(t,n);for(let s=0;s<n;s++){const c=(n-1-s)*t*4,f=s*t*4;r.data.set(i.subarray(c,c+t*4),f)}return a.putImageData(r,0,0),o.toDataURL("image/png")}clearAccum(){this._pendingUpdate=null,this._queue=[],this._growing=!1,this._forceFinish=!1,this._isFirstGlyph=!0,this._prevSylCount=0,this._hubs=new Map,this._sylHubIds=[],this._bakedCenters=[],this._scrollTarget=this._scrollPos=this._scrollBase=0,this._scrollJump=!0;const t=this._renderer.getClearColor(new Mt),n=this._renderer.getClearAlpha();this._renderer.setClearColor(0,0),this._renderer.setRenderTarget(this._accumTarget),this._renderer.clear(),this._renderer.setRenderTarget(this._prevTarget),this._renderer.clear(),this._renderer.setRenderTarget(null),this._renderer.setClearColor(t,n)}_makeItem(t,n,i,o,a,r,s,c,f,_=[],l=0,u=this._curScale){return{scale:u,start:t.clone(),center:n.clone(),cho:i.clone(),end:o.clone(),jung:a.clone(),amp:r,yang:s,diph:c,instant:f,hubCenters:_.map(p=>p.clone()),connCount:l}}_bakePath(){const t=this._renderer.getRenderTarget();this._renderer.setRenderTarget(this._pathTarget),this._renderer.render(this._pathScene,this._quadCam),this._renderer.setRenderTarget(t)}_dequeue(){if(this._queue.length===0)return;const t=this._queue.shift(),n=this._growUniforms;n.u_start.value.copy(t.start),n.u_center.value.copy(t.center),n.u_cho.value.copy(t.cho),n.u_end.value.copy(t.end),n.u_jung.value.copy(t.jung),n.u_amp.value=t.amp,n.u_yangseong.value=t.yang,n.u_diphthong.value=t.diph,n.u_hubCenters.value[0].copy(t.hubCenters[0]??new Ve),n.u_hubCenters.value[1].copy(t.hubCenters[1]??new Ve),n.u_connCount.value=t.connCount??0,n.u_glyphScale.value=t.scale??1,this._bakePath(),n.u_growT.value=0,this._growStart=this._clock.getElapsedTime(),this._growing=!0,this._instantBake=t.instant,!t.instant&&t.syl&&this.onSyllableStart?.(t.syl)}_stepScroll(){if(this._scrollPos===this._scrollTarget)return;this._scrollPos+=(this._scrollTarget-this._scrollPos)*e0,Math.abs(this._scrollTarget-this._scrollPos)<.5&&(this._scrollPos=this._scrollTarget);const t=Math.round(this._scrollPos)-this._scrollBase;t>0&&this._shiftAccum(t)}_shiftAccum(t){const n=this._renderer,i=this._accumTarget,o=Math.floor(i.width),a=Math.floor(i.height);this._shiftUniforms.u_src.value=i.texture,this._shiftUniforms.u_resolution.value.set(o,a);const r=this._scrollAxis==="y";this._shiftUniforms.u_shift.value.set(r?0:t,r?-t:0),n.setRenderTarget(this._prevTarget),n.render(this._shiftScene,this._quadCam),n.setRenderTarget(null),this._accumTarget=this._prevTarget,this._prevTarget=i,this._dispUniforms.u_accumTex.value=this._accumTarget.texture,this._accumUniforms.u_bckbuffer.value=this._prevTarget.texture,this._scrollBase+=t;const s=r?0:t/(window.innerWidth*n.getPixelRatio()),c=r?t/(window.innerHeight*n.getPixelRatio()):0,f=l=>{const u=this._toScreen(l);return this.screenToWorld(u.u-s,u.v-c)},_=(l,u,p)=>{const v=f(u).sub(u);l.add(v),u.add(v);for(const x of p)x.copy(this._shiftAtDepth(x,s,c))};this._bakedCenters=this._bakedCenters.map(f);for(const l of this._hubs.values())l.center=this._shiftAtDepth(l.center,s,c);for(const l of this._queue)_(l.start,l.center,l.hubCenters);if(this._pendingUpdate){const[l,u]=this._pendingUpdate;for(let p=0;p<u;p++)_(l.starts[p],l.centers[p],[])}if(this._growing){const l=this._growUniforms;_(l.u_start.value,l.u_center.value,l.u_hubCenters.value.slice(0,l.u_connCount.value)),this._bakePath()}}_swapAndAccum(t){const n=this._prevTarget;this._prevTarget=this._accumTarget,this._accumTarget=n,this._accumUniforms.u_bckbuffer.value=this._prevTarget.texture,this._accumUniforms.u_isFirst.value=t?1:0,this._dispUniforms.u_accumTex.value=this._accumTarget.texture,this._renderer.setRenderTarget(this._accumTarget),this._renderer.render(this._accumScene,this._quadCam)}_flushInstant(){if(!(this._growing&&this._instantBake))return;const t=performance.now();for(;this._growing&&this._instantBake&&(this._growUniforms.u_growT.value=1,this._renderer.setRenderTarget(this._growTarget),this._renderer.render(this._growScene,this._quadCam),this._swapAndAccum(this._isFirstGlyph),this._isFirstGlyph=!1,this._growing=!1,this._dequeue(),!!(this._growing&&this._instantBake));)if(this._renderer.readRenderTargetPixels(this._accumTarget,0,0,1,1,this._syncPx),performance.now()-t>Qg)return;!this._growing&&this._queue.length===0&&this._renderDisplay()}_animate=t=>{if(this._raf=requestAnimationFrame(this._animate),this._fastBake&&this._flushInstant(),t-this._lastTime<this._FRAME_INTERVAL-4)return;if(this._lastTime=t,this._growUniforms.u_time.value=this._clock.getElapsedTime(),this._stepScroll(),this._ghostStart!==null){const i=(performance.now()-this._ghostStart)/Kg;this._dispUniforms.u_ghostT.value=Math.min(1,i),i>=1&&(this._ghostStart=null)}if(this._fastBake&&this._growing&&this._instantBake)return;if(!this._growing){if(this._queue.length)return;this._renderDisplay();return}let n;if(this._instantBake){n=1,this._growUniforms.u_growT.value=1,this._renderer.setRenderTarget(this._growTarget),this._renderer.render(this._growScene,this._quadCam),this._swapAndAccum(this._isFirstGlyph),this._isFirstGlyph=!1,this._growing=!1,requestAnimationFrame(()=>{this._growing||this._dequeue()});return}else{const i=this._growUniforms.u_growT.value;n=this._forceComplete||this._forceFinish?1:i+(1-i)*.08,this._forceComplete=!1,this._growUniforms.u_growT.value=n>=.98?1:n}this._renderer.setRenderTarget(this._growTarget),this._renderer.render(this._growScene,this._quadCam),this._swapAndAccum(this._isFirstGlyph),this._isFirstGlyph=!1,this._renderDisplay(),n>=1&&(this._growing=!1,this._dequeue(),this._forceFinish&&this._queue.length===0&&!this._growing&&(this._forceFinish=!1))};_renderDisplay(){const t=Math.max(0,Math.round(this._scrollBase-this._scrollPos));if(this._dispUniforms.u_view.value.set(this._scrollAxis==="y"?0:-t,this._scrollAxis==="y"?t:0),this._renderer.setRenderTarget(null),this._renderer.render(this._dispScene,this._quadCam),this._shownScrollBase=this._scrollBase-t,this._rebaking=!1,this._pendingUpdate){const n=this._pendingUpdate;this._pendingUpdate=null,this.update(...n)}}get viewHeight(){const t=window.innerHeight;return this._maxAspect?Math.max(t,window.innerWidth/this._maxAspect):t}_calcCamera(){const t=this._camPos.clone(),i=this._camTarget.clone().clone().sub(t).normalize(),o=new Ve(0,1,0),a=new Ve().crossVectors(i,o).normalize(),r=new Ve().crossVectors(a,i).normalize(),s=new ct().set(a.x,a.y,a.z,r.x,r.y,r.z,-i.x,-i.y,-i.z),c=1/Math.tan(kc.degToRad(45)/2)*(this.viewHeight/window.innerHeight);return{ro:t,camMat:s,fov:c}}_makeQuadScene(t,n,i){const o=new Vc;return o.add(new gn(new ua(2,2),new wn({uniforms:i,vertexShader:t,fragmentShader:n}))),o}_onResize=()=>{const t=window.innerWidth,n=window.innerHeight,i=this._renderer.getPixelRatio(),o=t*i,a=n*i;this._renderer.setSize(t,n),this._growTarget.setSize(o,a),this._accumTarget.setSize(o,a),this._prevTarget.setSize(o,a),this._ghostTarget.setSize(o,a),this._ghostTarget2.setSize(o,a),this._dispUniforms.u_ghostT.value=1,this._ghostStart=null;const r=new yt(o,a);this._growUniforms.u_resolution.value.copy(r),this._accumUniforms.u_resolution.value.copy(r),this._dispUniforms.u_resolution.value.copy(r),this._ghostUniforms.u_resolution.value.copy(r);const{ro:s,camMat:c,fov:f}=this._calcCamera();this._growUniforms.u_ro.value.copy(s),this._growUniforms.u_camMat.value.copy(c),this._growUniforms.u_fov.value=f,this._pendingUpdate=null,this._queue=[],this._growing=!1,this._isFirstGlyph=!0,this._scrollJump=!0}}const n0={sora:wf,signal:rg,dandelion:Gg,mycelium:t0};class p0{constructor(t=null){this._canvas=t,this._current=null,this._name=null}async setReceiver(t,n={}){if(this._name===t)return;this._current&&(this._current.dispose(),this._current=null);const i=n0[t];if(!i)throw new Error(`Unknown receiver: ${t}`);if(this._canvas?.parentNode){try{this._canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}const o=document.createElement("canvas");o.id=this._canvas.id,o.className=this._canvas.className,o.style.cssText=this._canvas.style.cssText,this._canvas.parentNode.replaceChild(o,this._canvas),this._canvas=o}this._current=new i(n),this._name=t,this._current.onSyllableStart=o=>this.onSyllableStart?.(o,t),this._current.onBeadStep=o=>this.onBeadStep?.(o,t),await this._current.init(this._canvas)}update(...t){this._current?.update(...t)}get name(){return this._name}get current(){return this._current}dispose(){this._current?.dispose(),this._current=null,this._name=null}}function _0({enabled:e=!0}={}){let t=null,n=null;function i(){if(t)return t;const f=window.AudioContext||window.webkitAudioContext;if(!f)return null;t=new f;const _=t.createDynamicsCompressor();return _.threshold.value=-18,_.ratio.value=4,n=t.createGain(),n.gain.value=.6,n.connect(_).connect(t.destination),t}function o(){if(!e)return;const f=i();f&&f.state!=="running"&&f.resume().catch(()=>{})}let a=null;function r(f,_=null){if(!e||!f)return;const l=i();!l||l.state!=="running"||(a={h:Es(l,n,f,l.currentTime),syl:_})}function s(f){!a||!f||(s0(a.h,f.ending),a.syl={...a.syl,jong:f.jong})}function c(f){if(!e||!f)return;const _=i();if(!(!_||_.state!=="running"))for(const l of Array.isArray(f)?f:[f])Es(_,n,l,_.currentTime)}return{play:r,playAux:c,endLast:s,unlock:o,get lastSyl(){return a?.syl??null},get state(){return t?.state??"none"}}}function Es(e,t,n,i){const o=e.createGain(),a=i+n.length+.05;o.gain.setValueAtTime(n.gain,i),o.gain.setValueAtTime(n.gain,a-.1),o.gain.linearRampToValueAtTime(0,a);const r=n.ending,s={c:e,out:o,v:n,t0:i,tStop:a,modes:[],srcs:[],extras:[],nodes:[o],sends:{}};let c=o;if(n.crush){const l=e.createWaveShaper();l.curve=i0(n.crush),c=c.connect(l),s.nodes.push(l)}if(n.drive){const l=e.createWaveShaper();l.curve=o0(n.drive),l.oversample="2x",c=c.connect(l),s.nodes.push(l)}if(n.pan!=null||n.panLfo){const l=e.createStereoPanner();l.pan.value=n.pan??0,n.panLfo&&s.srcs.push(Ts(e,l.pan,n.panLfo.rate,n.panLfo.depth,i,a,s)),c=c.connect(l),s.nodes.push(l)}if(c.connect(t),n.fx){const l=a0(e,t,n.fx);for(const u of["delay","reverb"]){if(!n.send?.[u]||!l[u])continue;const p=e.createGain();p.gain.value=n.send[u],c.connect(p).connect(l[u]),s.nodes.push(p),s.sends[u]=p}}const f=[...n.noise??[]];r?.hiss&&f.push({...r.hiss,at:r.at-r.hiss.dur});for(const l of f)ao(e,o,l.center,l.q,i+l.at,l.dur,l.gain);if(n.click)for(const l of n.pulses.slice(n.click.first?0:1))ao(e,o,n.click.center,n.click.q??1,i+l.at,n.click.dur,n.click.gain*l.amp);function _(l,u){if(n.pulses&&n.drop){for(const p of n.pulses){const v=r?.type==="bend"&&p.at>=r.at?u*r.ratio:u;l.setValueAtTime(v*n.drop.from,i+p.at),l.exponentialRampToValueAtTime(v,i+p.at+n.drop.dur)}return}n.glide?(l.setValueAtTime(u*n.glide.from,i),l.linearRampToValueAtTime(u,i+n.glide.dur)):n.drop?(l.setValueAtTime(u*n.drop.from,i),l.exponentialRampToValueAtTime(u,i+n.drop.dur)):l.setValueAtTime(u,i),r?.type==="bend"&&(l.setValueAtTime(u,i+r.at),l.linearRampToValueAtTime(u*r.ratio,i+r.at+r.dur))}for(const l of n.modes){const u=n.detune&&!l.sub?[-n.detune/2,n.detune/2]:[0];for(const p of u){const v=e.createGain(),x=l.amp/u.length,g=i+Math.max(n.attack,l.sub?0:n.toneAttack??0);if(v.gain.setValueAtTime(0,i),v.gain.linearRampToValueAtTime(x,g),n.pulses){v.gain.setTargetAtTime(0,g,l.tau);for(const I of n.pulses.slice(1)){const L=i+I.at,O=l.tau*(r?.type==="hum"&&I.at>=r.at?r.stretch:1);v.gain.setValueAtTime(0,L),v.gain.linearRampToValueAtTime(x*I.amp,L+.002),v.gain.setTargetAtTime(0,L+.002,O)}}else if(n.gate){const I=r?.type==="hum"?.3:r?.type==="choke"?.07:.12,L=i+Math.max(n.attack+.05,I);v.gain.setValueAtTime(x,L),v.gain.linearRampToValueAtTime(0,L+.01)}else v.gain.setTargetAtTime(0,g,l.tau),r?.type==="choke"&&v.gain.setTargetAtTime(0,i+r.at,r.tau),r?.type==="hum"&&v.gain.setTargetAtTime(0,i+r.at,l.tau*r.stretch);v.connect(o);const h=l.freq+p;let b,y;const w=[],H=l.wave??n.wave;if(H==="breath"&&!l.sub){b=e.createBufferSource(),b.buffer=ca(e),b.loop=!0;const I=e.createBiquadFilter();I.type="bandpass",I.Q.value=n.q,y=I.frequency,b.connect(I);const L=e.createGain();L.gain.value=Math.sqrt(n.q)*1.5,I.connect(L).connect(v),n.flutter&&s.srcs.push(Ts(e,I.frequency,n.flutter.rate,h*n.flutter.depth,i,a,s))}else{if(b=e.createOscillator(),b.type=l.sub?"sine":H==="square"?"square":H==="saw"?"sawtooth":"sine",y=b.frequency,H==="square"||H==="saw"){const I=e.createBiquadFilter();I.type="lowpass",I.frequency.value=Math.min(h*4,12e3),b.connect(I).connect(v)}else b.connect(v);if(n.fm&&!l.sub){const I=e.createOscillator(),L=h*n.fm.ratio,O=e.createGain(),S=h*n.fm.index;O.gain.setValueAtTime(S,i),O.gain.setTargetAtTime(S*(n.fm.sustain??0),i+n.attack,n.fm.decay),I.connect(O).connect(b.frequency),_(I.frequency,L),I.start(i),I.stop(a),s.srcs.push(I),w.push({p:I.frequency,f:L})}}_(y,h),w.push({p:y,f:h}),b.start(i),b.stop(a),s.srcs.push(b),s.modes.push({env:v,tau:l.tau,fParams:w,freq:h})}}if(n.wash){const l=n.wash,u=e.createBufferSource();u.buffer=ca(e),u.loop=!0;const p=e.createBiquadFilter();p.type="bandpass",p.Q.value=l.q??.9,p.frequency.setValueAtTime(l.sweep[0],i),p.frequency.exponentialRampToValueAtTime(l.sweep[1],i+l.dur*.35),p.frequency.exponentialRampToValueAtTime(l.sweep[2],i+l.dur);const v=e.createGain(),x=e.createDelay(.05);x.delayTime.value=1/l.f0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=l.damp,g.Q.value=-3.01;const h=e.createGain();h.gain.value=l.fb,u.connect(p).connect(v),v.connect(x).connect(g).connect(h).connect(v);const b=e.createGain(),y=i+l.dur*.35;if(b.gain.setValueAtTime(0,i),b.gain.linearRampToValueAtTime(l.gain,y),b.gain.setTargetAtTime(0,y,l.dur*.3),v.connect(b).connect(o),l.sing)for(const w of n.modes){if(w.sub)continue;const H=e.createBiquadFilter();H.type="bandpass",H.frequency.value=w.freq,H.Q.value=l.sing.q;const I=e.createGain();I.gain.value=w.amp*l.sing.amt*Math.sqrt(l.sing.q),v.connect(H).connect(I).connect(b),s.nodes.push(H,I)}u.start(i),u.stop(a),s.srcs.push(u),l.keep||s.extras.push(b),s.nodes.push(v,x,g,h,b)}for(const l of n.grains??[]){const u=i+l.at,p=e.createStereoPanner();if(p.pan.value=l.pan,p.connect(o),l.kind==="noise"){ao(e,p,l.freq,l.q??4,u,l.dur,l.amp);continue}const v=e.createOscillator();v.frequency.setValueAtTime(l.freq,u),v.frequency.exponentialRampToValueAtTime(l.freq*l.lift,u+l.dur*2);const x=e.createGain();x.gain.setValueAtTime(0,u),x.gain.linearRampToValueAtTime(l.amp,u+.002),x.gain.setTargetAtTime(0,u+.002,l.dur/3),v.connect(x).connect(p),v.start(u),v.stop(Math.min(u+l.dur*2+.01,a)),s.srcs.push(v)}return s.timer=setTimeout(()=>s.nodes.forEach(l=>l.disconnect()),(a-e.currentTime+.2)*1e3),s}function Ts(e,t,n,i,o,a,r){const s=e.createOscillator();s.frequency.value=n;const c=e.createGain();return c.gain.value=i,s.connect(c).connect(t),s.start(o),s.stop(a),r.nodes.push(c),s}function i0(e){const t="crush"+e;let n=go.get(t);if(!n){const i=2**(e-1);n=new Float32Array(8192);for(let o=0;o<n.length;o++)n[o]=Math.round((o/(n.length-1)*2-1)*i)/i;go.set(t,n)}return n}const go=new Map;function o0(e){let t=go.get(e);if(!t){t=new Float32Array(1024);for(let n=0;n<t.length;n++){const i=n/(t.length-1)*2-1;t[n]=Math.tanh(e*i)/Math.tanh(e)}go.set(e,t)}return t}const Ms=new WeakMap;function a0(e,t,n){let i=Ms.get(t);i||Ms.set(t,i=new Map);let o=i.get(n.key);if(o)return o;if(o={},n.delay){const a=n.delay,r=e.createGain(),s=()=>{const l=e.createBiquadFilter();return l.type="lowpass",l.frequency.value=a.tone,l.Q.value=-3.01,l},c=e.createDelay(2);c.delayTime.value=a.time;const f=s(),_=e.createGain();if(_.gain.value=a.feedback,r.connect(c).connect(f),a.pingpong){const l=e.createChannelMerger(2),u=e.createDelay(2);u.delayTime.value=a.time;const p=s();f.connect(l,0,0),f.connect(u).connect(p),p.connect(l,0,1),p.connect(_).connect(c),l.connect(t)}else f.connect(t),f.connect(_).connect(c);o.delay=r}if(n.reverb){const a=e.createConvolver();a.buffer=r0(e,n.reverb.time,n.reverb.tone),a.connect(t),o.reverb=a}return i.set(n.key,o),o}function r0(e,t,n){const i=e.sampleRate,o=Math.ceil(t*i),a=e.createBuffer(2,o,i),r=Math.exp(-2*Math.PI*n/i);for(let s=0;s<2;s++){const c=a.getChannelData(s);let f=0;for(let _=0;_<o;_++)f=(1-r)*(Math.random()*2-1)+r*f,c[_]=f*Math.exp(-6.9*_/o)}return a}function s0(e,t){const{c:n,v:i}=e,o=n.currentTime;if(!(!t||o>e.tStop-.05)){if(i.sendLinked&&e.sends.delay&&(gi(e.sends.delay.gain,o),e.sends.delay.gain.setTargetAtTime(i.sendLinked.delay,o,.01)),t.type==="choke"){let a=o;t.hiss&&(ao(e.c,e.out,t.hiss.center,t.hiss.q,o,t.hiss.dur,t.hiss.gain),a=o+t.hiss.dur);for(const r of[...e.modes.map(s=>s.env),...e.extras])gi(r.gain,a),r.gain.setTargetAtTime(0,a,t.tau)}else if(t.type==="bend")for(const a of e.modes)for(const{p:r,f:s}of a.fParams)gi(r,o),r.linearRampToValueAtTime(s*t.ratio,o+t.dur);else if(t.type==="hum"&&!i.gate&&!i.pulses){const a=Math.max(...e.modes.map(s=>s.tau)),r=Math.min(o+a*t.stretch*5,e.t0+4)+.05;for(const s of e.modes)gi(s.env.gain,o),s.env.gain.setTargetAtTime(0,o,s.tau*t.stretch);if(r>e.tStop){gi(e.out.gain,o),e.out.gain.setValueAtTime(i.gain,r-.1),e.out.gain.linearRampToValueAtTime(0,r);for(const s of e.srcs)s.stop(r);clearTimeout(e.timer),e.timer=setTimeout(()=>e.out.disconnect(),(r-o+.2)*1e3),e.tStop=r}}}}function gi(e,t){e.cancelAndHoldAtTime?e.cancelAndHoldAtTime(t):(e.cancelScheduledValues(t),e.setValueAtTime(e.value,t))}function ao(e,t,n,i,o,a,r){const s=e.createBufferSource();s.buffer=ca(e);const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=n,c.Q.value=i;const f=e.createGain(),_=Math.min(.003,a/3);f.gain.setValueAtTime(0,o),f.gain.linearRampToValueAtTime(r,o+_),f.gain.setValueAtTime(r,o+a-_),f.gain.linearRampToValueAtTime(0,o+a),s.connect(c).connect(f).connect(t),s.start(o),s.stop(o+a+.01)}const As=new WeakMap;function ca(e){let t=As.get(e);if(!t){t=e.createBuffer(1,e.sampleRate,e.sampleRate);const n=t.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;As.set(e,t)}return t}export{p0 as R,d0 as a,_0 as c,h0 as g,u0 as n,Eo as r,c0 as s,f0 as t};
