import{i as rl,N as Rn,j as al,k as Tt,F as gs,V as Ve,R as sl,m as Jt,w as $i,n as oi,W as on,o as Pt,L as gi,H as _o,U as yn,D as mn,B as rn,q as Mi,t as ll,r as cl,u as mo,x as fl,y as ul,E as dl,z as yt,P as ji,A as hl,G as yo,I as an,K as oo,O as ar,Q as Ti,X as Ai,Y as vs,Z as pl,_ as ti,$ as ro,a0 as _l,a1 as ml,a2 as hi,a3 as gl,a4 as vl,a5 as Sl,a6 as xl,a7 as El,a8 as Ml,a9 as Tl,aa as Al,ab as bl,ac as Rl,ad as yl,ae as wl,af as Cl,ag as Ll,ah as Pl,ai as Il,aj as Ul,ak as Dl,al as wo,am as An,an as Fi,ao as Nl,ap as Bn,aq as Fl,ar as Ol,as as Bl,at as Hl,au as Ss,av as Gl,aw as kl,ax as Vl,ay as zl,az as ct,aA as Wl,aB as Xl,aC as Yl,aD as wn,aE as xs,aF as Zi,aG as gn,aH as Es,aI as Hn,aJ as pn,aK as ao,aL as Ms,aM as Ts,aN as As,aO as sr,aP as Kl,aQ as ql,aR as $l,aS as bs,aT as bn,aU as jl,aV as Zl,aW as Jl,aX as Ql,aY as ec,aZ as Rs,a_ as tc,a$ as ys,b0 as ws,b1 as Co,b2 as Lo,b3 as Po,b4 as Io,b5 as Mt,b6 as Lr,b7 as Pr,b8 as Ir,b9 as Ur,ba as Dr,bb as Nr,bc as Fr,bd as Or,be as Br,bf as Hr,bg as Gr,bh as kr,bi as Vr,bj as zr,bk as Wr,bl as Xr,bm as Yr,bn as Kr,bo as qr,bp as $r,bq as jr,br as Uo,bs as Zr,bt as Jr,bu as nc,bv as Qr,bw as ea,bx as ta,by as Xo,bz as Yo,bA as Ko,bB as qo,bC as $o,bD as jo,bE as Zo,bF as ic,bG as na,bH as oc,bI as Ji,bJ as rc,bK as ia,bL as oa,bM as ra,bN as Jo,bO as Qo,bP as ac,bQ as Cs,bR as sc,bS as go,bT as lc,bU as cc,bV as Ls,bW as Ps,bX as aa,bY as Is,bZ as sa,b_ as Us,b$ as bi,c0 as ri,c1 as Ds,c2 as fc,c3 as uc,c4 as dc,c5 as hc,c6 as la,c7 as jt,c8 as pc,c9 as _c,ca as mc,cb as gc,cc as vc,cd as Sc,ce as xc,cf as Ec,cg as Mc,ch as Tc,ci as Ac,cj as bc,ck as Rc,cl as yc,cm as wc,cn as Cc,co as Lc,g as Pc,cp as Ic,cq as Uc,cr as Dc}from"./core-iJQQdmKC.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=n(o);fetch(o.href,r)}})();const ca=250,Nc=900,fa=580,Fc=2600,ua=e=>e<0?0:e>1?1:e;function lr(e,t){if(!t)return null;const n=e[t+"_jong"];return n?n.pos?n:n.cluster_front?e[n.cluster_front+"_jong"]??null:null:null}const da=2.2,Oc=5,ha=[1.25,2.1],pa=[2.5,5],_a=[.1,.35],Bc=3.5,Hc=420,Do=(e,t,n)=>e+(t-e)*n,Kn=(e,t,n)=>Math.exp(-(((e-t)/n)**2));function Gc(e,t){const n=e[t.cho]?.cho,i=e[t.jung];if(!n?.pos||!i?.pos)return null;const[o,r,a]=n.pos,[s,l]=i.pos,u=ua((s-ca)/(Nc-ca)),_=ua((l-fa)/(Fc-fa)),c=i.yang?1:-1,h=i.diphthong?1:0,p=lr(e,t.jong),v=p?.pos?.[1]??.5,M=p?.pos?.[2]??.33,g=da+u*(Oc-da),d=Do(ha[0],ha[1],a),b=Do(pa[0],pa[1],_),y=Do(_a[0],_a[1],u),w=Hc,k=g/w,N=y*Math.PI*2/g,I=d*2*Math.PI*b/g,O=new Float64Array(w);for(let T=0;T<w;T++){const P=T/(w-1),H=Kn(P,.34,.045)-Kn(P,.68,.045),X=Math.sin(P*Math.PI*2*11)*.8,Y=1,G=Math.sin(P*Math.PI*2*2.2);O[T]=Kn(r,0,.3)*H+Kn(r,.5,.22)*X+Kn(r,.78,.26)*Y+Kn(r,1,.22)*G}let S=0;for(let T=0;T<w;T++)S+=Math.abs(O[T]);const m=S>1e-9?Bc/(S*k):0;return{N:w,ds:k,theta0:-Math.PI*.15+(o-.5)*Math.PI*.7,k(T){const P=T/(w-1),H=h&&P>.5?Math.PI:0,X=I*Math.cos(2*Math.PI*b*P+H);let Y=(N+X)*c+O[T]*m;if(p&&P>.85){const G=(P-.85)/.15;Y+=(v>=.5?1:-1)*(6+M*18)*Math.sin(G*Math.PI)}return Y},step(T){return k*(1+a*.35*Math.sin(T*2.399))}}}function kc(e,t){let n=0,i=0;const o=[{x:n,y:i}];for(let r=0;r<e.N;r++){t+=e.k(r)*e.ds;const a=e.step(r);n+=Math.cos(t)*a,i+=Math.sin(t)*a,o.push({x:n,y:i})}return{pts:o,theta:t}}function Vc(e,t,n=null){const i=[];let o=null;for(let r=0;r<e.length;r++){const a=e[r];(!o||Math.hypot(a.x-o.x,a.y-o.y)>=t)&&(i.push(a),n?.push(r),o=a)}return i}const zc=.35,Wc=1,Xc=.4,ma=e=>Math.atan2(Math.sin(e),Math.cos(e));function Yc(e,t,n,i,o,r=5,a=null,s=1){let l=null,u=0,_=0;const c=[{x:0,y:0}],h=[];for(const M of t){const g=Gc(e,M);if(!g)continue;h.push({walkIdx:c.length-1,syl:M}),l=l===null?g.theta0:l+ma(g.theta0-l)*zc;const{pts:d,theta:b}=kc(g,l);l=b;const y=d[d.length-1],w=Math.hypot(y.x,y.y);if(w<1e-6)continue;let k=1/0,N=-1/0,I=1/0,O=-1/0;for(const Y of d)Y.x<k&&(k=Y.x),Y.x>N&&(N=Y.x),Y.y<I&&(I=Y.y),Y.y>O&&(O=Y.y);const S=Math.atan2(y.y,y.x),m=-ma(S)*Wc,T=Math.cos(m),P=Math.sin(m),H=1/Math.max(w,Math.max(N-k,O-I)*Xc);for(let Y=1;Y<d.length;Y++){const G=d[Y].x*H,Q=d[Y].y*H;c.push({x:u+(G*T-Q*P),y:_+(G*P+Q*T)})}const X=c[c.length-1];u=X.x,_=X.y,l+=m}if(c.length<2)return a&&(a.starts=[]),[];const p=[],v=Vc(c.map(M=>({x:n+M.x*o*s,y:i+M.y*o})),r,p);if(a){const M=[0];for(let d=1;d<v.length;d++)M.push(M[d-1]+Math.hypot(v[d].x-v[d-1].x,v[d].y-v[d-1].y));let g=0;a.starts=h.map(({walkIdx:d,syl:b})=>{for(;g<p.length-1&&p[g]<d;)g++;return{px0:M[g],syl:b}})}return v}let er=1/0;function jg(e){er=e>0?e:1/0}function vo(e=2,t=window.innerWidth,n=window.innerHeight){const i=Math.min(window.devicePixelRatio||1,e);return isFinite(er)?Math.min(i,Math.max(1,Math.sqrt(er/Math.max(1,t*n)))):i}const cr=Math.PI*2;function tn(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function kt(...e){let t=2166136261;for(const n of e){const i=String(n);for(let o=0;o<i.length;o++)t=Math.imul(t^i.charCodeAt(o),16777619)>>>0;t=Math.imul(t^44,16777619)>>>0}return t>>>0}const Rt=(e,t,n)=>t+e()*(n-t);function Ns(e=1){const t=n=>{const i=Math.sin((n+e)*127.1)*43758.5453;return i-Math.floor(i)};return n=>{const i=Math.floor(n),o=n-i,r=o*o*(3-2*o);return t(i)*(1-r)+t(i+1)*r}}function Fs(e,t){if(e.length<2)return e.map(r=>({x:r.x,y:r.y}));const n=[{x:e[0].x,y:e[0].y}];let i=n[0],o=0;for(let r=1;r<e.length;r++){let a=e[r].x,s=e[r].y,l=Math.hypot(a-i.x,s-i.y);for(;o+l>=t;){const u=(t-o)/l;i={x:i.x+(a-i.x)*u,y:i.y+(s-i.y)*u},n.push(i),l=Math.hypot(a-i.x,s-i.y),o=0}o+=l,i={x:a,y:s}}return n}function tr(e,t){let n=e;for(let i=0;i<t&&!(n.length<3);i++){const o=[n[0]];for(let r=1;r<n.length-1;r++)o.push({x:(n[r-1].x+n[r].x+n[r+1].x)/3,y:(n[r-1].y+n[r].y+n[r+1].y)/3});o.push(n[n.length-1]),n=o}return n}const nr=(e,t)=>Math.max(0,Math.round(e/t));function So(e){for(let t=0;t<e.length;t++){const n=e[Math.max(0,t-1)],i=e[Math.min(e.length-1,t+1)],o=Math.atan2(i.y-n.y,i.x-n.x);e[t].angle=o,e[t].nx=Math.cos(o+Math.PI/2),e[t].ny=Math.sin(o+Math.PI/2)}return e}function _n(e,t){if(!t||t.length===0)return null;if(t.length===1)return{...t[0]};e=Math.max(0,Math.min(t.length-1,e));const n=Math.floor(e),i=e-n,o=t[n],r=t[Math.min(t.length-1,n+1)];let a=r.angle-o.angle;a=Math.atan2(Math.sin(a),Math.cos(a));const s=o.angle+a*i;return{x:o.x+(r.x-o.x)*i,y:o.y+(r.y-o.y)*i,angle:s,nx:Math.cos(s+Math.PI/2),ny:Math.sin(s+Math.PI/2)}}function Kc(e){return[{px0:0,seed:e}]}function qc(e,t){let n=0;for(;n+1<e.length&&e[n+1].px0<=t;)n++;return n}const $c=e=>e*e*(3-2*e);function so(e,t,n,i){const o=qc(e,t),r=t-e[o].px0,a=i(o,r);if(o>0&&n>0&&r<n){const s=i(o-1,t-e[o-1].px0);return s+(a-s)*$c(r/n)}return a}const fr=(e,t,n)=>Math.min(t+1<e.length?e[t+1].px0:1/0,n),Os=e=>(e>>>0)%9973;function ga(e,t){const n=Math.sin(t*12.9898+Os(e)*78.233)*43758.5453;return(n-Math.floor(n))*2-1}function Oi(e,t,n,i=0,o=null){const[r,a]=e.companions,s=r+Math.floor(tn(kt(i,"comp"))()*(a-r+1));return{id:t,birth:n,seed:i,plan:o?.length?o:Kc(i),nc:s,raw:[],spine:null,spineInk:null,compPolys:[],compPlan:null,decor:[],orbs:[],segCache:null}}function In(e,t,n,i){const o=e.raw[e.raw.length-1];return o&&Math.hypot(n-o.x,i-o.y)<t.minDist||e.raw.length>=t.maxRaw?!1:(e.raw.push({x:n,y:i}),!0)}function jc(e,t){const n=Fs(e,t.spacing);return So(tr(n,nr(t.spineSmooth,t.spacing)))}function Zc(e,t,n){const i=tn(kt(e.seed,"comp"));i();const o=[];for(let r=0;r<t;r++)o.push({amp:Rt(i,n.wanderAmp[0],n.wanderAmp[1]),wanderLen:Rt(i,n.wanderLen[0],n.wanderLen[1]),weaveAmp:Rt(i,n.weaveAmp[0],n.weaveAmp[1]),weaveLen:Rt(i,n.weaveLen[0],n.weaveLen[1]),weavePhase:Rt(i,0,cr),nz:Ns(Rt(i,0,999)),swirly:i()>=n.noSwirlChance});return o}function Jc(e,t,n,i){const{plan:o}=e,r=[];for(let a=0;a<o.length&&r.length<i.maxSwirls;a++){if(!e.segCache.comps[a][t].swirly)continue;const s=tn(kt(o[a].seed,"event",t)),l=fr(o,a,n);let u=o[a].px0,_=Rt(s,i.eventGap[0],i.eventGap[1]);for(;r.length<i.maxSwirls&&u+_<=l;){if(u+=_,_=Rt(s,i.eventGap[0],i.eventGap[1]),s()>i.eventProb)continue;const c=Rt(s,i.swirlSpan[0],i.swirlSpan[1]);r.push({c:u+c+Rt(s,0,i.spacing*6),span:c,R:Rt(s,i.swirlRadius[0],i.swirlRadius[1]),turns:Rt(s,i.swirlTurns[0],i.swirlTurns[1]),dir:s()<.5?1:-1,phase:Rt(s,0,cr)})}}return r}function Qc(e,t,n){if(!n.decor)return[];const{plan:i}=e,o=[];for(let r=0;r<i.length;r++){const a=tn(kt(i[r].seed,"decor")),s=fr(i,r,t);let l=i[r].px0,u=Rt(a,n.decorGap[0],n.decorGap[1]);for(;l+u<=s;)l+=u,u=Rt(a,n.decorGap[0],n.decorGap[1]),o.push({px:l,off:Rt(a,-n.decorSpread,n.decorSpread),jx:Rt(a,-4,4),jy:Rt(a,-4,4),r:Rt(a,n.decorRadius[0],n.decorRadius[1]),x:0,y:0})}return o}function ef(e,t,n){const i=n.orb;if(!i?.on)return[];const{plan:o}=e,r=[];for(let a=0;a<o.length;a++){const s=fr(o,a,t);if(Array.isArray(o[a].orbs)){o[a].orbs.forEach((h,p)=>{const v=o[a].px0+h.at;v>s||r.push({px:v,off:h.off??0,r:h.r,fill:h.fill,auto:!!h.auto,rays:h.rays,width:h.width,spikes:h.spikes,seed:kt(o[a].seed,"orb",p),x:0,y:0})});continue}const l=tn(kt(o[a].seed,"orb"));let u=o[a].px0,_=Rt(l,i.gap[0],i.gap[1]),c=0;for(;u+_<=s;){u+=_,_=Rt(l,i.gap[0],i.gap[1]);const h=l()<=i.prob,p={px:u,off:Rt(l,-i.spread,i.spread),r:Rt(l,i.radius[0],i.radius[1]),seed:kt(o[a].seed,"orb",c++),x:0,y:0};h&&r.push(p)}}return r}function va(e,t,n){const i=(t.length-1)*n.spacing;for(const o of e){const r=_n(Math.min(o.px,i)/n.spacing,t);r&&(o.x=r.x+r.nx*o.off+(o.jx??0),o.y=r.y+r.ny*o.off+(o.jy??0),o.ang=r.angle)}}const tf=40;function nf(e,t,n){for(const i of e){if(!i.auto||!i.off)continue;const o=_n(Math.min(i.px,(t.length-1)*n.spacing)/n.spacing,t);if(!o)continue;const r=Math.abs(i.off)+i.r,a=r*r,s=Math.min(t.length,Math.floor((i.px+tf)/n.spacing)+1),l=u=>{const _=o.x+o.nx*i.off*u,c=o.y+o.ny*i.off*u;let h=0;for(let p=0;p<s;p++){const v=t[p].x-_,M=t[p].y-c;v*v+M*M<a&&h++}return h};l(-1)<l(1)&&(i.off=-i.off,i.x=o.x+o.nx*i.off+(i.jx??0),i.y=o.y+o.ny*i.off+(i.jy??0))}}function of(e,t,n){const i=n.spineFx,{plan:o}=e;let r=0;const a=i.roughen;a?.on&&a.size&&(r+=so(o,t,n.segBlend,(l,u)=>{const _=u/a.gap,c=Math.floor(_),h=_-c,p=ga(o[l].seed,c),v=ga(o[l].seed,c+1),M=a.mode==="corner"?h:(1-Math.cos(h*Math.PI))*.5;return(p+(v-p)*M)*a.size}));const s=i.puckerBloat;return s?.on&&s.amount&&(r+=so(o,t,n.segBlend,(l,u)=>{const _=u/s.gap%1,c=Math.sin(_*Math.PI);return s.amount>0?s.amount*c:-s.amount*(1-c)*(1-c)})),r}function rf(e,t,n){const i=n.spineFx;if(!i||!(i.roughen?.on||i.puckerBloat?.on))return null;const o=n.spacing,r=t.map((a,s)=>{const l=of(e,s*o,n);return{x:a.x+a.nx*l,y:a.y+a.ny*l}});return So(r)}function af(e,t,n,i){const o=i.goo.reach;if(!Array.isArray(o))return o;const r=t==="comp"&&e.compPlan?e.compPlan:e.plan,a=e.segCache?.reachNz;return a?so(r,n,i.segBlend,(s,l)=>o[0]+(o[1]-o[0])*a[s](l/i.goo.reachLen)):(o[0]+o[1])*.5}function sf(e,t,n,i,o){const r=o.spacing,s=(e.length-1)*r-o.headLag;if(s<o.compStep*4)return[];const l=tr(e.map(b=>({x:b.x,y:b.y})),nr(o.compBaseSmooth,r)),u=[0];for(let b=1;b<l.length;b++)u.push(u[b-1]+Math.hypot(l[b].x-l[b-1].x,l[b].y-l[b-1].y));const _=b=>{const y=Math.max(0,Math.min(l.length-1,b/r)),w=Math.floor(y);return w>=l.length-1?u[l.length-1]:u[w]+(u[w+1]-u[w])*(y-w)},c=So(Fs(l,r)),h=(c.length-1)*r,p=t.plan.map(b=>({px0:_(b.px0),seed:b.seed}));t.compPlan=p;const v=i.map(b=>({...b,c:_(b.c)})),M=t.segCache.comps,g=[],d=Math.min(s,h);for(let b=0;b<=d;b+=o.compStep){const y=_n(b/r,c),w=so(p,b,o.segBlend,(I,O)=>{const S=M[I][n],m=O/S.wanderLen,T=S.amp*1.6*(S.nz(m)-S.nz(m+111.3)),P=S.weaveAmp*Math.sin(O/S.weaveLen*cr+S.weavePhase);return T+P});let k=y.nx*w,N=y.ny*w;for(const I of v){const O=(b-I.c)/I.span;if(O<=-1||O>=1)continue;const S=Math.cos(O*Math.PI/2)**2,m=I.phase+I.dir*(O+1)*Math.PI*I.turns;k+=Math.cos(m)*I.R*S,N+=Math.sin(m)*I.R*S}g.push({x:y.x+k,y:y.y+N})}return tr(g,nr(o.compSmooth,o.compStep))}function qn(e,t){if(e.raw.length<2){e.spine=null,e.spineInk=null,e.compPolys=[];return}const n=jc(e.raw,t),i=(n.length-1)*t.spacing;e.segCache={comps:e.plan.map(o=>Zc(o,e.nc,t)),reachNz:e.plan.map(o=>Ns(Os(kt(o.seed,"reach"))))},e.decor=Qc(e,i,t),va(e.decor,n,t),e.orbs=ef(e,i,t),va(e.orbs,n,t),nf(e.orbs,n,t),e.spine=n,e.spineInk=rf(e,n,t),e.compPolys=[];for(let o=0;o<e.nc;o++){const r=sf(n,e,o,Jc(e,o,i,t),t);r.length>=2&&e.compPolys.push(r)}e.stretch&&lf(e)}function lf(e){const{x0:t,sx:n}=e.stretch;if(n===1)return;const i=r=>t+(r-t)*n,o=r=>So(r.map(a=>({x:i(a.x),y:a.y})));e.spine=o(e.spine),e.spineInk&&(e.spineInk=o(e.spineInk)),e.compPolys=e.compPolys.map(r=>r.map(a=>({x:i(a.x),y:a.y})));for(const r of[...e.decor,...e.orbs])r.x=i(r.x),r.ang!=null&&(r.ang=Math.atan2(Math.sin(r.ang),Math.cos(r.ang)*n))}const Bs=()=>Math.random()*4294967296>>>0;let lo=Bs();const Zg=()=>lo;function Jg(e=null){return lo=e==null||!Number.isFinite(e)?Bs():e>>>0,lo}const co=(...e)=>tn(kt(lo,...e)),xt=32,cf=9,Sa=.8,ff=2.4,xa=2,Ea=7,vi=12,Bi=[[0,8],[.33,9.5],[.5,15],[.75,17],[1,19]],uf=1.5*Math.PI,df=20;function hf(e){let t=1;for(;t<Bi.length-1&&e>Bi[t][0];)t++;const[n,i]=Bi[t-1],[o,r]=Bi[t];return i+(r-i)*Math.min(1,Math.max(0,(e-n)/(o-n)))}function pf(e,t){const n=lr(e,t);if(!n?.pos)return[vi,0];const[i,o]=n.pos;return[hf(o),i*uf]}const _f=`#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,mf=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif
#define PI      3.14159265
#define MAX_SYL ${xt}
#define COLOR_BLEND_K ${df.toFixed(1)}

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
`;function gf(e,t=.5){const n=xa-1,i=1+(e-250)/650*n;return Math.max(1,Math.min(xa,i+(t-.5)*.6))}function vf(e){const t=Ea-1;return Math.max(1,Math.min(Ea,1+(e-580)/2020*t))}function Ma(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(console.error("[sora] Shader error:",e.getShaderInfoLog(i)),e.deleteShader(i),null)}function Sf(e,t,n){const i=Ma(e,e.VERTEX_SHADER,t),o=Ma(e,e.FRAGMENT_SHADER,n);if(!i||!o)return null;const r=e.createProgram();return e.attachShader(r,i),e.attachShader(r,o),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS)?r:(console.error("[sora] Link error:",e.getProgramInfoLog(r)),null)}class xf{constructor(){this._canvas=null,this._gl=null,this._prog=null,this._locs={},this._raf=null,this._startT=performance.now(),this._ownCanvas=!1,this._cells=Array.from({length:xt},()=>[2,3,.5,.33]),this._prevCells=Array.from({length:xt},()=>[2,3,.5,.33]),this._positions=Array.from({length:xt},()=>[.5,.5]),this._radii=Array(xt).fill(.1),this._morphStart=Array(xt).fill(-999),this._waveStart=Array(xt).fill(-999),this._f3Norms=Array(xt).fill(.5),this._ripple=Array.from({length:xt},()=>[vi,0]),this._prevRipple=Array.from({length:xt},()=>[vi,0]),this._frozen=Array(xt).fill(!1),this._wordPositions=new Map,this._wordRadii=new Map,this._rect=null,this.sylSize=150,this._sylCount=0,this._sminK=.06,this.lineHeightRatio=1.5,this.maxWords=cf,this.spreadX=1,this.spreadY=1,this.knobFields={spacing:"spreadX",leading:"spreadY"},this.knobRange={leading:[.8,1.3]}}_sizeMult(){return this.sylSize/(this._ctlBase?.sylSize??this.sylSize)}_spread([t,n]){const i=this._rect,o=i?(i.x+i.w/2)/window.innerWidth:.5,r=i?(i.y+i.h/2)/window.innerHeight:.5;return[o+(t-o)*this.spreadX,r+(n-r)*this.spreadY]}async init(t){t?this._canvas=t:(this._canvas=document.createElement("canvas"),this._canvas.style.cssText="position:fixed;top:0;left:0;width:100vw;height:100vh;",document.body.appendChild(this._canvas),this._ownCanvas=!0),this._resize(),window.addEventListener("resize",this._onResize);const n=this._canvas.getContext("webgl2",{preserveDrawingBuffer:!0});if(!n){console.error("[sora] WebGL2 not supported");return}if(this._gl=n,this._prog=Sf(n,_f,mf),!this._prog)return;n.useProgram(this._prog),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);const i=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),n.STATIC_DRAW);const o=n.getAttribLocation(this._prog,"position");n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0),this._locs={res:n.getUniformLocation(this._prog,"u_resolution"),time:n.getUniformLocation(this._prog,"u_time"),count:n.getUniformLocation(this._prog,"u_sylCount"),sminK:n.getUniformLocation(this._prog,"u_sminK")};for(let r=0;r<xt;r++)this._locs[`pos_${r}`]=n.getUniformLocation(this._prog,`u_pos[${r}]`),this._locs[`cell_${r}`]=n.getUniformLocation(this._prog,`u_cells[${r}]`),this._locs[`prev_${r}`]=n.getUniformLocation(this._prog,`u_prev[${r}]`),this._locs[`morph_${r}`]=n.getUniformLocation(this._prog,`u_morphT[${r}]`),this._locs[`wave_${r}`]=n.getUniformLocation(this._prog,`u_waveT[${r}]`),this._locs[`f3_${r}`]=n.getUniformLocation(this._prog,`u_f3Norm[${r}]`),this._locs[`rad_${r}`]=n.getUniformLocation(this._prog,`u_radii[${r}]`),this._locs[`rip_${r}`]=n.getUniformLocation(this._prog,`u_ripple[${r}]`),this._locs[`ripPrev_${r}`]=n.getUniformLocation(this._prog,`u_ripplePrev[${r}]`);this._raf=requestAnimationFrame(this._animate)}setRect(t){this._rect=t??null}wordAnchors(){const t=window.innerWidth,n=window.innerHeight;return(this._slotWordIds??[]).map((i,o)=>({wordId:i,x:this._positions[o][0]*t,y:this._positions[o][1]*n,r:this._radii[o]*n}))}pendingAnchor(t){const[n,i]=this._spread(this._wordPositions.get(t)??this._wordPos(t)),o=(this._wordRadii.get(t)??this._wordRadius(t))*this._sizeMult();return{wordId:t,x:n*window.innerWidth,y:i*window.innerHeight,r:o*window.innerHeight}}_wordPos(t){const i=co("sora-pos",t);return this._toRect(.22+i()*(1-.22*2),.22+i()*(1-.22*2))}_wordRadius(t){const n=this._rect?this._rect.h/window.innerHeight:1;return(this._ctlBase?.sylSize??this.sylSize)/550*n*(co("sora-r",t)()*.75+.25)}_toRect(t,n){const i=this._rect;return i?[(i.x+t*i.w)/window.innerWidth,(i.y+n*i.h)/window.innerHeight]:[t,n]}update(t,n,i){if(!i)return;const o=(performance.now()-this._startT)/1e3,r=new Map;(t??[]).forEach((l,u)=>{const _=l.wordId??0;r.has(_)||r.set(_,[]),r.get(_).push({syl:l,pos:n[u]??[.5,.5]})});const a=[...r.keys()].sort((l,u)=>l-u),s=Math.min(a.length,this.maxWords,xt);for(const l of a)this._wordPositions.has(l)||this._wordPositions.set(l,this._wordPos(l)),this._wordRadii.has(l)||this._wordRadii.set(l,this._wordRadius(l));for(const l of this._wordPositions.keys())r.has(l)||(this._wordPositions.delete(l),this._wordRadii.delete(l));for(let l=0;l<s;l++){const u=a[l],_=r.get(u),c=_[_.length-1],h=a.some(m=>m>u);if(this._frozen[l]=h,this._positions[l]=this._spread(this._wordPositions.get(u)),this._radii[l]=this._wordRadii.get(u)*this._sizeMult(),h)continue;const p=i[c.syl.jung],v=i[c.syl.cho]?.cho;if(!p?.pos)continue;const[M,g]=p.pos,d=v?.pos?.[0]??.5,b=v?.pos?.[2]??.33,y=p.pos[2]??2500,w=Math.max(0,Math.min(1,(y-2080)/1120));this._f3Norms[l]=w;const k=[gf(M,d),vf(g),d,b],N=this._cells[l],I=pf(i,c.syl.jong),O=this._ripple[l];if(k.some((m,T)=>Math.abs(m-N[T])>.01)||I.some((m,T)=>Math.abs(m-O[T])>.01)){const m=o-this._morphStart[l],T=Math.min(m/Sa,1),P=T<.5?2*T*T:-1+(4-2*T)*T,H=this._prevCells[l];this._prevCells[l]=N.map((Y,G)=>H[G]+(Y-H[G])*P),this._cells[l]=k;const X=this._prevRipple[l];this._prevRipple[l]=O.map((Y,G)=>X[G]+(Y-X[G])*P),this._ripple[l]=I,this._morphStart[l]=o,this._waveStart[l]=o}}this._sylCount=s,this._slotWordIds=a.slice(0,s);for(let l=s;l<xt;l++)this._frozen[l]=!1}async flushQueue(){for(let t=0;t<xt;t++)this._prevCells[t]=[...this._cells[t]],this._prevRipple[t]=[...this._ripple[t]],this._morphStart[t]=-999,this._waveStart[t]=-999;await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t)))}captureFrame(){return!this._gl||!this._canvas?null:(this._render(),this._canvas.toDataURL("image/png"))}clearAccum(){this._cells=Array.from({length:xt},()=>[2,3,.5,.33]),this._prevCells=Array.from({length:xt},()=>[2,3,.5,.33]),this._positions=Array.from({length:xt},()=>[.5,.5]),this._radii=Array(xt).fill(.1),this._morphStart=Array(xt).fill(-999),this._waveStart=Array(xt).fill(-999),this._f3Norms=Array(xt).fill(.5),this._ripple=Array.from({length:xt},()=>[vi,0]),this._prevRipple=Array.from({length:xt},()=>[vi,0]),this._frozen=Array(xt).fill(!1),this._wordPositions.clear(),this._wordRadii.clear(),this._slotWordIds=[],this._sylCount=0,this._render()}dispose(){cancelAnimationFrame(this._raf),window.removeEventListener("resize",this._onResize),this._ownCanvas&&this._canvas?.parentNode&&this._canvas.parentNode.removeChild(this._canvas),this._gl&&this._prog&&this._gl.deleteProgram(this._prog),this._gl=null}_animate=()=>{this._raf=requestAnimationFrame(this._animate),this._render()};_render(){const t=this._gl;if(!t)return;const n=(performance.now()-this._startT)/1e3,i=this._locs;t.viewport(0,0,this._canvas.width,this._canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(i.res,this._canvas.width,this._canvas.height),t.uniform1f(i.time,n),t.uniform1i(i.count,this._sylCount),t.uniform1f(i.sminK,this._sminK);for(let o=0;o<xt;o++){const r=this._cells[o],a=this._prevCells[o],s=this._positions[o],l=Math.min((n-this._morphStart[o])/Sa,1),u=Math.min((n-this._waveStart[o])/ff,1);t.uniform2f(i[`pos_${o}`],s[0],s[1]),t.uniform4f(i[`cell_${o}`],r[0],r[1],r[2],r[3]),t.uniform4f(i[`prev_${o}`],a[0],a[1],a[2],a[3]),t.uniform1f(i[`morph_${o}`],l),t.uniform1f(i[`wave_${o}`],u),t.uniform1f(i[`f3_${o}`],this._f3Norms[o]),t.uniform1f(i[`rad_${o}`],this._radii[o]),t.uniform2fv(i[`rip_${o}`],this._ripple[o]),t.uniform2fv(i[`ripPrev_${o}`],this._prevRipple[o])}t.drawArrays(t.TRIANGLES,0,6)}_resize(){if(!this._canvas)return;const t=vo(2);this._canvas.width=window.innerWidth*t,this._canvas.height=window.innerHeight*t}_onResize=()=>{this._resize()}}const vn=11102230246251565e-32,Wt=134217729,Ef=(3+8*vn)*vn;function No(e,t,n,i,o){let r,a,s,l,u=t[0],_=i[0],c=0,h=0;_>u==_>-u?(r=u,u=t[++c]):(r=_,_=i[++h]);let p=0;if(c<e&&h<n)for(_>u==_>-u?(a=u+r,s=r-(a-u),u=t[++c]):(a=_+r,s=r-(a-_),_=i[++h]),r=a,s!==0&&(o[p++]=s);c<e&&h<n;)_>u==_>-u?(a=r+u,l=a-r,s=r-(a-l)+(u-l),u=t[++c]):(a=r+_,l=a-r,s=r-(a-l)+(_-l),_=i[++h]),r=a,s!==0&&(o[p++]=s);for(;c<e;)a=r+u,l=a-r,s=r-(a-l)+(u-l),u=t[++c],r=a,s!==0&&(o[p++]=s);for(;h<n;)a=r+_,l=a-r,s=r-(a-l)+(_-l),_=i[++h],r=a,s!==0&&(o[p++]=s);return(r!==0||p===0)&&(o[p++]=r),p}function Mf(e,t){let n=t[0];for(let i=1;i<e;i++)n+=t[i];return n}function wi(e){return new Float64Array(e)}const Tf=(3+16*vn)*vn,Af=(2+12*vn)*vn,bf=(9+64*vn)*vn*vn,$n=wi(4),Ta=wi(8),Aa=wi(12),ba=wi(16),Yt=wi(4);function Rf(e,t,n,i,o,r,a){let s,l,u,_,c,h,p,v,M,g,d,b,y,w,k,N,I,O;const S=e-o,m=n-o,T=t-r,P=i-r;w=S*P,h=Wt*S,p=h-(h-S),v=S-p,h=Wt*P,M=h-(h-P),g=P-M,k=v*g-(w-p*M-v*M-p*g),N=T*m,h=Wt*T,p=h-(h-T),v=T-p,h=Wt*m,M=h-(h-m),g=m-M,I=v*g-(N-p*M-v*M-p*g),d=k-I,c=k-d,$n[0]=k-(d+c)+(c-I),b=w+d,c=b-w,y=w-(b-c)+(d-c),d=y-N,c=y-d,$n[1]=y-(d+c)+(c-N),O=b+d,c=O-b,$n[2]=b-(O-c)+(d-c),$n[3]=O;let H=Mf(4,$n),X=Af*a;if(H>=X||-H>=X||(c=e-S,s=e-(S+c)+(c-o),c=n-m,u=n-(m+c)+(c-o),c=t-T,l=t-(T+c)+(c-r),c=i-P,_=i-(P+c)+(c-r),s===0&&l===0&&u===0&&_===0)||(X=bf*a+Ef*Math.abs(H),H+=S*_+P*s-(T*u+m*l),H>=X||-H>=X))return H;w=s*P,h=Wt*s,p=h-(h-s),v=s-p,h=Wt*P,M=h-(h-P),g=P-M,k=v*g-(w-p*M-v*M-p*g),N=l*m,h=Wt*l,p=h-(h-l),v=l-p,h=Wt*m,M=h-(h-m),g=m-M,I=v*g-(N-p*M-v*M-p*g),d=k-I,c=k-d,Yt[0]=k-(d+c)+(c-I),b=w+d,c=b-w,y=w-(b-c)+(d-c),d=y-N,c=y-d,Yt[1]=y-(d+c)+(c-N),O=b+d,c=O-b,Yt[2]=b-(O-c)+(d-c),Yt[3]=O;const Y=No(4,$n,4,Yt,Ta);w=S*_,h=Wt*S,p=h-(h-S),v=S-p,h=Wt*_,M=h-(h-_),g=_-M,k=v*g-(w-p*M-v*M-p*g),N=T*u,h=Wt*T,p=h-(h-T),v=T-p,h=Wt*u,M=h-(h-u),g=u-M,I=v*g-(N-p*M-v*M-p*g),d=k-I,c=k-d,Yt[0]=k-(d+c)+(c-I),b=w+d,c=b-w,y=w-(b-c)+(d-c),d=y-N,c=y-d,Yt[1]=y-(d+c)+(c-N),O=b+d,c=O-b,Yt[2]=b-(O-c)+(d-c),Yt[3]=O;const G=No(Y,Ta,4,Yt,Aa);w=s*_,h=Wt*s,p=h-(h-s),v=s-p,h=Wt*_,M=h-(h-_),g=_-M,k=v*g-(w-p*M-v*M-p*g),N=l*u,h=Wt*l,p=h-(h-l),v=l-p,h=Wt*u,M=h-(h-u),g=u-M,I=v*g-(N-p*M-v*M-p*g),d=k-I,c=k-d,Yt[0]=k-(d+c)+(c-I),b=w+d,c=b-w,y=w-(b-c)+(d-c),d=y-N,c=y-d,Yt[1]=y-(d+c)+(c-N),O=b+d,c=O-b,Yt[2]=b-(O-c)+(d-c),Yt[3]=O;const Q=No(G,Aa,4,Yt,ba);return ba[Q-1]}function Hi(e,t,n,i,o,r){const a=(t-r)*(n-o),s=(e-o)*(i-r),l=a-s,u=Math.abs(a+s);return Math.abs(l)>=Tf*u?l:-Rf(e,t,n,i,o,r,u)}const Ra=Math.pow(2,-52),Gi=new Uint32Array(512);class fo{static from(t,n=Pf,i=If){const o=t.length,r=new Float64Array(o*2);for(let a=0;a<o;a++){const s=t[a];r[2*a]=n(s),r[2*a+1]=i(s)}return new fo(r)}constructor(t){const n=t.length>>1;if(n>0&&typeof t[0]!="number")throw new Error("Expected coords to contain numbers.");this.coords=t;const i=Math.max(2*n-5,0);this._triangles=new Uint32Array(i*3),this._halfedges=new Int32Array(i*3),this._hashSize=Math.ceil(Math.sqrt(n)),this._hullPrev=new Uint32Array(n),this._hullNext=new Uint32Array(n),this._hullTri=new Uint32Array(n),this._hullHash=new Int32Array(this._hashSize),this._ids=new Uint32Array(n),this._dists=new Float64Array(n),this.trianglesLen=0,this._cx=0,this._cy=0,this._hullStart=0,this.hull=this._triangles,this.triangles=this._triangles,this.halfedges=this._halfedges,this.update()}update(){const{coords:t,_hullPrev:n,_hullNext:i,_hullTri:o,_hullHash:r}=this,a=t.length>>1;let s=1/0,l=1/0,u=-1/0,_=-1/0;for(let S=0;S<a;S++){const m=t[2*S],T=t[2*S+1];m<s&&(s=m),T<l&&(l=T),m>u&&(u=m),T>_&&(_=T),this._ids[S]=S}const c=(s+u)/2,h=(l+_)/2;let p=0,v=0,M=0;for(let S=0,m=1/0;S<a;S++){const T=Fo(c,h,t[2*S],t[2*S+1]);T<m&&(p=S,m=T)}const g=t[2*p],d=t[2*p+1];for(let S=0,m=1/0;S<a;S++){if(S===p)continue;const T=Fo(g,d,t[2*S],t[2*S+1]);T<m&&T>0&&(v=S,m=T)}let b=t[2*v],y=t[2*v+1],w=1/0;for(let S=0;S<a;S++){if(S===p||S===v)continue;const m=Cf(g,d,b,y,t[2*S],t[2*S+1]);m<w&&(M=S,w=m)}let k=t[2*M],N=t[2*M+1];if(w===1/0){for(let T=0;T<a;T++)this._dists[T]=t[2*T]-t[0]||t[2*T+1]-t[1];ni(this._ids,this._dists,0,a-1);const S=new Uint32Array(a);let m=0;for(let T=0,P=-1/0;T<a;T++){const H=this._ids[T],X=this._dists[H];X>P&&(S[m++]=H,P=X)}this.hull=S.subarray(0,m),this.triangles=new Uint32Array(0),this.halfedges=new Int32Array(0);return}if(Hi(g,d,b,y,k,N)<0){const S=v,m=b,T=y;v=M,b=k,y=N,M=S,k=m,N=T}const I=Lf(g,d,b,y,k,N);this._cx=I.x,this._cy=I.y;for(let S=0;S<a;S++)this._dists[S]=Fo(t[2*S],t[2*S+1],I.x,I.y);ni(this._ids,this._dists,0,a-1),this._hullStart=p;let O=3;i[p]=n[M]=v,i[v]=n[p]=M,i[M]=n[v]=p,o[p]=0,o[v]=1,o[M]=2,r.fill(-1),r[this._hashKey(g,d)]=p,r[this._hashKey(b,y)]=v,r[this._hashKey(k,N)]=M,this.trianglesLen=0,this._addTriangle(p,v,M,-1,-1,-1);for(let S=0,m=0,T=0;S<this._ids.length;S++){const P=this._ids[S],H=t[2*P],X=t[2*P+1];if(S>0&&Math.abs(H-m)<=Ra&&Math.abs(X-T)<=Ra||(m=H,T=X,P===p||P===v||P===M))continue;let Y=0;for(let be=0,Ne=this._hashKey(H,X);be<this._hashSize&&(Y=r[(Ne+be)%this._hashSize],!(Y!==-1&&Y!==i[Y]));be++);Y=n[Y];let G=Y,Q;for(;Q=i[G],Hi(H,X,t[2*G],t[2*G+1],t[2*Q],t[2*Q+1])>=0;)if(G=Q,G===Y){G=-1;break}if(G===-1)continue;let Z=this._addTriangle(G,P,i[G],-1,-1,o[G]);o[P]=this._legalize(Z+2),o[G]=Z,O++;let ce=i[G];for(;Q=i[ce],Hi(H,X,t[2*ce],t[2*ce+1],t[2*Q],t[2*Q+1])<0;)Z=this._addTriangle(ce,P,Q,o[P],-1,o[ce]),o[P]=this._legalize(Z+2),i[ce]=ce,O--,ce=Q;if(G===Y)for(;Q=n[G],Hi(H,X,t[2*Q],t[2*Q+1],t[2*G],t[2*G+1])<0;)Z=this._addTriangle(Q,P,G,-1,o[G],o[Q]),this._legalize(Z+2),o[Q]=Z,i[G]=G,O--,G=Q;this._hullStart=n[P]=G,i[G]=n[ce]=P,i[P]=ce,r[this._hashKey(H,X)]=P,r[this._hashKey(t[2*G],t[2*G+1])]=G}this.hull=new Uint32Array(O);for(let S=0,m=this._hullStart;S<O;S++)this.hull[S]=m,m=i[m];this.triangles=this._triangles.subarray(0,this.trianglesLen),this.halfedges=this._halfedges.subarray(0,this.trianglesLen)}_hashKey(t,n){return Math.floor(yf(t-this._cx,n-this._cy)*this._hashSize)%this._hashSize}_legalize(t){const{_triangles:n,_halfedges:i,coords:o}=this;let r=0,a=0;for(;;){const s=i[t],l=t-t%3;if(a=l+(t+2)%3,s===-1){if(r===0)break;t=Gi[--r];continue}const u=s-s%3,_=l+(t+1)%3,c=u+(s+2)%3,h=n[a],p=n[t],v=n[_],M=n[c];if(wf(o[2*h],o[2*h+1],o[2*p],o[2*p+1],o[2*v],o[2*v+1],o[2*M],o[2*M+1])){n[t]=M,n[s]=h;const d=i[c];if(d===-1){let y=this._hullStart;do{if(this._hullTri[y]===c){this._hullTri[y]=t;break}y=this._hullPrev[y]}while(y!==this._hullStart)}this._link(t,d),this._link(s,i[a]),this._link(a,c);const b=u+(s+1)%3;r<Gi.length&&(Gi[r++]=b)}else{if(r===0)break;t=Gi[--r]}}return a}_link(t,n){this._halfedges[t]=n,n!==-1&&(this._halfedges[n]=t)}_addTriangle(t,n,i,o,r,a){const s=this.trianglesLen;return this._triangles[s]=t,this._triangles[s+1]=n,this._triangles[s+2]=i,this._link(s,o),this._link(s+1,r),this._link(s+2,a),this.trianglesLen+=3,s}}function yf(e,t){const n=e/(Math.abs(e)+Math.abs(t));return(t>0?3-n:1+n)/4}function Fo(e,t,n,i){const o=e-n,r=t-i;return o*o+r*r}function wf(e,t,n,i,o,r,a,s){const l=e-a,u=t-s,_=n-a,c=i-s,h=o-a,p=r-s,v=l*l+u*u,M=_*_+c*c,g=h*h+p*p;return l*(c*g-M*p)-u*(_*g-M*h)+v*(_*p-c*h)<0}function Cf(e,t,n,i,o,r){const a=n-e,s=i-t,l=o-e,u=r-t,_=a*a+s*s,c=l*l+u*u,h=.5/(a*u-s*l),p=(u*_-s*c)*h,v=(a*c-l*_)*h;return p*p+v*v}function Lf(e,t,n,i,o,r){const a=n-e,s=i-t,l=o-e,u=r-t,_=a*a+s*s,c=l*l+u*u,h=.5/(a*u-s*l),p=e+(u*_-s*c)*h,v=t+(a*c-l*_)*h;return{x:p,y:v}}function ni(e,t,n,i){if(i-n<=20)for(let o=n+1;o<=i;o++){const r=e[o],a=t[r];let s=o-1;for(;s>=n&&t[e[s]]>a;)e[s+1]=e[s--];e[s+1]=r}else{const o=n+i>>1;let r=n+1,a=i;pi(e,o,r),t[e[n]]>t[e[i]]&&pi(e,n,i),t[e[r]]>t[e[i]]&&pi(e,r,i),t[e[n]]>t[e[r]]&&pi(e,n,r);const s=e[r],l=t[s];for(;;){do r++;while(t[e[r]]<l);do a--;while(t[e[a]]>l);if(a<r)break;pi(e,r,a)}e[n+1]=e[a],e[a]=s,i-r+1>=a-n?(ni(e,t,r,i),ni(e,t,n,a-1)):(ni(e,t,n,a-1),ni(e,t,r,i))}}function pi(e,t,n){const i=e[t];e[t]=e[n],e[n]=i}function Pf(e){return e[0]}function If(e){return e[1]}const ya=1e-6;class On{constructor(){this._x0=this._y0=this._x1=this._y1=null,this._=""}moveTo(t,n){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._+="Z")}lineTo(t,n){this._+=`L${this._x1=+t},${this._y1=+n}`}arc(t,n,i){t=+t,n=+n,i=+i;const o=t+i,r=n;if(i<0)throw new Error("negative radius");this._x1===null?this._+=`M${o},${r}`:(Math.abs(this._x1-o)>ya||Math.abs(this._y1-r)>ya)&&(this._+="L"+o+","+r),i&&(this._+=`A${i},${i},0,1,1,${t-i},${n}A${i},${i},0,1,1,${this._x1=o},${this._y1=r}`)}rect(t,n,i,o){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${+i}v${+o}h${-i}Z`}value(){return this._||null}}class ir{constructor(){this._=[]}moveTo(t,n){this._.push([t,n])}closePath(){this._.push(this._[0].slice())}lineTo(t,n){this._.push([t,n])}value(){return this._.length?this._:null}}class Uf{constructor(t,[n,i,o,r]=[0,0,960,500]){if(!((o=+o)>=(n=+n))||!((r=+r)>=(i=+i)))throw new Error("invalid bounds");this.delaunay=t,this._circumcenters=new Float64Array(t.points.length*2),this.vectors=new Float64Array(t.points.length*2),this.xmax=o,this.xmin=n,this.ymax=r,this.ymin=i,this._init()}update(){return this.delaunay.update(),this._init(),this}_init(){const{delaunay:{points:t,hull:n,triangles:i},vectors:o}=this;let r,a;const s=this.circumcenters=this._circumcenters.subarray(0,i.length/3*2);for(let M=0,g=0,d=i.length,b,y;M<d;M+=3,g+=2){const w=i[M]*2,k=i[M+1]*2,N=i[M+2]*2,I=t[w],O=t[w+1],S=t[k],m=t[k+1],T=t[N],P=t[N+1],H=S-I,X=m-O,Y=T-I,G=P-O,Q=(H*G-X*Y)*2;if(Math.abs(Q)<1e-9){if(r===void 0){r=a=0;for(const ce of n)r+=t[ce*2],a+=t[ce*2+1];r/=n.length,a/=n.length}const Z=1e9*Math.sign((r-I)*G-(a-O)*Y);b=(I+T)/2-Z*G,y=(O+P)/2+Z*Y}else{const Z=1/Q,ce=H*H+X*X,be=Y*Y+G*G;b=I+(G*ce-X*be)*Z,y=O+(H*be-Y*ce)*Z}s[g]=b,s[g+1]=y}let l=n[n.length-1],u,_=l*4,c,h=t[2*l],p,v=t[2*l+1];o.fill(0);for(let M=0;M<n.length;++M)l=n[M],u=_,c=h,p=v,_=l*4,h=t[2*l],v=t[2*l+1],o[u+2]=o[_]=p-v,o[u+3]=o[_+1]=h-c}render(t){const n=t==null?t=new On:void 0,{delaunay:{halfedges:i,inedges:o,hull:r},circumcenters:a,vectors:s}=this;if(r.length<=1)return null;for(let _=0,c=i.length;_<c;++_){const h=i[_];if(h<_)continue;const p=Math.floor(_/3)*2,v=Math.floor(h/3)*2,M=a[p],g=a[p+1],d=a[v],b=a[v+1];this._renderSegment(M,g,d,b,t)}let l,u=r[r.length-1];for(let _=0;_<r.length;++_){l=u,u=r[_];const c=Math.floor(o[u]/3)*2,h=a[c],p=a[c+1],v=l*4,M=this._project(h,p,s[v+2],s[v+3]);M&&this._renderSegment(h,p,M[0],M[1],t)}return n&&n.value()}renderBounds(t){const n=t==null?t=new On:void 0;return t.rect(this.xmin,this.ymin,this.xmax-this.xmin,this.ymax-this.ymin),n&&n.value()}renderCell(t,n){const i=n==null?n=new On:void 0,o=this._clip(t);if(o===null||!o.length)return;n.moveTo(o[0],o[1]);let r=o.length;for(;o[0]===o[r-2]&&o[1]===o[r-1]&&r>1;)r-=2;for(let a=2;a<r;a+=2)(o[a]!==o[a-2]||o[a+1]!==o[a-1])&&n.lineTo(o[a],o[a+1]);return n.closePath(),i&&i.value()}*cellPolygons(){const{delaunay:{points:t}}=this;for(let n=0,i=t.length/2;n<i;++n){const o=this.cellPolygon(n);o&&(o.index=n,yield o)}}cellPolygon(t){const n=new ir;return this.renderCell(t,n),n.value()}_renderSegment(t,n,i,o,r){let a;const s=this._regioncode(t,n),l=this._regioncode(i,o);s===0&&l===0?(r.moveTo(t,n),r.lineTo(i,o)):(a=this._clipSegment(t,n,i,o,s,l))&&(r.moveTo(a[0],a[1]),r.lineTo(a[2],a[3]))}contains(t,n,i){return n=+n,n!==n||(i=+i,i!==i)?!1:this.delaunay._step(t,n,i)===t}*neighbors(t){const n=this._clip(t);if(n)for(const i of this.delaunay.neighbors(t)){const o=this._clip(i);if(o){e:for(let r=0,a=n.length;r<a;r+=2)for(let s=0,l=o.length;s<l;s+=2)if(n[r]===o[s]&&n[r+1]===o[s+1]&&n[(r+2)%a]===o[(s+l-2)%l]&&n[(r+3)%a]===o[(s+l-1)%l]){yield i;break e}}}}_cell(t){const{circumcenters:n,delaunay:{inedges:i,halfedges:o,triangles:r}}=this,a=i[t];if(a===-1)return null;const s=[];let l=a;do{const u=Math.floor(l/3);if(s.push(n[u*2],n[u*2+1]),l=l%3===2?l-2:l+1,r[l]!==t)break;l=o[l]}while(l!==a&&l!==-1);return s}_clip(t){if(t===0&&this.delaunay.hull.length===1)return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];const n=this._cell(t);if(n===null)return null;const{vectors:i}=this,o=t*4;return this._simplify(i[o]||i[o+1]?this._clipInfinite(t,n,i[o],i[o+1],i[o+2],i[o+3]):this._clipFinite(t,n))}_clipFinite(t,n){const i=n.length;let o=null,r,a,s=n[i-2],l=n[i-1],u,_=this._regioncode(s,l),c,h=0;for(let p=0;p<i;p+=2)if(r=s,a=l,s=n[p],l=n[p+1],u=_,_=this._regioncode(s,l),u===0&&_===0)c=h,h=0,o?o.push(s,l):o=[s,l];else{let v,M,g,d,b;if(u===0){if((v=this._clipSegment(r,a,s,l,u,_))===null)continue;[M,g,d,b]=v}else{if((v=this._clipSegment(s,l,r,a,_,u))===null)continue;[d,b,M,g]=v,c=h,h=this._edgecode(M,g),c&&h&&this._edge(t,c,h,o,o.length),o?o.push(M,g):o=[M,g]}c=h,h=this._edgecode(d,b),c&&h&&this._edge(t,c,h,o,o.length),o?o.push(d,b):o=[d,b]}if(o)c=h,h=this._edgecode(o[0],o[1]),c&&h&&this._edge(t,c,h,o,o.length);else if(this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2))return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];return o}_clipSegment(t,n,i,o,r,a){const s=r<a;for(s&&([t,n,i,o,r,a]=[i,o,t,n,a,r]);;){if(r===0&&a===0)return s?[i,o,t,n]:[t,n,i,o];if(r&a)return null;let l,u,_=r||a;_&8?(l=t+(i-t)*(this.ymax-n)/(o-n),u=this.ymax):_&4?(l=t+(i-t)*(this.ymin-n)/(o-n),u=this.ymin):_&2?(u=n+(o-n)*(this.xmax-t)/(i-t),l=this.xmax):(u=n+(o-n)*(this.xmin-t)/(i-t),l=this.xmin),r?(t=l,n=u,r=this._regioncode(t,n)):(i=l,o=u,a=this._regioncode(i,o))}}_clipInfinite(t,n,i,o,r,a){let s=Array.from(n),l;if((l=this._project(s[0],s[1],i,o))&&s.unshift(l[0],l[1]),(l=this._project(s[s.length-2],s[s.length-1],r,a))&&s.push(l[0],l[1]),s=this._clipFinite(t,s))for(let u=0,_=s.length,c,h=this._edgecode(s[_-2],s[_-1]);u<_;u+=2)c=h,h=this._edgecode(s[u],s[u+1]),c&&h&&(u=this._edge(t,c,h,s,u),_=s.length);else this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2)&&(s=[this.xmin,this.ymin,this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax]);return s}_edge(t,n,i,o,r){for(;n!==i;){let a,s;switch(n){case 5:n=4;continue;case 4:n=6,a=this.xmax,s=this.ymin;break;case 6:n=2;continue;case 2:n=10,a=this.xmax,s=this.ymax;break;case 10:n=8;continue;case 8:n=9,a=this.xmin,s=this.ymax;break;case 9:n=1;continue;case 1:n=5,a=this.xmin,s=this.ymin;break}(o[r]!==a||o[r+1]!==s)&&this.contains(t,a,s)&&(o.splice(r,0,a,s),r+=2)}return r}_project(t,n,i,o){let r=1/0,a,s,l;if(o<0){if(n<=this.ymin)return null;(a=(this.ymin-n)/o)<r&&(l=this.ymin,s=t+(r=a)*i)}else if(o>0){if(n>=this.ymax)return null;(a=(this.ymax-n)/o)<r&&(l=this.ymax,s=t+(r=a)*i)}if(i>0){if(t>=this.xmax)return null;(a=(this.xmax-t)/i)<r&&(s=this.xmax,l=n+(r=a)*o)}else if(i<0){if(t<=this.xmin)return null;(a=(this.xmin-t)/i)<r&&(s=this.xmin,l=n+(r=a)*o)}return[s,l]}_edgecode(t,n){return(t===this.xmin?1:t===this.xmax?2:0)|(n===this.ymin?4:n===this.ymax?8:0)}_regioncode(t,n){return(t<this.xmin?1:t>this.xmax?2:0)|(n<this.ymin?4:n>this.ymax?8:0)}_simplify(t){if(t&&t.length>4){for(let n=0;n<t.length;n+=2){const i=(n+2)%t.length,o=(n+4)%t.length;(t[n]===t[i]&&t[i]===t[o]||t[n+1]===t[i+1]&&t[i+1]===t[o+1])&&(t.splice(i,2),n-=2)}t.length||(t=null)}return t}}const Df=2*Math.PI,jn=Math.pow;function Nf(e){return e[0]}function Ff(e){return e[1]}function Of(e){const{triangles:t,coords:n}=e;for(let i=0;i<t.length;i+=3){const o=2*t[i],r=2*t[i+1],a=2*t[i+2];if((n[a]-n[o])*(n[r+1]-n[o+1])-(n[r]-n[o])*(n[a+1]-n[o+1])>1e-10)return!1}return!0}function Bf(e,t,n){return[e+Math.sin(e+t)*n,t+Math.cos(e-t)*n]}class ur{static from(t,n=Nf,i=Ff,o){return new ur("length"in t?Hf(t,n,i,o):Float64Array.from(Gf(t,n,i,o)))}constructor(t){this._delaunator=new fo(t),this.inedges=new Int32Array(t.length/2),this._hullIndex=new Int32Array(t.length/2),this.points=this._delaunator.coords,this._init()}update(){return this._delaunator.update(),this._init(),this}_init(){const t=this._delaunator,n=this.points;if(t.hull&&t.hull.length>2&&Of(t)){this.collinear=Int32Array.from({length:n.length/2},(h,p)=>p).sort((h,p)=>n[2*h]-n[2*p]||n[2*h+1]-n[2*p+1]);const l=this.collinear[0],u=this.collinear[this.collinear.length-1],_=[n[2*l],n[2*l+1],n[2*u],n[2*u+1]],c=1e-8*Math.hypot(_[3]-_[1],_[2]-_[0]);for(let h=0,p=n.length/2;h<p;++h){const v=Bf(n[2*h],n[2*h+1],c);n[2*h]=v[0],n[2*h+1]=v[1]}this._delaunator=new fo(n)}else delete this.collinear;const i=this.halfedges=this._delaunator.halfedges,o=this.hull=this._delaunator.hull,r=this.triangles=this._delaunator.triangles,a=this.inedges.fill(-1),s=this._hullIndex.fill(-1);for(let l=0,u=i.length;l<u;++l){const _=r[l%3===2?l-2:l+1];(i[l]===-1||a[_]===-1)&&(a[_]=l)}for(let l=0,u=o.length;l<u;++l)s[o[l]]=l;o.length<=2&&o.length>0&&(this.triangles=new Int32Array(3).fill(-1),this.halfedges=new Int32Array(3).fill(-1),this.triangles[0]=o[0],a[o[0]]=1,o.length===2&&(a[o[1]]=0,this.triangles[1]=o[1],this.triangles[2]=o[1]))}voronoi(t){return new Uf(this,t)}*neighbors(t){const{inedges:n,hull:i,_hullIndex:o,halfedges:r,triangles:a,collinear:s}=this;if(s){const c=s.indexOf(t);c>0&&(yield s[c-1]),c<s.length-1&&(yield s[c+1]);return}const l=n[t];if(l===-1)return;let u=l,_=-1;do{if(yield _=a[u],u=u%3===2?u-2:u+1,a[u]!==t)return;if(u=r[u],u===-1){const c=i[(o[t]+1)%i.length];c!==_&&(yield c);return}}while(u!==l)}find(t,n,i=0){if(t=+t,t!==t||(n=+n,n!==n))return-1;const o=i;let r;for(;(r=this._step(i,t,n))>=0&&r!==i&&r!==o;)i=r;return r}_step(t,n,i){const{inedges:o,hull:r,_hullIndex:a,halfedges:s,triangles:l,points:u}=this;if(o[t]===-1||!u.length)return(t+1)%(u.length>>1);let _=t,c=jn(n-u[t*2],2)+jn(i-u[t*2+1],2);const h=o[t];let p=h;do{let v=l[p];const M=jn(n-u[v*2],2)+jn(i-u[v*2+1],2);if(M<c&&(c=M,_=v),p=p%3===2?p-2:p+1,l[p]!==t)break;if(p=s[p],p===-1){if(p=r[(a[t]+1)%r.length],p!==v&&jn(n-u[p*2],2)+jn(i-u[p*2+1],2)<c)return p;break}}while(p!==h);return _}render(t){const n=t==null?t=new On:void 0,{points:i,halfedges:o,triangles:r}=this;for(let a=0,s=o.length;a<s;++a){const l=o[a];if(l<a)continue;const u=r[a]*2,_=r[l]*2;t.moveTo(i[u],i[u+1]),t.lineTo(i[_],i[_+1])}return this.renderHull(t),n&&n.value()}renderPoints(t,n){n===void 0&&(!t||typeof t.moveTo!="function")&&(n=t,t=null),n=n==null?2:+n;const i=t==null?t=new On:void 0,{points:o}=this;for(let r=0,a=o.length;r<a;r+=2){const s=o[r],l=o[r+1];t.moveTo(s+n,l),t.arc(s,l,n,0,Df)}return i&&i.value()}renderHull(t){const n=t==null?t=new On:void 0,{hull:i,points:o}=this,r=i[0]*2,a=i.length;t.moveTo(o[r],o[r+1]);for(let s=1;s<a;++s){const l=2*i[s];t.lineTo(o[l],o[l+1])}return t.closePath(),n&&n.value()}hullPolygon(){const t=new ir;return this.renderHull(t),t.value()}renderTriangle(t,n){const i=n==null?n=new On:void 0,{points:o,triangles:r}=this,a=r[t*=3]*2,s=r[t+1]*2,l=r[t+2]*2;return n.moveTo(o[a],o[a+1]),n.lineTo(o[s],o[s+1]),n.lineTo(o[l],o[l+1]),n.closePath(),i&&i.value()}*trianglePolygons(){const{triangles:t}=this;for(let n=0,i=t.length/3;n<i;++n)yield this.trianglePolygon(n)}trianglePolygon(t){const n=new ir;return this.renderTriangle(t,n),n.value()}}function Hf(e,t,n,i){const o=e.length,r=new Float64Array(o*2);for(let a=0;a<o;++a){const s=e[a];r[a*2]=t.call(i,s,a,e),r[a*2+1]=n.call(i,s,a,e)}return r}function*Gf(e,t,n,i){let o=0;for(const r of e)yield t.call(i,r,o,e),yield n.call(i,r,o,e),++o}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hs(){let e=null,t=!1,n=null,i=null;function o(r,a){n(r,a),i=e.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(o),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function kf(e){const t=new WeakMap;function n(s,l){const u=s.array,_=s.usage,c=u.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,u,_),s.onUploadCallback();let p;if(u instanceof Float32Array)p=e.FLOAT;else if(u instanceof Uint16Array)s.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=e.SHORT;else if(u instanceof Uint32Array)p=e.UNSIGNED_INT;else if(u instanceof Int32Array)p=e.INT;else if(u instanceof Int8Array)p=e.BYTE;else if(u instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:s.version,size:c}}function i(s,l,u){const _=l.array,c=l.updateRanges;if(e.bindBuffer(u,s),c.length===0)e.bufferSubData(u,0,_);else{c.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<c.length;p++){const v=c[h],M=c[p];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++h,c[h]=M)}c.length=h+1;for(let p=0,v=c.length;p<v;p++){const M=c[p];e.bufferSubData(u,M.start*_.BYTES_PER_ELEMENT,_,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(e.deleteBuffer(l.buffer),t.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const _=t.get(s);(!_||_.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const u=t.get(s);if(u===void 0)t.set(s,n(s,l));else if(u.version<s.version){if(u.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,s,l),u.version=s.version}}return{get:o,remove:r,update:a}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tu=`#ifdef USE_IRIDESCENCE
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
#endif`,nu=`#ifdef USE_BUMPMAP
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uu=`#define PI 3.141592653589793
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
} // validated`,du=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hu=`vec3 transformedNormal = objectNormal;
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
#endif`,pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Su=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ru=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cu=`#ifdef USE_GRADIENTMAP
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
}`,Lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uu=`uniform bool receiveShadow;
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
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ou=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hu=`PhysicalMaterial material;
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
#endif`,Gu=`struct PhysicalMaterial {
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
}`,ku=`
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
#endif`,Vu=`#if defined( RE_IndirectDiffuse )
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
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zu=`#if defined( USE_POINTS_UV )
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
#endif`,Ju=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,td=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`#ifdef USE_MORPHTARGETS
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
#endif`,od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ad=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fd=`#ifdef USE_NORMALMAP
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
#endif`,ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,md=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Md=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rd=`float getShadowMask() {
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
}`,yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wd=`#ifdef USE_SKINNING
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
#endif`,Cd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ld=`#ifdef USE_SKINNING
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
#endif`,Pd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Id=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ud=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nd=`#ifdef USE_TRANSMISSION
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
#endif`,Fd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vd=`uniform sampler2D t2D;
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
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
}`,qd=`#if DEPTH_PACKING == 3200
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
}`,$d=`#define DISTANCE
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
}`,jd=`#define DISTANCE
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`uniform float scale;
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
}`,eh=`uniform vec3 diffuse;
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
}`,th=`#include <common>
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
}`,nh=`uniform vec3 diffuse;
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
}`,ih=`#define LAMBERT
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
}`,oh=`#define LAMBERT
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
}`,rh=`#define MATCAP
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
}`,ah=`#define MATCAP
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
}`,sh=`#define NORMAL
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
}`,lh=`#define NORMAL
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
}`,ch=`#define PHONG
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
}`,fh=`#define PHONG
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
}`,uh=`#define STANDARD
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
}`,dh=`#define STANDARD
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
}`,hh=`#define TOON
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
}`,ph=`#define TOON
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
}`,_h=`uniform float size;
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
}`,mh=`uniform vec3 diffuse;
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
}`,gh=`#include <common>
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
}`,vh=`uniform vec3 color;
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
}`,Sh=`uniform float rotation;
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
}`,xh=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Vf,alphahash_pars_fragment:zf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:Yf,alphatest_pars_fragment:Kf,aomap_fragment:qf,aomap_pars_fragment:$f,batching_pars_vertex:jf,batching_vertex:Zf,begin_vertex:Jf,beginnormal_vertex:Qf,bsdfs:eu,iridescence_fragment:tu,bumpmap_pars_fragment:nu,clipping_planes_fragment:iu,clipping_planes_pars_fragment:ou,clipping_planes_pars_vertex:ru,clipping_planes_vertex:au,color_fragment:su,color_pars_fragment:lu,color_pars_vertex:cu,color_vertex:fu,common:uu,cube_uv_reflection_fragment:du,defaultnormal_vertex:hu,displacementmap_pars_vertex:pu,displacementmap_vertex:_u,emissivemap_fragment:mu,emissivemap_pars_fragment:gu,colorspace_fragment:vu,colorspace_pars_fragment:Su,envmap_fragment:xu,envmap_common_pars_fragment:Eu,envmap_pars_fragment:Mu,envmap_pars_vertex:Tu,envmap_physical_pars_fragment:Du,envmap_vertex:Au,fog_vertex:bu,fog_pars_vertex:Ru,fog_fragment:yu,fog_pars_fragment:wu,gradientmap_pars_fragment:Cu,lightmap_pars_fragment:Lu,lights_lambert_fragment:Pu,lights_lambert_pars_fragment:Iu,lights_pars_begin:Uu,lights_toon_fragment:Nu,lights_toon_pars_fragment:Fu,lights_phong_fragment:Ou,lights_phong_pars_fragment:Bu,lights_physical_fragment:Hu,lights_physical_pars_fragment:Gu,lights_fragment_begin:ku,lights_fragment_maps:Vu,lights_fragment_end:zu,logdepthbuf_fragment:Wu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:Yu,logdepthbuf_vertex:Ku,map_fragment:qu,map_pars_fragment:$u,map_particle_fragment:ju,map_particle_pars_fragment:Zu,metalnessmap_fragment:Ju,metalnessmap_pars_fragment:Qu,morphinstance_vertex:ed,morphcolor_vertex:td,morphnormal_vertex:nd,morphtarget_pars_vertex:id,morphtarget_vertex:od,normal_fragment_begin:rd,normal_fragment_maps:ad,normal_pars_fragment:sd,normal_pars_vertex:ld,normal_vertex:cd,normalmap_pars_fragment:fd,clearcoat_normal_fragment_begin:ud,clearcoat_normal_fragment_maps:dd,clearcoat_pars_fragment:hd,iridescence_pars_fragment:pd,opaque_fragment:_d,packing:md,premultiplied_alpha_fragment:gd,project_vertex:vd,dithering_fragment:Sd,dithering_pars_fragment:xd,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:Md,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ad,shadowmap_vertex:bd,shadowmask_pars_fragment:Rd,skinbase_vertex:yd,skinning_pars_vertex:wd,skinning_vertex:Cd,skinnormal_vertex:Ld,specularmap_fragment:Pd,specularmap_pars_fragment:Id,tonemapping_fragment:Ud,tonemapping_pars_fragment:Dd,transmission_fragment:Nd,transmission_pars_fragment:Fd,uv_pars_fragment:Od,uv_pars_vertex:Bd,uv_vertex:Hd,worldpos_vertex:Gd,background_vert:kd,background_frag:Vd,backgroundCube_vert:zd,backgroundCube_frag:Wd,cube_vert:Xd,cube_frag:Yd,depth_vert:Kd,depth_frag:qd,distanceRGBA_vert:$d,distanceRGBA_frag:jd,equirect_vert:Zd,equirect_frag:Jd,linedashed_vert:Qd,linedashed_frag:eh,meshbasic_vert:th,meshbasic_frag:nh,meshlambert_vert:ih,meshlambert_frag:oh,meshmatcap_vert:rh,meshmatcap_frag:ah,meshnormal_vert:sh,meshnormal_frag:lh,meshphong_vert:ch,meshphong_frag:fh,meshphysical_vert:uh,meshphysical_frag:dh,meshtoon_vert:hh,meshtoon_frag:ph,points_vert:_h,points_frag:mh,shadow_vert:gh,shadow_frag:vh,sprite_vert:Sh,sprite_frag:xh},xe={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},cn={basic:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:jt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:jt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:jt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:jt([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:jt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:jt([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:jt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:jt([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:jt([xe.common,xe.displacementmap,{referencePosition:{value:new Ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:jt([xe.lights,xe.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};cn.physical={uniforms:jt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ki={r:0,b:0,g:0},Un=new Is,Eh=new oi;function Mh(e,t,n,i,o,r,a){const s=new Tt(0);let l=r===!0?0:1,u,_,c=null,h=0,p=null;function v(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?n:t).get(w)),w}function M(y){let w=!1;const k=v(y);k===null?d(s,l):k&&k.isColor&&(d(k,1),w=!0);const N=e.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(y,w){const k=v(w);k&&(k.isCubeTexture||k.mapping===go)?(_===void 0&&(_=new gn(new Ps(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:aa(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(N,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),Un.copy(w.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),_.material.uniforms.envMap.value=k,_.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Eh.makeRotationFromEuler(Un)),_.material.toneMapped=Pt.getTransfer(k.colorSpace)!==Mt,(c!==k||h!==k.version||p!==e.toneMapping)&&(_.material.needsUpdate=!0,c=k,h=k.version,p=e.toneMapping),_.layers.enableAll(),y.unshift(_,_.geometry,_.material,0,0,null)):k&&k.isTexture&&(u===void 0&&(u=new gn(new sr(2,2),new wn({name:"BackgroundMaterial",uniforms:aa(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(u)),u.material.uniforms.t2D.value=k,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=Pt.getTransfer(k.colorSpace)!==Mt,k.matrixAutoUpdate===!0&&k.updateMatrix(),u.material.uniforms.uvTransform.value.copy(k.matrix),(c!==k||h!==k.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,c=k,h=k.version,p=e.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function d(y,w){y.getRGB(ki,Ls(e)),i.buffers.color.setClear(ki.r,ki.g,ki.b,w,a)}function b(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,w=1){s.set(y),l=w,d(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(s,l)},render:M,addToRenderList:g,dispose:b}}function Th(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=h(null);let r=o,a=!1;function s(m,T,P,H,X){let Y=!1;const G=c(H,P,T);r!==G&&(r=G,u(r.object)),Y=p(m,H,P,X),Y&&v(m,H,P,X),X!==null&&t.update(X,e.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(m,T,P,H),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return e.createVertexArray()}function u(m){return e.bindVertexArray(m)}function _(m){return e.deleteVertexArray(m)}function c(m,T,P){const H=P.wireframe===!0;let X=i[m.id];X===void 0&&(X={},i[m.id]=X);let Y=X[T.id];Y===void 0&&(Y={},X[T.id]=Y);let G=Y[H];return G===void 0&&(G=h(l()),Y[H]=G),G}function h(m){const T=[],P=[],H=[];for(let X=0;X<n;X++)T[X]=0,P[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:H,object:m,attributes:{},index:null}}function p(m,T,P,H){const X=r.attributes,Y=T.attributes;let G=0;const Q=P.getAttributes();for(const Z in Q)if(Q[Z].location>=0){const be=X[Z];let Ne=Y[Z];if(Ne===void 0&&(Z==="instanceMatrix"&&m.instanceMatrix&&(Ne=m.instanceMatrix),Z==="instanceColor"&&m.instanceColor&&(Ne=m.instanceColor)),be===void 0||be.attribute!==Ne||Ne&&be.data!==Ne.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function v(m,T,P,H){const X={},Y=T.attributes;let G=0;const Q=P.getAttributes();for(const Z in Q)if(Q[Z].location>=0){let be=Y[Z];be===void 0&&(Z==="instanceMatrix"&&m.instanceMatrix&&(be=m.instanceMatrix),Z==="instanceColor"&&m.instanceColor&&(be=m.instanceColor));const Ne={};Ne.attribute=be,be&&be.data&&(Ne.data=be.data),X[Z]=Ne,G++}r.attributes=X,r.attributesNum=G,r.index=H}function M(){const m=r.newAttributes;for(let T=0,P=m.length;T<P;T++)m[T]=0}function g(m){d(m,0)}function d(m,T){const P=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;P[m]=1,H[m]===0&&(e.enableVertexAttribArray(m),H[m]=1),X[m]!==T&&(e.vertexAttribDivisor(m,T),X[m]=T)}function b(){const m=r.newAttributes,T=r.enabledAttributes;for(let P=0,H=T.length;P<H;P++)T[P]!==m[P]&&(e.disableVertexAttribArray(P),T[P]=0)}function y(m,T,P,H,X,Y,G){G===!0?e.vertexAttribIPointer(m,T,P,X,Y):e.vertexAttribPointer(m,T,P,H,X,Y)}function w(m,T,P,H){M();const X=H.attributes,Y=P.getAttributes(),G=T.defaultAttributeValues;for(const Q in Y){const Z=Y[Q];if(Z.location>=0){let ce=X[Q];if(ce===void 0&&(Q==="instanceMatrix"&&m.instanceMatrix&&(ce=m.instanceMatrix),Q==="instanceColor"&&m.instanceColor&&(ce=m.instanceColor)),ce!==void 0){const be=ce.normalized,Ne=ce.itemSize,Xe=t.get(ce);if(Xe===void 0)continue;const ft=Xe.buffer,ee=Xe.type,pe=Xe.bytesPerElement,Ie=ee===e.INT||ee===e.UNSIGNED_INT||ce.gpuType===bs;if(ce.isInterleavedBufferAttribute){const Te=ce.data,ke=Te.stride,tt=ce.offset;if(Te.isInstancedInterleavedBuffer){for(let Ge=0;Ge<Z.locationSize;Ge++)d(Z.location+Ge,Te.meshPerAttribute);m.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ge=0;Ge<Z.locationSize;Ge++)g(Z.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let Ge=0;Ge<Z.locationSize;Ge++)y(Z.location+Ge,Ne/Z.locationSize,ee,be,ke*pe,(tt+Ne/Z.locationSize*Ge)*pe,Ie)}else{if(ce.isInstancedBufferAttribute){for(let Te=0;Te<Z.locationSize;Te++)d(Z.location+Te,ce.meshPerAttribute);m.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Te=0;Te<Z.locationSize;Te++)g(Z.location+Te);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let Te=0;Te<Z.locationSize;Te++)y(Z.location+Te,Ne/Z.locationSize,ee,be,Ne*pe,Ne/Z.locationSize*Te*pe,Ie)}}else if(G!==void 0){const be=G[Q];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(Z.location,be);break;case 3:e.vertexAttrib3fv(Z.location,be);break;case 4:e.vertexAttrib4fv(Z.location,be);break;default:e.vertexAttrib1fv(Z.location,be)}}}}b()}function k(){O();for(const m in i){const T=i[m];for(const P in T){const H=T[P];for(const X in H)_(H[X].object),delete H[X];delete T[P]}delete i[m]}}function N(m){if(i[m.id]===void 0)return;const T=i[m.id];for(const P in T){const H=T[P];for(const X in H)_(H[X].object),delete H[X];delete T[P]}delete i[m.id]}function I(m){for(const T in i){const P=i[T];if(P[m.id]===void 0)continue;const H=P[m.id];for(const X in H)_(H[X].object),delete H[X];delete P[m.id]}}function O(){S(),a=!0,r!==o&&(r=o,u(r.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:O,resetDefaultState:S,dispose:k,releaseStatesOfGeometry:N,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:g,disableUnusedAttributes:b}}function Ah(e,t,n){let i;function o(u){i=u}function r(u,_){e.drawArrays(i,u,_),n.update(_,i,1)}function a(u,_,c){c!==0&&(e.drawArraysInstanced(i,u,_,c),n.update(_,i,c))}function s(u,_,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,_,0,c);let p=0;for(let v=0;v<c;v++)p+=_[v];n.update(p,i,1)}function l(u,_,c,h){if(c===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<u.length;v++)a(u[v],_[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(i,u,0,_,0,h,0,c);let v=0;for(let M=0;M<c;M++)v+=_[M]*h[M];n.update(v,i,1)}}this.setMode=o,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function bh(e,t,n,i){let o;function r(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");o=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(I){return!(I!==an&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(I){const O=I===_o&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==yn&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==bn&&!O)}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const _=l(u);_!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",_,"instead."),u=_);const c=n.logarithmicDepthBuffer===!0,h=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),k=v>0,N=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:u,logarithmicDepthBuffer:c,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:k,maxSamples:N}}function Rh(e){const t=this;let n=null,i=0,o=!1,r=!1;const a=new zl,s=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){const p=c.length!==0||h||i!==0||o;return o=h,i=c.length,p},this.beginShadows=function(){r=!0,_(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,h){n=_(c,h,0)},this.setState=function(c,h,p){const v=c.clippingPlanes,M=c.clipIntersection,g=c.clipShadows,d=e.get(c);if(!o||v===null||v.length===0||r&&!g)r?_(null):u();else{const b=r?0:i,y=b*4;let w=d.clippingState||null;l.value=w,w=_(v,h,y,p);for(let k=0;k!==y;++k)w[k]=n[k];d.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function _(c,h,p,v){const M=c!==null?c.length:0;let g=null;if(M!==0){if(g=l.value,v!==!0||g===null){const d=p+M*4,b=h.matrixWorldInverse;s.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,w=p;y!==M;++y,w+=4)a.copy(c[y]).applyMatrix4(b,s),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function yh(e){let t=new WeakMap;function n(a,s){return s===Jo?a.mapping=bi:s===Qo&&(a.mapping=ri),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Jo||s===Qo)if(t.has(a)){const l=t.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const u=new ac(l.height);return u.fromEquirectangularTexture(e,a),t.set(a,u),a.addEventListener("dispose",o),n(u.texture,a.mapping)}else return null}}return a}function o(a){const s=a.target;s.removeEventListener("dispose",o);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ii=4,wa=[.125,.215,.35,.446,.526,.582],Fn=20,Oo=new Ds,Ca=new Tt;let Bo=null,Ho=0,Go=0,ko=!1;const Nn=(1+Math.sqrt(5))/2,Zn=1/Nn,La=[new Ve(-Nn,Zn,0),new Ve(Nn,Zn,0),new Ve(-Zn,0,Nn),new Ve(Zn,0,Nn),new Ve(0,Nn,-Zn),new Ve(0,Nn,Zn),new Ve(-1,1,-1),new Ve(1,1,-1),new Ve(-1,1,1),new Ve(1,1,1)],wh=new Ve;class Pa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,o=100,r={}){const{size:a=256,position:s=wh}=r;Bo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,o,l,s),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Da(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ua(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bo,Ho,Go),this._renderer.xr.enabled=ko,t.scissorTest=!1,Vi(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===bi||t.mapping===ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:_o,format:an,colorSpace:mo,depthBuffer:!1},o=Ia(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ia(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ch(r)),this._blurMaterial=Lh(r,t,n)}return o}_compileMaterial(t){const n=new gn(this._lodPlanes[0],t);this._renderer.compile(n,Oo)}_sceneToCubeUV(t,n,i,o,r){const l=new ji(90,1,n,i),u=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,p=c.toneMapping;c.getClearColor(Ca),c.toneMapping=Rn,c.autoClear=!1;const v=new fc({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),M=new gn(new Ps,v);let g=!1;const d=t.background;d?d.isColor&&(v.color.copy(d),t.background=null,g=!0):(v.color.copy(Ca),g=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,u[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+_[b],r.y,r.z)):y===1?(l.up.set(0,0,u[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+_[b],r.z)):(l.up.set(0,u[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+_[b]));const w=this._cubeSize;Vi(o,y*w,b>2?w:0,w,w),c.setRenderTarget(o),g&&c.render(M,l),c.render(t,l)}M.geometry.dispose(),M.material.dispose(),c.toneMapping=p,c.autoClear=h,t.background=d}_textureToCubeUV(t,n){const i=this._renderer,o=t.mapping===bi||t.mapping===ri;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Da()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ua());const r=o?this._cubemapMaterial:this._equirectMaterial,a=new gn(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=t;const l=this._cubeSize;Vi(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Oo)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=La[(o-r-1)%La.length];this._blur(t,r-1,r,a,s)}n.autoClear=i}_blur(t,n,i,o,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,o,"latitudinal",r),this._halfBlur(a,t,i,i,o,"longitudinal",r)}_halfBlur(t,n,i,o,r,a,s){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,c=new gn(this._lodPlanes[o],u),h=u.uniforms,p=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Fn-1),M=r/v,g=isFinite(r)?1+Math.floor(_*M):Fn;g>Fn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fn}`);const d=[];let b=0;for(let I=0;I<Fn;++I){const O=I/M,S=Math.exp(-O*O/2);d.push(S),I===0?b+=S:I<g&&(b+=2*S)}for(let I=0;I<d.length;I++)d[I]=d[I]/b;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=d,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:y}=this;h.dTheta.value=v,h.mipInt.value=y-i;const w=this._sizeLods[o],k=3*w*(o>y-ii?o-y+ii:0),N=4*(this._cubeSize-w);Vi(n,k,N,3*w,2*w),l.setRenderTarget(n),l.render(c,Oo)}}function Ch(e){const t=[],n=[],i=[];let o=e;const r=e-ii+1+wa.length;for(let a=0;a<r;a++){const s=Math.pow(2,o);n.push(s);let l=1/s;a>e-ii?l=wa[a-e+ii-1]:a===0&&(l=0),i.push(l);const u=1/(s-2),_=-u,c=1+u,h=[_,_,c,_,c,c,_,_,c,c,_,c],p=6,v=6,M=3,g=2,d=1,b=new Float32Array(M*v*p),y=new Float32Array(g*v*p),w=new Float32Array(d*v*p);for(let N=0;N<p;N++){const I=N%3*2/3-1,O=N>2?0:-1,S=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];b.set(S,M*v*N),y.set(h,g*v*N);const m=[N,N,N,N,N,N];w.set(m,d*v*N)}const k=new xs;k.setAttribute("position",new Zi(b,M)),k.setAttribute("uv",new Zi(y,g)),k.setAttribute("faceIndex",new Zi(w,d)),t.push(k),o>ii&&o--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ia(e,t,n){const i=new on(e,t,n);return i.texture.mapping=go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vi(e,t,n,i,o){e.viewport.set(t,n,i,o),e.scissor.set(t,n,i,o)}function Lh(e,t,n){const i=new Float32Array(Fn),o=new Ve(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Fn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:dr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ua(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Da(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function dr(){return`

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
	`}function Ph(e){let t=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,u=l===Jo||l===Qo,_=l===bi||l===ri;if(u||_){let c=t.get(s);const h=c!==void 0?c.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==h)return n===null&&(n=new Pa(e)),c=u?n.fromEquirectangular(s,c):n.fromCubemap(s,c),c.texture.pmremVersion=s.pmremVersion,t.set(s,c),c.texture;if(c!==void 0)return c.texture;{const p=s.image;return u&&p&&p.height>0||_&&p&&o(p)?(n===null&&(n=new Pa(e)),c=u?n.fromEquirectangular(s):n.fromCubemap(s),c.texture.pmremVersion=s.pmremVersion,t.set(s,c),s.addEventListener("dispose",r),c.texture):null}}}return s}function o(s){let l=0;const u=6;for(let _=0;_<u;_++)s[_]!==void 0&&l++;return l===u}function r(s){const l=s.target;l.removeEventListener("dispose",r);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function Ih(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return t[i]=o,o}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const o=n(i);return o===null&&$i("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Uh(e,t,n,i){const o={},r=new WeakMap;function a(c){const h=c.target;h.index!==null&&t.remove(h.index);for(const v in h.attributes)t.remove(h.attributes[v]);h.removeEventListener("dispose",a),delete o[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function s(c,h){return o[h.id]===!0||(h.addEventListener("dispose",a),o[h.id]=!0,n.memory.geometries++),h}function l(c){const h=c.attributes;for(const p in h)t.update(h[p],e.ARRAY_BUFFER)}function u(c){const h=[],p=c.index,v=c.attributes.position;let M=0;if(p!==null){const b=p.array;M=p.version;for(let y=0,w=b.length;y<w;y+=3){const k=b[y+0],N=b[y+1],I=b[y+2];h.push(k,N,N,I,I,k)}}else if(v!==void 0){const b=v.array;M=v.version;for(let y=0,w=b.length/3-1;y<w;y+=3){const k=y+0,N=y+1,I=y+2;h.push(k,N,N,I,I,k)}}else return;const g=new(hc(h)?uc:dc)(h,1);g.version=M;const d=r.get(c);d&&t.remove(d),r.set(c,g)}function _(c){const h=r.get(c);if(h){const p=c.index;p!==null&&h.version<p.version&&u(c)}else u(c);return r.get(c)}return{get:s,update:l,getWireframeAttribute:_}}function Dh(e,t,n){let i;function o(h){i=h}let r,a;function s(h){r=h.type,a=h.bytesPerElement}function l(h,p){e.drawElements(i,p,r,h*a),n.update(p,i,1)}function u(h,p,v){v!==0&&(e.drawElementsInstanced(i,p,r,h*a,v),n.update(p,i,v))}function _(h,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,v);let g=0;for(let d=0;d<v;d++)g+=p[d];n.update(g,i,1)}function c(h,p,v,M){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<h.length;d++)u(h[d]/a,p[d],M[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,M,0,v);let d=0;for(let b=0;b<v;b++)d+=p[b]*M[b];n.update(d,i,1)}}this.setMode=o,this.setIndex=s,this.render=l,this.renderInstances=u,this.renderMultiDraw=_,this.renderMultiDrawInstances=c}function Nh(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,s){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=s*(r/3);break;case e.LINES:n.lines+=s*(r/2);break;case e.LINE_STRIP:n.lines+=s*(r-1);break;case e.LINE_LOOP:n.lines+=s*r;break;case e.POINTS:n.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:i}}function Fh(e,t,n){const i=new WeakMap,o=new Jt;function r(a,s,l){const u=a.morphTargetInfluences,_=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=_!==void 0?_.length:0;let h=i.get(s);if(h===void 0||h.count!==c){let S=function(){I.dispose(),i.delete(s),s.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();const p=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,M=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],d=s.morphAttributes.normal||[],b=s.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),M===!0&&(y=3);let w=s.attributes.position.count*y,k=1;w>t.maxTextureSize&&(k=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const N=new Float32Array(w*k*4*c),I=new Cs(N,w,k,c);I.type=bn,I.needsUpdate=!0;const O=y*4;for(let m=0;m<c;m++){const T=g[m],P=d[m],H=b[m],X=w*k*4*m;for(let Y=0;Y<T.count;Y++){const G=Y*O;p===!0&&(o.fromBufferAttribute(T,Y),N[X+G+0]=o.x,N[X+G+1]=o.y,N[X+G+2]=o.z,N[X+G+3]=0),v===!0&&(o.fromBufferAttribute(P,Y),N[X+G+4]=o.x,N[X+G+5]=o.y,N[X+G+6]=o.z,N[X+G+7]=0),M===!0&&(o.fromBufferAttribute(H,Y),N[X+G+8]=o.x,N[X+G+9]=o.y,N[X+G+10]=o.z,N[X+G+11]=H.itemSize===4?o.w:1)}}h={count:c,texture:I,size:new yt(w,k)},i.set(s,h),s.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let M=0;M<u.length;M++)p+=u[M];const v=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function Oh(e,t,n,i){let o=new WeakMap;function r(l){const u=i.render.frame,_=l.geometry,c=t.get(l,_);if(o.get(c)!==u&&(t.update(c),o.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),o.get(l)!==u&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),o.set(l,u))),l.isSkinnedMesh){const h=l.skeleton;o.get(h)!==u&&(h.update(),o.set(h,u))}return c}function a(){o=new WeakMap}function s(l){const u=l.target;u.removeEventListener("dispose",s),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:a}}const Gs=new As,Na=new vs(1,1),ks=new Cs,Vs=new Ac,zs=new Tc,Fa=[],Oa=[],Ba=new Float32Array(16),Ha=new Float32Array(9),Ga=new Float32Array(4);function li(e,t,n){const i=e[0];if(i<=0||i>0)return e;const o=t*n;let r=Fa[o];if(r===void 0&&(r=new Float32Array(o),Fa[o]=r),t!==0){i.toArray(r,0);for(let a=1,s=0;a!==t;++a)s+=n,e[a].toArray(r,s)}return r}function Ft(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ot(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function xo(e,t){let n=Oa[t];n===void 0&&(n=new Int32Array(t),Oa[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Bh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Hh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ft(n,t))return;e.uniform2fv(this.addr,t),Ot(n,t)}}function Gh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ft(n,t))return;e.uniform3fv(this.addr,t),Ot(n,t)}}function kh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ft(n,t))return;e.uniform4fv(this.addr,t),Ot(n,t)}}function Vh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ot(n,t)}else{if(Ft(n,i))return;Ga.set(i),e.uniformMatrix2fv(this.addr,!1,Ga),Ot(n,i)}}function zh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ot(n,t)}else{if(Ft(n,i))return;Ha.set(i),e.uniformMatrix3fv(this.addr,!1,Ha),Ot(n,i)}}function Wh(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ft(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ot(n,t)}else{if(Ft(n,i))return;Ba.set(i),e.uniformMatrix4fv(this.addr,!1,Ba),Ot(n,i)}}function Xh(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Yh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ft(n,t))return;e.uniform2iv(this.addr,t),Ot(n,t)}}function Kh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ft(n,t))return;e.uniform3iv(this.addr,t),Ot(n,t)}}function qh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ft(n,t))return;e.uniform4iv(this.addr,t),Ot(n,t)}}function $h(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function jh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ft(n,t))return;e.uniform2uiv(this.addr,t),Ot(n,t)}}function Zh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ft(n,t))return;e.uniform3uiv(this.addr,t),Ot(n,t)}}function Jh(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ft(n,t))return;e.uniform4uiv(this.addr,t),Ot(n,t)}}function Qh(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(Na.compareFunction=Ss,r=Na):r=Gs,n.setTexture2D(t||r,o)}function ep(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture3D(t||Vs,o)}function tp(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTextureCube(t||zs,o)}function np(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture2DArray(t||ks,o)}function ip(e){switch(e){case 5126:return Bh;case 35664:return Hh;case 35665:return Gh;case 35666:return kh;case 35674:return Vh;case 35675:return zh;case 35676:return Wh;case 5124:case 35670:return Xh;case 35667:case 35671:return Yh;case 35668:case 35672:return Kh;case 35669:case 35673:return qh;case 5125:return $h;case 36294:return jh;case 36295:return Zh;case 36296:return Jh;case 35678:case 36198:case 36298:case 36306:case 35682:return Qh;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return np}}function op(e,t){e.uniform1fv(this.addr,t)}function rp(e,t){const n=li(t,this.size,2);e.uniform2fv(this.addr,n)}function ap(e,t){const n=li(t,this.size,3);e.uniform3fv(this.addr,n)}function sp(e,t){const n=li(t,this.size,4);e.uniform4fv(this.addr,n)}function lp(e,t){const n=li(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cp(e,t){const n=li(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fp(e,t){const n=li(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function up(e,t){e.uniform1iv(this.addr,t)}function dp(e,t){e.uniform2iv(this.addr,t)}function hp(e,t){e.uniform3iv(this.addr,t)}function pp(e,t){e.uniform4iv(this.addr,t)}function _p(e,t){e.uniform1uiv(this.addr,t)}function mp(e,t){e.uniform2uiv(this.addr,t)}function gp(e,t){e.uniform3uiv(this.addr,t)}function vp(e,t){e.uniform4uiv(this.addr,t)}function Sp(e,t,n){const i=this.cache,o=t.length,r=xo(n,o);Ft(i,r)||(e.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==o;++a)n.setTexture2D(t[a]||Gs,r[a])}function xp(e,t,n){const i=this.cache,o=t.length,r=xo(n,o);Ft(i,r)||(e.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==o;++a)n.setTexture3D(t[a]||Vs,r[a])}function Ep(e,t,n){const i=this.cache,o=t.length,r=xo(n,o);Ft(i,r)||(e.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==o;++a)n.setTextureCube(t[a]||zs,r[a])}function Mp(e,t,n){const i=this.cache,o=t.length,r=xo(n,o);Ft(i,r)||(e.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==o;++a)n.setTexture2DArray(t[a]||ks,r[a])}function Tp(e){switch(e){case 5126:return op;case 35664:return rp;case 35665:return ap;case 35666:return sp;case 35674:return lp;case 35675:return cp;case 35676:return fp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return hp;case 35669:case 35673:return pp;case 5125:return _p;case 36294:return mp;case 36295:return gp;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return Mp}}class Ap{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ip(n.type)}}class bp{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Tp(n.type)}}class Rp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const o=this.seq;for(let r=0,a=o.length;r!==a;++r){const s=o[r];s.setValue(t,n[s.id],i)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function ka(e,t){e.seq.push(t),e.map[t.id]=t}function yp(e,t,n){const i=e.name,o=i.length;for(Vo.lastIndex=0;;){const r=Vo.exec(i),a=Vo.lastIndex;let s=r[1];const l=r[2]==="]",u=r[3];if(l&&(s=s|0),u===void 0||u==="["&&a+2===o){ka(n,u===void 0?new Ap(s,e,t):new bp(s,e,t));break}else{let c=n.map[s];c===void 0&&(c=new Rp(s),ka(n,c)),n=c}}}class Qi{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=t.getActiveUniform(n,o),a=t.getUniformLocation(n,r.name);yp(r,a,this)}}setValue(t,n,i,o){const r=this.map[n];r!==void 0&&r.setValue(t,i,o)}setOptional(t,n,i){const o=n[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,n,i,o){for(let r=0,a=n.length;r!==a;++r){const s=n[r],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,o)}}static seqWithValue(t,n){const i=[];for(let o=0,r=t.length;o!==r;++o){const a=t[o];a.id in n&&i.push(a)}return i}}function Va(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const wp=37297;let Cp=0;function Lp(e,t){const n=e.split(`
`),i=[],o=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=o;a<r;a++){const s=a+1;i.push(`${s===t?">":" "} ${s}: ${n[a]}`)}return i.join(`
`)}const za=new ct;function Pp(e){Pt._getMatrix(za,Pt.workingColorSpace,e);const t=`mat3( ${za.elements.map(n=>n.toFixed(4))} )`;switch(Pt.getTransfer(e)){case Us:return[t,"LinearTransferOETF"];case Mt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Wa(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=e.getShaderInfoLog(t).trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return n.toUpperCase()+`

`+o+`

`+Lp(e.getShaderSource(t),a)}else return o}function Ip(e,t){const n=Pp(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Up(e,t){let n;switch(t){case Mc:n="Linear";break;case Ec:n="Reinhard";break;case xc:n="Cineon";break;case Sc:n="ACESFilmic";break;case vc:n="AgX";break;case gc:n="Neutral";break;case mc:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const zi=new Ve;function Dp(){Pt.getLuminanceCoefficients(zi);const e=zi.x.toFixed(4),t=zi.y.toFixed(4),n=zi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Np(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Si).join(`
`)}function Fp(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Op(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=e.getActiveAttrib(t,o),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:s}}return n}function Si(e){return e!==""}function Xa(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ya(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function or(e){return e.replace(Bp,Gp)}const Hp=new Map;function Gp(e,t){let n=Ze[t];if(n===void 0){const i=Hp.get(t);if(i!==void 0)n=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return or(n)}const kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ka(e){return e.replace(kp,Vp)}function Vp(e,t,n,i){let o="";for(let r=parseInt(t);r<parseInt(n);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function qa(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function zp(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Es?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Wp(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case bi:case ri:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xp(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ri:t="ENVMAP_MODE_REFRACTION";break}return t}function Yp(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case yc:t="ENVMAP_BLENDING_MIX";break;case Rc:t="ENVMAP_BLENDING_ADD";break}return t}function Kp(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function qp(e,t,n,i){const o=e.getContext(),r=n.defines;let a=n.vertexShader,s=n.fragmentShader;const l=zp(n),u=Wp(n),_=Xp(n),c=Yp(n),h=Kp(n),p=Np(n),v=Fp(r),M=o.createProgram();let g,d,b=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Si).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Si).join(`
`),d.length>0&&(d+=`
`)):(g=[qa(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Si).join(`
`),d=[qa(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+_:"",n.envMap?"#define "+c:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Rn?"#define TONE_MAPPING":"",n.toneMapping!==Rn?Ze.tonemapping_pars_fragment:"",n.toneMapping!==Rn?Up("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ip("linearToOutputTexel",n.outputColorSpace),Dp(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Si).join(`
`)),a=or(a),a=Xa(a,n),a=Ya(a,n),s=or(s),s=Xa(s,n),s=Ya(s,n),a=Ka(a),s=Ka(s),n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",n.glslVersion===la?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===la?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=b+g+a,w=b+d+s,k=Va(o,o.VERTEX_SHADER,y),N=Va(o,o.FRAGMENT_SHADER,w);o.attachShader(M,k),o.attachShader(M,N),n.index0AttributeName!==void 0?o.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function I(T){if(e.debug.checkShaderErrors){const P=o.getProgramInfoLog(M).trim(),H=o.getShaderInfoLog(k).trim(),X=o.getShaderInfoLog(N).trim();let Y=!0,G=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(Y=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,M,k,N);else{const Q=Wa(o,k,"vertex"),Z=Wa(o,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+Q+`
`+Z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(G=!1);G&&(T.diagnostics={runnable:Y,programLog:P,vertexShader:{log:H,prefix:g},fragmentShader:{log:X,prefix:d}})}o.deleteShader(k),o.deleteShader(N),O=new Qi(o,M),S=Op(o,M)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let m=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=o.getProgramParameter(M,wp)),m},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cp++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=k,this.fragmentShader=N,this}let $p=0;class jp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Zp(t),n.set(t,i)),i}}class Zp{constructor(t){this.id=$p++,this.code=t,this.usedTimes=0}}function Jp(e,t,n,i,o,r,a){const s=new pc,l=new jp,u=new Set,_=[],c=o.logarithmicDepthBuffer,h=o.vertexTextures;let p=o.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return u.add(S),S===0?"uv":`uv${S}`}function g(S,m,T,P,H){const X=P.fog,Y=H.geometry,G=S.isMeshStandardMaterial?P.environment:null,Q=(S.isMeshStandardMaterial?n:t).get(S.envMap||G),Z=Q&&Q.mapping===go?Q.image.height:null,ce=v[S.type];S.precision!==null&&(p=o.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ne=be!==void 0?be.length:0;let Xe=0;Y.morphAttributes.position!==void 0&&(Xe=1),Y.morphAttributes.normal!==void 0&&(Xe=2),Y.morphAttributes.color!==void 0&&(Xe=3);let ft,ee,pe,Ie;if(ce){const rt=cn[ce];ft=rt.vertexShader,ee=rt.fragmentShader}else ft=S.vertexShader,ee=S.fragmentShader,l.update(S),pe=l.getVertexShaderID(S),Ie=l.getFragmentShaderID(S);const Te=e.getRenderTarget(),ke=e.state.buffers.depth.getReversed(),tt=H.isInstancedMesh===!0,Ge=H.isBatchedMesh===!0,dt=!!S.map,gt=!!S.matcap,Qe=!!Q,B=!!S.aoMap,zt=!!S.lightMap,et=!!S.bumpMap,Je=!!S.normalMap,Be=!!S.displacementMap,pt=!!S.emissiveMap,Fe=!!S.metalnessMap,C=!!S.roughnessMap,E=S.anisotropy>0,K=S.clearcoat>0,oe=S.dispersion>0,se=S.iridescence>0,te=S.sheen>0,De=S.transmission>0,Ee=E&&!!S.anisotropyMap,Ce=K&&!!S.clearcoatMap,nt=K&&!!S.clearcoatNormalMap,he=K&&!!S.clearcoatRoughnessMap,Le=se&&!!S.iridescenceMap,ze=se&&!!S.iridescenceThicknessMap,Ye=te&&!!S.sheenColorMap,Pe=te&&!!S.sheenRoughnessMap,it=!!S.specularMap,$e=!!S.specularColorMap,lt=!!S.specularIntensityMap,V=De&&!!S.transmissionMap,Me=De&&!!S.thicknessMap,J=!!S.gradientMap,ne=!!S.alphaMap,fe=S.alphaTest>0,ve=!!S.alphaHash,ae=!!S.extensions;let ht=Rn;S.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ht=e.toneMapping);const wt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:ft,fragmentShader:ee,defines:S.defines,customVertexShaderID:pe,customFragmentShaderID:Ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ge,batchingColor:Ge&&H._colorsTexture!==null,instancing:tt,instancingColor:tt&&H.instanceColor!==null,instancingMorph:tt&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Te===null?e.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:mo,alphaToCoverage:!!S.alphaToCoverage,map:dt,matcap:gt,envMap:Qe,envMapMode:Qe&&Q.mapping,envMapCubeUVHeight:Z,aoMap:B,lightMap:zt,bumpMap:et,normalMap:Je,displacementMap:h&&Be,emissiveMap:pt,normalMapObjectSpace:Je&&S.normalMapType===cc,normalMapTangentSpace:Je&&S.normalMapType===lc,metalnessMap:Fe,roughnessMap:C,anisotropy:E,anisotropyMap:Ee,clearcoat:K,clearcoatMap:Ce,clearcoatNormalMap:nt,clearcoatRoughnessMap:he,dispersion:oe,iridescence:se,iridescenceMap:Le,iridescenceThicknessMap:ze,sheen:te,sheenColorMap:Ye,sheenRoughnessMap:Pe,specularMap:it,specularColorMap:$e,specularIntensityMap:lt,transmission:De,transmissionMap:V,thicknessMap:Me,gradientMap:J,opaque:S.transparent===!1&&S.blending===Ji&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:fe,alphaHash:ve,combine:S.combine,mapUv:dt&&M(S.map.channel),aoMapUv:B&&M(S.aoMap.channel),lightMapUv:zt&&M(S.lightMap.channel),bumpMapUv:et&&M(S.bumpMap.channel),normalMapUv:Je&&M(S.normalMap.channel),displacementMapUv:Be&&M(S.displacementMap.channel),emissiveMapUv:pt&&M(S.emissiveMap.channel),metalnessMapUv:Fe&&M(S.metalnessMap.channel),roughnessMapUv:C&&M(S.roughnessMap.channel),anisotropyMapUv:Ee&&M(S.anisotropyMap.channel),clearcoatMapUv:Ce&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:nt&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&M(S.sheenRoughnessMap.channel),specularMapUv:it&&M(S.specularMap.channel),specularColorMapUv:$e&&M(S.specularColorMap.channel),specularIntensityMapUv:lt&&M(S.specularIntensityMap.channel),transmissionMapUv:V&&M(S.transmissionMap.channel),thicknessMapUv:Me&&M(S.thicknessMap.channel),alphaMapUv:ne&&M(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Je||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(dt||ne),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:ke,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Xe,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:dt&&S.map.isVideoTexture===!0&&Pt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ae&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&S.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=u.has(1),wt.vertexUv2s=u.has(2),wt.vertexUv3s=u.has(3),u.clear(),wt}function d(S){const m=[];if(S.shaderID?m.push(S.shaderID):(m.push(S.customVertexShaderID),m.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)m.push(T),m.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(b(m,S),y(m,S),m.push(e.outputColorSpace)),m.push(S.customProgramCacheKey),m.join()}function b(S,m){S.push(m.precision),S.push(m.outputColorSpace),S.push(m.envMapMode),S.push(m.envMapCubeUVHeight),S.push(m.mapUv),S.push(m.alphaMapUv),S.push(m.lightMapUv),S.push(m.aoMapUv),S.push(m.bumpMapUv),S.push(m.normalMapUv),S.push(m.displacementMapUv),S.push(m.emissiveMapUv),S.push(m.metalnessMapUv),S.push(m.roughnessMapUv),S.push(m.anisotropyMapUv),S.push(m.clearcoatMapUv),S.push(m.clearcoatNormalMapUv),S.push(m.clearcoatRoughnessMapUv),S.push(m.iridescenceMapUv),S.push(m.iridescenceThicknessMapUv),S.push(m.sheenColorMapUv),S.push(m.sheenRoughnessMapUv),S.push(m.specularMapUv),S.push(m.specularColorMapUv),S.push(m.specularIntensityMapUv),S.push(m.transmissionMapUv),S.push(m.thicknessMapUv),S.push(m.combine),S.push(m.fogExp2),S.push(m.sizeAttenuation),S.push(m.morphTargetsCount),S.push(m.morphAttributeCount),S.push(m.numDirLights),S.push(m.numPointLights),S.push(m.numSpotLights),S.push(m.numSpotLightMaps),S.push(m.numHemiLights),S.push(m.numRectAreaLights),S.push(m.numDirLightShadows),S.push(m.numPointLightShadows),S.push(m.numSpotLightShadows),S.push(m.numSpotLightShadowsWithMaps),S.push(m.numLightProbes),S.push(m.shadowMapType),S.push(m.toneMapping),S.push(m.numClippingPlanes),S.push(m.numClipIntersection),S.push(m.depthPacking)}function y(S,m){s.disableAll(),m.supportsVertexTextures&&s.enable(0),m.instancing&&s.enable(1),m.instancingColor&&s.enable(2),m.instancingMorph&&s.enable(3),m.matcap&&s.enable(4),m.envMap&&s.enable(5),m.normalMapObjectSpace&&s.enable(6),m.normalMapTangentSpace&&s.enable(7),m.clearcoat&&s.enable(8),m.iridescence&&s.enable(9),m.alphaTest&&s.enable(10),m.vertexColors&&s.enable(11),m.vertexAlphas&&s.enable(12),m.vertexUv1s&&s.enable(13),m.vertexUv2s&&s.enable(14),m.vertexUv3s&&s.enable(15),m.vertexTangents&&s.enable(16),m.anisotropy&&s.enable(17),m.alphaHash&&s.enable(18),m.batching&&s.enable(19),m.dispersion&&s.enable(20),m.batchingColor&&s.enable(21),S.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reverseDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),S.push(s.mask)}function w(S){const m=v[S.type];let T;if(m){const P=cn[m];T=sc.clone(P.uniforms)}else T=S.uniforms;return T}function k(S,m){let T;for(let P=0,H=_.length;P<H;P++){const X=_[P];if(X.cacheKey===m){T=X,++T.usedTimes;break}}return T===void 0&&(T=new qp(e,m,S,r),_.push(T)),T}function N(S){if(--S.usedTimes===0){const m=_.indexOf(S);_[m]=_[_.length-1],_.pop(),S.destroy()}}function I(S){l.remove(S)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:w,acquireProgram:k,releaseProgram:N,releaseShaderCache:I,programs:_,dispose:O}}function Qp(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function i(a){e.delete(a)}function o(a,s,l){e.get(a)[s]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:o,dispose:r}}function e_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function $a(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ja(){const e=[];let t=0;const n=[],i=[],o=[];function r(){t=0,n.length=0,i.length=0,o.length=0}function a(c,h,p,v,M,g){let d=e[t];return d===void 0?(d={id:c.id,object:c,geometry:h,material:p,groupOrder:v,renderOrder:c.renderOrder,z:M,group:g},e[t]=d):(d.id=c.id,d.object=c,d.geometry=h,d.material=p,d.groupOrder=v,d.renderOrder=c.renderOrder,d.z=M,d.group=g),t++,d}function s(c,h,p,v,M,g){const d=a(c,h,p,v,M,g);p.transmission>0?i.push(d):p.transparent===!0?o.push(d):n.push(d)}function l(c,h,p,v,M,g){const d=a(c,h,p,v,M,g);p.transmission>0?i.unshift(d):p.transparent===!0?o.unshift(d):n.unshift(d)}function u(c,h){n.length>1&&n.sort(c||e_),i.length>1&&i.sort(h||$a),o.length>1&&o.sort(h||$a)}function _(){for(let c=t,h=e.length;c<h;c++){const p=e[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:o,init:r,push:s,unshift:l,finish:_,sort:u}}function t_(){let e=new WeakMap;function t(i,o){const r=e.get(i);let a;return r===void 0?(a=new ja,e.set(i,[a])):o>=r.length?(a=new ja,r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function n_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Ve,color:new Tt};break;case"SpotLight":n={position:new Ve,direction:new Ve,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ve,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ve,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":n={color:new Tt,position:new Ve,halfWidth:new Ve,halfHeight:new Ve};break}return e[t.id]=n,n}}}function i_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let o_=0;function r_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function a_(e){const t=new n_,n=i_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Ve);const o=new Ve,r=new oi,a=new oi;function s(u){let _=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,v=0,M=0,g=0,d=0,b=0,y=0,w=0,k=0,N=0,I=0;u.sort(r_);for(let S=0,m=u.length;S<m;S++){const T=u[S],P=T.color,H=T.intensity,X=T.distance,Y=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)_+=P.r*H,c+=P.g*H,h+=P.b*H;else if(T.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(T.sh.coefficients[G],H);I++}else if(T.isDirectionalLight){const G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Q=T.shadow,Z=n.get(T);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=T.shadow.matrix,b++}i.directional[p]=G,p++}else if(T.isSpotLight){const G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(P).multiplyScalar(H),G.distance=X,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,i.spot[M]=G;const Q=T.shadow;if(T.map&&(i.spotLightMap[k]=T.map,k++,Q.updateMatrices(T),T.castShadow&&N++),i.spotLightMatrix[M]=Q.matrix,T.castShadow){const Z=n.get(T);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.spotShadow[M]=Z,i.spotShadowMap[M]=Y,w++}M++}else if(T.isRectAreaLight){const G=t.get(T);G.color.copy(P).multiplyScalar(H),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=G,g++}else if(T.isPointLight){const G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){const Q=T.shadow,Z=n.get(T);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,i.pointShadow[v]=Z,i.pointShadowMap[v]=Y,i.pointShadowMatrix[v]=T.shadow.matrix,y++}i.point[v]=G,v++}else if(T.isHemisphereLight){const G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(H),G.groundColor.copy(T.groundColor).multiplyScalar(H),i.hemi[d]=G,d++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=_,i.ambient[1]=c,i.ambient[2]=h;const O=i.hash;(O.directionalLength!==p||O.pointLength!==v||O.spotLength!==M||O.rectAreaLength!==g||O.hemiLength!==d||O.numDirectionalShadows!==b||O.numPointShadows!==y||O.numSpotShadows!==w||O.numSpotMaps!==k||O.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=g,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=w+k-N,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=I,O.directionalLength=p,O.pointLength=v,O.spotLength=M,O.rectAreaLength=g,O.hemiLength=d,O.numDirectionalShadows=b,O.numPointShadows=y,O.numSpotShadows=w,O.numSpotMaps=k,O.numLightProbes=I,i.version=o_++)}function l(u,_){let c=0,h=0,p=0,v=0,M=0;const g=_.matrixWorldInverse;for(let d=0,b=u.length;d<b;d++){const y=u[d];if(y.isDirectionalLight){const w=i.directional[c];w.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),c++}else if(y.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const w=i.point[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const w=i.hemi[M];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),M++}}}return{setup:s,setupView:l,state:i}}function Za(e){const t=new a_(e),n=[],i=[];function o(_){u.camera=_,n.length=0,i.length=0}function r(_){n.push(_)}function a(_){i.push(_)}function s(){t.setup(n)}function l(_){t.setupView(n,_)}const u={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:u,setupLights:s,setupLightsView:l,pushLight:r,pushShadow:a}}function s_(e){let t=new WeakMap;function n(o,r=0){const a=t.get(o);let s;return a===void 0?(s=new Za(e),t.set(o,[s])):r>=a.length?(s=new Za(e),a.push(s)):s=a[r],s}function i(){t=new WeakMap}return{get:n,dispose:i}}const l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function f_(e,t,n){let i=new gs;const o=new yt,r=new yt,a=new Jt,s=new Wl({depthPacking:Xl}),l=new Yl,u={},_=n.maxTextureSize,c={[Mi]:rn,[rn]:Mi,[mn]:mn},h=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new xs;v.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new gn(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let d=this.type;this.render=function(N,I,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;const S=e.getRenderTarget(),m=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),P=e.state;P.setBlending(Hn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const H=d!==pn&&this.type===pn,X=d===pn&&this.type!==pn;for(let Y=0,G=N.length;Y<G;Y++){const Q=N[Y],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const ce=Z.getFrameExtents();if(o.multiply(ce),r.copy(Z.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(r.x=Math.floor(_/ce.x),o.x=r.x*ce.x,Z.mapSize.x=r.x),o.y>_&&(r.y=Math.floor(_/ce.y),o.y=r.y*ce.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||X===!0){const Ne=this.type!==pn?{minFilter:Bn,magFilter:Bn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new on(o.x,o.y,Ne),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}e.setRenderTarget(Z.map),e.clear();const be=Z.getViewportCount();for(let Ne=0;Ne<be;Ne++){const Xe=Z.getViewport(Ne);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),P.viewport(a),Z.updateMatrices(Q,Ne),i=Z.getFrustum(),w(I,O,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===pn&&b(Z,O),Z.needsUpdate=!1}d=this.type,g.needsUpdate=!1,e.setRenderTarget(S,m,T)};function b(N,I){const O=t.update(M);h.defines.VSM_SAMPLES!==N.blurSamples&&(h.defines.VSM_SAMPLES=N.blurSamples,p.defines.VSM_SAMPLES=N.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new on(o.x,o.y)),h.uniforms.shadow_pass.value=N.map.texture,h.uniforms.resolution.value=N.mapSize,h.uniforms.radius.value=N.radius,e.setRenderTarget(N.mapPass),e.clear(),e.renderBufferDirect(I,null,O,h,M,null),p.uniforms.shadow_pass.value=N.mapPass.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,e.setRenderTarget(N.map),e.clear(),e.renderBufferDirect(I,null,O,p,M,null)}function y(N,I,O,S){let m=null;const T=O.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(T!==void 0)m=T;else if(m=O.isPointLight===!0?l:s,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const P=m.uuid,H=I.uuid;let X=u[P];X===void 0&&(X={},u[P]=X);let Y=X[H];Y===void 0&&(Y=m.clone(),X[H]=Y,I.addEventListener("dispose",k)),m=Y}if(m.visible=I.visible,m.wireframe=I.wireframe,S===pn?m.side=I.shadowSide!==null?I.shadowSide:I.side:m.side=I.shadowSide!==null?I.shadowSide:c[I.side],m.alphaMap=I.alphaMap,m.alphaTest=I.alphaTest,m.map=I.map,m.clipShadows=I.clipShadows,m.clippingPlanes=I.clippingPlanes,m.clipIntersection=I.clipIntersection,m.displacementMap=I.displacementMap,m.displacementScale=I.displacementScale,m.displacementBias=I.displacementBias,m.wireframeLinewidth=I.wireframeLinewidth,m.linewidth=I.linewidth,O.isPointLight===!0&&m.isMeshDistanceMaterial===!0){const P=e.properties.get(m);P.light=O}return m}function w(N,I,O,S,m){if(N.visible===!1)return;if(N.layers.test(I.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&m===pn)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,N.matrixWorld);const H=t.update(N),X=N.material;if(Array.isArray(X)){const Y=H.groups;for(let G=0,Q=Y.length;G<Q;G++){const Z=Y[G],ce=X[Z.materialIndex];if(ce&&ce.visible){const be=y(N,ce,S,m);N.onBeforeShadow(e,N,I,O,H,be,Z),e.renderBufferDirect(O,null,H,be,N,Z),N.onAfterShadow(e,N,I,O,H,be,Z)}}}else if(X.visible){const Y=y(N,X,S,m);N.onBeforeShadow(e,N,I,O,H,Y,null),e.renderBufferDirect(O,null,H,Y,N,null),N.onAfterShadow(e,N,I,O,H,Y,null)}}const P=N.children;for(let H=0,X=P.length;H<X;H++)w(P[H],I,O,S,m)}function k(N){N.target.removeEventListener("dispose",k);for(const O in u){const S=u[O],m=N.target.uuid;m in S&&(S[m].dispose(),delete S[m])}}}const u_={[Zo]:jo,[$o]:Yo,[qo]:Xo,[ro]:Ko,[jo]:Zo,[Yo]:$o,[Xo]:qo,[Ko]:ro};function d_(e,t){function n(){let V=!1;const Me=new Jt;let J=null;const ne=new Jt(0,0,0,0);return{setMask:function(fe){J!==fe&&!V&&(e.colorMask(fe,fe,fe,fe),J=fe)},setLocked:function(fe){V=fe},setClear:function(fe,ve,ae,ht,wt){wt===!0&&(fe*=ht,ve*=ht,ae*=ht),Me.set(fe,ve,ae,ht),ne.equals(Me)===!1&&(e.clearColor(fe,ve,ae,ht),ne.copy(Me))},reset:function(){V=!1,J=null,ne.set(-1,0,0,0)}}}function i(){let V=!1,Me=!1,J=null,ne=null,fe=null;return{setReversed:function(ve){if(Me!==ve){const ae=t.get("EXT_clip_control");ve?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),Me=ve;const ht=fe;fe=null,this.setClear(ht)}},getReversed:function(){return Me},setTest:function(ve){ve?Te(e.DEPTH_TEST):ke(e.DEPTH_TEST)},setMask:function(ve){J!==ve&&!V&&(e.depthMask(ve),J=ve)},setFunc:function(ve){if(Me&&(ve=u_[ve]),ne!==ve){switch(ve){case Zo:e.depthFunc(e.NEVER);break;case jo:e.depthFunc(e.ALWAYS);break;case $o:e.depthFunc(e.LESS);break;case ro:e.depthFunc(e.LEQUAL);break;case qo:e.depthFunc(e.EQUAL);break;case Ko:e.depthFunc(e.GEQUAL);break;case Yo:e.depthFunc(e.GREATER);break;case Xo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ne=ve}},setLocked:function(ve){V=ve},setClear:function(ve){fe!==ve&&(Me&&(ve=1-ve),e.clearDepth(ve),fe=ve)},reset:function(){V=!1,J=null,ne=null,fe=null,Me=!1}}}function o(){let V=!1,Me=null,J=null,ne=null,fe=null,ve=null,ae=null,ht=null,wt=null;return{setTest:function(rt){V||(rt?Te(e.STENCIL_TEST):ke(e.STENCIL_TEST))},setMask:function(rt){Me!==rt&&!V&&(e.stencilMask(rt),Me=rt)},setFunc:function(rt,Bt,nn){(J!==rt||ne!==Bt||fe!==nn)&&(e.stencilFunc(rt,Bt,nn),J=rt,ne=Bt,fe=nn)},setOp:function(rt,Bt,nn){(ve!==rt||ae!==Bt||ht!==nn)&&(e.stencilOp(rt,Bt,nn),ve=rt,ae=Bt,ht=nn)},setLocked:function(rt){V=rt},setClear:function(rt){wt!==rt&&(e.clearStencil(rt),wt=rt)},reset:function(){V=!1,Me=null,J=null,ne=null,fe=null,ve=null,ae=null,ht=null,wt=null}}}const r=new n,a=new i,s=new o,l=new WeakMap,u=new WeakMap;let _={},c={},h=new WeakMap,p=[],v=null,M=!1,g=null,d=null,b=null,y=null,w=null,k=null,N=null,I=new Tt(0,0,0),O=0,S=!1,m=null,T=null,P=null,H=null,X=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Q=0;const Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=Q>=2);let ce=null,be={};const Ne=e.getParameter(e.SCISSOR_BOX),Xe=e.getParameter(e.VIEWPORT),ft=new Jt().fromArray(Ne),ee=new Jt().fromArray(Xe);function pe(V,Me,J,ne){const fe=new Uint8Array(4),ve=e.createTexture();e.bindTexture(V,ve),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ae=0;ae<J;ae++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(Me,0,e.RGBA,1,1,ne,0,e.RGBA,e.UNSIGNED_BYTE,fe):e.texImage2D(Me+ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,fe);return ve}const Ie={};Ie[e.TEXTURE_2D]=pe(e.TEXTURE_2D,e.TEXTURE_2D,1),Ie[e.TEXTURE_CUBE_MAP]=pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[e.TEXTURE_2D_ARRAY]=pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ie[e.TEXTURE_3D]=pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),Te(e.DEPTH_TEST),a.setFunc(ro),et(!1),Je(na),Te(e.CULL_FACE),B(Hn);function Te(V){_[V]!==!0&&(e.enable(V),_[V]=!0)}function ke(V){_[V]!==!1&&(e.disable(V),_[V]=!1)}function tt(V,Me){return c[V]!==Me?(e.bindFramebuffer(V,Me),c[V]=Me,V===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=Me),V===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ge(V,Me){let J=p,ne=!1;if(V){J=h.get(Me),J===void 0&&(J=[],h.set(Me,J));const fe=V.textures;if(J.length!==fe.length||J[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,ae=fe.length;ve<ae;ve++)J[ve]=e.COLOR_ATTACHMENT0+ve;J.length=fe.length,ne=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,ne=!0);ne&&e.drawBuffers(J)}function dt(V){return v!==V?(e.useProgram(V),v=V,!0):!1}const gt={[hi]:e.FUNC_ADD,[ml]:e.FUNC_SUBTRACT,[_l]:e.FUNC_REVERSE_SUBTRACT};gt[Cc]=e.MIN,gt[Lc]=e.MAX;const Qe={[Pl]:e.ZERO,[Ll]:e.ONE,[Cl]:e.SRC_COLOR,[wl]:e.SRC_ALPHA,[yl]:e.SRC_ALPHA_SATURATE,[Rl]:e.DST_COLOR,[bl]:e.DST_ALPHA,[Al]:e.ONE_MINUS_SRC_COLOR,[Tl]:e.ONE_MINUS_SRC_ALPHA,[Ml]:e.ONE_MINUS_DST_COLOR,[El]:e.ONE_MINUS_DST_ALPHA,[xl]:e.CONSTANT_COLOR,[Sl]:e.ONE_MINUS_CONSTANT_COLOR,[vl]:e.CONSTANT_ALPHA,[gl]:e.ONE_MINUS_CONSTANT_ALPHA};function B(V,Me,J,ne,fe,ve,ae,ht,wt,rt){if(V===Hn){M===!0&&(ke(e.BLEND),M=!1);return}if(M===!1&&(Te(e.BLEND),M=!0),V!==rc){if(V!==g||rt!==S){if((d!==hi||w!==hi)&&(e.blendEquation(e.FUNC_ADD),d=hi,w=hi),rt)switch(V){case Ji:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ra:e.blendFunc(e.ONE,e.ONE);break;case oa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ia:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ji:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ra:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case oa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ia:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,k=null,N=null,I.set(0,0,0),O=0,g=V,S=rt}return}fe=fe||Me,ve=ve||J,ae=ae||ne,(Me!==d||fe!==w)&&(e.blendEquationSeparate(gt[Me],gt[fe]),d=Me,w=fe),(J!==b||ne!==y||ve!==k||ae!==N)&&(e.blendFuncSeparate(Qe[J],Qe[ne],Qe[ve],Qe[ae]),b=J,y=ne,k=ve,N=ae),(ht.equals(I)===!1||wt!==O)&&(e.blendColor(ht.r,ht.g,ht.b,wt),I.copy(ht),O=wt),g=V,S=!1}function zt(V,Me){V.side===mn?ke(e.CULL_FACE):Te(e.CULL_FACE);let J=V.side===rn;Me&&(J=!J),et(J),V.blending===Ji&&V.transparent===!1?B(Hn):B(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const ne=V.stencilWrite;s.setTest(ne),ne&&(s.setMask(V.stencilWriteMask),s.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),s.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function et(V){m!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),m=V)}function Je(V){V!==ic?(Te(e.CULL_FACE),V!==T&&(V===na?e.cullFace(e.BACK):V===oc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ke(e.CULL_FACE),T=V}function Be(V){V!==P&&(G&&e.lineWidth(V),P=V)}function pt(V,Me,J){V?(Te(e.POLYGON_OFFSET_FILL),(H!==Me||X!==J)&&(e.polygonOffset(Me,J),H=Me,X=J)):ke(e.POLYGON_OFFSET_FILL)}function Fe(V){V?Te(e.SCISSOR_TEST):ke(e.SCISSOR_TEST)}function C(V){V===void 0&&(V=e.TEXTURE0+Y-1),ce!==V&&(e.activeTexture(V),ce=V)}function E(V,Me,J){J===void 0&&(ce===null?J=e.TEXTURE0+Y-1:J=ce);let ne=be[J];ne===void 0&&(ne={type:void 0,texture:void 0},be[J]=ne),(ne.type!==V||ne.texture!==Me)&&(ce!==J&&(e.activeTexture(J),ce=J),e.bindTexture(V,Me||Ie[V]),ne.type=V,ne.texture=Me)}function K(){const V=be[ce];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function oe(){try{e.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{e.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{e.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{e.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{e.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{e.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{e.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(){try{e.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(V){ft.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),ft.copy(V))}function Pe(V){ee.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),ee.copy(V))}function it(V,Me){let J=u.get(Me);J===void 0&&(J=new WeakMap,u.set(Me,J));let ne=J.get(V);ne===void 0&&(ne=e.getUniformBlockIndex(Me,V.name),J.set(V,ne))}function $e(V,Me){const ne=u.get(Me).get(V);l.get(Me)!==ne&&(e.uniformBlockBinding(Me,ne,V.__bindingPointIndex),l.set(Me,ne))}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),_={},ce=null,be={},c={},h=new WeakMap,p=[],v=null,M=!1,g=null,d=null,b=null,y=null,w=null,k=null,N=null,I=new Tt(0,0,0),O=0,S=!1,m=null,T=null,P=null,H=null,X=null,ft.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:Te,disable:ke,bindFramebuffer:tt,drawBuffers:Ge,useProgram:dt,setBlending:B,setMaterial:zt,setFlipSided:et,setCullFace:Je,setLineWidth:Be,setPolygonOffset:pt,setScissorTest:Fe,activeTexture:C,bindTexture:E,unbindTexture:K,compressedTexImage2D:oe,compressedTexImage3D:se,texImage2D:Le,texImage3D:ze,updateUBOMapping:it,uniformBlockBinding:$e,texStorage2D:nt,texStorage3D:he,texSubImage2D:te,texSubImage3D:De,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ce,scissor:Ye,viewport:Pe,reset:lt}}function h_(e,t,n,i,o,r,a){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new yt,_=new WeakMap;let c;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,E){return p?new OffscreenCanvas(C,E):bc("canvas")}function M(C,E,K){let oe=1;const se=Fe(C);if((se.width>K||se.height>K)&&(oe=K/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(oe*se.width),De=Math.floor(oe*se.height);c===void 0&&(c=v(te,De));const Ee=E?v(te,De):c;return Ee.width=te,Ee.height=De,Ee.getContext("2d").drawImage(C,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+te+"x"+De+")."),Ee}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function g(C){return C.generateMipmaps}function d(C){e.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(C,E,K,oe,se=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=E;if(E===e.RED&&(K===e.FLOAT&&(te=e.R32F),K===e.HALF_FLOAT&&(te=e.R16F),K===e.UNSIGNED_BYTE&&(te=e.R8)),E===e.RED_INTEGER&&(K===e.UNSIGNED_BYTE&&(te=e.R8UI),K===e.UNSIGNED_SHORT&&(te=e.R16UI),K===e.UNSIGNED_INT&&(te=e.R32UI),K===e.BYTE&&(te=e.R8I),K===e.SHORT&&(te=e.R16I),K===e.INT&&(te=e.R32I)),E===e.RG&&(K===e.FLOAT&&(te=e.RG32F),K===e.HALF_FLOAT&&(te=e.RG16F),K===e.UNSIGNED_BYTE&&(te=e.RG8)),E===e.RG_INTEGER&&(K===e.UNSIGNED_BYTE&&(te=e.RG8UI),K===e.UNSIGNED_SHORT&&(te=e.RG16UI),K===e.UNSIGNED_INT&&(te=e.RG32UI),K===e.BYTE&&(te=e.RG8I),K===e.SHORT&&(te=e.RG16I),K===e.INT&&(te=e.RG32I)),E===e.RGB_INTEGER&&(K===e.UNSIGNED_BYTE&&(te=e.RGB8UI),K===e.UNSIGNED_SHORT&&(te=e.RGB16UI),K===e.UNSIGNED_INT&&(te=e.RGB32UI),K===e.BYTE&&(te=e.RGB8I),K===e.SHORT&&(te=e.RGB16I),K===e.INT&&(te=e.RGB32I)),E===e.RGBA_INTEGER&&(K===e.UNSIGNED_BYTE&&(te=e.RGBA8UI),K===e.UNSIGNED_SHORT&&(te=e.RGBA16UI),K===e.UNSIGNED_INT&&(te=e.RGBA32UI),K===e.BYTE&&(te=e.RGBA8I),K===e.SHORT&&(te=e.RGBA16I),K===e.INT&&(te=e.RGBA32I)),E===e.RGB&&K===e.UNSIGNED_INT_5_9_9_9_REV&&(te=e.RGB9_E5),E===e.RGBA){const De=se?Us:Pt.getTransfer(oe);K===e.FLOAT&&(te=e.RGBA32F),K===e.HALF_FLOAT&&(te=e.RGBA16F),K===e.UNSIGNED_BYTE&&(te=De===Mt?e.SRGB8_ALPHA8:e.RGBA8),K===e.UNSIGNED_SHORT_4_4_4_4&&(te=e.RGBA4),K===e.UNSIGNED_SHORT_5_5_5_1&&(te=e.RGB5_A1)}return(te===e.R16F||te===e.R32F||te===e.RG16F||te===e.RG32F||te===e.RGBA16F||te===e.RGBA32F)&&t.get("EXT_color_buffer_float"),te}function w(C,E){let K;return C?E===null||E===Ai||E===Ti?K=e.DEPTH24_STENCIL8:E===bn?K=e.DEPTH32F_STENCIL8:E===ao&&(K=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===Ti?K=e.DEPTH_COMPONENT24:E===bn?K=e.DEPTH_COMPONENT32F:E===ao&&(K=e.DEPTH_COMPONENT16),K}function k(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bn&&C.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function N(C){const E=C.target;E.removeEventListener("dispose",N),O(E),E.isVideoTexture&&_.delete(E)}function I(C){const E=C.target;E.removeEventListener("dispose",I),m(E)}function O(C){const E=i.get(C);if(E.__webglInit===void 0)return;const K=C.source,oe=h.get(K);if(oe){const se=oe[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(C),Object.keys(oe).length===0&&h.delete(K)}i.remove(C)}function S(C){const E=i.get(C);e.deleteTexture(E.__webglTexture);const K=C.source,oe=h.get(K);delete oe[E.__cacheKey],a.memory.textures--}function m(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let se=0;se<E.__webglFramebuffer[oe].length;se++)e.deleteFramebuffer(E.__webglFramebuffer[oe][se]);else e.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)e.deleteFramebuffer(E.__webglFramebuffer[oe]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const K=C.textures;for(let oe=0,se=K.length;oe<se;oe++){const te=i.get(K[oe]);te.__webglTexture&&(e.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(K[oe])}i.remove(C)}let T=0;function P(){T=0}function H(){const C=T;return C>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+o.maxTextures),T+=1,C}function X(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Y(C,E){const K=i.get(C);if(C.isVideoTexture&&Be(C),C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){const oe=C.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(K,C,E);return}}n.bindTexture(e.TEXTURE_2D,K.__webglTexture,e.TEXTURE0+E)}function G(C,E){const K=i.get(C);if(C.version>0&&K.__version!==C.version){ee(K,C,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,K.__webglTexture,e.TEXTURE0+E)}function Q(C,E){const K=i.get(C);if(C.version>0&&K.__version!==C.version){ee(K,C,E);return}n.bindTexture(e.TEXTURE_3D,K.__webglTexture,e.TEXTURE0+E)}function Z(C,E){const K=i.get(C);if(C.version>0&&K.__version!==C.version){pe(K,C,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+E)}const ce={[Dl]:e.REPEAT,[Ul]:e.CLAMP_TO_EDGE,[Il]:e.MIRRORED_REPEAT},be={[Bn]:e.NEAREST,[Nl]:e.NEAREST_MIPMAP_NEAREST,[Fi]:e.NEAREST_MIPMAP_LINEAR,[An]:e.LINEAR,[wo]:e.LINEAR_MIPMAP_NEAREST,[gi]:e.LINEAR_MIPMAP_LINEAR},Ne={[Vl]:e.NEVER,[kl]:e.ALWAYS,[Gl]:e.LESS,[Ss]:e.LEQUAL,[Hl]:e.EQUAL,[Bl]:e.GEQUAL,[Ol]:e.GREATER,[Fl]:e.NOTEQUAL};function Xe(C,E){if(E.type===bn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===wo||E.magFilter===Fi||E.magFilter===gi||E.minFilter===An||E.minFilter===wo||E.minFilter===Fi||E.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,ce[E.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ce[E.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,ce[E.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,be[E.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,be[E.minFilter]),E.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ne[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bn||E.minFilter!==Fi&&E.minFilter!==gi||E.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ft(C,E){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",N));const oe=E.source;let se=h.get(oe);se===void 0&&(se={},h.set(oe,se));const te=X(E);if(te!==C.__cacheKey){se[te]===void 0&&(se[te]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,K=!0),se[te].usedTimes++;const De=se[C.__cacheKey];De!==void 0&&(se[C.__cacheKey].usedTimes--,De.usedTimes===0&&S(E)),C.__cacheKey=te,C.__webglTexture=se[te].texture}return K}function ee(C,E,K){let oe=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=e.TEXTURE_3D);const se=ft(C,E),te=E.source;n.bindTexture(oe,C.__webglTexture,e.TEXTURE0+K);const De=i.get(te);if(te.version!==De.__version||se===!0){n.activeTexture(e.TEXTURE0+K);const Ee=Pt.getPrimaries(Pt.workingColorSpace),Ce=E.colorSpace===ti?null:Pt.getPrimaries(E.colorSpace),nt=E.colorSpace===ti||Ee===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let he=M(E.image,!1,o.maxTextureSize);he=pt(E,he);const Le=r.convert(E.format,E.colorSpace),ze=r.convert(E.type);let Ye=y(E.internalFormat,Le,ze,E.colorSpace,E.isVideoTexture);Xe(oe,E);let Pe;const it=E.mipmaps,$e=E.isVideoTexture!==!0,lt=De.__version===void 0||se===!0,V=te.dataReady,Me=k(E,he);if(E.isDepthTexture)Ye=w(E.format===oo,E.type),lt&&($e?n.texStorage2D(e.TEXTURE_2D,1,Ye,he.width,he.height):n.texImage2D(e.TEXTURE_2D,0,Ye,he.width,he.height,0,Le,ze,null));else if(E.isDataTexture)if(it.length>0){$e&&lt&&n.texStorage2D(e.TEXTURE_2D,Me,Ye,it[0].width,it[0].height);for(let J=0,ne=it.length;J<ne;J++)Pe=it[J],$e?V&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Le,ze,Pe.data):n.texImage2D(e.TEXTURE_2D,J,Ye,Pe.width,Pe.height,0,Le,ze,Pe.data);E.generateMipmaps=!1}else $e?(lt&&n.texStorage2D(e.TEXTURE_2D,Me,Ye,he.width,he.height),V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,he.width,he.height,Le,ze,he.data)):n.texImage2D(e.TEXTURE_2D,0,Ye,he.width,he.height,0,Le,ze,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$e&&lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Ye,it[0].width,it[0].height,he.depth);for(let J=0,ne=it.length;J<ne;J++)if(Pe=it[J],E.format!==an)if(Le!==null)if($e){if(V)if(E.layerUpdates.size>0){const fe=sa(Pe.width,Pe.height,E.format,E.type);for(const ve of E.layerUpdates){const ae=Pe.data.subarray(ve*fe/Pe.data.BYTES_PER_ELEMENT,(ve+1)*fe/Pe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ve,Pe.width,Pe.height,1,Le,ae)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,he.depth,Le,Pe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,Ye,Pe.width,Pe.height,he.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?V&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,he.depth,Le,ze,Pe.data):n.texImage3D(e.TEXTURE_2D_ARRAY,J,Ye,Pe.width,Pe.height,he.depth,0,Le,ze,Pe.data)}else{$e&&lt&&n.texStorage2D(e.TEXTURE_2D,Me,Ye,it[0].width,it[0].height);for(let J=0,ne=it.length;J<ne;J++)Pe=it[J],E.format!==an?Le!==null?$e?V&&n.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Le,Pe.data):n.compressedTexImage2D(e.TEXTURE_2D,J,Ye,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?V&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Le,ze,Pe.data):n.texImage2D(e.TEXTURE_2D,J,Ye,Pe.width,Pe.height,0,Le,ze,Pe.data)}else if(E.isDataArrayTexture)if($e){if(lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Ye,he.width,he.height,he.depth),V)if(E.layerUpdates.size>0){const J=sa(he.width,he.height,E.format,E.type);for(const ne of E.layerUpdates){const fe=he.data.subarray(ne*J/he.data.BYTES_PER_ELEMENT,(ne+1)*J/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,Le,ze,fe)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,ze,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ye,he.width,he.height,he.depth,0,Le,ze,he.data);else if(E.isData3DTexture)$e?(lt&&n.texStorage3D(e.TEXTURE_3D,Me,Ye,he.width,he.height,he.depth),V&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,ze,he.data)):n.texImage3D(e.TEXTURE_3D,0,Ye,he.width,he.height,he.depth,0,Le,ze,he.data);else if(E.isFramebufferTexture){if(lt)if($e)n.texStorage2D(e.TEXTURE_2D,Me,Ye,he.width,he.height);else{let J=he.width,ne=he.height;for(let fe=0;fe<Me;fe++)n.texImage2D(e.TEXTURE_2D,fe,Ye,J,ne,0,Le,ze,null),J>>=1,ne>>=1}}else if(it.length>0){if($e&&lt){const J=Fe(it[0]);n.texStorage2D(e.TEXTURE_2D,Me,Ye,J.width,J.height)}for(let J=0,ne=it.length;J<ne;J++)Pe=it[J],$e?V&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,Le,ze,Pe):n.texImage2D(e.TEXTURE_2D,J,Ye,Le,ze,Pe);E.generateMipmaps=!1}else if($e){if(lt){const J=Fe(he);n.texStorage2D(e.TEXTURE_2D,Me,Ye,J.width,J.height)}V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Le,ze,he)}else n.texImage2D(e.TEXTURE_2D,0,Ye,Le,ze,he);g(E)&&d(oe),De.__version=te.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function pe(C,E,K){if(E.image.length!==6)return;const oe=ft(C,E),se=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+K);const te=i.get(se);if(se.version!==te.__version||oe===!0){n.activeTexture(e.TEXTURE0+K);const De=Pt.getPrimaries(Pt.workingColorSpace),Ee=E.colorSpace===ti?null:Pt.getPrimaries(E.colorSpace),Ce=E.colorSpace===ti||De===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const nt=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let ne=0;ne<6;ne++)!nt&&!he?Le[ne]=M(E.image[ne],!0,o.maxCubemapSize):Le[ne]=he?E.image[ne].image:E.image[ne],Le[ne]=pt(E,Le[ne]);const ze=Le[0],Ye=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),it=y(E.internalFormat,Ye,Pe,E.colorSpace),$e=E.isVideoTexture!==!0,lt=te.__version===void 0||oe===!0,V=se.dataReady;let Me=k(E,ze);Xe(e.TEXTURE_CUBE_MAP,E);let J;if(nt){$e&&lt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Me,it,ze.width,ze.height);for(let ne=0;ne<6;ne++){J=Le[ne].mipmaps;for(let fe=0;fe<J.length;fe++){const ve=J[fe];E.format!==an?Ye!==null?$e?V&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,ve.width,ve.height,Ye,ve.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,it,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,ve.width,ve.height,Ye,Pe,ve.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,it,ve.width,ve.height,0,Ye,Pe,ve.data)}}}else{if(J=E.mipmaps,$e&&lt){J.length>0&&Me++;const ne=Fe(Le[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Me,it,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Le[ne].width,Le[ne].height,Ye,Pe,Le[ne].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,Le[ne].width,Le[ne].height,0,Ye,Pe,Le[ne].data);for(let fe=0;fe<J.length;fe++){const ae=J[fe].image[ne].image;$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,ae.width,ae.height,Ye,Pe,ae.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,it,ae.width,ae.height,0,Ye,Pe,ae.data)}}else{$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ye,Pe,Le[ne]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,Ye,Pe,Le[ne]);for(let fe=0;fe<J.length;fe++){const ve=J[fe];$e?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,Ye,Pe,ve.image[ne]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,it,Ye,Pe,ve.image[ne])}}}g(E)&&d(e.TEXTURE_CUBE_MAP),te.__version=se.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ie(C,E,K,oe,se,te){const De=r.convert(K.format,K.colorSpace),Ee=r.convert(K.type),Ce=y(K.internalFormat,De,Ee,K.colorSpace),nt=i.get(E),he=i.get(K);if(he.__renderTarget=E,!nt.__hasExternalTextures){const Le=Math.max(1,E.width>>te),ze=Math.max(1,E.height>>te);se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY?n.texImage3D(se,te,Ce,Le,ze,E.depth,0,De,Ee,null):n.texImage2D(se,te,Ce,Le,ze,0,De,Ee,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),Je(E)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,se,he.__webglTexture,0,et(E)):(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,oe,se,he.__webglTexture,te),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(C,E,K){if(e.bindRenderbuffer(e.RENDERBUFFER,C),E.depthBuffer){const oe=E.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,te=w(E.stencilBuffer,se),De=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=et(E);Je(E)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee,te,E.width,E.height):K?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,te,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,te,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,De,e.RENDERBUFFER,C)}else{const oe=E.textures;for(let se=0;se<oe.length;se++){const te=oe[se],De=r.convert(te.format,te.colorSpace),Ee=r.convert(te.type),Ce=y(te.internalFormat,De,Ee,te.colorSpace),nt=et(E);K&&Je(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt,Ce,E.width,E.height):Je(E)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt,Ce,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Ce,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=i.get(E.depthTexture);oe.__renderTarget=E,(!oe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);const se=oe.__webglTexture,te=et(E);if(E.depthTexture.format===ar)Je(E)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(E.depthTexture.format===oo)Je(E)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function tt(C){const E=i.get(C),K=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const oe=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=oe}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ke(E.__webglFramebuffer,C)}else if(K){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=e.createRenderbuffer(),Te(E.__webglDepthbuffer[oe],C,!1);else{const se=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,te)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Te(E.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,se)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ge(C,E,K){const oe=i.get(C);E!==void 0&&Ie(oe.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),K!==void 0&&tt(C)}function dt(C){const E=C.texture,K=i.get(C),oe=i.get(E);C.addEventListener("dispose",I);const se=C.textures,te=C.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture()),oe.__version=E.version,a.memory.textures++),te){K.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[Ee]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)K.__webglFramebuffer[Ee][Ce]=e.createFramebuffer()}else K.__webglFramebuffer[Ee]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)K.__webglFramebuffer[Ee]=e.createFramebuffer()}else K.__webglFramebuffer=e.createFramebuffer();if(De)for(let Ee=0,Ce=se.length;Ee<Ce;Ee++){const nt=i.get(se[Ee]);nt.__webglTexture===void 0&&(nt.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&Je(C)===!1){K.__webglMultisampledFramebuffer=e.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ee=0;Ee<se.length;Ee++){const Ce=se[Ee];K.__webglColorRenderbuffer[Ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,K.__webglColorRenderbuffer[Ee]);const nt=r.convert(Ce.format,Ce.colorSpace),he=r.convert(Ce.type),Le=y(Ce.internalFormat,nt,he,Ce.colorSpace,C.isXRRenderTarget===!0),ze=et(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ze,Le,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,K.__webglColorRenderbuffer[Ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(K.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){n.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),Xe(e.TEXTURE_CUBE_MAP,E);for(let Ee=0;Ee<6;Ee++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)Ie(K.__webglFramebuffer[Ee][Ce],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ce);else Ie(K.__webglFramebuffer[Ee],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);g(E)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(De){for(let Ee=0,Ce=se.length;Ee<Ce;Ee++){const nt=se[Ee],he=i.get(nt);n.bindTexture(e.TEXTURE_2D,he.__webglTexture),Xe(e.TEXTURE_2D,nt),Ie(K.__webglFramebuffer,C,nt,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,0),g(nt)&&d(e.TEXTURE_2D)}n.unbindTexture()}else{let Ee=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Ee,oe.__webglTexture),Xe(Ee,E),E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)Ie(K.__webglFramebuffer[Ce],C,E,e.COLOR_ATTACHMENT0,Ee,Ce);else Ie(K.__webglFramebuffer,C,E,e.COLOR_ATTACHMENT0,Ee,0);g(E)&&d(Ee),n.unbindTexture()}C.depthBuffer&&tt(C)}function gt(C){const E=C.textures;for(let K=0,oe=E.length;K<oe;K++){const se=E[K];if(g(se)){const te=b(C),De=i.get(se).__webglTexture;n.bindTexture(te,De),d(te),n.unbindTexture()}}}const Qe=[],B=[];function zt(C){if(C.samples>0){if(Je(C)===!1){const E=C.textures,K=C.width,oe=C.height;let se=e.COLOR_BUFFER_BIT;const te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,De=i.get(C),Ee=E.length>1;if(Ee)for(let Ce=0;Ce<E.length;Ce++)n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=e.STENCIL_BUFFER_BIT)),Ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const nt=i.get(E[Ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,nt,0)}e.blitFramebuffer(0,0,K,oe,0,0,K,oe,se,e.NEAREST),l===!0&&(Qe.length=0,B.length=0,Qe.push(e.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Qe.push(te),B.push(te),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,B)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ee)for(let Ce=0;Ce<E.length;Ce++){n.bindFramebuffer(e.FRAMEBUFFER,De.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const nt=i.get(E[Ce]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,De.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,nt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function et(C){return Math.min(o.maxSamples,C.samples)}function Je(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(C){const E=a.render.frame;_.get(C)!==E&&(_.set(C,E),C.update())}function pt(C,E){const K=C.colorSpace,oe=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==mo&&K!==ti&&(Pt.getTransfer(K)===Mt?(oe!==an||se!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function Fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=P,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=Ge,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Je}function p_(e,t){function n(i,o=ti){let r;const a=Pt.getTransfer(o);if(i===yn)return e.UNSIGNED_BYTE;if(i===Ms)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ts)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Kl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ql)return e.BYTE;if(i===$l)return e.SHORT;if(i===ao)return e.UNSIGNED_SHORT;if(i===bs)return e.INT;if(i===Ai)return e.UNSIGNED_INT;if(i===bn)return e.FLOAT;if(i===_o)return e.HALF_FLOAT;if(i===jl)return e.ALPHA;if(i===Zl)return e.RGB;if(i===an)return e.RGBA;if(i===Jl)return e.LUMINANCE;if(i===Ql)return e.LUMINANCE_ALPHA;if(i===ar)return e.DEPTH_COMPONENT;if(i===oo)return e.DEPTH_STENCIL;if(i===ec)return e.RED;if(i===Rs)return e.RED_INTEGER;if(i===tc)return e.RG;if(i===ys)return e.RG_INTEGER;if(i===ws)return e.RGBA_INTEGER;if(i===Co||i===Lo||i===Po||i===Io)if(a===Mt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lr||i===Pr||i===Ir||i===Ur)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ir)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ur)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dr||i===Nr||i===Fr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dr||i===Nr)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Or||i===Br||i===Hr||i===Gr||i===kr||i===Vr||i===zr||i===Wr||i===Xr||i===Yr||i===Kr||i===qr||i===$r||i===jr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Or)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Br)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$r)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uo||i===Zr||i===Jr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Uo)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nc||i===Qr||i===ea||i===ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ti?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`;class g_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const o=new As,r=t.properties.get(o);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new wn({vertexShader:__,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gn(new sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v_ extends dl{constructor(t,n){super();const i=this;let o=null,r=1,a=null,s="local-floor",l=1,u=null,_=null,c=null,h=null,p=null,v=null;const M=new g_,g=n.getContextAttributes();let d=null,b=null;const y=[],w=[],k=new yt;let N=null;const I=new ji;I.viewport=new Jt;const O=new ji;O.viewport=new Jt;const S=[I,O],m=new hl;let T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=y[ee];return pe===void 0&&(pe=new yo,y[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=y[ee];return pe===void 0&&(pe=new yo,y[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=y[ee];return pe===void 0&&(pe=new yo,y[ee]=pe),pe.getHandSpace()};function H(ee){const pe=w.indexOf(ee.inputSource);if(pe===-1)return;const Ie=y[pe];Ie!==void 0&&(Ie.update(ee.inputSource,ee.frame,u||a),Ie.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){o.removeEventListener("select",H),o.removeEventListener("selectstart",H),o.removeEventListener("selectend",H),o.removeEventListener("squeeze",H),o.removeEventListener("squeezestart",H),o.removeEventListener("squeezeend",H),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",Y);for(let ee=0;ee<y.length;ee++){const pe=w[ee];pe!==null&&(w[ee]=null,y[ee].disconnect(pe))}T=null,P=null,M.reset(),t.setRenderTarget(d),p=null,h=null,c=null,o=null,b=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ee){u=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return c},this.getFrame=function(){return v},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(d=t.getRenderTarget(),o.addEventListener("select",H),o.addEventListener("selectstart",H),o.addEventListener("selectend",H),o.addEventListener("squeeze",H),o.addEventListener("squeezestart",H),o.addEventListener("squeezeend",H),o.addEventListener("end",X),o.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await n.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(k),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Te=null,ke=null;g.depth&&(ke=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ie=g.stencil?oo:ar,Te=g.stencil?Ti:Ai);const tt={colorFormat:n.RGBA8,depthFormat:ke,scaleFactor:r};c=new XRWebGLBinding(o,n),h=c.createProjectionLayer(tt),o.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new on(h.textureWidth,h.textureHeight,{format:an,type:yn,depthTexture:new vs(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(o,n,Ie),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new on(p.framebufferWidth,p.framebufferHeight,{format:an,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await o.requestReferenceSpace(s),ft.setContext(o),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Y(ee){for(let pe=0;pe<ee.removed.length;pe++){const Ie=ee.removed[pe],Te=w.indexOf(Ie);Te>=0&&(w[Te]=null,y[Te].disconnect(Ie))}for(let pe=0;pe<ee.added.length;pe++){const Ie=ee.added[pe];let Te=w.indexOf(Ie);if(Te===-1){for(let tt=0;tt<y.length;tt++)if(tt>=w.length){w.push(Ie),Te=tt;break}else if(w[tt]===null){w[tt]=Ie,Te=tt;break}if(Te===-1)break}const ke=y[Te];ke&&ke.connect(Ie)}}const G=new Ve,Q=new Ve;function Z(ee,pe,Ie){G.setFromMatrixPosition(pe.matrixWorld),Q.setFromMatrixPosition(Ie.matrixWorld);const Te=G.distanceTo(Q),ke=pe.projectionMatrix.elements,tt=Ie.projectionMatrix.elements,Ge=ke[14]/(ke[10]-1),dt=ke[14]/(ke[10]+1),gt=(ke[9]+1)/ke[5],Qe=(ke[9]-1)/ke[5],B=(ke[8]-1)/ke[0],zt=(tt[8]+1)/tt[0],et=Ge*B,Je=Ge*zt,Be=Te/(-B+zt),pt=Be*-B;if(pe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(pt),ee.translateZ(Be),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ke[10]===-1)ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Fe=Ge+Be,C=dt+Be,E=et-pt,K=Je+(Te-pt),oe=gt*dt/C*Fe,se=Qe*dt/C*Fe;ee.projectionMatrix.makePerspective(E,K,oe,se,Fe,C),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ce(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let pe=ee.near,Ie=ee.far;M.texture!==null&&(M.depthNear>0&&(pe=M.depthNear),M.depthFar>0&&(Ie=M.depthFar)),m.near=O.near=I.near=pe,m.far=O.far=I.far=Ie,(T!==m.near||P!==m.far)&&(o.updateRenderState({depthNear:m.near,depthFar:m.far}),T=m.near,P=m.far),I.layers.mask=ee.layers.mask|2,O.layers.mask=ee.layers.mask|4,m.layers.mask=I.layers.mask|O.layers.mask;const Te=ee.parent,ke=m.cameras;ce(m,Te);for(let tt=0;tt<ke.length;tt++)ce(ke[tt],Te);ke.length===2?Z(m,I,O):m.projectionMatrix.copy(I.projectionMatrix),be(ee,m,Te)};function be(ee,pe,Ie){Ie===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(Ie.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=pl*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(m)};let Ne=null;function Xe(ee,pe){if(_=pe.getViewerPose(u||a),v=pe,_!==null){const Ie=_.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Te=!1;Ie.length!==m.cameras.length&&(m.cameras.length=0,Te=!0);for(let Ge=0;Ge<Ie.length;Ge++){const dt=Ie[Ge];let gt=null;if(p!==null)gt=p.getViewport(dt);else{const B=c.getViewSubImage(h,dt);gt=B.viewport,Ge===0&&(t.setRenderTargetTextures(b,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(b))}let Qe=S[Ge];Qe===void 0&&(Qe=new ji,Qe.layers.enable(Ge),Qe.viewport=new Jt,S[Ge]=Qe),Qe.matrix.fromArray(dt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(dt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(gt.x,gt.y,gt.width,gt.height),Ge===0&&(m.matrix.copy(Qe.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),Te===!0&&m.cameras.push(Qe)}const ke=o.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&c){const Ge=c.getDepthInformation(Ie[0]);Ge&&Ge.isValid&&Ge.texture&&M.init(t,Ge,o.renderState)}}for(let Ie=0;Ie<y.length;Ie++){const Te=w[Ie],ke=y[Ie];Te!==null&&ke!==void 0&&ke.update(Te,pe,u||a)}Ne&&Ne(ee,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}const ft=new Hs;ft.setAnimationLoop(Xe),this.setAnimationLoop=function(ee){Ne=ee},this.dispose=function(){}}}const Dn=new Is,S_=new oi;function x_(e,t){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Ls(e)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function o(g,d,b,y,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),c(g,d)):d.isMeshPhongMaterial?(r(g,d),_(g,d)):d.isMeshStandardMaterial?(r(g,d),h(g,d),d.isMeshPhysicalMaterial&&p(g,d,w)):d.isMeshMatcapMaterial?(r(g,d),v(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),M(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&s(g,d)):d.isPointsMaterial?l(g,d,b,y):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===rn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===rn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const b=t.get(d),y=b.envMap,w=b.envMapRotation;y&&(g.envMap.value=y,Dn.copy(w),Dn.x*=-1,Dn.y*=-1,Dn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Dn.y*=-1,Dn.z*=-1),g.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(Dn)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function s(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,b,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=y*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function _(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function c(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){const b=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function E_(e,t,n,i){let o={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const w=y.program;i.uniformBlockBinding(b,w)}function u(b,y){let w=o[b.id];w===void 0&&(v(b),w=_(b),o[b.id]=w,b.addEventListener("dispose",g));const k=y.program;i.updateUBOMapping(b,k);const N=t.render.frame;r[b.id]!==N&&(h(b),r[b.id]=N)}function _(b){const y=c();b.__bindingPointIndex=y;const w=e.createBuffer(),k=b.__size,N=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,k,N),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,w),w}function c(){for(let b=0;b<s;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const y=o[b.id],w=b.uniforms,k=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let N=0,I=w.length;N<I;N++){const O=Array.isArray(w[N])?w[N]:[w[N]];for(let S=0,m=O.length;S<m;S++){const T=O[S];if(p(T,N,S,k)===!0){const P=T.__offset,H=Array.isArray(T.value)?T.value:[T.value];let X=0;for(let Y=0;Y<H.length;Y++){const G=H[Y],Q=M(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,P+X,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,P,T.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(b,y,w,k){const N=b.value,I=y+"_"+w;if(k[I]===void 0)return typeof N=="number"||typeof N=="boolean"?k[I]=N:k[I]=N.clone(),!0;{const O=k[I];if(typeof N=="number"||typeof N=="boolean"){if(O!==N)return k[I]=N,!0}else if(O.equals(N)===!1)return O.copy(N),!0}return!1}function v(b){const y=b.uniforms;let w=0;const k=16;for(let I=0,O=y.length;I<O;I++){const S=Array.isArray(y[I])?y[I]:[y[I]];for(let m=0,T=S.length;m<T;m++){const P=S[m],H=Array.isArray(P.value)?P.value:[P.value];for(let X=0,Y=H.length;X<Y;X++){const G=H[X],Q=M(G),Z=w%k,ce=Z%Q.boundary,be=Z+ce;w+=ce,be!==0&&k-be<Q.storage&&(w+=k-be),P.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=w,w+=Q.storage}}}const N=w%k;return N>0&&(w+=k-N),b.__size=w,b.__cache={},this}function M(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){const y=b.target;y.removeEventListener("dispose",g);const w=a.indexOf(y.__bindingPointIndex);a.splice(w,1),e.deleteBuffer(o[y.id]),delete o[y.id],delete r[y.id]}function d(){for(const b in o)e.deleteBuffer(o[b]);a=[],o={},r={}}return{bind:l,update:u,dispose:d}}class M_{constructor(t={}){const{canvas:n=rl(),context:i=null,depth:o=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=new Uint32Array(4),M=new Int32Array(4);let g=null,d=null;const b=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let k=!1;this._outputColorSpace=al;let N=0,I=0,O=null,S=-1,m=null;const T=new Jt,P=new Jt;let H=null;const X=new Tt(0);let Y=0,G=n.width,Q=n.height,Z=1,ce=null,be=null;const Ne=new Jt(0,0,G,Q),Xe=new Jt(0,0,G,Q);let ft=!1;const ee=new gs;let pe=!1,Ie=!1;const Te=new oi,ke=new oi,tt=new Ve,Ge=new Jt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Qe(){return O===null?Z:1}let B=i;function zt(A,z){return n.getContext(A,z)}try{const A={alpha:!0,depth:o,stencil:r,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:_,failIfMajorPerformanceCaveat:c};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${sl}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",fe,!1),n.addEventListener("webglcontextcreationerror",ve,!1),B===null){const z="webgl2";if(B=zt(z,A),B===null)throw zt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,Je,Be,pt,Fe,C,E,K,oe,se,te,De,Ee,Ce,nt,he,Le,ze,Ye,Pe,it,$e,lt,V;function Me(){et=new Ih(B),et.init(),$e=new p_(B,et),Je=new bh(B,et,t,$e),Be=new d_(B,et),Je.reverseDepthBuffer&&h&&Be.buffers.depth.setReversed(!0),pt=new Nh(B),Fe=new Qp,C=new h_(B,et,Be,Fe,Je,$e,pt),E=new yh(w),K=new Ph(w),oe=new kf(B),lt=new Th(B,oe),se=new Uh(B,oe,pt,lt),te=new Oh(B,se,oe,pt),Ye=new Fh(B,Je,C),he=new Rh(Fe),De=new Jp(w,E,K,et,Je,lt,he),Ee=new x_(w,Fe),Ce=new t_,nt=new s_(et),ze=new Mh(w,E,K,Be,te,p,l),Le=new f_(w,te,Je),V=new E_(B,pt,Je,Be),Pe=new Ah(B,et,pt),it=new Dh(B,et,pt),pt.programs=De.programs,w.capabilities=Je,w.extensions=et,w.properties=Fe,w.renderLists=Ce,w.shadowMap=Le,w.state=Be,w.info=pt}Me();const J=new v_(w,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(G,Q,!1))},this.getSize=function(A){return A.set(G,Q)},this.setSize=function(A,z,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,Q=z,n.width=Math.floor(A*Z),n.height=Math.floor(z*Z),$===!0&&(n.style.width=A+"px",n.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(G*Z,Q*Z).floor()},this.setDrawingBufferSize=function(A,z,$){G=A,Q=z,Z=$,n.width=Math.floor(A*$),n.height=Math.floor(z*$),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,z,$,j){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,z,$,j),Be.viewport(T.copy(Ne).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,z,$,j){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,z,$,j),Be.scissor(P.copy(Xe).multiplyScalar(Z).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){Be.setScissorTest(ft=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,$=!0){let j=0;if(A){let W=!1;if(O!==null){const de=O.texture.format;W=de===ws||de===ys||de===Rs}if(W){const de=O.texture.type,me=de===yn||de===Ai||de===ao||de===Ti||de===Ms||de===Ts,Re=ze.getClearColor(),we=ze.getClearAlpha(),Se=Re.r,Ke=Re.g,He=Re.b;me?(v[0]=Se,v[1]=Ke,v[2]=He,v[3]=we,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Se,M[1]=Ke,M[2]=He,M[3]=we,B.clearBufferiv(B.COLOR,0,M))}else j|=B.COLOR_BUFFER_BIT}z&&(j|=B.DEPTH_BUFFER_BIT),$&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",fe,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),ze.dispose(),Ce.dispose(),nt.dispose(),Fe.dispose(),E.dispose(),K.dispose(),te.dispose(),lt.dispose(),V.dispose(),De.dispose(),J.dispose(),J.removeEventListener("sessionstart",Sn),J.removeEventListener("sessionend",kn),sn.stop()};function ne(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const A=pt.autoReset,z=Le.enabled,$=Le.autoUpdate,j=Le.needsUpdate,W=Le.type;Me(),pt.autoReset=A,Le.enabled=z,Le.autoUpdate=$,Le.needsUpdate=j,Le.type=W}function ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){const z=A.target;z.removeEventListener("dispose",ae),ht(z)}function ht(A){wt(A),Fe.remove(A)}function wt(A){const z=Fe.get(A).programs;z!==void 0&&(z.forEach(function($){De.releaseProgram($)}),A.isShaderMaterial&&De.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,$,j,W,de){z===null&&(z=dt);const me=W.isMesh&&W.matrixWorld.determinant()<0,Re=Pi(A,z,$,j,W);Be.setMaterial(j,me);let we=$.index,Se=1;if(j.wireframe===!0){if(we=se.getWireframeAttribute($),we===void 0)return;Se=2}const Ke=$.drawRange,He=$.attributes.position;let ot=Ke.start*Se,at=(Ke.start+Ke.count)*Se;de!==null&&(ot=Math.max(ot,de.start*Se),at=Math.min(at,(de.start+de.count)*Se)),we!==null?(ot=Math.max(ot,0),at=Math.min(at,we.count)):He!=null&&(ot=Math.max(ot,0),at=Math.min(at,He.count));const At=at-ot;if(At<0||At===1/0)return;lt.setup(W,j,Re,$,we);let Et,st=Pe;if(we!==null&&(Et=oe.get(we),st=it,st.setIndex(Et)),W.isMesh)j.wireframe===!0?(Be.setLineWidth(j.wireframeLinewidth*Qe()),st.setMode(B.LINES)):st.setMode(B.TRIANGLES);else if(W.isLine){let Oe=j.linewidth;Oe===void 0&&(Oe=1),Be.setLineWidth(Oe*Qe()),W.isLineSegments?st.setMode(B.LINES):W.isLineLoop?st.setMode(B.LINE_LOOP):st.setMode(B.LINE_STRIP)}else W.isPoints?st.setMode(B.POINTS):W.isSprite&&st.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))st.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Oe=W._multiDrawStarts,It=W._multiDrawCounts,ut=W._multiDrawCount,Qt=we?oe.get(we).bytesPerElement:1,ln=Fe.get(j).currentProgram.getUniforms();for(let Lt=0;Lt<ut;Lt++)ln.setValue(B,"_gl_DrawID",Lt),st.render(Oe[Lt]/Qt,It[Lt])}else if(W.isInstancedMesh)st.renderInstances(ot,At,W.count);else if($.isInstancedBufferGeometry){const Oe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,Oe);st.renderInstances(ot,At,It)}else st.render(ot,At)};function rt(A,z,$){A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,zn(A,z,$),A.side=Mi,A.needsUpdate=!0,zn(A,z,$),A.side=mn):zn(A,z,$)}this.compile=function(A,z,$=null){$===null&&($=A),d=nt.get($),d.init(z),y.push(d),$.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();const j=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const de=W.material;if(de)if(Array.isArray(de))for(let me=0;me<de.length;me++){const Re=de[me];rt(Re,$,W),j.add(Re)}else rt(de,$,W),j.add(de)}),d=y.pop(),j},this.compileAsync=function(A,z,$=null){const j=this.compile(A,z,$);return new Promise(W=>{function de(){if(j.forEach(function(me){Fe.get(me).currentProgram.isReady()&&j.delete(me)}),j.size===0){W(A);return}setTimeout(de,10)}et.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Bt=null;function nn(A){Bt&&Bt(A)}function Sn(){sn.stop()}function kn(){sn.start()}const sn=new Hs;sn.setAnimationLoop(nn),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(A){Bt=A,J.setAnimationLoop(A),A===null?sn.stop():sn.start()},J.addEventListener("sessionstart",Sn),J.addEventListener("sessionend",kn),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,z,O),d=nt.get(A,y.length),d.init(z),y.push(d),ke.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ee.setFromProjectionMatrix(ke),Ie=this.localClippingEnabled,pe=he.init(this.clippingPlanes,Ie),g=Ce.get(A,b.length),g.init(),b.push(g),J.enabled===!0&&J.isPresenting===!0){const de=w.xr.getDepthSensingMesh();de!==null&&Vn(de,z,-1/0,w.sortObjects)}Vn(A,z,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(ce,be),gt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,gt&&ze.addToRenderList(g,A),this.info.render.frame++,pe===!0&&he.beginShadows();const $=d.state.shadowsArray;Le.render($,A,z),pe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,W=g.transmissive;if(d.setupLights(),z.isArrayCamera){const de=z.cameras;if(W.length>0)for(let me=0,Re=de.length;me<Re;me++){const we=de[me];Ci(j,W,A,we)}gt&&ze.render(A);for(let me=0,Re=de.length;me<Re;me++){const we=de[me];Cn(g,A,we,we.viewport)}}else W.length>0&&Ci(j,W,A,z),gt&&ze.render(A),Cn(g,A,z);O!==null&&I===0&&(C.updateMultisampleRenderTarget(O),C.updateRenderTargetMipmap(O)),A.isScene===!0&&A.onAfterRender(w,A,z),lt.resetDefaultState(),S=-1,m=null,y.pop(),y.length>0?(d=y[y.length-1],pe===!0&&he.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Vn(A,z,$,j){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ee.intersectsSprite(A)){j&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ke);const me=te.update(A),Re=A.material;Re.visible&&g.push(A,me,Re,$,Ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ee.intersectsObject(A))){const me=te.update(A),Re=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ge.copy(me.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(ke)),Array.isArray(Re)){const we=me.groups;for(let Se=0,Ke=we.length;Se<Ke;Se++){const He=we[Se],ot=Re[He.materialIndex];ot&&ot.visible&&g.push(A,me,ot,$,Ge.z,He)}}else Re.visible&&g.push(A,me,Re,$,Ge.z,null)}}const de=A.children;for(let me=0,Re=de.length;me<Re;me++)Vn(de[me],z,$,j)}function Cn(A,z,$,j){const W=A.opaque,de=A.transmissive,me=A.transparent;d.setupLightsView($),pe===!0&&he.setGlobalState(w.clippingPlanes,$),j&&Be.viewport(T.copy(j)),W.length>0&&Ln(W,z,$),de.length>0&&Ln(de,z,$),me.length>0&&Ln(me,z,$),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Ci(A,z,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new on(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?_o:yn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const de=d.state.transmissionRenderTarget[j.id],me=j.viewport||T;de.setSize(me.z*w.transmissionResolutionScale,me.w*w.transmissionResolutionScale);const Re=w.getRenderTarget();w.setRenderTarget(de),w.getClearColor(X),Y=w.getClearAlpha(),Y<1&&w.setClearColor(16777215,.5),w.clear(),gt&&ze.render($);const we=w.toneMapping;w.toneMapping=Rn;const Se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),pe===!0&&he.setGlobalState(w.clippingPlanes,j),Ln(A,$,j),C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let He=0,ot=z.length;He<ot;He++){const at=z[He],At=at.object,Et=at.geometry,st=at.material,Oe=at.group;if(st.side===mn&&At.layers.test(j.layers)){const It=st.side;st.side=rn,st.needsUpdate=!0,ci(At,$,j,Et,st,Oe),st.side=It,st.needsUpdate=!0,Ke=!0}}Ke===!0&&(C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de))}w.setRenderTarget(Re),w.setClearColor(X,Y),Se!==void 0&&(j.viewport=Se),w.toneMapping=we}function Ln(A,z,$){const j=z.isScene===!0?z.overrideMaterial:null;for(let W=0,de=A.length;W<de;W++){const me=A[W],Re=me.object,we=me.geometry,Se=me.group;let Ke=me.material;Ke.allowOverride===!0&&j!==null&&(Ke=j),Re.layers.test($.layers)&&ci(Re,z,$,we,Ke,Se)}}function ci(A,z,$,j,W,de){A.onBeforeRender(w,z,$,j,W,de),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(w,z,$,j,A,de),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=rn,W.needsUpdate=!0,w.renderBufferDirect($,z,j,W,A,de),W.side=Mi,W.needsUpdate=!0,w.renderBufferDirect($,z,j,W,A,de),W.side=mn):w.renderBufferDirect($,z,j,W,A,de),A.onAfterRender(w,z,$,j,W,de)}function zn(A,z,$){z.isScene!==!0&&(z=dt);const j=Fe.get(A),W=d.state.lights,de=d.state.shadowsArray,me=W.state.version,Re=De.getParameters(A,W.state,de,z,$),we=De.getProgramCacheKey(Re);let Se=j.programs;j.environment=A.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(A.isMeshStandardMaterial?K:E).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Se===void 0&&(A.addEventListener("dispose",ae),Se=new Map,j.programs=Se);let Ke=Se.get(we);if(Ke!==void 0){if(j.currentProgram===Ke&&j.lightsStateVersion===me)return fi(A,Re),Ke}else Re.uniforms=De.getUniforms(A),A.onBeforeCompile(Re,w),Ke=De.acquireProgram(Re,we),Se.set(we,Ke),j.uniforms=Re.uniforms;const He=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=he.uniform),fi(A,Re),j.needsLights=Eo(A),j.lightsStateVersion=me,j.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ke,j.uniformsList=null,Ke}function Li(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=Qi.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function fi(A,z){const $=Fe.get(A);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Pi(A,z,$,j,W){z.isScene!==!0&&(z=dt),C.resetTextureUnits();const de=z.fog,me=j.isMeshStandardMaterial?z.environment:null,Re=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mo,we=(j.isMeshStandardMaterial?K:E).get(j.envMap||me),Se=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ke=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),He=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,at=!!$.morphAttributes.color;let At=Rn;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(At=w.toneMapping);const Et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,st=Et!==void 0?Et.length:0,Oe=Fe.get(j),It=d.state.lights;if(pe===!0&&(Ie===!0||A!==m)){const Ht=A===m&&j.id===S;he.setState(j,A,Ht)}let ut=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==It.state.version||Oe.outputColorSpace!==Re||W.isBatchedMesh&&Oe.batching===!1||!W.isBatchedMesh&&Oe.batching===!0||W.isBatchedMesh&&Oe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Oe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Oe.instancing===!1||!W.isInstancedMesh&&Oe.instancing===!0||W.isSkinnedMesh&&Oe.skinning===!1||!W.isSkinnedMesh&&Oe.skinning===!0||W.isInstancedMesh&&Oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Oe.instancingMorph===!1&&W.morphTexture!==null||Oe.envMap!==we||j.fog===!0&&Oe.fog!==de||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==he.numPlanes||Oe.numIntersection!==he.numIntersection)||Oe.vertexAlphas!==Se||Oe.vertexTangents!==Ke||Oe.morphTargets!==He||Oe.morphNormals!==ot||Oe.morphColors!==at||Oe.toneMapping!==At||Oe.morphTargetsCount!==st)&&(ut=!0):(ut=!0,Oe.__version=j.version);let Qt=Oe.currentProgram;ut===!0&&(Qt=zn(j,z,W));let ln=!1,Lt=!1,Pn=!1;const vt=Qt.getUniforms(),Xt=Oe.uniforms;if(Be.useProgram(Qt.program)&&(ln=!0,Lt=!0,Pn=!0),j.id!==S&&(S=j.id,Lt=!0),ln||m!==A){Be.buffers.depth.getReversed()?(Te.copy(A.projectionMatrix),ll(Te),cl(Te),vt.setValue(B,"projectionMatrix",Te)):vt.setValue(B,"projectionMatrix",A.projectionMatrix),vt.setValue(B,"viewMatrix",A.matrixWorldInverse);const Vt=vt.map.cameraPosition;Vt!==void 0&&Vt.setValue(B,tt.setFromMatrixPosition(A.matrixWorld)),Je.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),m!==A&&(m=A,Lt=!0,Pn=!0)}if(W.isSkinnedMesh){vt.setOptional(B,W,"bindMatrix"),vt.setOptional(B,W,"bindMatrixInverse");const Ht=W.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),vt.setValue(B,"boneTexture",Ht.boneTexture,C))}W.isBatchedMesh&&(vt.setOptional(B,W,"batchingTexture"),vt.setValue(B,"batchingTexture",W._matricesTexture,C),vt.setOptional(B,W,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",W._indirectTexture,C),vt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",W._colorsTexture,C));const $t=$.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Ye.update(W,$,Qt),(Lt||Oe.receiveShadow!==W.receiveShadow)&&(Oe.receiveShadow=W.receiveShadow,vt.setValue(B,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xt.envMap.value=we,Xt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(Xt.envMapIntensity.value=z.environmentIntensity),Lt&&(vt.setValue(B,"toneMappingExposure",w.toneMappingExposure),Oe.needsLights&&ui(Xt,Pn),de&&j.fog===!0&&Ee.refreshFogUniforms(Xt,de),Ee.refreshMaterialUniforms(Xt,j,Z,Q,d.state.transmissionRenderTarget[A.id]),Qi.upload(B,Li(Oe),Xt,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Qi.upload(B,Li(Oe),Xt,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(B,"center",W.center),vt.setValue(B,"modelViewMatrix",W.modelViewMatrix),vt.setValue(B,"normalMatrix",W.normalMatrix),vt.setValue(B,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ht=j.uniformsGroups;for(let Vt=0,xn=Ht.length;Vt<xn;Vt++){const un=Ht[Vt];V.update(un,Qt),V.bind(un,Qt)}}return Qt}function ui(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Eo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,z,$){const j=Fe.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=z,Fe.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const $=Fe.get(A);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0};const di=B.createFramebuffer();this.setRenderTarget=function(A,z=0,$=0){O=A,N=z,I=$;let j=!0,W=null,de=!1,me=!1;if(A){const we=Fe.get(A);if(we.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(we.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(we.__hasExternalTextures)C.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const He=A.depthTexture;if(we.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);const Ke=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[z])?W=Ke[z][$]:W=Ke[z],de=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?W=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?W=Ke[$]:W=Ke,T.copy(A.viewport),P.copy(A.scissor),H=A.scissorTest}else T.copy(Ne).multiplyScalar(Z).floor(),P.copy(Xe).multiplyScalar(Z).floor(),H=ft;if($!==0&&(W=di),Be.bindFramebuffer(B.FRAMEBUFFER,W)&&j&&Be.drawBuffers(A,W),Be.viewport(T),Be.scissor(P),Be.setScissorTest(H),de){const we=Fe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,$)}else if(me){const we=Fe.get(A.texture),Se=z;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.__webglTexture,$,Se)}else if(A!==null&&$!==0){const we=Fe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(A,z,$,j,W,de,me){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(Re=Re[me]),Re){Be.bindFramebuffer(B.FRAMEBUFFER,Re);try{const we=A.texture,Se=we.format,Ke=we.type;if(!Je.textureFormatReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-j&&$>=0&&$<=A.height-W&&B.readPixels(z,$,j,W,$e.convert(Se),$e.convert(Ke),de)}finally{const we=O!==null?Fe.get(O).__webglFramebuffer:null;Be.bindFramebuffer(B.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(A,z,$,j,W,de,me){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(Re=Re[me]),Re)if(z>=0&&z<=A.width-j&&$>=0&&$<=A.height-W){Be.bindFramebuffer(B.FRAMEBUFFER,Re);const we=A.texture,Se=we.format,Ke=we.type;if(!Je.textureFormatReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.bufferData(B.PIXEL_PACK_BUFFER,de.byteLength,B.STREAM_READ),B.readPixels(z,$,j,W,$e.convert(Se),$e.convert(Ke),0);const ot=O!==null?Fe.get(O).__webglFramebuffer:null;Be.bindFramebuffer(B.FRAMEBUFFER,ot);const at=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await fl(B,at,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,de),B.deleteBuffer(He),B.deleteSync(at),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,$=0){const j=Math.pow(2,-$),W=Math.floor(A.image.width*j),de=Math.floor(A.image.height*j),me=z!==null?z.x:0,Re=z!==null?z.y:0;C.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,me,Re,W,de),Be.unbindTexture()};const fn=B.createFramebuffer(),Mo=B.createFramebuffer();this.copyTextureToTexture=function(A,z,$=null,j=null,W=0,de=null){de===null&&(W!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=W,W=0):de=0);let me,Re,we,Se,Ke,He,ot,at,At;const Et=A.isCompressedTexture?A.mipmaps[de]:A.image;if($!==null)me=$.max.x-$.min.x,Re=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,Se=$.min.x,Ke=$.min.y,He=$.isBox3?$.min.z:0;else{const $t=Math.pow(2,-W);me=Math.floor(Et.width*$t),Re=Math.floor(Et.height*$t),A.isDataArrayTexture?we=Et.depth:A.isData3DTexture?we=Math.floor(Et.depth*$t):we=1,Se=0,Ke=0,He=0}j!==null?(ot=j.x,at=j.y,At=j.z):(ot=0,at=0,At=0);const st=$e.convert(z.format),Oe=$e.convert(z.type);let It;z.isData3DTexture?(C.setTexture3D(z,0),It=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),It=B.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),It=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const ut=B.getParameter(B.UNPACK_ROW_LENGTH),Qt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ln=B.getParameter(B.UNPACK_SKIP_PIXELS),Lt=B.getParameter(B.UNPACK_SKIP_ROWS),Pn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Se),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),B.pixelStorei(B.UNPACK_SKIP_IMAGES,He);const vt=A.isDataArrayTexture||A.isData3DTexture,Xt=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const $t=Fe.get(A),Ht=Fe.get(z),Vt=Fe.get($t.__renderTarget),xn=Fe.get(Ht.__renderTarget);Be.bindFramebuffer(B.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let un=0;un<we;un++)vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,W,He+un),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(z).__webglTexture,de,At+un)),B.blitFramebuffer(Se,Ke,me,Re,ot,at,me,Re,B.DEPTH_BUFFER_BIT,B.NEAREST);Be.bindFramebuffer(B.READ_FRAMEBUFFER,null),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Fe.has(A)){const $t=Fe.get(A),Ht=Fe.get(z);Be.bindFramebuffer(B.READ_FRAMEBUFFER,fn),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mo);for(let Vt=0;Vt<we;Vt++)vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.__webglTexture,W,He+Vt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$t.__webglTexture,W),Xt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,de,At+Vt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,de),W!==0?B.blitFramebuffer(Se,Ke,me,Re,ot,at,me,Re,B.COLOR_BUFFER_BIT,B.NEAREST):Xt?B.copyTexSubImage3D(It,de,ot,at,At+Vt,Se,Ke,me,Re):B.copyTexSubImage2D(It,de,ot,at,Se,Ke,me,Re);Be.bindFramebuffer(B.READ_FRAMEBUFFER,null),Be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xt?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(It,de,ot,at,At,me,Re,we,st,Oe,Et.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(It,de,ot,at,At,me,Re,we,st,Et.data):B.texSubImage3D(It,de,ot,at,At,me,Re,we,st,Oe,Et):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,de,ot,at,me,Re,st,Oe,Et.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,de,ot,at,Et.width,Et.height,st,Et.data):B.texSubImage2D(B.TEXTURE_2D,de,ot,at,me,Re,st,Oe,Et);B.pixelStorei(B.UNPACK_ROW_LENGTH,ut),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ln),B.pixelStorei(B.UNPACK_SKIP_ROWS,Lt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Pn),de===0&&z.generateMipmaps&&B.generateMipmap(It),Be.unbindTexture()},this.copyTextureToTexture3D=function(A,z,$=null,j=null,W=0){return $i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,$,j,W)},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Be.unbindTexture()},this.resetState=function(){N=0,I=0,O=null,Be.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ul}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Pt._getUnpackColorSpace()}}const Gt=0,Ct=1,Nt=2,qt=3,_i=180,Gn=12,T_=.02,Kt=.6,Jn=.4,Qn=.2,A_=1.4,b_=.8,R_=1,Ws=.8,hr=.9,Xs={[Ct]:A_,[Nt]:b_,[qt]:R_,[Gt]:hr},y_=.08,w_=Gn*Gn,C_=.5,L_=2.2,P_=Gn*2.2,Ys=2048,eo=.25,I_=.94,U_=.45,D_=1.6,N_=1,xi=!(typeof location<"u"&&new URLSearchParams(location.search).get("signal")==="dark"),F_=240/255,O_=400/255,B_=.2,H_=.75,G_=0,k_={[Ct]:[.839,1,.49],[Nt]:[1,.984,.471],[qt]:[1,.529,.345]},V_=.35,z_="imgs/signal_cmyk_lut.png";let uo=typeof location<"u"&&new URLSearchParams(location.search).get("curve")==="cmyk"?"cmyk":"rgb";function Qg(e){return uo=e==="cmyk"?"cmyk":"rgb",uo}const e0=()=>uo,to=[[0,0],[21,255],[112,109],[209,191],[255,255]];function W_(e){const t=e.length,n=e.map(s=>s[0]),i=e.map(s=>s[1]),o=n.slice(1).map((s,l)=>s-n[l]),r=new Array(t).fill(0);if(t>2){const s=[],l=[],u=[],_=[];for(let c=1;c<t-1;c++)s.push(o[c-1]),l.push(2*(o[c-1]+o[c])),u.push(o[c]),_.push(6*((i[c+1]-i[c])/o[c]-(i[c]-i[c-1])/o[c-1]));for(let c=1;c<l.length;c++){const h=s[c]/l[c-1];l[c]-=h*u[c-1],_[c]-=h*_[c-1]}for(let c=l.length-1;c>=0;c--)r[c+1]=(_[c]-(c+1<l.length?u[c]*r[c+2]:0))/l[c]}const a=[];for(let s=0;s<256;s++){let l;if(s<=n[0])l=i[0];else if(s>=n[t-1])l=i[t-1];else{let u=0;for(;s>=n[u+1];)u++;const _=s-n[u],c=o[u];l=i[u]+((i[u+1]-i[u])/c-c*(2*r[u]+r[u+1])/6)*_+r[u]/2*_*_+(r[u+1]-r[u])/(6*c)*_*_*_}a.push(Math.min(255,Math.max(0,Math.floor(l+.5))))}return a}const X_=.55,Y_=2.2,K_=10.85,q_=0,$_=1.2,j_=1.5,Z_=1.25,Ja=.99,J_=.01,Q_=1.05,Wi=.16,Qa=3;function em(e,t){const n=Math.sqrt(e*e+t*t);if(n<1e-6)return[0,0];const i=Math.min(1,n/Z_),o=Ja+(J_-Ja)*i,a=Math.pow(n,o)*Q_/n;return[e*a,t*a]}function es(e,t){const i=.12*Math.pow(2*(e<.12?e:1-e),t);return e<.12?i:1-i}const tm=.12,nm=3,im=1,om=2,rm=1,am=3,sm=1,lm=2,cm=4,fm=2,um=5,dm=3,ts=2,hm=3,ho=5e3,pr=1200,pm=3e3,Ks=ho+pr+pm,_m=400,mm=1200,gm=1e3,vm=3e4,Sm=7,xm=0,Em=1,qs=2,Mm=.04,Tm=.04,Am=.08,po=[1,1],bm=.95,Rm=.2,ns=[.45,1],is=[.9,.5],os=[0,.95],ym=1,Ei={[Ct]:[..."$%#&+÷-"],[Nt]:[..."8965023471"],[qt]:[..."WBRNSCXLI"],[Gt]:[..."?!:·"]},$s=Math.max(...Object.values(Ei).map(e=>e.length)),no=[300,400,500,600,700],js="Zalando Sans Expanded",wm="fonts/ZalandoSansExpanded-VariableFont_wght.ttf",rs=`'${js}', sans-serif`,as=1.1,Cm=1.4,Tn={px:.2,tile:256,img:"imgs/grunge.jpg",imgScale:.5,gOffset:[.37,.61],colorPx:.3},Lm=.3,Pm=.7,Im=64,Zt=48;function Um(e,t,n){let i=Gt;return e==="vertical"?(n<Kt&&t>=Qn&&t<Qn+Kt&&(i=Ct),t>=Kt&&(i=Nt)):e==="horizontal"?(n>=Qn&&n<Qn+Kt&&t<Kt&&(i=Ct),n>=Kt&&(i=Nt)):e==="per75"?(n<Kt&&t<Kt&&(i=Ct),i!==Ct&&(i=Nt)):e==="right_click"?(n<Kt&&t<Kt&&(i=Ct),n>=Kt&&(i=qt),n<Kt&&t>=Kt&&(i=Nt)):e==="hamburger"?(n<Jn&&t>=Qn&&t<Qn+Kt&&(i=Ct),n>=Jn&&n<1-Jn&&(i=Nt),n>=1-Jn&&(i=qt)):e==="bed"&&(n<Jn&&t<Kt&&(i=Ct),n>=1-Jn&&(i=qt),i===Gt&&(i=Nt)),i}function Dm(e,t){if(e===Gt)return[255,255,255];const n=t?.pos??[.5,.5,.5];let i,o,r;return t?.type==="jung"?(i=Math.round((n[0]-250)/650*200+30),o=Math.round((n[1]-580)/2020*200+30),r=Math.round((n[2]-2080)/1120*200+30)):(i=Math.round(n[0]*200+30),o=Math.round(n[1]*200+30),r=Math.round(n[2]*200+30)),e===Ct&&(o=Math.min(255,Math.round(o*1.7))),e===Nt&&(i=Math.min(255,Math.round(i*1.7)),o=Math.min(255,Math.round(o*1.7))),e===qt&&(i=Math.min(255,Math.round(i*1.7))),[i,o,r]}const ss=[[255,49,30],[25,248,0],[255,242,0]],Nm=[qt,Ct,Nt];function Fm(e,t){if(e.isSignal)return e.signalColor;const n=Om(e),[i,o,r]=Dm(e.state,n),a=Math.min(e.brightness,2.5),s=e.flash;if(s===0)return[Math.min(255,Math.round(i*a)),Math.min(255,Math.round(o*a)),Math.min(255,Math.round(r*a))];if(s===1){const _=.5+.5*Math.sin(t*2);return[Math.min(255,Math.round(255+(i*a-255)*_)),Math.min(255,Math.round(255+(o*a-255)*_)),Math.min(255,Math.round(255+(r*a-255)*_))]}const l=1+3*(.5+.5*Math.sin(t*.3)),u=.5+.5*Math.sin(t*l);return[Math.min(255,Math.round(255+(i*a-255)*u)),Math.min(255,Math.round(255+(o*a-255)*u)),Math.min(255,Math.round(255+(r*a-255)*u))]}function Om(e){const t=e.sylMeta;return t?e.state===Ct?t.choEntry:e.state===Nt?t.jungEntry:e.state===qt?t.jongEntry??t.choEntry:null:null}function Bm(e,t,n,i,o=Math.random){const r=Math.max(1,Math.round(e/n)),a=Math.max(1,Math.round(t/n)),s=e/r,l=t/a,u=[];for(let _=0;_<a;_++)for(let c=0;c<r;c++){const h=(c+.5)*s,p=(_+.5)*l,v=(o()-.5)*i*s,M=(o()-.5)*i*l;u.push([h+v,p+M])}return u}function Hm(){return{syllables:[],points:[],delaunay:null,cols:0,_glTex:null,_needsUpload:!0,_sylPhaseStart:new Float32Array(Zt),_sylCount:0}}function _r(e){let t=0;for(const n of e.syllables)t=Math.max(t,n.x+n.w);return t}function Gm(e){let t=0;for(const n of e.syllables)n.h>t&&(t=n.h);return t}function ls(e,t,n,i,o,r,a,s){r=r??o,a=a??o;const l=i[t.jung],u=i[t.cho]?.cho??i[t.cho],_=t.jong?i[t.jong+"_jong"]??i[t.jong]:null,c=Pc(t.jung,t.jong),h={choEntry:u,jungEntry:l,jongEntry:_,type:c,cho:t.cho,jung:t.jung,jong:t.jong,w:r,h:a};h.cyclePhaseStart=performance.now()+n*_m;const p=s??_r(e);h.x=p,e.syllables.push(h);const v=co("signal",e.seedKey??0,n,t.cho,t.jung,t.jong??""),M=Bm(r,a,Gn,T_,v),g=[];for(const[w,k]of M){const N=w+p,I=k;let O=!0;for(const S of e.points){const m=S.localX-N,T=S.localY-I;if(m*m+T*T<Gn*Gn){O=!1;break}}O&&g.push([N,I])}const d=hm-ts+1,b=Math.min(ts+Math.floor(v()*d),g.length),y=new Set;for(;y.size<b;)y.add(Math.floor(v()*g.length));g.forEach(([w,k],N)=>{const I=(w-p)/r,O=k/a,S=Um(c,I,O),m=S===Gt,T=y.has(N);let P=S,H=null;if(T){const pe=Math.floor(v()*ss.length);H=ss[pe],P=Nm[pe]}const X=T?Ws:Xs[P]??hr,Y=I*2-1,G=O*2-1,Q=Math.max(0,(Math.abs(Y)-Wi)/(1-Wi)),Z=Math.max(0,(Math.abs(G)-Wi)/(1-Wi)),ce=1-es(Math.min(1,Q),Qa),be=1-es(Math.min(1,Z),Qa),[Ne,Xe]=em(Y,G),ft=p+(Ne+1)/2*r,ee=(Xe+1)/2*a;e.points.push({localX:ft,localY:ee,cellCx:ce,cellCy:be,sylIndex:n,sylMeta:h,state:P,originalState:S,isBackground:m,blankStreak:0,changedThisStep:!1,isSignal:T,signalColor:H,brightness:1,flash:0,flashTimer:0,currentScale:X,targetScale:X,neighbors:null})})}function cs(e,t){const n=e.points;if(n.length===0){e.delaunay=null;return}const i=_r(e),o=ur.from(n,r=>r.localX,r=>r.localY);e.delaunay=o,e.cols=i;for(let r=0;r<n.length;r++)n[r].neighbors=Array.from(o.neighbors(r));e._needsUpload=!0}const zo=.5;function km(e,t,n,i,o){let r=e.get(t);const a=n.length;let s=null;if(r){let u=0;const _=Math.min(r.syllables.length,a);for(;u<_;u++){const c=r.syllables[u],h=n[u].syl;if(c.cho!==h.cho||c.jung!==h.jung||c.jong!==h.jong)break}s=r.syllables.slice(0,u).map(c=>c.cyclePhaseStart);for(let c=0;c<u;c++){const h=r.syllables[c],p=n[c];if(Math.abs(h.w-p.w)>zo||Math.abs(h.h-p.h)>zo||Math.abs(h.x-p.x)>zo){u=-1;break}}if(u===r.syllables.length){if(a>u){for(let c=u;c<a;c++)ls(r,n[c].syl,c,i,o,n[c].w,n[c].h,n[c].x);cs(r)}return r}}const l=r?._glTex??null;r=Hm(),r.seedKey=t,r._glTex=l;for(let u=0;u<a;u++)ls(r,n[u].syl,u,i,o,n[u].w,n[u].h,n[u].x),s?.[u]!==void 0&&(r.syllables[u].cyclePhaseStart=s[u]);return cs(r),e.set(t,r),r}function mi(e,t,n){return n.some(i=>i==="E"?t.localX>e.localX:i==="W"?t.localX<e.localX:i==="S"?t.localY>e.localY:i==="N"?t.localY<e.localY:!1)}function Vm(e,t){const i=Math.max(0,e-t)%Ks;return i<ho?xm:i<ho+pr?Em:qs}function Xi(e,t){return!!e&&Vm(t,e.cyclePhaseStart)===qs}function zm(e,t){const n=e.points,i=n.length;if(i===0)return;const o=new Array(i);for(let r=0;r<i;r++){const a=n[r];if(o[r]=a.state,a.changedThisStep=!1,Xi(a.sylMeta,t))continue;const s=a.neighbors??[],l=a.state;if(l!==Gt&&s.some(_=>n[_].state===Gt)&&(a.brightness=Math.min(a.brightness*1.1,2.5)),!a.isSignal){if(l===Ct){let u=0,_=0;for(const c of s){const h=n[c];h.state===Nt&&(u++,mi(a,h,["E","S"])&&_++)}(u>=nm||_>=im)&&(o[r]=Nt,a.changedThisStep=!0)}else if(l===Nt){const u=!!a.sylMeta?.jongEntry;let _=0,c=0;if(u)for(const h of s){const p=n[h];p.state===qt&&(_++,mi(a,p,["S"])&&c++)}if(u&&(_>=om||c>=rm))o[r]=qt,a.changedThisStep=!0;else{let h=!1;for(const p of s){const v=n[p];if((v.state===Ct||v.state===Gt)&&mi(a,v,["E"])){h=!0;break}}h&&(o[r]=Ct,a.changedThisStep=!0)}}else if(l===qt){let u=0,_=0;for(const c of s){const h=n[c];h.state===Ct&&(u++,mi(a,h,["E","N"])&&_++)}(u>=am||_>=sm)&&(o[r]=Ct,a.changedThisStep=!0)}else if(l===Gt&&!a.isBackground){const u=s.reduce((_,c)=>_+(n[c].state===Gt?1:0),0);a.blankStreak=u>=dm?a.blankStreak+1:0,a.blankStreak>=um&&(o[r]=a.originalState,a.changedThisStep=!0,a.blankStreak=0)}}}for(let r=0;r<i;r++){const a=n[r];if(a.isSignal||a.isBackground||Xi(a.sylMeta,t))continue;const s=a.neighbors??[],l=a.state;if(s.reduce((v,M)=>v+(n[M].state===Gt?1:0),0)<(l===Gt?lm:cm))continue;const c=[],h=[];for(const v of s)n[v].isSignal||Xi(n[v].sylMeta,t)||(mi(a,n[v],["W","N"])?c.push(v):h.push(v));const p=c.concat(h).slice(0,fm);for(const v of p)n[v].changedThisStep||(o[v]=Gt);l===Gt&&(o[r]=a.originalState)}for(let r=0;r<i;r++){const a=n[r];Xi(a.sylMeta,t)||(a.state!==o[r]&&(a.state=o[r],a.targetScale=a.isSignal?Ws:Xs[a.state]??hr),a.state!==Gt&&(a.blankStreak=0),a.brightness+=(1-a.brightness)*.05)}e._needsUpload=!0}const Wm=`#version 300 es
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
`,Xm=`#version 300 es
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
#define HALO_ALPHA ${N_.toFixed(4)}
out vec4 outColor;

#define MAX_PTS ${Ys}
#define MAX_SYL_UNIFORM ${Zt}
// 신호등 플래싱 사이클 상수 — JS 상단 CYCLE_*/MONO_* 상수와 항상 동일해야 함(단일 소스: JS)
#define CYCLE_NORMAL ${ho.toFixed(1)}
#define CYCLE_BLINK ${pr.toFixed(1)}
#define CYCLE_TOTAL ${Ks.toFixed(1)}
#define CYCLE_BLINK_RATE ${mm.toFixed(1)}
#define CYCLE_BLINK_MONO ${gm.toFixed(1)}
#define MONO_LINE_RATIO ${Mm.toFixed(3)}
#define MONO_DOT_RATIO ${Tm.toFixed(3)}
#define MONO_BORDER_RATIO ${Am.toFixed(3)}
#define MONO_ASCII 1
#define ASCII_PITCH vec2(${po[0].toFixed(3)}, ${po[1].toFixed(3)})
#define ASCII_LEVELS ${no.length.toFixed(1)}
#define ASCII_FILL ${bm.toFixed(3)}
#define ASCII_MIN_SIZE ${Rm.toFixed(3)}
#define ASCII_WEIGHT_PICK 1
#define ASCII_INK_SHARP ${Lm.toFixed(3)}
#define ASCII_INK_LOD ${Pm.toFixed(3)}
#define ASCII_DISPLACE_ON 1
#define ASCII_DISPLACE_PX ${Tn.px.toFixed(3)}
#define COLOR_DISPLACE_ON 1
#define COLOR_DISPLACE_PX ${Tn.colorPx.toFixed(3)}
#define ASCII_DISPLACE_GOFF vec2(${Tn.gOffset.map(e=>e.toFixed(3)).join(", ")})
#define ASCII_PICK_DIST 1
#define ASCII_DIST_LO ${os[0].toFixed(3)}
#define ASCII_DIST_HI ${os[1].toFixed(3)}
#define ASCII_DIST_CURVE ${ym.toFixed(3)}
#define ASCII_SPLIT_AT ${is[0].toFixed(3)}
#define ASCII_SPLIT_SHARE ${is[1].toFixed(3)}
#define ASCII_SCALE_OUT ${ns[0].toFixed(3)}
#define ASCII_SCALE_IN ${ns[1].toFixed(3)}
#define ASCII_MAX_GLYPHS ${$s.toFixed(1)}
// state(BLANK, CHO, JUNG, JONG)별 글자 개수
#define ASCII_COUNTS vec4(${[Gt,Ct,Nt,qt].map(e=>Ei[e].length.toFixed(1)).join(", ")})
// 음절 센터 radial gradient — JS 상단 BG_GRAY/SYL_GRADIENT_* 상수와 동일(단일 소스: JS)
#define BG_GRAY ${eo.toFixed(4)}
#define SYL_GRAD_STRENGTH ${I_.toFixed(4)}
#define SYL_GRAD_RADIUS_RATIO ${U_.toFixed(4)}
#define SYL_GRAD_FALLOFF ${D_.toFixed(4)}
#define SIGNAL_LIGHT ${xi?1:0}
#define LIGHT_BLANK_IN ${F_.toFixed(4)}
#define LIGHT_BLANK_OUT ${O_.toFixed(4)}
#define LIGHT_BORDER_PX ${B_.toFixed(4)}
#define LIGHT_BORDER_DARKEN ${H_.toFixed(4)}
#define LIGHT_WHITE_MIN ${G_.toFixed(4)}
#define LIGHT_CURVE_ON ${xi&&to?1:0}
#define LIGHT_ASCII_BLANK_GRAY ${V_.toFixed(4)}
${xi&&to?`const float LIGHT_CURVE_LUT[256] = float[256](${W_(to).map(e=>(e/255).toFixed(6)).join(", ")});`:""}
#if LIGHT_CURVE_ON
// light 색 곡선 — RGB: 8비트로 끊어 LUT를 읽는다(PNG에 Photoshop 곡선을 건 것과 같은 계단).
// CMYK: 3D LUT를 칸 중심 기준으로 삼선형 보간(64³라 RGB 곡선처럼 8비트 계단을 따로 끊지 않음)
vec3 lightCurve(vec3 c) {
    if (u_curveMode > 0.5) return texture(u_cmykLut, clamp(c, 0.0, 1.0) * (63.0 / 64.0) + 0.5 / 64.0).rgb;
    ivec3 ci = ivec3(clamp(floor(c * 255.0 + 0.5), 0.0, 255.0));
    return vec3(LIGHT_CURVE_LUT[ci.r], LIGHT_CURVE_LUT[ci.g], LIGHT_CURVE_LUT[ci.b]);
}
#endif
#define NAVY_RADIUS_RATIO ${X_.toFixed(4)}
#define NAVY_FALLOFF ${Y_.toFixed(4)}
// 셀 내부 미세 radial gradient — JS 상단 CELL_GRADIENT_* 상수와 동일(단일 소스: JS)
#define CELL_GRAD_SAT ${K_.toFixed(4)}
#define CELL_GRAD_DEPTH ${q_.toFixed(4)}
#define CELL_GRAD_RADIUS_RATIO ${$_.toFixed(4)}
#define CELL_GRAD_FALLOFF ${j_.toFixed(4)}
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
`;function fs(e,t,n){const i=e.createShader(t);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){const o=e.getShaderInfoLog(i);throw e.deleteShader(i),new Error("signal shader compile error: "+o)}return i}function Ym(e){const t=fs(e,e.VERTEX_SHADER,Wm),n=fs(e,e.FRAGMENT_SHADER,Xm),i=e.createProgram();if(e.attachShader(i,t),e.attachShader(i,n),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){const o=e.getProgramInfoLog(i);throw new Error("signal program link error: "+o)}return e.deleteShader(t),e.deleteShader(n),i}function Km(e=256){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d"),i=n.createImageData(e,e),o=(s,l,u)=>{const _=Math.sin(s*127.1+l*311.7+u*74.7)*43758.5453;return _-Math.floor(_)},r=(s,l,u,_)=>{const c=s*u,h=l*u,p=Math.floor(c),v=Math.floor(h),M=c-p,g=h-v,d=M*M*(3-2*M),b=g*g*(3-2*g),y=(N,I)=>o((N%u+u)%u,(I%u+u)%u,_),w=y(p,v)+(y(p+1,v)-y(p,v))*d,k=y(p,v+1)+(y(p+1,v+1)-y(p,v+1))*d;return w+(k-w)*b},a=(s,l,u)=>.45*r(s,l,4,u)+.3*r(s,l,16,u+1)+.25*r(s,l,64,u+2);for(let s=0;s<e;s++)for(let l=0;l<e;l++){const u=l/e,_=s/e,c=o(l,s,9)>.985?(o(l,s,3)-.5)*.8:0,h=(s*e+l)*4;i.data[h]=Math.round(255*Math.min(1,Math.max(0,a(u,_,0)+c))),i.data[h+1]=Math.round(255*Math.min(1,Math.max(0,a(u,_,5)+c))),i.data[h+2]=128,i.data[h+3]=255}return n.putImageData(i,0,0),t}let Yi=null;function qm(){return typeof FontFace>"u"||!document.fonts?Promise.resolve():(Yi||(Yi=new FontFace(js,`url(/asemic/${wm})`,{weight:"100 900"}),document.fonts.add(Yi)),Yi.load())}function $m(){const e=Im,t=Math.round(e*po[0]/po[1]),n=no.length,i=document.createElement("canvas");i.width=t*n*$s,i.height=e*4;const o=i.getContext("2d");let r=Math.round(e*Cm);o.font=`${Math.max(...no)} ${r}px ${rs}`;const a=Math.max(...Object.values(Ei).flat().map(s=>o.measureText(s).width));a>t*as&&(r=Math.floor(r*(t*as/a))),o.textAlign="center",o.textBaseline="alphabetic",o.fillStyle=o.strokeStyle="#fff",o.lineJoin="round";for(const s of[Gt,Ct,Nt,qt])for(let l=0;l<n*Ei[s].length;l++){const u=l%n,_=Ei[s][Math.floor(l/n)];o.font=`${no[u]} ${r}px ${rs}`;const c=o.measureText(_),h=(l+.5)*t,p=(s+.5)*e+(c.actualBoundingBoxAscent-c.actualBoundingBoxDescent)/2;o.save(),o.beginPath(),o.rect(l*t,s*e,t,e),o.clip(),o.fillText(_,h,p),o.restore()}return i}function jm(e,t,n){const i=t.points,o=i.length;if(o===0)return;const r=new Float32Array(o*3*4);for(let s=0;s<o;s++){const l=i[s];r[s*4+0]=l.localX,r[s*4+1]=l.localY,r[s*4+2]=l.currentScale*w_,r[s*4+3]=l.cellCx??1;const[u,_,c]=Fm(l,n),h=o*4+s*4;r[h+0]=u/255,r[h+1]=_/255,r[h+2]=c/255,r[h+3]=l.cellCy??1;const p=o*8+s*4;r[p+0]=l.state,r[p+1]=Math.min(Math.max((l.brightness-1)/1.5,0),1),r[p+2]=0,r[p+3]=0}t._glTex||(t._glTex=e.createTexture()),e.bindTexture(e.TEXTURE_2D,t._glTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,o,3,0,e.RGBA,e.FLOAT,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t._texCount=o;const a=Math.min(t.syllables.length,Zt);t._sylPhaseStart=new Float32Array(Zt);for(let s=0;s<a;s++)t._sylPhaseStart[s]=t.syllables[s].cyclePhaseStart;t._sylCount=a}function Zm(e,t){const n=new Uint16Array(t*4);for(const o of e.points)o.sylIndex<t&&n[o.sylIndex*4+o.state]++;const i=new Float32Array(Zt*3);for(let o=0;o<t;o++){const r=e.syllables[o];let a=r.haloState??Nt;for(const s of[Ct,Nt,qt])n[o*4+s]>n[o*4+a]&&(a=s);r.haloState=a,i.set(k_[a],o*3)}return i}class Jm{constructor(t={}){this._transparent=!!t.transparentOutput,this.lineHeightRatio=1.4,this._canvas=null,this._gl=null,this._prog=null,this._quadBuf=null,this._uniforms=null,this._raf=null,this._rows=[],this._wordCache=new Map,this._JAMO=null,this._sylItems=[],this._positions=[],this._sylSize=_i,this._stepCount=0,this._lastStep=0,this._STEP_INTERVAL=140,this._lastFrame=0,this._FRAME_INTERVAL=1e3/24,this._flashPhase=0,this._active=!1,this._lastActivity=0,this._paused=!1,this._pausedAt=0,this._rect=null,this._scrollAxis="y",this._scrollBase=0,this._slide=0,this._scrollJump=!0,this.sylSize=_i,this.wrapStep=_i,this.minSpacing=.96,this.knobRange={spacing:[this.minSpacing,1.3],leading:[1/1.4,1.8/1.4]},this.wrapMargin=0}async init(t){this._canvas=t??document.createElement("canvas"),this._ownCanvas=!t,t||(Object.assign(this._canvas.style,{position:"fixed",top:"0",left:"0",width:"100vw",height:"100vh"}),document.body.appendChild(this._canvas));const n=this._canvas.getContext("webgl2",{preserveDrawingBuffer:!0});if(!n)throw new Error("signal: WebGL2 not available");this._gl=n,this._prog=Ym(n),this._quadBuf=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,this._quadBuf),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),n.STATIC_DRAW);const i=n.getAttribLocation(this._prog,"a_pos");n.enableVertexAttribArray(i),n.vertexAttribPointer(i,2,n.FLOAT,!1,0,0),this._uniforms={resolution:n.getUniformLocation(this._prog,"u_resolution"),origin:n.getUniformLocation(this._prog,"u_origin"),size:n.getUniformLocation(this._prog,"u_size"),data:n.getUniformLocation(this._prog,"u_data"),count:n.getUniformLocation(this._prog,"u_count"),gapPx:n.getUniformLocation(this._prog,"u_gapPx"),corner:n.getUniformLocation(this._prog,"u_corner"),cutoff:n.getUniformLocation(this._prog,"u_cutoff"),sylSize:n.getUniformLocation(this._prog,"u_sylSize"),sylOffsetX:n.getUniformLocation(this._prog,"u_sylOffsetX"),sylWidth:n.getUniformLocation(this._prog,"u_sylWidth"),sylHeight:n.getUniformLocation(this._prog,"u_sylHeight"),cellSize:n.getUniformLocation(this._prog,"u_cellSize"),time:n.getUniformLocation(this._prog,"u_time"),sylPhaseStart:n.getUniformLocation(this._prog,"u_sylPhaseStart"),sylHalo:n.getUniformLocation(this._prog,"u_sylHalo"),sylCount:n.getUniformLocation(this._prog,"u_sylCount"),bgAlpha:n.getUniformLocation(this._prog,"u_bgAlpha"),ascii:n.getUniformLocation(this._prog,"u_ascii"),grunge:n.getUniformLocation(this._prog,"u_grunge"),cmykLut:n.getUniformLocation(this._prog,"u_cmykLut"),curveMode:n.getUniformLocation(this._prog,"u_curveMode"),grungeTile:n.getUniformLocation(this._prog,"u_grungeTile"),grungeMid:n.getUniformLocation(this._prog,"u_grungeMid")},this._asciiTex=n.createTexture(),this._uploadAscii(),this._grungeTex=n.createTexture(),this._uploadGrunge(Km(),[Tn.tile,Tn.tile]);{const o=new Image;o.onload=()=>this._gl&&this._uploadGrunge(o,[o.naturalWidth*Tn.imgScale,o.naturalHeight*Tn.imgScale]),o.src=`/asemic/${Tn.img}`}if(this._cmykLutTex=n.createTexture(),this._cmykLutReady=!1,xi&&to){const o=new Image;o.onload=()=>this._gl&&this._uploadCmykLut(o),o.src=`/asemic/${z_}`}qm().then(()=>this._gl&&this._uploadAscii(),()=>{}),this._resize(),this._onResize=()=>{this._wake(),this._resize()},window.addEventListener("resize",this._onResize),this._lastActivity=performance.now(),this._raf=requestAnimationFrame(this._animate)}update(t,n,i,o,r,a){if(this._wake(),this._JAMO=i,this._sylItems=t,this._positions=n,this._sylSize=o??this._estimateSylSize(n),this._widths=r??null,this._heights=a??null,!i||t.length===0){this._rows=[],this._wordCache.clear(),this._active=!1;return}this._syncRows(t,n,i),this._active=!0}setRect(t){this._rect=t??null}setScrollAxis(t){t!==this._scrollAxis&&(this._scrollAxis=t,this._scrollBase=this._slide=0,this._scrollJump=!0)}scrollTo(t){t=Math.max(0,t);const n=t-this._scrollBase;this._scrollJump||n<0?this._slide=0:this._slide+=n,this._scrollJump=!1,this._scrollBase=t,this._slide&&this._wake()}get scrollBase(){return this._scrollBase}get shownScrollBase(){return this._scrollBase-this._slide}async flushQueue(){this._wake(),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t)))}captureFrame(){if(!this._gl||!this._canvas)return null;const t=this._time;return this._time=0,this._draw(),this._time=t,this._canvas.toDataURL("image/png")}clearAccum(){const t=this._gl;if(t)for(const n of this._wordCache.values())n._glTex&&t.deleteTexture(n._glTex);this._wordCache.clear(),this._rows=[],this._sylItems=[],this._positions=[],this._widths=null,this._heights=null,this._stepCount=0,this._active=!1,this._scrollBase=this._slide=0,this._scrollJump=!0,this._draw()}dispose(){cancelAnimationFrame(this._raf),window.removeEventListener("resize",this._onResize);const t=this._gl;if(t){for(const n of this._wordCache.values())n._glTex&&t.deleteTexture(n._glTex);this._quadBuf&&t.deleteBuffer(this._quadBuf),this._asciiTex&&t.deleteTexture(this._asciiTex),this._grungeTex&&t.deleteTexture(this._grungeTex),this._cmykLutTex&&t.deleteTexture(this._cmykLutTex),this._prog&&t.deleteProgram(this._prog)}this._ownCanvas&&this._canvas?.parentNode&&this._canvas.parentNode.removeChild(this._canvas),this._wordCache.clear()}_resize(){if(!this._canvas)return;const t=vo(2);this._cssWidth=window.innerWidth,this._cssHeight=window.innerHeight,this._canvas.width=Math.round(this._cssWidth*t),this._canvas.height=Math.round(this._cssHeight*t),this._gl?.viewport(0,0,this._canvas.width,this._canvas.height)}_estimateSylSize(t){if(t.length<2)return _i;const n=Math.abs(t[1][0]-t[0][0])*window.innerWidth;return n>10?n:_i}_syncRows(t,n,i){const o=[];let r=[],a=-1/0;const s=this._cssWidth??window.innerWidth,l=this._cssHeight??window.innerHeight;for(let _=0;_<t.length;_++){const c=n[_][0]*s;c<=a+.5&&(o.push(r),r=[]);const h=this._widths?.[_]??this._sylSize,p=this._heights?.[_]??this._sylSize;r.push({syl:t[_],left:c-h*.5,top:n[_][1]*l-p*.5,w:h,h:p}),a=c}r.length>0&&o.push(r);const u=new Set;this._rows=o.map((_,c)=>{const h=[];let p=[];for(const v of _)p.length>0&&v.syl.wordId!==p[p.length-1].syl.wordId&&(h.push(p),p=[]),p.push(v);return p.length>0&&h.push(p),h.map(v=>{const M=v[0].left,g=v[0].top;for(const y of v)y.x=y.left-M;const d=`${v[0].syl.wordId}:${c}`;u.add(d);const b=km(this._wordCache,d,v,i,this._sylSize);return b._origin=[M,g],b})});for(const[_,c]of Array.from(this._wordCache.entries()))u.has(_)||(c._glTex&&this._gl?.deleteTexture(c._glTex),this._wordCache.delete(_))}_animate=t=>{this._raf=requestAnimationFrame(this._animate);const i=t-this._lastActivity>vm?1e3/Sm:this._FRAME_INTERVAL;if(!(t-this._lastFrame<i)){if(this._lastFrame=t,this._flashPhase+=.08,this._time=t,this._active&&t-this._lastStep>=this._STEP_INTERVAL){this._lastStep=t,this._stepCount++;for(const o of this._rows)for(const r of o)zm(r,t)}for(const o of this._rows)for(const r of o){let a=r._needsUpload;for(const s of r.points){const l=s.currentScale;s.currentScale+=(s.targetScale-s.currentScale)*y_,Math.abs(s.currentScale-l)>.001&&(a=!0)}a&&(jm(this._gl,r,this._flashPhase),r._needsUpload=!1)}this._slide&&(this._slide*=1-tm,Math.abs(this._slide)<.3&&(this._slide=0)),this._draw()}};_wake(){const t=performance.now();if(this._paused){const n=t-this._pausedAt;for(const i of this._rows)for(const o of i){for(const r of o.syllables)r.cyclePhaseStart+=n;o._needsUpload=!0}this._lastFrame=0,this._lastStep=t,this._paused=!1,this._raf=requestAnimationFrame(this._animate)}this._lastActivity=t}_uploadCmykLut(t){const n=this._gl,i=document.createElement("canvas");i.width=i.height=512;const o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);const r=o.getImageData(0,0,512,512).data,a=64,s=new Uint8Array(a*a*a*4);for(let l=0;l<a;l++)for(let u=0;u<a;u++)for(let _=0;_<a;_++){const c=(((l>>3)*a+u)*512+(l&7)*a+_)*4;s.set(r.subarray(c,c+4),((l*a+u)*a+_)*4)}n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_3D,this._cmykLutTex),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage3D(n.TEXTURE_3D,0,n.RGBA8,a,a,a,0,n.RGBA,n.UNSIGNED_BYTE,s);for(const l of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T,n.TEXTURE_WRAP_R])n.texParameteri(n.TEXTURE_3D,l,n.CLAMP_TO_EDGE);n.texParameteri(n.TEXTURE_3D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_3D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.activeTexture(n.TEXTURE0),this._cmykLutReady=!0}_uploadGrunge(t,n){const i=this._gl;this._grungeTile=n;const o=document.createElement("canvas");o.width=o.height=64;const r=o.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0,64,64);const a=r.getImageData(0,0,64,64).data;let s=0,l=0;for(let u=0;u<a.length;u+=4)s+=a[u],l+=a[u+1];this._grungeMid=[s/(255*4096),l/(255*4096)],i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,this._grungeTex),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.MIRRORED_REPEAT),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.MIRRORED_REPEAT),i.activeTexture(i.TEXTURE0)}_uploadAscii(){const t=this._gl;t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._asciiTex),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,$m()),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.activeTexture(t.TEXTURE0)}_draw(){const t=this._gl;if(!t)return;const n=this._transparent?0:1;t.clearColor(eo*n,eo*n,eo*n,n),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(this._prog),t.bindBuffer(t.ARRAY_BUFFER,this._quadBuf),t.uniform2f(this._uniforms.resolution,this._cssWidth??this._canvas.width,this._cssHeight??this._canvas.height),t.uniform1f(this._uniforms.gapPx,this._gapPxOverride??C_),t.uniform1f(this._uniforms.corner,L_),t.uniform1f(this._uniforms.cutoff,P_),t.uniform1f(this._uniforms.sylSize,this._sylSize),t.uniform1f(this._uniforms.cellSize,Gn),t.uniform1f(this._uniforms.time,this._time??0),t.uniform1f(this._uniforms.bgAlpha,n),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this._asciiTex),t.uniform1i(this._uniforms.ascii,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this._grungeTex),t.uniform1i(this._uniforms.grunge,2),t.uniform2f(this._uniforms.grungeTile,...this._grungeTile??[256,256]),t.uniform2f(this._uniforms.grungeMid,...this._grungeMid??[.5,.5]),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_3D,this._cmykLutTex),t.uniform1i(this._uniforms.cmykLut,3),t.uniform1f(this._uniforms.curveMode,uo==="cmyk"&&this._cmykLutReady?1:0),t.activeTexture(t.TEXTURE0),t.uniform1i(this._uniforms.data,0);for(const i of this._rows)for(const o of i){const[r,a]=o._origin??[0,0],s=this._scrollAxis==="x"?this._slide:0,l=this._scrollAxis==="y"?this._slide:0;this._drawWord(t,o,r+s,a+l)}}_drawWord(t,n,i,o){const r=n.points.length;if(r===0||!n._glTex)return;const a=_r(n),s=Gm(n),l=n.syllables,u=Math.min(l.length,Zt),_=new Float32Array(Zt),c=new Float32Array(Zt),h=new Float32Array(Zt);for(let p=0;p<u;p++)_[p]=l[p].x,c[p]=l[p].w,h[p]=l[p].h;t.bindTexture(t.TEXTURE_2D,n._glTex),t.uniform2f(this._uniforms.origin,i,o),t.uniform2f(this._uniforms.size,a,s),t.uniform1i(this._uniforms.count,Math.min(r,Ys)),t.uniform1fv(this._uniforms.sylOffsetX,_),t.uniform1fv(this._uniforms.sylWidth,c),t.uniform1fv(this._uniforms.sylHeight,h),t.uniform1fv(this._uniforms.sylPhaseStart,n._sylPhaseStart),xi&&t.uniform3fv(this._uniforms.sylHalo,Zm(n,u)),t.uniform1i(this._uniforms.sylCount,Math.max(n._sylCount,1)),t.drawArrays(t.TRIANGLE_STRIP,0,4)}}function us(e,t,n,i){const o=e.createShader(t);return e.shaderSource(o,n),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS)||console.error(`[${i}] ${e.getShaderInfoLog(o)}`),o}function Ri(e,t,n,i){const o=e.createProgram();return e.attachShader(o,us(e,e.VERTEX_SHADER,t,i+".vert")),e.attachShader(o,us(e,e.FRAGMENT_SHADER,n,i+".frag")),e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS)||console.error(`[${i}] ${e.getProgramInfoLog(o)}`),o}function yi(e,t){const n=new Map;return i=>(n.has(i)||n.set(i,e.getUniformLocation(t,i)),n.get(i))}function ai(e,t,n,i={}){const o=i.internal??e.RGBA16F,r=i.type??e.HALF_FLOAT,a=i.filter??e.LINEAR,s=i.data??null,l=e.createTexture();e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,o,t,n,0,e.RGBA,r,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const u=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,l,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE&&console.error(`[glutil] FBO incomplete (${t}x${n})`),e.bindFramebuffer(e.FRAMEBUFFER,null),{tex:l,fbo:u,w:t,h:n}}function si(e,t){t&&(e.deleteTexture(t.tex),e.deleteFramebuffer(t.fbo))}const Qm=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]);function eg(e){const t=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,Qm,e.STATIC_DRAW),t}function mr(e,t){const n=e.createVertexArray();return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),n}function tg(e,t,n,i){let o=ai(e,t,n,i),r=ai(e,t,n,i);return{get read(){return o},get write(){return r},swap(){const a=o;o=r,r=a},drop(){si(e,o),si(e,r)}}}var ng=`#version 300 es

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
}`,ig=`#version 300 es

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
}`,gr=`#version 300 es

precision highp float;

layout(location = 0) in vec2 a_position;

out vec2 v_uv;

void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
}`,og=`#version 300 es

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
}`;const io=8;function rg(e,t){!e.getExtension("EXT_color_buffer_half_float")&&!e.getExtension("EXT_color_buffer_float")&&console.warn("[field] float 렌더타겟 확장이 없습니다 — 밀도 누적이 8bit 로 깎입니다");const n=Ri(e,ng,ig,"stamp"),i=Ri(e,gr,og,"composite"),o=yi(e,n),r=yi(e,i),a=e.createBuffer();let s=0;const l=e.createVertexArray();e.bindVertexArray(l),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,a);const u=io*4;e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,u,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,u,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null);const _=mr(e,t);let c=1,h=1,p=1,v=1,M=1,g=null,d=null;function b(P,H,X,Y){p=P,v=H,c=Math.max(1,X),h=Math.max(1,Y),M=p/c,si(e,g),si(e,d),g=ai(e,c,h),d=ai(e,c,h)}function y(P){const H=P==="baked"?g:d;e.bindFramebuffer(e.FRAMEBUFFER,H.fbo),e.viewport(0,0,c,h),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null)}function w(P,H,X){if(!X)return;const Y=P==="baked"?g:d;e.bindBuffer(e.ARRAY_BUFFER,a),H.length>s?(e.bufferData(e.ARRAY_BUFFER,H,e.DYNAMIC_DRAW),s=H.length):e.bufferSubData(e.ARRAY_BUFFER,0,H),e.bindFramebuffer(e.FRAMEBUFFER,Y.fbo),e.viewport(0,0,c,h),e.useProgram(n),e.bindVertexArray(l),e.uniform2f(o("u_cssSize"),p,v),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.drawArraysInstanced(e.TRIANGLES,0,6,X),e.disable(e.BLEND),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}function k(P,H,X){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,H,X),e.disable(e.BLEND),e.useProgram(i),e.bindVertexArray(_),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,g.tex),e.uniform1i(r("u_baked"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,d.tex),e.uniform1i(r("u_live"),1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,P.growthTex??g.tex),e.uniform1i(r("u_growth"),2),e.uniform2f(r("u_texel"),1/c,1/h),e.uniform1f(r("u_pxPerTexel"),M),e.uniform1f(r("u_th"),P.th),e.uniform1f(r("u_compCap"),P.compCap??0),e.uniform1f(r("u_edge"),P.edge),e.uniform3fv(r("u_paper"),P.paper),e.uniform3fv(r("u_ink"),P.ink),e.uniform1i(r("u_shade"),P.shade),e.uniform3fv(r("u_light"),P.light),e.uniform1f(r("u_normalZ"),P.normalZ),e.uniform1f(r("u_amb"),P.amb),e.uniform1f(r("u_diff"),P.diff),e.uniform1f(r("u_spec"),P.spec),e.uniform1f(r("u_specPow"),P.specPow),e.uniform1f(r("u_fres"),P.fres),e.uniform1f(r("u_bands"),P.bands),e.uniform3fv(r("u_growInk"),P.growInk),e.uniform1f(r("u_growGain"),P.growGain),e.uniform1f(r("u_growOpacity"),P.growOpacity),e.uniform2f(r("u_cssSize"),p,v);const Y=Array.isArray(P.pixel)?P.pixel:[P.pixel??0,P.pixel??0];e.uniform1f(r("u_pixel"),Y[0]),e.uniform1f(r("u_pixelHi"),Y[1]),e.uniform2f(r("u_pixelVar"),P.pixelVar?.block??12,P.pixelVar?.scale??.02),e.uniform2fv(r("u_origin"),P.origin??[0,0]);const G=P.grain??{};e.uniform4f(r("u_grain"),G.amount??0,G.freq??1,G.warp??0,G.scale??.03),e.uniform1f(r("u_grainWidth"),G.width??.35),e.drawArrays(e.TRIANGLES,0,6),e.bindVertexArray(null)}function N(P){const H=(P&32768)>>15,X=(P&31744)>>10,Y=P&1023;return X===0?(H?-1:1)*Math.pow(2,-14)*(Y/1024):X===31?Y?NaN:(H?-1:1)*(1/0):(H?-1:1)*Math.pow(2,X-15)*(1+Y/1024)}const I=new Float32Array(4),O=new Uint16Array(4);function S(P,H,X="baked"){const Y=X==="baked"?g:d,G=Math.round(P/p*c),Q=Math.round((1-H/v)*h);e.bindFramebuffer(e.FRAMEBUFFER,Y.fbo);const Z=e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE);let ce;Z===e.HALF_FLOAT?(e.readPixels(G,Q,1,1,e.RGBA,e.HALF_FLOAT,O),ce=Array.from(O,N)):(e.readPixels(G,Q,1,1,e.RGBA,e.FLOAT,I),ce=Array.from(I)),e.bindFramebuffer(e.FRAMEBUFFER,null);const[be,Ne,Xe,ft]=ce;return{density:be,comp:ft,strokeId:be>1e-4?Ne/be:0,birth:be>1e-4?Xe/be:0}}return{resize:b,clear:y,stamp:w,composite:k,probe:S,textures:()=>({baked:g.tex,live:d.tex}),texel:()=>[1/c,1/h]}}var ag=`#version 300 es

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
}`;function sg(e,t){const n=Ri(e,gr,ag,"growth"),i=yi(e,n),o=mr(e,t);let r=null,a=1,s=1,l=1,u=1;function _(v,M,g,d){l=v,u=M,a=Math.max(1,g),s=Math.max(1,d),r&&r.drop(),r=tg(e,a,s),c()}function c(){for(let v=0;v<2;v++)e.bindFramebuffer(e.FRAMEBUFFER,r.write.fbo),e.viewport(0,0,a,s),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r.swap();e.bindFramebuffer(e.FRAMEBUFFER,null)}function h(v){e.bindFramebuffer(e.FRAMEBUFFER,r.write.fbo),e.viewport(0,0,a,s),e.disable(e.BLEND),e.useProgram(n),e.bindVertexArray(o),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r.read.tex),e.uniform1i(i("u_prev"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v.bakedTex),e.uniform1i(i("u_baked"),1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,v.liveTex),e.uniform1i(i("u_live"),2),e.uniform2fv(i("u_fieldTexel"),v.fieldTexel),e.uniform2f(i("u_cssSize"),l,u),e.uniform1f(i("u_time"),v.time),e.uniform1f(i("u_dt"),v.dt),e.uniform1f(i("u_th"),v.th),e.uniform1f(i("u_compCap"),v.compCap??0),e.uniform1f(i("u_decay"),v.decay),e.uniform1f(i("u_outward"),v.outward),e.uniform1f(i("u_curlAmp"),v.curlAmp),e.uniform1f(i("u_curlScale"),v.curlScale),e.uniform1f(i("u_curlSpeed"),v.curlSpeed),e.uniform1f(i("u_source"),v.source),e.uniform1f(i("u_bandLo"),v.bandLo),e.uniform1f(i("u_bandHi"),v.bandHi),e.uniform1f(i("u_nowMin"),v.nowMin),e.uniform1f(i("u_ageDelay"),v.ageDelay),e.drawArrays(e.TRIANGLES,0,6),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),r.swap()}return{resize:_,clear:c,step:h,texture:()=>r.read.tex}}var lg=`#version 300 es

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
}`,cg=`#version 300 es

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
}`,fg=`#version 300 es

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
}`;function ug(e,t,n=128){const i=!!e.getExtension("EXT_color_buffer_float");i||console.warn("[particles] EXT_color_buffer_float 없음 — 16F 로 대체(위치 정밀도 저하)");const o=i?{internal:e.RGBA32F,type:e.FLOAT,filter:e.NEAREST}:{internal:e.RGBA16F,type:e.HALF_FLOAT,filter:e.NEAREST},r=Ri(e,gr,lg,"pupdate"),a=Ri(e,cg,fg,"particle"),s=yi(e,r),l=yi(e,a),u=mr(e,t),_=e.createVertexArray(),c=n*n;let h=null,p=null,v=1,M=1,g=0;function d(){const I=new Float32Array(c*4);for(let O=0;O<c;O++)I[O*4+0]=0,I[O*4+1]=0,I[O*4+2]=0,I[O*4+3]=Math.random();return I}function b(){si(e,h),si(e,p),h=ai(e,n,n,{...o,data:d()}),p=ai(e,n,n,o)}function y(I,O){v=I,M=O,h||b()}function w(I){e.bindFramebuffer(e.FRAMEBUFFER,p.fbo),e.viewport(0,0,n,n),e.disable(e.BLEND),e.useProgram(r),e.bindVertexArray(u),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,h.tex),e.uniform1i(s("u_prev"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,I.bakedTex),e.uniform1i(s("u_baked"),1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,I.liveTex),e.uniform1i(s("u_live"),2),e.uniform2fv(s("u_fieldTexel"),I.fieldTexel),e.uniform2f(s("u_cssSize"),v,M),e.uniform1f(s("u_time"),I.time),e.uniform1ui(s("u_frame"),g++>>>0),e.uniform1f(s("u_dt"),I.dt),e.uniform1f(s("u_th"),I.th),e.uniform1f(s("u_compCap"),I.compCap??0),e.uniform1f(s("u_spawnTol"),I.spawnTol),e.uniform1f(s("u_spawnRate"),I.spawnRate),e.uniform1f(s("u_lifespan"),I.lifespan),e.uniform1f(s("u_lifeVar"),I.lifeVar),e.uniform1f(s("u_curlAmp"),I.curlAmp),e.uniform1f(s("u_curlScale"),I.curlScale),e.uniform1f(s("u_curlSpeed"),I.curlSpeed),e.uniform1f(s("u_flow"),I.flow),e.uniform1f(s("u_repel"),I.repel),e.drawArrays(e.TRIANGLES,0,6),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null);const O=h;h=p,p=O}function k(I,O,S,m){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,O,S),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(a),e.bindVertexArray(_),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,h.tex),e.uniform1i(l("u_state"),0),e.uniform2i(l("u_stateSize"),n,n),e.uniform2f(l("u_cssSize"),v,M),e.uniform1f(l("u_size"),I.size),e.uniform1f(l("u_dpr"),m),e.uniform3fv(l("u_ink"),I.ink),e.uniform1f(l("u_opacity"),I.opacity),e.drawArrays(e.POINTS,0,c),e.bindVertexArray(null),e.disable(e.BLEND)}function N(){const I=new Float32Array(c*4);e.bindFramebuffer(e.FRAMEBUFFER,h.fbo),e.readPixels(0,0,n,n,e.RGBA,e.FLOAT,I),e.bindFramebuffer(e.FRAMEBUFFER,null);let O=0,S=1/0,m=-1/0;for(let P=0;P<c;P++)I[P*4+2]>0&&(O++,S=Math.min(S,I[P*4]),m=Math.max(m,I[P*4]));const T=[];for(let P=0;P<3;P++)T.push(Array.from(I.slice(P*4,P*4+4),H=>+H.toFixed(4)));return{alive:O,count:c,xRange:O?[S,m]:null,sample:T}}return{resize:y,reset:b,step:w,draw:k,count:c,stats:N}}const dg=1.55;function Zs(e,t,n,i,o,r){const a=e-n,s=t-i,l=o-n,u=r-i,_=l*l+u*u,c=_>1e-9?Math.max(0,Math.min(1,(a*l+s*u)/_)):0,h=a-l*c,p=s-u*c;return Math.sqrt(h*h+p*p)}function hg(e,t){if(!(t>0))return e;const n=e/t;return e/Math.pow(1+n*n*n*n,.25)}function vr(e,t,n,i,o,r,a){const s=Math.max(1,Math.ceil((r-i)/t)),l=Math.max(1,Math.ceil((a-o)/t)),u=Array.from({length:s*l},()=>[]),_=(c,h)=>h*s+c;for(let c=0;c<e.length;c++){const h=e[c],p=t+(h.r??0),v=Math.max(0,Math.floor((Math.min(h.ax,h.bx)-p-i)/t)),M=Math.min(s-1,Math.floor((Math.max(h.ax,h.bx)+p-i)/t)),g=Math.max(0,Math.floor((Math.min(h.ay,h.by)-p-o)/t)),d=Math.min(l-1,Math.floor((Math.max(h.ay,h.by)+p-o)/t));for(let b=g;b<=d;b++)for(let y=v;y<=M;y++)u[_(y,b)].push(c)}return(c,h)=>{const p=Math.max(0,Math.min(s-1,Math.floor((c-i)/t))),v=Math.max(0,Math.min(l-1,Math.floor((h-o)/t)));let M=0,g=0;for(const d of u[_(p,v)]){const b=e[d];let y=Zs(c,h,b.ax,b.ay,b.bx,b.by);if(b.r){if(y=Math.max(0,y-b.r),y>=t)continue;const I=1-y/t;M+=I*I*I*b.w;continue}if(y>=t)continue;const w=1-y/t,k=Math.hypot(b.bx-b.ax,b.by-b.ay),N=w*w*w*(dg*k/t);b.c&&n>0?g+=N:M+=N}return M+hg(g,n)}}function Sr(e,t){let n=1/0,i=1/0,o=-1/0,r=-1/0;for(const a of e){const s=a.r??0;n=Math.min(n,a.ax-s,a.bx-s),o=Math.max(o,a.ax+s,a.bx+s),i=Math.min(i,a.ay-s,a.by-s),r=Math.max(r,a.ay+s,a.by+s)}return[n-t,i-t,o+t,r+t]}function ds(e,{reach:t=28,th:n=.5,cell:i=10,compCap:o=0,ox:r=0,oy:a=0}={}){if(!e||e.length===0)return new Int32Array(0);const[s,l,u,_]=Sr(e,t),c=vr(e,t,o,s,l,u,_),h=Math.floor((s-r)/i),p=Math.floor((u-r)/i),v=Math.floor((l-a)/i),M=Math.floor((_-a)/i);if((p-h+1)*(M-v+1)>4e6)return new Int32Array(0);const g=[];for(let d=v;d<=M;d++)for(let b=h;b<=p;b++)c(r+(b+.5)*i,a+(d+.5)*i)>n&&g.push(b,d);return new Int32Array(g)}function hs(e,{reach:t=28,th:n=.5,cell:i=4,compCap:o=0}={}){const r=Js(e,{reach:t,cell:i,compCap:o});return r?el(r,n):[]}function pg(e,{reach:t=28,compCap:n=0}={}){if(!e||e.length===0)return()=>0;const[i,o,r,a]=Sr(e,t);return vr(e,t,n,i,o,r,a)}function Js(e,{reach:t=28,cell:n=4,compCap:i=0,extra:o=null}={}){if(!e||e.length===0)return null;let[r,a,s,l]=Sr(e,t);o&&(r=Math.min(r,o[0]),a=Math.min(a,o[1]),s=Math.max(s,o[2]),l=Math.max(l,o[3]));const u=Math.ceil((s-r)/n)+1,_=Math.ceil((l-a)/n)+1;if(u<2||_<2||u*_>4e6)return null;const c=new Float32Array(u*_),h=vr(e,t,i,r,a,s,l);for(let p=0;p<_;p++)for(let v=0;v<u;v++)c[p*u+v]=h(r+v*n,a+p*n);return{f:c,x0:r,y0:a,nx:u,ny:_,cell:n,reach:t}}function Qs(e,t,n,i){let o=0;for(const r of e){const a=r.reach??t,s=Math.max(0,Zs(n,i,r.ax,r.ay,r.bx,r.by)-r.r);if(s>=a)continue;const l=1-s/a;o+=l*l*l*r.w}return o}function _g(e,t){const{f:n,x0:i,y0:o,nx:r,ny:a,cell:s,reach:l}=e,u=n.slice();if(!t.length)return{...e,f:u};let _=1/0,c=1/0,h=-1/0,p=-1/0;for(const b of t){const y=(b.reach??l)+b.r;_=Math.min(_,b.ax-y,b.bx-y),c=Math.min(c,b.ay-y,b.by-y),h=Math.max(h,b.ax+y,b.bx+y),p=Math.max(p,b.ay+y,b.by+y)}const v=Math.max(0,Math.floor((_-i)/s)),M=Math.min(r-1,Math.ceil((h-i)/s)),g=Math.max(0,Math.floor((c-o)/s)),d=Math.min(a-1,Math.ceil((p-o)/s));for(let b=g;b<=d;b++)for(let y=v;y<=M;y++)u[b*r+y]+=Qs(t,l,i+y*s,o+b*s);return{...e,f:u}}function el({f:e,x0:t,y0:n,nx:i,ny:o,cell:r},a){const s=(c,h)=>e[h*i+c],l=(c,h,p)=>{const v=s(c,h),M=s(p,h),g=Math.abs(M-v)<1e-9?.5:(a-v)/(M-v);return{x:t+(c+(p-c)*g)*r,y:n+h*r}},u=(c,h,p)=>{const v=s(c,h),M=s(c,p),g=Math.abs(M-v)<1e-9?.5:(a-v)/(M-v);return{x:t+c*r,y:n+(h+(p-h)*g)*r}},_=[];for(let c=0;c<o-1;c++)for(let h=0;h<i-1;h++){const p=s(h,c)>a,v=s(h+1,c)>a,M=s(h+1,c+1)>a,g=s(h,c+1)>a;let d=(p?8:0)|(v?4:0)|(M?2:0)|(g?1:0);if(d===0||d===15)continue;const b=()=>l(h,c,h+1),y=()=>l(h,c+1,h+1),w=()=>u(h,c,c+1),k=()=>u(h+1,c,c+1);if(d===5||d===10){const I=(s(h,c)+s(h+1,c)+s(h+1,c+1)+s(h,c+1))*.25>a;d===5===I?_.push({a:w(),b:b()},{a:y(),b:k()}):_.push({a:w(),b:y()},{a:b(),b:k()});continue}switch(d){case 1:case 14:_.push({a:w(),b:y()});break;case 2:case 13:_.push({a:y(),b:k()});break;case 3:case 12:_.push({a:w(),b:k()});break;case 4:case 11:_.push({a:b(),b:k()});break;case 6:case 9:_.push({a:b(),b:y()});break;case 7:case 8:_.push({a:w(),b:b()});break}}return mg(_,r*.5)}function mg(e,t){const n=s=>`${Math.round(s.x/t)},${Math.round(s.y/t)}`,i=new Map,o=(s,l)=>{i.has(s)||i.set(s,[]),i.get(s).push(l)};e.forEach((s,l)=>{o(n(s.a),l),o(n(s.b),l)});const r=new Uint8Array(e.length),a=[];for(let s=0;s<e.length;s++){if(r[s])continue;r[s]=1;const l=[e[s].a,e[s].b];for(let u=0;u<2;u++)for(;;){const _=u===0?l[l.length-1]:l[0],c=(i.get(n(_))||[]).find(M=>!r[M]);if(c===void 0)break;r[c]=1;const h=e[c],v=Math.hypot(h.a.x-_.x,h.a.y-_.y)<=Math.hypot(h.b.x-_.x,h.b.y-_.y)?h.b:h.a;u===0?l.push(v):l.unshift(v)}l.length>=3&&a.push(l)}return a}const gg=60,vg=2,Ki=e=>[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255];function Sg(e={}){const t={seed:Math.random()*4294967295>>>0,spacing:6,spineSmooth:12,minDist:4,maxRaw:12e3,companions:[1,1],wanderAmp:[6,18],wanderLen:[500,950],weaveAmp:[16,32],weaveLen:[340,560],noSwirlChance:.1,maxSwirls:40,eventGap:[210,450],eventProb:.8,swirlSpan:[66,78],swirlRadius:[35,45],swirlTurns:[1,1.7],compBaseSmooth:96,compStep:3.6,compSmooth:11,headLag:12,segBlend:24,spineFx:{target:"ink",roughen:{on:!1,size:2,gap:8,mode:"smooth"},puckerBloat:{on:!1,amount:4,gap:24}},bead:{on:!1,gap:[40,90],radius:[1.5,3.5],speed:30,fill:"rgb(0, 0, 0)",stroke:null,lineWidth:.75,shape:"circle",star:{arms:6,scale:1.6,width:1,turn:0},glyph:{kinds:["sparkle","teardrop","balloon"],scale:2.4,turn:0},cluster:{on:!1,size:[2,5],gap:[6,14]},walker:{on:!1,speed:35,size:7,fill:"rgb(0, 0, 0)",morph:2.4,every:2,prob:.6,count:[2,5],gap:14,max:12,turn:0},main:{on:!1,radius:4,speed:40,fill:"rgb(0, 0, 0)",stroke:null,lineWidth:.75,glow:{on:!1,core:.45,falloff:1.4},fps:0,waitLive:!1}},orb:{on:!1,gap:[90,200],prob:.7,radius:[6,22],spread:26,fill:"#ffe83d",ring:null,ringWidth:.6,bulge:0,style:"disc",fan:{rays:13,width:2,len:2,near:40,far:320,min:.06,cap:"butt",reach:8,budget:2,heart:{on:!1,tint:"rgb(200, 40, 10)",amount:.5,extent:.8}},spike:{on:!1,spread:1.35,depth:.16,jitter:.7,fill:"rgb(255, 255, 255)",border:"rgb(0, 0, 0)",borderWidth:1},flow:{cell:2.6,dash:2.2,scale:.05,turns:1,follow:.85,falloff:220,drift:.6,style:"rgba(60, 45, 0, 0.7)",width:.5}},growPx:14,lineWidth:.5,baseStyle:"rgb(0, 0, 0)",spineCasing:{on:!1,width:2.5,borderWidth:1,fill:"rgb(255, 255, 255)",border:"rgb(0, 0, 0)"},companionStyle:"rgb(0, 0, 0)",companionDash:[3,4],arrowSize:7,decor:!0,decorGap:[20,80],decorSpread:30,decorRadius:[1.5,4],decorStyle:"rgb(0, 0, 0)",decorLineWidth:.75,decorFill:null,outline:{on:!0,reach:30,th:.55,cell:4,style:"rgba(0,0,0,0.45)",width:.6,dash:[],anim:{on:!1,speed:450},live:{on:!1,interval:60},glow:{on:!1,color:"rgb(120, 190, 180)",width:14,edge:.9,steps:8},stipple:{on:!1,color:"rgb(120, 190, 180)",width:18,gap:0,edge:1,gamma:1.6,cell:2.6,size:[.5,1.5],stretch:[1,1.9],interval:100,px:0}},base:{on:!1,fill:"rgb(255, 255, 255)",pad:null,shape:"outline",offset:[0,0],gradient:null},halo:{on:!1,cell:10,reach:null,th:null,fill:"rgb(214, 212, 208)",opacity:1,edge:{on:!1,color:"rgb(76, 159, 76)",width:1.5},ox:0,oy:0,interval:60,gradient:{on:!1,whole:!1,perSyl:!1,angle:90,stops:[[0,"rgb(214, 212, 208)"],[1,"rgb(180, 178, 172)"]]}},goo:{reach:18,reachLen:140,compCap:0,th:1.3,edge:.005,spine:!0,companion:!1,fieldScale:1.5,pixel:0,pixelVar:{block:12,scale:.02},grain:{amount:0,freq:1.2,warp:.6,scale:.035,width:.35}},paper:"#ffffff",ink:"#0a0a0a",shade:2,light:[-.45,.6,.66],normalZ:34,amb:.55,diff:.75,spec:.5,specPow:28,fres:.22,bands:3,grow:{on:!1,scale:.75,decay:.965,outward:26,curlAmp:55,curlScale:.006,curlSpeed:.06,source:1,bandLo:.35,bandHi:.12,ageDelay:.02,ink:"#6e6e66",gain:1.4,opacity:.5},part:{on:!1,side:128,spawnTol:.08,spawnRate:.04,lifespan:4.5,lifeVar:.5,curlAmp:34,curlScale:.0075,curlSpeed:.09,flow:26,repel:14,size:2.6,ink:"#141414",opacity:.55}},n=f=>f&&typeof f=="object"&&!Array.isArray(f),i=(f,x)=>{for(const[U,R]of Object.entries(x))n(R)&&n(f[U])?i(f[U],R):f[U]=R};e.cfg&&i(t,e.cfg);const o=!e.canvas&&!document.getElementById("c"),r=e.canvas??document.getElementById("c")??document.createElement("canvas");o&&document.body.appendChild(r);const a=document.createElement("canvas");r.parentNode?r.parentNode.insertBefore(a,r):document.body.prepend(a);const s=document.createElement("canvas");document.body.appendChild(s);for(const f of[a,r,s])f.style.position="fixed",f.style.left="0",f.style.top="0";a.style.background=e.paperBg===!1?"transparent":t.paper,r.style.background="transparent",a.style.pointerEvents="none",s.style.touchAction="none",e.mouse&&(s.style.cursor="crosshair"),e.mouse||(s.style.pointerEvents="none");const l=document.body.style.background;e.bodyBg!==!1&&(document.body.style.background=t.paper);const u=r.getContext("webgl2",{antialias:!1,alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!u){console.error("WebGL2 를 쓸 수 없습니다");return}const _=eg(u),c=rg(u,_),h=sg(u,_),p=ug(u,_,t.part.side),v=document.createElement("canvas"),M=v.getContext("2d"),g=document.createElement("canvas"),d=g.getContext("2d"),b=document.createElement("canvas"),y=b.getContext("2d"),w=document.createElement("canvas"),k=w.getContext("2d"),N=document.createElement("canvas"),I=N.getContext("2d"),O=s.getContext("2d"),S=a.getContext("2d");let m=0,T=0,P=1;function H(){m=Math.max(1,Math.round(window.innerWidth*(e.widthScale??1))),T=Math.max(1,window.innerHeight),P=e.dprCap?Math.min(window.devicePixelRatio||1,e.dprCap):vo(vg,m,T);for(const f of[r,s,v,a,b,w,g,N])f.width=Math.round(m*P),f.height=Math.round(T*P);for(const f of[a,r,s])f.style.width=m+"px",f.style.height=T+"px";for(const f of[M,O,S,y,k,d,I])f.setTransform(P,0,0,P,0,0);c.resize(m,T,Math.round(m*P*t.goo.fieldScale),Math.round(T*P*t.goo.fieldScale)),h.resize(m,T,Math.round(m*P*t.grow.scale),Math.round(T*P*t.grow.scale)),p.resize(m,T),Re()}function X(f,x,U,R,L,D,F){for(let q=1;q<x.length;q++){const ie=x[q-1],re=x[q];f.push(ie.x,ie.y,re.x,re.y,U((q-.5)*R),L,D,F)}}const Y=f=>t.spineFx?.target==="all"&&f.spineInk||f.spine;function G(f,x){const U=!Array.isArray(t.goo.reach),R=F=>U?()=>t.goo.reach:q=>af(f,F,q,t),L=t.goo.compCap>0?1:0;if(t.goo.companion)for(const F of f.compPolys)X(x,F,R("comp"),t.compStep,f.id,f.birth,L);const D=Y(f);t.goo.spine&&D&&X(x,D,R("spine"),t.spacing,f.id,f.birth,0)}function Q(f,x,U,R,L){if(!(x.length<2)){f.strokeStyle=U,f.lineWidth=R,f.lineJoin="round",f.lineCap="round",f.setLineDash(L||[]),f.beginPath(),f.moveTo(x[0].x,x[0].y);for(let D=1;D<x.length;D++)f.lineTo(x[D].x,x[D].y);f.stroke(),f.setLineDash([])}}function Z(f,x,U,R){if(!x||!U||!(R>0))return;const L=Math.atan2(x.y-U.y,x.x-U.x);f.fillStyle="rgb(0, 0, 0)",f.beginPath(),f.moveTo(x.x,x.y),f.lineTo(x.x-Math.cos(L-.4)*R,x.y-Math.sin(L-.4)*R),f.lineTo(x.x-Math.cos(L+.4)*R,x.y-Math.sin(L+.4)*R),f.closePath(),f.fill()}function ce(f){if(!f?.outline?.length)return null;if(f._olSrc===f.outline)return f._olPath;const x=new Path2D;for(const U of f.outline)if(!(U.length<2)){x.moveTo(U[0].x,U[0].y);for(let R=1;R<U.length;R++)x.lineTo(U[R].x,U[R].y)}return f._olSrc=f.outline,f._olPath=x,x}function be(){const f=t.base;if(f.pad!=null)return f.pad;const x=t.outline;return x.stipple?.on?(x.stipple.gap??0)+x.stipple.width:x.glow?.on?x.glow.width:0}function Ne(f,x){const[U,R]=t.base.offset??[0,0];if(t.base.shape==="halo"){const D=x?.halo;if(!D?.length)return;const{cell:F,ox:q,oy:ie}=t.halo,re=t.base.gradient;f.save(),f.translate(U,R),f.fillStyle=re?.on?Cn(f,null,re.angle??90,null,re):t.base.fill,f.beginPath();for(let le=0;le<D.length;le+=2)f.rect(q+D[le]*F,ie+D[le+1]*F,F,F);f.fill(),f.restore();return}if(!x?.outline?.length)return;x._baseSrc!==x.outline&&(x._baseSrc=x.outline,x._basePaths=x.outline.filter(D=>D.length>2).map(D=>{const F=new Path2D;F.moveTo(D[0].x,D[0].y);for(let q=1;q<D.length;q++)F.lineTo(D[q].x,D[q].y);return F.closePath(),F}));const L=be();f.save(),f.translate(U,R),f.fillStyle=f.strokeStyle=t.base.fill,f.lineJoin="round",f.lineWidth=2*L;for(const D of x._basePaths)f.fill(D),L>0&&f.stroke(D);f.restore()}const Xe=(f,x,U)=>{let R=Math.imul(f,668265261)^Math.imul(x,374761393)^Math.imul(U+1,2654435769);return R=Math.imul(R^R>>>15,2246822507),R=Math.imul(R^R>>>13,3266489909),((R^R>>>16)>>>0)/4294967296};function ft(f,x,U,R,L,D,F){const q=D.cell,ie=x+(R+Xe(R,L,1+F))*q,re=U+(L+Xe(R,L,2+F))*q,le=D.size[0]+(D.size[1]-D.size[0])*Xe(R,L,3+F),ue=D.stretch[0]+(D.stretch[1]-D.stretch[0])*Xe(R,L,4+F),ge=Xe(R,L,5+F)*Math.PI,_e=Math.cos(ge)*(ue-1)*le*.5,ye=Math.sin(ge)*(ue-1)*le*.5;f.moveTo(ie+_e+le,re+ye),f.arc(ie+_e,re+ye,le,0,Math.PI*2),ue>1.05&&(f.moveTo(ie-_e+le,re-ye),f.arc(ie-_e,re-ye,le,0,Math.PI*2))}function ee(f,x){const U=f.getImageData(0,0,x.width,x.height),R=U.data;for(let L=3;L<R.length;L+=4)R[L]=R[L]>=110?255:0;f.putImageData(U,0,0)}function pe(f){const x=t.outline.stipple,U=x.gap??0,R=x.cell,L=x.width+U,D=t.halo.ox??0,F=t.halo.oy??0;let q=1/0,ie=1/0,re=-1/0,le=-1/0;for(const bt of f.outline)for(const _t of bt)_t.x<q&&(q=_t.x),_t.x>re&&(re=_t.x),_t.y<ie&&(ie=_t.y),_t.y>le&&(le=_t.y);const ue=Math.floor((q-L-D)/R),ge=Math.floor((ie-L-F)/R),_e=Math.floor((re+L-D)/R)-ue+1,ye=Math.floor((le+L-F)/R)-ge+1;if(_e*ye>4e6)return;const Ae=new Float32Array(_e*ye).fill(L);for(const bt of f.outline)for(let _t=1;_t<bt.length;_t++){const mt=bt[_t-1],Dt=bt[_t],dn=Math.max(0,Math.floor((Math.min(mt.x,Dt.x)-L-D)/R)-ue),En=Math.min(_e-1,Math.floor((Math.max(mt.x,Dt.x)+L-D)/R)-ue),Ao=Math.max(0,Math.floor((Math.min(mt.y,Dt.y)-L-F)/R)-ge),bo=Math.min(ye-1,Math.floor((Math.max(mt.y,Dt.y)+L-F)/R)-ge),hn=Dt.x-mt.x,Mn=Dt.y-mt.y,ol=hn*hn+Mn*Mn||1e-9;for(let Di=Ao;Di<=bo;Di++){const Ar=F+(ge+Di+.5)*R-mt.y;for(let Ni=dn;Ni<=En;Ni++){const br=D+(ue+Ni+.5)*R-mt.x,Rr=Math.max(0,Math.min(1,(br*hn+Ar*Mn)/ol)),yr=br-hn*Rr,wr=Ar-Mn*Rr,Cr=yr*yr+wr*wr,Ro=Di*_e+Ni;Cr<Ae[Ro]*Ae[Ro]&&(Ae[Ro]=Math.sqrt(Cr))}}}const Ue=new Uint8Array(_e*ye),We=Array.from({length:ye},()=>[]);for(const bt of f.outline)for(let _t=1;_t<bt.length;_t++){const mt=bt[_t-1],Dt=bt[_t];if(mt.y===Dt.y)continue;const dn=Math.min(mt.y,Dt.y),En=Math.max(mt.y,Dt.y),Ao=Math.max(0,Math.ceil((dn-F)/R-.5)-ge),bo=Math.min(ye-1,Math.ceil((En-F)/R-.5)-ge-1);for(let hn=Ao;hn<=bo;hn++){const Mn=F+(ge+hn+.5)*R;Mn<dn||Mn>=En||We[hn].push(mt.x+(Mn-mt.y)/(Dt.y-mt.y)*(Dt.x-mt.x))}}for(let bt=0;bt<ye;bt++){const _t=We[bt].sort((mt,Dt)=>mt-Dt);for(let mt=0;mt+1<_t.length;mt+=2){const Dt=Math.max(0,Math.ceil((_t[mt]-D)/R-.5)-ue),dn=Math.min(_e-1,Math.floor((_t[mt+1]-D)/R-.5)-ue);for(let En=Dt;En<=dn;En++)Ue[bt*_e+En]=1}}const je=x.size[1]*x.stretch[1]+1,qe=x.px>0?x.px:0,St=bt=>qe?Math.floor(bt/qe)*qe:bt,Ut=St(D+ue*R-je),en=St(F+ge*R-je),Ii=Math.ceil((_e*R+je*2)/(qe||1))*(qe||1),Ui=Math.ceil((ye*R+je*2)/(qe||1))*(qe||1),Wn=qe?1/qe:P,Xn=f._st??{cv:document.createElement("canvas")};Xn.cv.width=Math.max(1,Math.round(Ii*Wn)),Xn.cv.height=Math.max(1,Math.round(Ui*Wn));const Yn=Xn.cv.getContext("2d",{willReadFrequently:!!qe});Yn.setTransform(Wn,0,0,Wn,-Ut*Wn,-en*Wn),Yn.fillStyle=x.color,Yn.beginPath();for(let bt=0;bt<ye;bt++)for(let _t=0;_t<_e;_t++){const mt=Ae[bt*_e+_t];if(mt>=L||mt<U||Ue[bt*_e+_t])continue;const Dt=ue+_t,dn=ge+bt;Xe(Dt,dn,0)>=x.edge*Math.pow(1-(mt-U)/x.width,x.gamma)||ft(Yn,D,F,Dt,dn,x,0)}Yn.fill(),qe&&ee(Yn,Xn.cv),Object.assign(Xn,{x:Ut,y:en,w:Ii,h:Ui,src:f.outline,t:performance.now()}),f._st=Xn}function Ie(f,x){const U=t.outline.glow,R=t.outline.stipple;if(R?.on){if(!x.some(re=>re?.outline?.length))return;d.clearRect(0,0,m,T),d.save(),d.imageSmoothingEnabled=!(R.px>0);let q=1;const ie=performance.now();for(const re of x){if(!re.outline?.length)continue;const le=re._st?.src!==re.outline;(!re._st||le&&q>0&&ie-re._st.t>=(R.interval??100))&&(re._st&&q--,pe(re)),re._st&&d.drawImage(re._st.cv,re._st.x,re._st.y,re._st.w,re._st.h)}d.restore(),f.drawImage(g,0,0,m,T);return}const L=x.map(ce).filter(Boolean);if(!L.length)return;if(!U?.on){f.strokeStyle=t.outline.style,f.lineWidth=t.outline.width,f.lineJoin="round",f.setLineDash(t.outline.dash||[]);for(const q of L)f.stroke(q);f.setLineDash([]);return}const D=Math.max(1,Math.round(U.steps)),F=q=>q>D?0:U.edge*(1-(q-1)/D);d.clearRect(0,0,m,T),d.save(),d.strokeStyle=U.color,d.lineJoin="round",d.lineCap="round";for(let q=D;q>=1;q--){d.globalAlpha=1-(1-F(q))/(1-F(q+1)),d.lineWidth=2*U.width*q/D;for(const ie of L)d.stroke(ie)}d.globalAlpha=1,d.globalCompositeOperation="destination-out";for(const q of L)d.fill(q,"evenodd");d.restore(),f.drawImage(g,0,0,m,T)}function Te(f,x){const U=t.orb.spike;if(!U?.on||!t.orb.on)return[];const R=[],L=t.spacing;for(const D of f.orbs){if(!D.spikes)continue;const F=_n(Math.min(D.px,(x.length-1)*L)/L,x);if(!F)continue;const q=D.off>=0?-1:1,ie=Math.atan2(F.ny*q,F.nx*q),re=tn(kt(D.seed,"spike")),le=Math.max(3,Math.round(D.spikes.n)),ue=D.spikes.len,ge=2*U.spread/le,_e=new Path2D;_e.moveTo(F.x,F.y);for(let Ae=0;Ae<le;Ae++){const Ue=ie-U.spread+ge*(Ae+.5)+(re()-.5)*ge*U.jitter,We=ue*(1-U.jitter*.6*re())*(re()<.2?1.35:1),je=ie-U.spread+ge*Ae,qe=ue*U.depth*(.6+.8*re());_e.lineTo(F.x+Math.cos(je)*qe,F.y+Math.sin(je)*qe),_e.lineTo(F.x+Math.cos(Ue)*We,F.y+Math.sin(Ue)*We)}const ye=ie+U.spread;_e.lineTo(F.x+Math.cos(ye)*ue*U.depth,F.y+Math.sin(ye)*ue*U.depth),_e.closePath(),R.push(_e)}return R}function ke(f,x,U=!0){U&&Ie(f,[x]);const R=x.spineInk??x.spine;if(R){const L=t.spineCasing,D=Te(x,R),F=L?.on?L.border:t.orb.spike.border,q=L?.on?L.borderWidth:t.orb.spike.borderWidth,ie=L?.on?L.fill:t.orb.spike.fill;if(D.length){f.lineJoin="miter",f.miterLimit=30,f.fillStyle=f.strokeStyle=F,f.lineWidth=2*q;for(const re of D)f.fill(re),f.stroke(re)}if(L?.on?(Q(f,R,L.border,L.width+2*L.borderWidth),Q(f,R,L.fill,L.width)):Q(f,R,t.baseStyle,t.lineWidth),D.length){f.fillStyle=ie;for(const re of D)f.fill(re)}}for(const L of x.decor)t.decorFill&&(f.fillStyle=t.decorFill,f.fillRect(L.x-L.r,L.y-L.r,L.r*2,L.r*2)),t.decorStyle&&t.decorLineWidth>0&&(f.strokeStyle=t.decorStyle,f.lineWidth=t.decorLineWidth,f.strokeRect(L.x-L.r,L.y-L.r,L.r*2,L.r*2));for(const L of x.compPolys)Q(f,L,t.companionStyle,t.lineWidth,t.companionDash),Z(f,L.at(-1),L.at(-3)||L.at(-2),t.arrowSize)}let tt=0;const Ge=new Map,dt=new Map,gt=4;function Qe(f,x){if(f._mainFrame===tt)return f._main;f._mainFrame=tt,f._main=null;const U=t.bead.main,R=f.spineInk??f.spine;if(!U?.on||!R||R.length<2)return null;const L=t.spacing,D=(R.length-1)*L;if(U.waitLive){let ue=D;if(f!==ae){const _e=fe.indexOf(f);let ye=0;for(let St=0;St<_e;St++)fe[St].seed===f.seed&&ye++;const Ae=f.seed+"#"+ye+"#"+Math.round(D);let Ue=Ge.get(Ae);Ue===void 0&&(Ge.set(Ae,Ue=x),Ge.size>600&&Ge.delete(Ge.keys().next().value));const We=U.fps>0?Math.floor((x-Ue)*U.fps)/U.fps:x-Ue,je=(U.speed*We+D)%(2*D);ue=je<D?je:2*D-je;const qe=_n(ue/L,R);if(!qe)return null;if(f._main={x:qe.x,y:qe.y,ang:qe.angle},e.onMainStep){const St=Math.floor((x-Ue)*(U.fps>0?U.fps:gt)),Ut=dt.get(Ae);if(!Ut||Ut.step!==St){const en=je<D?1:-1;if(dt.set(Ae,{step:St,pos:ue,ang:qe.angle,dir:en}),dt.size>600&&dt.delete(dt.keys().next().value),Ut){const Ii=fe.length+(ae&&!fe.includes(ae)?1:0),Ui=fe.length-1-_e-(ae&&fe.indexOf(ae)>_e?1:0);e.onMainStep(f,{pos:ue,prevPos:Ut.pos,x:qe.x,y:qe.y,ang:qe.angle,prevAng:Ut.ang,dir:en,turned:en!==Ut.dir,len:D,rank:Ui,walking:Ii,width:m})}}}return f._main}const ge=_n(ue/L,R);if(!ge)return null;if(f._main={x:ge.x,y:ge.y,ang:ge.angle},e.onMainStep){const _e="live#"+f.id,ye=Math.floor(x*(U.fps>0?U.fps:gt)),Ae=dt.get(_e);if(!Ae||Ae.step!==ye){const Ue=Ae&&ue>Ae.pos+.5;if(dt.set(_e,{step:ye,pos:Ae&&!Ue&&ue>=Ae.pos?Ae.pos:ue,ang:Ae&&!Ue?Ae.ang:ge.angle,dir:1}),Ue){const We=fe.length+(fe.includes(f)?0:1);e.onMainStep(f,{pos:ue,prevPos:Ae.pos,x:ge.x,y:ge.y,ang:ge.angle,prevAng:Ae.ang,dir:1,turned:!1,len:D,rank:0,walking:We,width:m,live:!0})}}}return f._main}const F=tn(kt(f.seed,"main"))()*2*D,q=U.fps>0?(Math.floor(x*U.fps+F)-F)/U.fps:x,ie=(U.speed*q+F)%(2*D),re=ie<D?ie:2*D-ie,le=_n(re/L,R);return le?(f._main={x:le.x,y:le.y,ang:le.angle},f._main):null}const B=document.createElement("canvas").getContext("2d"),zt=new Map;function et(f){if(zt.has(f))return zt.get(f);B.fillStyle="#000",B.fillStyle=f;const x=B.fillStyle,U=x.startsWith("#")?[1,3,5].map(R=>parseInt(x.slice(R,R+2),16)):x.match(/[\d.]+/g).slice(0,3).map(Number);return zt.set(f,U),U}let Je=null;function Be(){const f=t.bead.main,x={...t.outline.stipple,...f.stipple??{}},U=JSON.stringify([f.radius,f.fill,f.glow,x,P]);if(Je?.key===U)return Je;const R=f.radius,L=Math.min(Math.max(f.glow?.core??.45,0),.99),D=x.px>0?x.px:0,F=x.size[1]*x.stretch[1]+1,q=Math.ceil((R+F)/(D||1))*(D||1),ie=D?1/D:P,re=Math.max(-Math.ceil(R/x.cell),-1e4),le=[];for(let ue=0;ue<Math.max(1,x.frames??1);ue++){const ge=document.createElement("canvas");ge.width=ge.height=Math.max(1,Math.round(q*2*ie));const _e=ge.getContext("2d",{willReadFrequently:!!D});_e.setTransform(ie,0,0,ie,q*ie,q*ie),_e.fillStyle=f.fill,_e.beginPath();const ye=ue*7;for(let Ae=re-1;Ae<=-re;Ae++)for(let Ue=re-1;Ue<=-re;Ue++){const We=Math.hypot((Ue+.5)*x.cell,(Ae+.5)*x.cell)/R;if(We>=1)continue;const je=We<=L?1:Math.pow(1-(We-L)/(1-L),f.glow?.falloff??1.4);Xe(Ue,Ae,ye)>=(x.edge??1)*je||ft(_e,0,0,Ue,Ae,x,ye)}_e.fill(),D&&ee(_e,ge),le.push(ge)}return Je={key:U,frames:le,half:q,px:D},Je}function pt(f,x,U){const R=Qe(x,U);if(!R)return;const L=t.bead.main;if(L.stipple?.on&&L.fill){const D=Be(),F=L.stipple.fps??6,q=(Math.floor(U*F)+(x.seed>>>0))%D.frames.length,ie=le=>D.px?Math.round(le/D.px)*D.px:le,re=f.imageSmoothingEnabled;f.imageSmoothingEnabled=!D.px,f.drawImage(D.frames[q],ie(R.x)-D.half,ie(R.y)-D.half,D.half*2,D.half*2),f.imageSmoothingEnabled=re;return}if(L.glow?.on&&L.fill){const[D,F,q]=et(L.fill),ie=Math.min(Math.max(L.glow.core,0),.99),re=f.createRadialGradient(R.x,R.y,0,R.x,R.y,L.radius);re.addColorStop(0,`rgba(${D},${F},${q},1)`),re.addColorStop(ie,`rgba(${D},${F},${q},1)`);const le=8;for(let ue=1;ue<=le;ue++){const ge=ue/le,_e=Math.pow(1-ge,L.glow.falloff);re.addColorStop(ie+(1-ie)*ge,`rgba(${D},${F},${q},${_e.toFixed(4)})`)}f.beginPath(),f.arc(R.x,R.y,L.radius,0,Math.PI*2),f.fillStyle=re,f.fill();return}f.beginPath(),f.arc(R.x,R.y,L.radius,0,Math.PI*2),L.fill&&(f.fillStyle=L.fill,f.fill()),L.stroke&&(f.strokeStyle=L.stroke,f.lineWidth=L.lineWidth,f.stroke())}function Fe(f){const x=(f>>>0)%9973,U=(R,L)=>{const D=Math.sin(R*127.1+L*311.7+x*74.7)*43758.5453;return D-Math.floor(D)};return(R,L)=>{const D=Math.floor(R),F=Math.floor(L),q=R-D,ie=L-F,re=q*q*(3-2*q),le=ie*ie*(3-2*ie),ue=U(D,F)+(U(D+1,F)-U(D,F))*re,ge=U(D,F+1)+(U(D+1,F+1)-U(D,F+1))*re;return ue+(ge-ue)*le}}const C=f=>f-Math.PI*Math.round(f/Math.PI),E=()=>t.orb.on&&t.orb.style==="fan";function K(f,x){if(f._fanFrame===tt)return f._fan;f._fanFrame=tt;const U=t.orb,R=U.fan,L=Qe(f,x),D=[];for(const F of f.orbs){if(F.ang===void 0)continue;const q=F.off<0?-1:1,ie=Math.cos(F.ang+Math.PI/2)*q,re=Math.sin(F.ang+Math.PI/2)*q,le=F.x-ie*F.r,ue=F.y-re*F.r;let ge=R.min;if(L){const je=Math.hypot(le-L.x,ue-L.y),qe=Math.min(1,Math.max(0,(R.far-je)/Math.max(R.far-R.near,1e-6)));ge=R.min+(1-R.min)*qe*qe*(3-2*qe)}const _e=Math.max(2,Math.round(F.rays??R.rays)),ye=Math.PI/(_e-1),Ae=F.r*R.len,Ue=[];let We=-1;for(let je=0;je<_e;je++){const qe=Math.min(je*ye,ge*Math.PI);if(qe===We)continue;We=qe;const St=F.ang+Math.PI-q*qe;Ue.push({x:le+Math.cos(St)*Ae,y:ue+Math.sin(St)*Ae})}D.push({px:le,py:ue,L:Ae,open:ge,tips:Ue,width:F.width??R.width,fill:F.fill??U.fill})}return f._fan=D,D}function oe(f,x,U){f.lineCap=t.orb.fan.cap;for(const R of K(x,U)){f.beginPath();for(const L of R.tips)f.moveTo(R.px,R.py),f.lineTo(L.x,L.y);f.strokeStyle=se(f,R),f.lineWidth=R.width,f.stroke()}}function se(f,x){const U=t.orb.fan.heart;if(!U?.on||!x.tips.length)return x.fill;let R=0;for(const ie of x.tips)R=Math.max(R,Math.hypot(ie.x-x.px,ie.y-x.py));if(!(R>0))return x.fill;const L=et(x.fill),D=et(U.tint),F=L.map((ie,re)=>Math.round(ie+(D[re]-ie)*U.amount)),q=f.createRadialGradient(x.px,x.py,0,x.px,x.py,R);return q.addColorStop(0,`rgb(${F[0]}, ${F[1]}, ${F[2]})`),q.addColorStop(Math.min(1,Math.max(0,U.extent)),x.fill),q}function te(f,x){const U=[];for(const R of K(f,x))for(const L of R.tips)U.push({ax:R.px,ay:R.py,bx:L.x,by:L.y,r:R.width/2,w:t.orb.bulge,reach:t.orb.fan.reach});return U}function De(f,x){let U=null;for(const R of f.orbs){const L=R.r*t.orb.fan.len+(R.width??t.orb.fan.width)+x+R.r,D=[R.x-L,R.y-L,R.x+L,R.y+L];U=U?[Math.min(U[0],D[0]),Math.min(U[1],D[1]),Math.max(U[2],D[2]),Math.max(U[3],D[3])]:D}return U}const Ee=f=>(f._fan??[]).map(x=>Math.round(x.open*240)).join(",");function Ce(f,x){f._grid||(f._grid=Js(Bt(f),{...t.outline,compCap:t.goo.compCap,extra:De(f,t.outline.reach)})),f._grid&&(K(f,x),f._fanKey=Ee(f),f.outline=el(_g(f._grid,te(f,x)),t.outline.th))}let nt=0;function he(f){if(!E()||!t.outline.on)return;const x=fe.filter(R=>R.orbs.length&&R._grid);ae?.orbs.length&&ae._grid&&x.push(ae);let U=0;for(let R=0;R<x.length&&U<t.orb.fan.budget;R++){const L=x[(nt+R)%x.length];K(L,f),Ee(L)!==L._fanKey&&(Ce(L,f),U++)}nt=x.length?(nt+1)%x.length:0}function Le(f,x,U){if(!x.orbs.length)return;const R=kn();x._haloSample||(x._haloSample=pg(Bt(x),R));const L=te(x,U);if(!L.length)return;const{cell:D,ox:F,oy:q}=R;let ie=1/0,re=1/0,le=-1/0,ue=-1/0;for(const ye of L){const Ae=(ye.reach??R.reach)+ye.r;ie=Math.min(ie,ye.ax-Ae,ye.bx-Ae),re=Math.min(re,ye.ay-Ae,ye.by-Ae),le=Math.max(le,ye.ax+Ae,ye.bx+Ae),ue=Math.max(ue,ye.ay+Ae,ye.by+Ae)}const ge=ci(x),_e=[];ge||(f.fillStyle=Cn(f,Ln(x.halo)),f.beginPath());for(let ye=Math.floor((re-q)/D);ye<=Math.floor((ue-q)/D);ye++)for(let Ae=Math.floor((ie-F)/D);Ae<=Math.floor((le-F)/D);Ae++){const Ue=F+(Ae+.5)*D,We=q+(ye+.5)*D;x._haloSample(Ue,We)+Qs(L,R.reach,Ue,We)>R.th&&(ge?_e.push(F+Ae*D,q+ye*D):f.rect(F+Ae*D,q+ye*D,D,D))}ge?Pi(f,x,fi(x,_e)):f.fill()}function ze(f,x,U){if(!t.orb.on||!x.orbs.length)return;if(t.orb.style==="fan")return oe(f,x,U);const R=t.orb,L=R.flow,D=Qe(x,U);for(const F of x.orbs){F._nz||(F._nz=Fe(F.seed));const q=F._nz,ie=D?Math.hypot(F.x-D.x,F.y-D.y):0,re=D?L.follow*(L.falloff>0?Math.exp(-ie/L.falloff):1):0,le=D?D.x*L.drift:0,ue=D?D.y*L.drift:0;f.save(),f.translate(F.x,F.y),f.beginPath(),f.arc(0,0,F.r,0,Math.PI*2),f.fillStyle=F.fill??R.fill,f.fill(),f.clip(),f.beginPath();const ge=F.r,_e=L.dash*.5,ye=ge+_e;let Ae=0;for(let Ue=-ge;Ue<=ge;Ue+=L.cell,Ae++){const We=-ge+(Ae%2?L.cell*.5:0);for(let je=We;je<=ge;je+=L.cell){if(je*je+Ue*Ue>ye*ye)continue;const qe=q((je-le)*L.scale+17.3,(Ue-ue)*L.scale-5.1)*Math.PI*2*L.turns,St=D?qe+re*C(D.ang-qe):qe,Ut=Math.cos(St)*_e,en=Math.sin(St)*_e;f.moveTo(je-Ut,Ue-en),f.lineTo(je+Ut,Ue+en)}}f.strokeStyle=L.style,f.lineWidth=L.width,f.lineCap="butt",f.stroke(),f.restore(),R.ring&&(f.beginPath(),f.arc(F.x,F.y,F.r,0,Math.PI*2),f.strokeStyle=R.ring,f.lineWidth=R.ringWidth,f.stroke())}}function Ye(f,x,U){const R=t.bead,L=x.spineInk??x.spine;if(!L||L.length<2)return;const D=t.spacing,F=(L.length-1)*D,q=tn(kt(x.seed,"bead")),ie=tn(kt(x.seed,"beadKind")),re=R.speed*U%Math.max(F,1);let le=ne(q,R.gap);const ue=R.cluster?.on?R.cluster:null;let ge=ue?Math.round(ne(q,ue.size)):0;for(f.fillStyle=R.fill,R.stroke&&(f.strokeStyle=R.stroke,f.lineWidth=R.lineWidth);le<F;){const _e=ne(q,R.radius),ye=(le+re)%F,Ae=Math.min(1,ye/(_e*4),(F-ye)/(_e*4)),Ue=_n(ye/D,L);if(Ue&&Ae>.05)if(R.shape==="star"){const We=R.star??{},je=Math.max(2,Math.round(We.arms??6)),qe=_e*Ae*(We.scale??1.6);f.beginPath();for(let St=0;St<je;St++){const Ut=Ue.angle+(We.turn??0)+St*Math.PI*2/je;f.moveTo(Ue.x,Ue.y),f.lineTo(Ue.x+Math.cos(Ut)*qe,Ue.y+Math.sin(Ut)*qe)}f.strokeStyle=R.fill,f.lineWidth=We.width??1,f.lineCap="butt",f.stroke()}else if(R.shape==="glyph"){const We=R.glyph??{},je=We.kinds?.length?We.kinds:["sparkle"],qe=je[Math.floor(ie()*je.length)%je.length];J(f,qe,Ue.x,Ue.y,Ue.angle+(We.turn??0),_e*Ae*(We.scale??2.4)),f.fillStyle=R.fill,f.fill()}else f.beginPath(),f.arc(Ue.x,Ue.y,_e*Ae,0,Math.PI*2),R.fill&&f.fill(),R.stroke&&f.stroke();ue&&--ge>0?le+=ne(q,ue.gap):(le+=ne(q,R.gap),ue&&(ge=Math.round(ne(q,ue.size))))}}const Pe=[.28,-.28,.45,-.12,.78,-.03,1,0],it=[.05,-.05,.3,-.02,1,-.8,1,0];function $e(f,x,U,R,L,D){const F=Pe.map((q,ie)=>q+(it[ie]-q)*D);f.beginPath();for(let q=0;q<4;q++){const ie=R+q*Math.PI/2,re=Math.cos(ie),le=Math.sin(ie),ue=(ge,_e)=>[x+(re*ge-le*_e)*L,U+(le*ge+re*_e)*L];q===0&&f.moveTo(...ue(F[0],F[1])),f.bezierCurveTo(...ue(F[2],F[3]),...ue(F[4],F[5]),...ue(F[6],F[7])),f.bezierCurveTo(...ue(F[4],-F[5]),...ue(F[2],-F[3]),...ue(F[0],-F[1]))}f.closePath()}const lt=new Map,V=(f,x,U)=>{const R=tn(kt(x,"morph"))()*Math.PI*2;return .5-.5*Math.cos(U/f.morph*Math.PI*2+R)};function Me(f,x,U,R){const L=t.bead.walker,D=x.spineInk??x.spine;if(!D||D.length<2)return;const F=t.spacing,q=(D.length-1)*F;R+="#"+Math.round(q);let ie=lt.get(R);ie===void 0&&(lt.set(R,ie=U),lt.size>600&&lt.delete(lt.keys().next().value));const re=tn(kt(x.seed,"walker"))()*2*q,{plan:le}=x,ue=Ue=>{const We=(L.speed*Ue+re)%(2*q),je=We<q?We:2*q-We,qe=_n(je/F,D);if(!qe)return null;let St=0;for(;St+1<le.length&&le[St+1].px0<=je;)St++;return{x:qe.x,y:qe.y,angle:qe.angle,R:le[St]?.walkerSize??L.size}},ge=L.turn??0;f.fillStyle=L.fill;const _e=L.gap/Math.max(L.speed,.001),ye=[];for(let Ue=Math.floor(U/L.every),We=0;ye.length<L.max&&(Ue+1)*L.every>=ie&&We<4e3;Ue--,We++){const je=tn(kt(x.seed,"stamp",Ue));if(je()>=L.prob)continue;const qe=(Ue+je()*.6)*L.every,St=Math.round(ne(je,L.count));for(let Ut=St-1;Ut>=0&&ye.length<L.max;Ut--){const en=qe+Ut*_e;en<=U&&en>=ie&&ye.push(en)}}for(const Ue of ye){const We=ue(Ue);We&&($e(f,We.x,We.y,We.angle+ge,We.R,V(L,x.seed,Ue)),f.fill())}const Ae=ue(U);Ae&&($e(f,Ae.x,Ae.y,Ae.angle+ge,Ae.R,V(L,x.seed,U)),f.fill())}function J(f,x,U,R,L,D){f.beginPath();for(let F=0;F<4;F++){const q=L+F*Math.PI/2,ie=Math.cos(q),re=Math.sin(q),le=(ue,ge)=>[U+ie*ue*D-re*ge*D,R+re*ue*D+ie*ge*D];if(x==="sparkle"){const ue=q+Math.PI/2,[ge,_e]=[U+ie*D,R+re*D],[ye,Ae]=[U+Math.cos(ue)*D,R+Math.sin(ue)*D],Ue=U+Math.cos(q+Math.PI/4)*D*.12,We=R+Math.sin(q+Math.PI/4)*D*.12;F===0&&f.moveTo(ge,_e),f.quadraticCurveTo(Ue,We,ye,Ae)}else x==="teardrop"?(f.moveTo(U,R),f.bezierCurveTo(...le(.3,-.36),...le(1,-.32),...le(1,0)),f.bezierCurveTo(...le(1,.32),...le(.3,.36),U,R)):(f.moveTo(U,R),f.bezierCurveTo(...le(.25,-.07),...le(.4,-.34),...le(.7,-.3)),f.bezierCurveTo(...le(1.02,-.26),...le(1.02,.26),...le(.7,.3)),f.bezierCurveTo(...le(.4,.34),...le(.25,.07),U,R))}x==="sparkle"&&f.closePath()}const ne=(f,[x,U])=>x+f()*(U-x),fe=[];let ve=1,ae=null,ht=!1;const wt=performance.now(),rt=()=>(performance.now()-wt)/1e3/gg;function Bt(f){const x=[],U=(L,D)=>{for(let F=1;F<L.length;F++)x.push({ax:L[F-1].x,ay:L[F-1].y,bx:L[F].x,by:L[F].y,c:D})},R=Y(f);if(t.goo.companion)for(const L of f.compPolys)U(L,!0);if(t.goo.spine&&R&&U(R,!1),!x.length&&R&&U(R,!1),t.orb.on&&t.orb.bulge>0&&t.orb.style!=="fan")for(const L of f.orbs)x.push({ax:L.x,ay:L.y,bx:L.x,by:L.y,r:L.r,w:t.orb.bulge});return x}function nn(f){if(!(!t.outline.on||f.outline)){if(E()&&f.orbs.length)return Ce(f,(performance.now()-wt)/1e3);f.outline=hs(Bt(f),{...t.outline,compCap:t.goo.compCap})}}const Sn=()=>!(E()&&t.outline.on),kn=()=>{const f=t.halo;return{...f,reach:f.reach??t.outline.reach,th:f.th??t.outline.th,compCap:t.goo.compCap}};function sn(f){t.halo.on&&!f.halo&&(f.halo=ds(Bt(f),kn()))}const Vn=new Map;function Cn(f,x,U,R=null,L=t.halo.gradient){const D=t.halo;if(!L?.on)return D.fill;if(U==null&&(U=L.angle??90),L.whole&&x){const le=(L.angle??90)*Math.PI/180,ue=(x[0]+x[2])/2,ge=(x[1]+x[3])/2,_e=(Math.abs(Math.cos(le))*(x[2]-x[0])+Math.abs(Math.sin(le))*(x[3]-x[1]))/2,ye=f.createLinearGradient(ue-Math.cos(le)*_e,ge-Math.sin(le)*_e,ue+Math.cos(le)*_e,ge+Math.sin(le)*_e);for(const[Ae,Ue]of L.stops)ye.addColorStop(Ae,Ue);return ye}const F=JSON.stringify([D.cell,L,P]),q=(L===D.gradient?"":"g:"+JSON.stringify(L.stops)+"|")+(R?`${U}|${R.h??0}|${R.s??0}|${R.l??0}`:U);let ie=Vn.get(q);if(ie?.key!==F){const le=Math.max(1,Math.round(D.cell*P)),ue=document.createElement("canvas");ue.width=ue.height=le;const ge=ue.getContext("2d"),_e=U*Math.PI/180,ye=(Math.abs(Math.cos(_e))+Math.abs(Math.sin(_e)))*le/2,Ae=ge.createLinearGradient(le/2-Math.cos(_e)*ye,le/2-Math.sin(_e)*ye,le/2+Math.cos(_e)*ye,le/2+Math.sin(_e)*ye);for(const[Ue,We]of L.stops)Ae.addColorStop(Ue,R?Ci(We,R):We);ge.fillStyle=Ae,ge.fillRect(0,0,le,le),ie={key:F,tile:ue,n:le},Vn.set(q,ie)}const re=f.createPattern(ie.tile,"repeat");return re.setTransform(new DOMMatrix().translate(D.ox??0,D.oy??0).scale(D.cell/ie.n)),re}function Ci(f,{h:x=0,s:U=0,l:R=0}){const[L,D,F]=et(f).map(ye=>ye/255),q=Math.max(L,D,F),ie=Math.min(L,D,F),re=(q+ie)/2,le=q-ie;let ue=0,ge=0;le>0&&(ge=le/(1-Math.abs(2*re-1)),ue=q===L?(D-F)/le%6:q===D?(F-L)/le+2:(L-D)/le+4,ue*=60);const _e=ye=>Math.min(100,Math.max(0,ye));return`hsl(${((ue+x)%360+360)%360}, ${_e(ge*100+U)}%, ${_e(re*100+R)}%)`}function Ln(f){if(!f?.length)return null;const{cell:x,ox:U,oy:R}=t.halo;let L=1/0,D=1/0,F=-1/0,q=-1/0;for(let ie=0;ie<f.length;ie+=2)f[ie]<L&&(L=f[ie]),f[ie]>F&&(F=f[ie]),f[ie+1]<D&&(D=f[ie+1]),f[ie+1]>q&&(q=f[ie+1]);return[U+L*x,R+D*x,U+(F+1)*x,R+(q+1)*x]}const ci=f=>{const x=t.halo.gradient;return x?.on&&!x.whole&&x.perSyl&&f?.plan?.some(U=>U.haloAngle!=null||U.haloTone)};function zn(f){const x=f.spine;if(!x?.length)return null;if(f._angPts?.n===x.length&&f._angPts.plan===f.plan)return f._angPts.pts;const{plan:U}=f,R=[];let L=0;for(let D=0;D<x.length;D+=2){const F=D*t.spacing;for(;L+1<U.length&&U[L+1].px0<=F;)L++;R.push(x[D].x,x[D].y,L)}return f._angPts={n:x.length,plan:f.plan,pts:R},R}function Li(f,x,U){let R=1/0,L=f[2];for(let D=0;D<f.length;D+=3){const F=(f[D]-x)**2+(f[D+1]-U)**2;F<R&&(R=F,L=f[D+2])}return L}function fi(f,x){const U=new Map,R=zn(f),L=t.halo.cell/2;for(let D=0;D<x.length;D+=2){const F=R?Li(R,x[D]+L,x[D+1]+L):-1;let q=U.get(F);q||U.set(F,q=[]),q.push(x[D],x[D+1])}return U}function Pi(f,x,U){const{cell:R}=t.halo;for(const[L,D]of U){const F=x.plan[L];f.fillStyle=Cn(f,null,F?.haloAngle??t.halo.gradient.angle??90,F?.haloTone??null),f.beginPath();for(let q=0;q<D.length;q+=2)f.rect(D[q],D[q+1],R,R);f.fill()}}function ui(f,x,U=null){if(!x?.length)return;const{cell:R,ox:L,oy:D}=t.halo;if(ci(U)){if(U._haloGroups?.src!==x||U._haloGroups.ox!==L||U._haloGroups.oy!==D){const F=new Float32Array(x.length);for(let q=0;q<x.length;q+=2)F[q]=L+x[q]*R,F[q+1]=D+x[q+1]*R;U._haloGroups={src:x,ox:L,oy:D,groups:fi(U,F)}}return Pi(f,U,U._haloGroups.groups)}f.fillStyle=Cn(f,Ln(x)),f.beginPath();for(let F=0;F<x.length;F+=2)f.rect(L+x[F]*R,D+x[F+1]*R,R,R);f.fill()}function Eo(f,x){const U=t.outline.on&&t.outline.live?.on,R=t.halo.on;!U&&!R||(U&&x-(f._outT??-1/0)>=t.outline.live.interval&&(f._outT=x,E()&&f.orbs.length?(f._grid=null,f._haloSample=null,Ce(f,(x-wt)/1e3)):f.outline=hs(Bt(f),{...t.outline,compCap:t.goo.compCap})),R&&x-(f._haloT??-1/0)>=t.halo.interval&&(f._haloT=x,f.halo=ds(Bt(f),kn())))}function di(f){f.outline=null,f.halo=null,f._grid=null,f._haloSample=null,f._fanKey=null}const fn=[];function Mo(f,x){const U=F=>Math.hypot(F.x-x.x,F.y-x.y),R=f.length>3&&Math.hypot(f[0].x-f.at(-1).x,f[0].y-f.at(-1).y)<=t.outline.cell;let L;if(R){const F=f.slice(0,-1);let q=0;for(let ie=1;ie<F.length;ie++)U(F[ie])<U(F[q])&&(q=ie);L=F.slice(q).concat(F.slice(0,q)),L.push(L[0])}else L=U(f.at(-1))<U(f[0])?f.slice().reverse():f;const D=[0];for(let F=1;F<L.length;F++)D.push(D[F-1]+Math.hypot(L[F].x-L[F-1].x,L[F].y-L[F-1].y));return{pts:L,cum:D,total:D.at(-1)}}function A(f){const x=f.spine?.[0]??f.raw[0];fn.push({stroke:f,polys:f.outline.map(U=>Mo(U,x)),drawn:0})}function z(f,x,U){if(U<=0||x.pts.length<2)return;if(U>=x.total)return Q(f,x.pts,t.outline.style,t.outline.width,t.outline.dash);let R=1;for(;R<x.pts.length&&x.cum[R]<U;)R++;const L=x.pts[R-1],D=x.pts[R],F=(U-x.cum[R-1])/Math.max(x.cum[R]-x.cum[R-1],1e-6),q=x.pts.slice(0,R);q.push({x:L.x+(D.x-L.x)*F,y:L.y+(D.y-L.y)*F}),Q(f,q,t.outline.style,t.outline.width,t.outline.dash)}function $(f){Ie(M,[f.stroke])}function j(f){for(let x=fn.length-1;x>=0;x--){const U=fn[x];if(U.drawn+=t.outline.anim.speed*f,U.polys.every(R=>U.drawn>=R.total))$(U),fn.splice(x,1);else for(const R of U.polys)z(O,R,U.drawn)}}function W(){for(const f of fn)$(f);fn.length=0}function de(f){nn(f),sn(f),ui(y,f.halo,f);const x=Sn()&&t.outline.anim?.on&&!t.outline.live?.on&&f.outline?.length>0;ke(M,f,!x&&Sn()),x&&A(f);const U=[];G(f,U),c.stamp("baked",new Float32Array(U),U.length/io)}function me(){we.length=0,Se=null,ae=null,ht=!1,c.clear("live")}function Re(){fn.length=0,M.clearRect(0,0,m,T),y.clearRect(0,0,m,T);for(const x of fe)di(x);c.clear("baked"),c.clear("live"),h.clear();const f=[];for(const x of fe)nn(x),sn(x),ui(y,x.halo,x),ke(M,x,Sn()),G(x,f);c.stamp("baked",new Float32Array(f),f.length/io)}const we=[];let Se=null;function Ke(f){const x=[0];for(let U=1;U<f.length;U++)x.push(x[U-1]+Math.hypot(f[U].x-f[U-1].x,f[U].y-f[U-1].y));return x}function He(f,x,{hold:U=!1,plan:R=null,at:L=0,stretch:D=null}={}){!f||f.length<2||(we.push({pts:f,cum:Ke(f),seed:x,hold:U,plan:R,at:L,stretch:D}),L>0&&!Se&&we.length===1&&at())}function ot(f){if(!Se||!f?.length)return!1;const x=Se;let U=x.pts.length?x.pts[x.pts.length-1]:null;for(const R of f){const L=U?Math.hypot(R.x-U.x,R.y-U.y):0;x.pts.push(R),x.cum.push((x.cum.length?x.cum[x.cum.length-1]:0)+L),U=R}return!0}function at(){const f=we.shift();if(!f)return!1;if(ae=Oi(t,ve++,rt(),f.seed,f.plan),ae.stretch=f.stretch,Se={pts:f.pts,cum:f.cum,i:0,walked:0,hold:!!f.hold,plan:f.plan},f.at>0){const x=Se;for(x.walked=Math.min(f.at,x.cum[x.cum.length-1]);x.i<x.pts.length&&x.cum[x.i]<=x.walked;)In(ae,t,x.pts[x.i].x,x.pts[x.i].y),x.i++}return!0}function At(){if(!ae)return;const f=ae;ae=null,Se=null,qn(f,t),di(f),c.clear("live"),f.spine&&(f.compPolys.length||f.decor.length)&&(fe.push(f),de(f))}function Et(){if(!Se&&!at())return;const f=Se,x=f.cum[f.cum.length-1];for(f.walked=Math.min(f.walked+t.growPx,x);f.i<f.pts.length&&f.cum[f.i]<=f.walked;)In(ae,t,f.pts[f.i].x,f.pts[f.i].y),f.i++;f.i>=f.pts.length&&f.walked>=x&&!f.hold&&At()}function st(f,x,U=void 0){if(!Se||!ae)return;const R=Se;U!==void 0&&(R.plan=U),f=Math.max(0,Math.min(f,R.pts.length)),R.pts.length=f,R.cum.length=f;let L=f?R.pts[f-1]:null;for(const ue of x||[]){const ge=L?Math.hypot(ue.x-L.x,ue.y-L.y):0;R.pts.push(ue),R.cum.push((R.cum.length?R.cum[R.cum.length-1]:0)+ge),L=ue}const D=R.pts.length,F=Math.min(R.i,D),q=ae,{id:ie,birth:re,seed:le}=q;ae=Oi(t,ie,re,le,R.plan),ae.stretch=q.stretch,ae.outline=q.outline,ae.halo=q.halo,ae._outT=q._outT,ae._haloT=q._haloT;for(let ue=0;ue<F;ue++)In(ae,t,R.pts[ue].x,R.pts[ue].y);qn(ae,t),R.i=F,R.walked=D?Math.min(R.walked,R.cum[D-1]):0}function Oe(){if(!Se)return;const f=Se;for(f.hold=!1;f.i<f.pts.length;)In(ae,t,f.pts[f.i].x,f.pts[f.i].y),f.i++;At()}function It(){Se&&(Se.hold=!1);for(const f of we)f.hold=!1}async function ut(){for(Oe();at();)Oe();W()}function Qt(f,x,{step:U=1/0,plan:R=null,stretch:L=null}={}){const D=Oi(t,ve++,rt(),x,R);D.stretch=L;for(let F=0;F<f.length;F++)In(D,t,f[F].x,f[F].y),(F+1)%U===0&&qn(D,t);return qn(D,t),D.spine&&(D.compPolys.length||D.decor.length)&&(fe.push(D),de(D)),D}const ln=[],Lt=(f,x,U,R)=>{f.addEventListener(x,U,R),ln.push([f,x,U,R])},Pn=f=>{Oe(),ht=!0;const x=ve++;ae=Oi(t,x,rt(),kt(t.seed,"mouse",x)),In(ae,t,f.clientX,f.clientY);try{s.setPointerCapture?.(f.pointerId)}catch{}f.preventDefault()},vt=f=>{!ht||!ae||In(ae,t,f.clientX,f.clientY)};function Xt(){if(!ht||!ae)return;ht=!1;const f=ae;ae=null,qn(f,t),di(f),c.clear("live"),f.spine&&(f.compPolys.length||f.decor.length)&&(fe.push(f),de(f))}e.mouse&&(Lt(s,"pointerdown",Pn),Lt(window,"pointermove",vt),Lt(window,"pointerup",Xt),Lt(window,"pointercancel",Xt));const $t=f=>{const x=f.key.toLowerCase();x==="1"?t.shade=0:x==="2"?t.shade=1:x==="3"?t.shade=2:x==="4"?t.shade=3:x==="z"?(fe.pop(),Re()):x==="c"?(me(),fe.length=0,Re(),p.reset()):x==="g"?(t.grow.on=!t.grow.on,t.grow.on||h.clear()):x==="p"?(t.part.on=!t.part.on,t.part.on&&p.reset()):x==="s"&&Vt()};e.keys&&Lt(window,"keydown",$t);function Ht(){const f=document.createElement("canvas");f.width=r.width,f.height=r.height;const x=f.getContext("2d");return x.drawImage(a,0,0),x.drawImage(r,0,0),x.drawImage(s,0,0),f}function Vt(){Ht().toBlob(f=>{const x=document.createElement("a");x.href=URL.createObjectURL(f),x.download=`trail_${Date.now()}.png`,x.click(),URL.revokeObjectURL(x.href)})}const xn=[],un=(()=>{const[f,x,U]=t.light,R=Math.hypot(f,x,U)||1;return[f/R,x/R,U/R]})();let xr=performance.now();function Er(f){requestAnimationFrame(Er);const x=Math.min((f-xr)/1e3,1/20);xr=f;const U=(f-wt)/1e3;ht||Et(),ae&&(qn(ae,t),xn.length=0,G(ae,xn),c.clear("live"),c.stamp("live",new Float32Array(xn),xn.length/io),Eo(ae,f));const R=c.textures(),L=c.texel(),D={bakedTex:R.baked,liveTex:R.live,fieldTexel:L,th:t.goo.th,compCap:t.goo.compCap,time:U,dt:x};if(t.grow.on&&h.step({...D,nowMin:rt(),decay:t.grow.decay,outward:t.grow.outward,curlAmp:t.grow.curlAmp,curlScale:t.grow.curlScale,curlSpeed:t.grow.curlSpeed,source:t.grow.source,bandLo:t.grow.bandLo,bandHi:t.grow.bandHi,ageDelay:t.grow.ageDelay}),c.composite({th:t.goo.th,compCap:t.goo.compCap,edge:t.goo.edge,paper:Ki(t.paper),ink:Ki(t.ink),shade:t.shade,light:un,normalZ:t.normalZ,amb:t.amb,diff:t.diff,spec:t.spec,specPow:t.specPow,fres:t.fres,bands:t.bands,growthTex:h.texture(),growInk:Ki(t.grow.ink),growGain:t.grow.on?t.grow.gain:0,growOpacity:t.grow.opacity,pixel:t.goo.pixel??0,pixelVar:t.goo.pixelVar,origin:[t.halo.ox??0,t.halo.oy??0],grain:t.goo.grain},r.width,r.height),t.part.on&&(p.step({...D,spawnTol:t.part.spawnTol,spawnRate:t.part.spawnRate,lifespan:t.part.lifespan,lifeVar:t.part.lifeVar,curlAmp:t.part.curlAmp,curlScale:t.part.curlScale,curlSpeed:t.part.curlSpeed,flow:t.part.flow,repel:t.part.repel}),p.draw({size:t.part.size,ink:Ki(t.part.ink),opacity:t.part.opacity},r.width,r.height,P)),tt++,he(U),t.orb.on||t.halo.on||t.base?.on||Mr){if(S.clearRect(0,0,m,T),t.base?.on){for(const F of fe)Ne(S,F);ae&&Ne(S,ae)}if(t.halo.on){let F=b;const q=E();if(ae?.halo?.length||q){if(k.clearRect(0,0,m,T),k.drawImage(b,0,0,m,T),ae&&ui(k,ae.halo,ae),q){for(const re of fe)Le(k,re,U);ae&&Le(k,ae,U)}F=w}S.globalAlpha=t.halo.opacity;const ie=t.halo.edge;if(ie?.on&&ie.width>0){I.clearRect(0,0,m,T),I.drawImage(F,0,0,m,T),I.globalCompositeOperation="source-in",I.fillStyle=ie.color,I.fillRect(0,0,m,T),I.globalCompositeOperation="source-over";const re=ie.width;for(const[le,ue]of[[re,0],[-re,0],[0,re],[0,-re],[re,re],[re,-re],[-re,re],[-re,-re]])S.drawImage(N,le,ue,m,T)}S.drawImage(F,0,0,m,T),S.globalAlpha=1}for(const F of fe)ze(S,F,U);ae&&ze(S,ae,U),Mr=t.orb.on||t.halo.on||!!t.base?.on}if(O.clearRect(0,0,m,T),Sn()||Ie(O,ae?[...fe,ae]:fe),O.drawImage(v,0,0,m,T),ae&&ke(O,ae,Sn()),j(x),t.bead.on){for(const F of fe)Ye(O,F,U);ae&&Ye(O,ae,U)}if(t.bead.walker?.on){const F=new Map,q=ie=>{const re=F.get(ie.seed)??0;return F.set(ie.seed,re+1),ie.seed+"#"+re};for(const ie of fe)Me(O,ie,U,q(ie));ae&&(!Se||Se.i>=Se.pts.length-1)&&Me(O,ae,U,q(ae))}if(t.bead.main?.on){for(const F of fe)pt(O,F,U);ae&&pt(O,ae,U)}}let Mr=!0;Lt(window,"resize",H),H();let Tr=requestAnimationFrame(Er);function il(){cancelAnimationFrame(Tr),Tr=0;for(const[f,x,U,R]of ln)f.removeEventListener(x,U,R);ln.length=0,me(),fe.length=0,s.remove(),a.remove(),o&&r.remove(),e.bodyBg!==!1&&(document.body.style.background=l),e.global&&window.TRAIL===To&&delete window.TRAIL}const To={CFG:t,strokes:fe,dispose:il,canvases:{gl:r,overlay:s,ink2d:v,underlay:a},captureCanvas:()=>Ht(),replay:Re,rebuild:H,clear:()=>(me(),fe.length=0,Re(),p.reset()),resetStamps:()=>(lt.clear(),Ge.clear(),dt.clear()),save:Vt,probe:(f,x)=>c.probe(f,x),pstats:()=>p.stats(),hashSeed:kt,addStroke:Qt,queueStroke:He,extendGrowing:ot,replaceTail:st,finishGrowing:Oe,releaseHold:It,flushQueue:ut,pending:()=>({queued:we.length,growing:Se?Se.i:null,points:Se?Se.pts.length:0,hold:Se?!!Se.hold:!1,walked:Se?Se.walked:0,total:Se?Se.cum[Se.cum.length-1]:0}),step:(f=1)=>{for(let x=0;x<f;x++)Et()}};return e.global&&(window.TRAIL=To),To}const xg="turtle",ps=2,_s=110,Eg=100,Mg=1.8,Tg=.12,Ag=1.25,bg=1e3/30,Wo={at:.93,off:22,f1:[250,900],radius:[7,22],hue:[44,60],sat:[78,100],light:[68,56],rays:[5,15],walkerSize:[3,7],spikeN:[12,20],spikeLen:[18,38],width:[2,7]},Rg={ㅏ:0,ㅑ:0,ㅐ:0,ㅒ:0,ㅓ:180,ㅕ:180,ㅔ:180,ㅖ:180,ㅗ:270,ㅛ:270,ㅘ:270,ㅙ:270,ㅚ:270,ㅜ:90,ㅠ:90,ㅝ:90,ㅞ:90,ㅟ:90},yg=[0,90,180,270],wg={hue:[-24,24],sat:[-6,6],light:[4,-5]},Cg=typeof location<"u"&&new URLSearchParams(location.search).get("dandelion")==="invert",Lg="#4c9f4c";function ms(){if(!Cg)return rr;const e=rr,t=e.halo.gradient;return{...e,ink:Lg,halo:{...e.halo,fill:"rgb(255, 255, 255)",gradient:{...t,on:!1},edge:{on:!0,color:t.stops.at(-1)[1],width:.3}},base:{...e.base,gradient:{...t,on:!0,whole:!1}}}}const Pg="#cfcfcc",rr={ink:"#ffffff",shade:0,spacing:4,spineSmooth:-8,wanderAmp:[1,100],wanderLen:[120,240],weaveAmp:[6,14],weaveLen:[80,500],eventGap:[55,60],swirlSpan:[18,26],swirlRadius:[6,24],compBaseSmooth:28,compStep:2.5,compSmooth:2,headLag:5,decorGap:[5,70],decorSpread:12,decorRadius:[2,5],decorLineWidth:.75,decorStyle:null,decorFill:"rgb(255, 253, 222)",arrowSize:0,companionStyle:"rgb(255, 255, 255)",spineCasing:{on:!0,width:8,borderWidth:.3,fill:"rgb(255, 255, 255)",border:"rgb(0, 0, 0)"},growPx:14,goo:{reach:[3,10],reachLen:140,th:1.8,edge:.004,spine:!0,companion:!0,fieldScale:1.5,compCap:0,pixel:[1,3],pixelVar:{block:12,scale:.02},grain:{amount:8.9,freq:1.2,warp:.6,scale:.035,width:.55}},grow:{on:!1},part:{on:!1},outline:{anim:{on:!0,speed:850},live:{on:!0,interval:60},glow:{on:!0,color:"rgb(196, 140, 140)",width:14,edge:.9,steps:8},stipple:{on:!0,color:"rgb(76, 159, 76)",width:22,gap:10,edge:1,gamma:2.6,cell:2.6,size:[.3,1.2],stretch:[1,1.9],px:.5}},base:{on:!0,fill:"rgb(255, 255, 255)",pad:0,shape:"halo",offset:[7,7]},halo:{on:!0,cell:9,reach:null,th:null,fill:"rgb(211, 221, 209)",opacity:1,interval:60,gradient:{on:!0,whole:!1,perSyl:!0,angle:180,stops:[[0,"rgb(121, 211, 121)"],[1,"rgb(76, 159, 76)"]]}},spineFx:{target:"ink",roughen:{on:!0,size:6,gap:6,mode:"smooth"},puckerBloat:{on:!0,amount:12,gap:2}},bead:{on:!1,gap:[140,260],radius:[1.5,3.5],speed:30,fill:"rgb(0, 0, 0)",stroke:null,star:{arms:4,scale:1.8,width:2.5,turn:0},shape:"glyph",glyph:{kinds:["sparkle","teardrop","balloon"],scale:2.4,turn:0},cluster:{on:!0,size:[2,5],gap:[6,14]},walker:{on:!1,speed:35,size:9,morph:2.4,every:2,prob:.5,count:[2,5],gap:20,max:12},main:{on:!0,radius:32,speed:30,fill:"hsl(59, 100%, 81%)",stroke:null,glow:{on:!0,core:.15,falloff:6.4},fps:2,waitLive:!0,stipple:{on:!0,frames:4,fps:6,size:[.3,1],cell:1.2}}},orb:{on:!0,spike:{on:!0,spread:1.55,depth:.4,jitter:.7},gap:[90,200],prob:.7,radius:[10,22],spread:26,fill:"#fff07e",bulge:3,style:"fan",fan:{len:2,near:40,far:320,min:.06,cap:"butt",reach:8,heart:{on:!0,tint:"rgb(228, 102, 80)",amount:.5,extent:.3}},flow:{cell:8.6,dash:8.2,scale:.05,turns:1,follow:.85,falloff:220,drift:.6,style:"rgba(60, 45, 0, 0.7)",width:.75}}};class Ig{constructor(t={}){this._opts=t,this.soundByBead=!0,this._trail=null,this._canvas=null,this._ownCanvas=!1,this._JAMO=null,this._groups=[],this._holdingIdx=-1,this._sampleStep=Math.max(rr.spacing+1,5),this._generator=xg,this.sylSize=_s,this._step=Eg,this.knobFields={spacing:"_step"},this.wrapMargin=_s*.6,this.lineHeightRatio=Mg,this._sylDrop=[],this._scrollAxis="y",this._scrollBase=0,this._scrollBaseRef=0,this._slide=0,this._slideRaf=0,this._scrollJump=!0,this._drawnScale=null,this._preview=null,this._settleTimer=0,this._settleArgs=null}async init(t){t?this._canvas=t:(this._canvas=document.createElement("canvas"),this._ownCanvas=!0,document.body.appendChild(this._canvas)),this._trail=Sg({canvas:this._canvas,mouse:!1,keys:!1,global:!1,cfg:this._opts.transparentOutput?ms():{...ms(),paper:Pg},bodyBg:!this._opts.transparentOutput,paperBg:!this._opts.transparentOutput,dprCap:this._opts.dprCap,widthScale:this._opts.transparentOutput?Ag:1,onMainStep:(o,r)=>this._readStep(o,r)});const{gl:n,overlay:i}=this._trail?.canvases??{};n?.parentNode&&i&&i.parentNode!==n.parentNode&&n.parentNode.insertBefore(i,n.nextSibling)}_sizeMult(){return this.sylSize/(this._ctlBase?.sylSize??this.sylSize)}_spacingMult(){return this._step/(this._ctlBase?._step??this._step)}get wrapStep(){return this._step*this._sizeMult()}set wrapStep(t){this._step=t/this._sizeMult()}setScrollAxis(t){t!==this._scrollAxis&&(this._scrollAxis=t,this._resetScroll())}scrollTo(t){t=Math.max(0,t);const n=this._sizeMult(),i=(t/n-this._scrollBaseRef)*n;if(this._scrollBaseRef=t/n,this._scrollJump||i<0?this._slide=0:this._slide+=i,this._scrollJump=!1,this._scrollBase=t,this._applySlide(),this._slide&&!this._slideRaf){let o=performance.now();const r=a=>{this._slide*=Math.pow(1-Tg,Math.min(a-o,bg)*24/1e3),o=a,Math.abs(this._slide)<.3&&(this._slide=0),this._applySlide(),this._slideRaf=this._slide?requestAnimationFrame(r):0};this._slideRaf=requestAnimationFrame(r)}}get scrollBase(){return this._scrollBase}sylDrop(t){const n=this._sylDrop[t];return Number.isFinite(n)?n*this._sizeMult():null}setRect(t){this._rect=t}_sizeOrigin(){const t=this._rect;return t?[t.x,t.y+t.h]:[0,window.innerHeight]}get shownScrollBase(){return this._scrollBase-this._slide}_applySlide(){const t=this._slide?`translate${this._scrollAxis==="x"?"X":"Y"}(${this._slide.toFixed(1)}px)`:"",n=this._sizeMult(),i=this._preview;for(const o of Object.values(this._trail?.canvases??{})){if(!o.parentNode)continue;if(n===1&&!i){o.style.transform=t,o.style.transformOrigin="";continue}o.style.transform="";const r=o.getBoundingClientRect(),a=(u,_,c,h)=>`translate(${u.toFixed(1)}px, ${_.toFixed(1)}px) scale(${c.toFixed(4)}, ${h.toFixed(4)}) translate(${(-u).toFixed(1)}px, ${(-_).toFixed(1)}px)`,[s,l]=this._sizeOrigin();o.style.transformOrigin="0 0",o.style.transform=[t,n!==1?a(s-r.left,l-r.top,n,n):"",i?a(i.ox,i.oy,i.sx,i.sy):""].filter(Boolean).join(" ")}}_endPreview(){clearTimeout(this._settleTimer),this._settleTimer=0,this._settleArgs=null,this._preview&&(this._preview=null,this._applySlide())}_resetScroll(){cancelAnimationFrame(this._slideRaf),this._slideRaf=0,this._scrollBase=this._slide=this._scrollBaseRef=0,this._scrollJump=!0,this._applySlide()}update(t,n,i){if(i&&(this._JAMO=i),!this._JAMO||!this._trail)return;if(!t?.length){this.clearAccum();return}const o=window.innerWidth,r=window.innerHeight,a=this._trail.CFG.halo;a&&(a.ox=this._scrollAxis==="x"?-this._scrollBaseRef:0,a.oy=this._scrollAxis==="y"?-this._scrollBaseRef:0);const s=this._sizeMult(),[l,u]=this._sizeOrigin();s!==this._shownSize&&(this._shownSize=s,this._applySlide());const _=[];for(let m=0;m<t.length;m++){const T=t[m],P=n?.[m]??[.5,.5],H=[(l+(P[0]*o-l)/s)/o,(u+(P[1]*r-u)/s)/r],X=_[_.length-1];X&&X.wordId===T.wordId&&Math.abs(X.anchor[1]-H[1])<1e-4?(X.syls.push(T),X.keys.push(`${T.cho}${T.jung}${T.jong??""}`)):_.push({wordId:T.wordId,i0:m,anchor:[H[0],H[1]],syls:[T],keys:[`${T.cho}${T.jung}${T.jong??""}`]})}const c=`${(this._step/this._spacingMult()).toFixed(4)}x${this._spacingMult().toFixed(4)}`,h=m=>`${m.wordId}@${m.anchor[0].toFixed(5)},${m.anchor[1].toFixed(5)}@${c}`,p=(m,T=m.syls,P=null)=>Yc(this._JAMO,T,m.anchor[0]*o,m.anchor[1]*r,this._step/this._spacingMult(),this._sampleStep,P),v=m=>this._trail.hashSeed("syl",m.cho,m.jung,m.jong??""),M=(m,T=m.syls)=>{const P={},H=p(m,T,P);let X=0;for(let G=1;G<H.length;G++)X+=Math.hypot(H[G].x-H[G-1].x,H[G].y-H[G-1].y);if(m.i0!=null){let G=0,Q=0;const Z=m.anchor[1]*r;for(let ce=0;ce<P.starts.length;ce++)this._sylDrop[m.i0+ce]=-1/0;for(let ce=0;ce<H.length;ce++){for(ce&&(G+=Math.hypot(H[ce].x-H[ce-1].x,H[ce].y-H[ce-1].y));Q+1<P.starts.length&&G>=P.starts[Q+1].px0;)Q++;const be=H[ce].y-Z;be>this._sylDrop[m.i0+Q]&&(this._sylDrop[m.i0+Q]=be)}}const Y=P.starts.map((G,Q)=>{const Z=(P.starts[Q+1]?.px0??X)-G.px0;return{px0:G.px0,seed:v(G.syl),syl:G.syl,orbs:this._sylOrbs(G.syl,Z),haloAngle:this._sylHaloAngle(G.syl),haloTone:this._sylHaloTone(G.syl),walkerSize:this._sylWalkerSize(G.syl)}});return{pts:H,plan:Y}},g=m=>this._trail.hashSeed("word",...m.keys),d=m=>this._spacingMult()===1?null:{x0:m.anchor[0]*o,sx:this._spacingMult()},b=this._step/this._spacingMult(),y=this._spacingMult(),w=this._groups;w.length===_.length&&w.every((m,T)=>m.keys.join("")===_[T].keys.join("")),this._drawnScale,this._endPreview(),this._drawnScale={key:c,advance:b,stretch:y},this._sylDrop.length=t.length;const k=this._groups;let N=0;for(;N<k.length&&N<_.length&&k[N].sig===h(_[N])+"|"+_[N].keys.join("");)N++;if(N===k.length-1&&N===_.length-1&&this._holdingIdx===N){const m=k[N],T=_[N],P=Math.max(0,T.keys.length-ps),H=T.keys.slice(0,P);if(m.anchorKey===h(T)&&H.length<=m.keys.length&&m.keys.slice(0,H.length).join("\0")===H.join("\0")){const Y=P>0?p(T,T.syls.slice(0,P)):[],{pts:G,plan:Q}=M(T);this._trail.replaceTail(Y.length,G.slice(Y.length),Q),m.keys=T.keys.slice(),m.stableKeys=H,m.sig=h(T)+"|"+T.keys.join(""),m.pointCount=G.length;return}}if(N===k.length&&N===_.length)return;const I=N<k.length;let O=null;if(I&&k.length){const m=this._trail.pending(),T=m.queued?0:m.growing!=null?m.total?m.walked/m.total:0:1,P=k[k.length-1],H=k.filter(X=>X.wordId===P.wordId).flatMap(X=>X.keys);O={wordId:P.wordId,keys:H,drawn:H.length-P.keys.length*(1-T)}}I&&(this._trail.clear(),this._groups=[]);const S=I?0:N;I||this._trail.releaseHold(),this._holdingIdx=-1;for(let m=S;m<_.length;m++){const T=_[m],{pts:P,plan:H}=M(T);if(P.length<2)continue;const X=m===_.length-1;if(I&&!X){const Y=this._trail.CFG.outline.anim,G=Y.on;Y.on=!1,this._trail.addStroke(P,g(T),{plan:H,stretch:d(T)}),Y.on=G}else{let Y=0;if(I&&X&&O?.wordId===T.wordId&&O.drawn>0){const Q=_.filter(Ne=>Ne.wordId===T.wordId).flatMap(Ne=>Ne.keys),Z=Q.length-T.keys.length;let ce=0;for(;ce<Q.length&&ce<O.keys.length&&Q[ce]===O.keys[ce];)ce++;const be=Math.min(T.keys.length,Math.min(O.drawn,ce)-Z);if(be>0){const Ne=Math.ceil(be),Xe=Ne>=T.keys.length?P:p(T,T.syls.slice(0,Ne));let ft=0;for(let ee=1;ee<Xe.length;ee++)ft+=Math.hypot(Xe[ee].x-Xe[ee-1].x,Xe[ee].y-Xe[ee-1].y);Y=ft*(be/Ne)}}this._trail.queueStroke(P,g(T),{hold:X,plan:H,at:Y,stretch:d(T)})}X&&(this._holdingIdx=m),this._groups.push({wordId:T.wordId,sig:h(T)+"|"+T.keys.join(""),anchorKey:h(T),keys:T.keys.slice(),stableKeys:T.keys.slice(0,Math.max(0,T.keys.length-ps)),pointCount:P.length})}}finishGrowing(){this._trail?.finishGrowing()}async flushQueue(){this._trail&&(await this._trail.flushQueue(),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))))}captureFrame(){return this._trail?this._trail.captureCanvas().toDataURL("image/png"):null}clearAccum(){this._endPreview(),this._drawnScale=null,this._trail?.clear(),this._trail?.resetStamps(),this._groups=[],this._sylDrop=[],this._holdingIdx=-1,this._resetScroll()}dispose(){this._endPreview(),this._resetScroll();for(const t of Object.values(this._trail?.canvases??{}))t.style.transform="",t.style.transformOrigin="";this._trail?.dispose(),this._trail=null,this._ownCanvas&&this._canvas?.parentNode&&this._canvas.parentNode.removeChild(this._canvas),this._canvas=null}setGenerator(t){this._generator=t==="anchor"?"anchor":"turtle",this._trail?.clear(),this._groups=[],this._holdingIdx=-1}_readStep(t,n){if(!this.onBeadStep)return;const i=t.plan??[],o=p=>{let v=0;for(;v+1<i.length&&i[v+1].px0<=p;)v++;return i[v]?.syl??null},r=o(n.pos);if(!r)return;const a=this._trail.CFG.orb.fan;let s=null,l=1/0;const u=[],_=Math.min(n.pos,n.prevPos),c=Math.max(n.pos,n.prevPos);for(const p of t.orbs??[]){const v=Math.hypot(p.x-n.x,p.y-n.y);v<l&&(l=v,s=p),p.px>_&&p.px<=c&&u.push({rays:p.rays,spikes:p.spikes})}const h=s?Math.min(1,Math.max(0,(a.far-l)/(a.far-a.near))):0;this.onBeadStep({syl:r,prevSyl:o(n.prevPos),turn:Math.atan2(Math.sin(n.ang-n.prevAng),Math.cos(n.ang-n.prevAng)),fan:s?{open:h,rays:s.rays,dist:l}:null,crossed:u,turned:n.turned,dir:n.dir,live:!!n.live,x:n.x/n.width,rank:n.rank,walking:n.walking})}_sylOrbs(t,n){const i=this._JAMO,o=lr(i,t.jong);if(!o)return[];const[r,a,s]=i[t.cho]?.cho?.pos??[.5,.5,.33],l=i[t.jung]?.pos?.[0]??500,u=Wo,_=Math.min(1,Math.max(0,(l-u.f1[0])/(u.f1[1]-u.f1[0]))),c=u.hue[0]+(u.hue[1]-u.hue[0])*r,h=u.sat[0]+(u.sat[1]-u.sat[0])*a,p=u.light[0]+(u.light[1]-u.light[0])*s,v=u.radius[0]+(u.radius[1]-u.radius[0])*_;return[{at:n*u.at,r:v,fill:`hsl(${c.toFixed(1)}, ${h.toFixed(1)}%, ${p.toFixed(1)}%)`,off:v+u.off,auto:!0,rays:Math.round(u.rays[0]+(u.rays[1]-u.rays[0])*a),width:u.width[0]+(u.width[1]-u.width[0])*s,spikes:this._jongSpikes(o)}]}_jongSpikes(t){const[n,,i]=t.pos;if(!(i>0))return null;const o=Wo;return{n:o.spikeN[0]+(o.spikeN[1]-o.spikeN[0])*n,len:o.spikeLen[0]+(o.spikeLen[1]-o.spikeLen[0])*i}}_sylWalkerSize(t){const n=this._JAMO[t.cho]?.cho?.pos?.[2]??.33,[i,o]=Wo.walkerSize;return i+(o-i)*n}_sylHaloTone(t){const[n,i,o]=this._JAMO[t.cho]?.cho?.pos??[.5,.5,.33],r=wg,a=([s,l],u)=>+(s+(l-s)*u).toFixed(1);return{h:a(r.hue,n),s:a(r.sat,i),l:a(r.light,o)}}_sylHaloAngle(t){const n=Rg[t.jung];if(n!=null)return n;const i=this._JAMO[t.cho]?.cho?.pos?.[0]??0;return yg[Math.round(i*4)%4]}cfg(){return this._trail?.CFG}engine(){return this._trail}}const Ug=!0,Dg=`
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
`;function qi(e,t,n,i,o,r){const a=new Ve(Math.sin(o)*Math.cos(i),Math.sin(o)*Math.sin(i),Math.cos(o)),s=Math.abs(a.z)<.99?new Ve(0,0,1):new Ve(1,0,0),l=new Ve().crossVectors(a,s).normalize(),u=new Ve().crossVectors(a,l).multiplyScalar(1.2),_=t*(1/3200)*n;return l.multiplyScalar(e*Math.cos(_)).addScaledVector(u,e*(1-r)*Math.sin(_))}function Ng(e,t,n,i,o,r,a,s,l){const c=a*6.28318*5,h=r*(1/1.75),p=h*.5,v=h*.25,M=qi(h,n,c,t.x*6.28318,t.y*3.14159,.03),g=qi(p,i,c,t.y*6.28318+s*3.14159,t.z*3.14159,.25),d=qi(v,o,c,t.z*6.28318+l*3.14159,s*3.14159,.65),b=qi(v*.4,n*1.7,c*1.3,t.x*3.14159,t.z*6.28318,.99);return e.clone().add(M).add(g).add(d).addScaledVector(b,-1.3)}const Fg=.08,ei=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}
`,tl=`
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

${Dg}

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
`,Og=`
#ifdef GL_ES
precision highp float;
#endif

${tl}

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
`,Bg=`
#ifdef GL_ES
precision highp float;
#endif

${tl}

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
`,Hg=`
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
`,Gg=1600,nl=`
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
`,kg=`
#ifdef GL_ES
precision highp float;
#endif
${nl}
void main() {
    gl_FragColor = compose(gl_FragCoord.xy / u_resolution);
}
`,Vg=e=>`
#ifdef GL_ES
precision highp float;
#endif
${nl}
// 버퍼를 화면보다 먼저 민 양(디바이스 px) — 그만큼 되돌려 보여 주며 따라간다(scrollTo 뒤처짐 보정, 2026-11-10)
uniform vec2 u_view;
void main() {
    vec2 uv  = (gl_FragCoord.xy + u_view) / u_resolution;
    vec4 acc = uv.x >= 0.0 && uv.x < 1.0 && uv.y >= 0.0 && uv.y < 1.0 ? compose(uv) : vec4(0.0);

    ${e?"gl_FragColor = vec4(acc.rgb, acc.a);":"gl_FragColor = vec4(mix(vec3(0.7), acc.rgb, acc.a), 1.0);// #bg color"}
}
`,zg=`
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
`,Wg=!(typeof location<"u"&&new URLSearchParams(location.search).get("bake")==="old"),Xg=10,Yg=.12;class Kg{constructor(t={}){this.emitsSyllableStart=!0,this._transparent=!!t.transparentOutput,this._maxAspect=t.maxAspect??null,this._fastBake=t.fastBake??Wg,this._pendingUpdate=null,this._syncPx=new Uint8Array(4),this._renderer=null,this._clock=null,this._raf=null,this._lastTime=0,this._FRAME_INTERVAL=1e3/24,this._camPos=new Ve(.3,.5,7),this._camTarget=new Ve(0,0,0),this._growTarget=null,this._accumTarget=null,this._prevTarget=null,this._growScene=null,this._accumScene=null,this._dispScene=null,this._growUniforms=null,this._accumUniforms=null,this._dispUniforms=null,this._quadCam=null,this._queue=[],this._growing=!1,this._instantBake=!1,this._growStart=0,this._isFirstGlyph=!0,this._prevSylCount=0,this._forceComplete=!1,this._forceFinish=!1,this._hubs=new Map,this._curScale=1,this._sylHubIds=[],this._bakedCenters=[],this._bakedScale=1,this._rebaking=!1,this.lineHeightRatio=2.3,this.sylSize=100,this.wrapStep=165,this.wrapMargin=0,this.glyphExtent=1.5,this.opticalGap=.05,this.opticalLineGap=0,this.opticalTop=.9,this.refHeight=859,this.layoutScale={x:1.28,y:1},this.displayScale=1.2,this._scrollTarget=0,this._scrollPos=0,this._scrollBase=0,this._shownScrollBase=0,this._scrollJump=!0,this._scrollAxis="x",this._rect=null,this._ghostStart=null,this._d3Displace=Ug}async init(t){const n=window.innerWidth,i=window.innerHeight,o=vo(2);this._renderer=new M_({antialias:!0,canvas:t??void 0,alpha:this._transparent,premultipliedAlpha:!this._transparent}),this._renderer.setSize(n,i),this._transparent&&this._renderer.setClearColor(0,0),this._renderer.setPixelRatio(o),this._ownCanvas=!t,t||(this._renderer.domElement.style.cssText="position:fixed;top:0;left:0;width:100vw;height:100vh;",document.body.appendChild(this._renderer.domElement)),this._clock=new Ic,this._quadCam=new Ds(-1,1,1,-1,0,1);const r={minFilter:An,magFilter:An,format:an,type:yn},a=n*o,s=i*o;this._growTarget=new on(a,s,r),this._accumTarget=new on(a,s,r),this._prevTarget=new on(a,s,r),this._pathTarget=new on(151,5,{minFilter:Bn,magFilter:Bn,format:an,type:bn,depthBuffer:!1});const{ro:l,camMat:u,fov:_}=this._calcCamera();this._growUniforms={u_resolution:{value:new yt(a,s)},u_time:{value:0},u_ro:{value:l},u_camMat:{value:u},u_fov:{value:_},u_start:{value:new Ve},u_center:{value:new Ve},u_cho:{value:new Ve},u_end:{value:new Ve},u_jung:{value:new Ve},u_hubCenters:{value:[new Ve,new Ve]},u_connCount:{value:0},u_amp:{value:0},u_yangseong:{value:0},u_diphthong:{value:0},u_growT:{value:0},u_d3Displace:{value:this._d3Displace?1:0},u_glyphScale:{value:1},u_pathTex:{value:this._pathTarget.texture},u_usePathTex:{value:1}},this._growScene=this._makeQuadScene(ei,Bg,this._growUniforms);const{u_pathTex:c,...h}=this._growUniforms;this._pathScene=this._makeQuadScene(ei,Og,h),this._accumUniforms={u_growTex:{value:this._growTarget.texture},u_bckbuffer:{value:this._prevTarget.texture},u_resolution:{value:new yt(a,s)},u_isFirst:{value:1}},this._accumScene=this._makeQuadScene(ei,Hg,this._accumUniforms),this._ghostTarget=new on(a,s,r),this._ghostTarget2=new on(a,s,r),this._dispUniforms={u_accumTex:{value:this._accumTarget.texture},u_ghostTex:{value:this._ghostTarget.texture},u_ghostT:{value:1},u_resolution:{value:new yt(a,s)},u_view:{value:new yt}},this._dispScene=this._makeQuadScene(ei,Vg(this._transparent),this._dispUniforms),this._ghostUniforms={u_accumTex:{value:null},u_ghostTex:{value:null},u_ghostT:{value:1},u_resolution:{value:new yt(a,s)}},this._ghostScene=this._makeQuadScene(ei,kg,this._ghostUniforms),this._shiftUniforms={u_src:{value:null},u_resolution:{value:new yt(a,s)},u_shift:{value:new yt}},this._shiftScene=this._makeQuadScene(ei,zg,this._shiftUniforms),window.addEventListener("resize",this._onResize),this._raf=requestAnimationFrame(this._animate)}forceRebake(t,n){if(!t||n===0)return;const{starts:i,centers:o,chos:r,ends:a,jungs:s,amps:l,yangseong:u,diphthong:_}=t;this._curScale=t.scale??1,this._queue=[],this._growing=!1,this._isFirstGlyph=!0;for(let c=0;c<n;c++)this._queue.push(this._makeItem(i[c],o[c],r[c],a[c],s[c],l[c],u[c],_[c],!0));this._prevSylCount=n,this._dequeue()}update(t,n=0,i=null){if(!t)return;if(this._fastBake&&this._rebaking&&(this._growing||this._queue.length>0)){this._pendingUpdate=[t,n,i];return}const{starts:o,centers:r,chos:a,ends:s,jungs:l,amps:u,yangseong:_,diphthong:c,confirmed:h}=t,p=this._prevSylCount;if(this._curScale=t.scale??1,n>=p&&(this._bakedCenters.some((M,g)=>g<p&&M.distanceToSquared(r[g])>1e-8)||p>0&&Math.abs(this._curScale-this._bakedScale)>1e-6)&&this._rebake(t,p),this._bakedCenters=r.slice(0,n).map(M=>M.clone()),this._bakedScale=this._curScale,n<p){this._queue=[],this._growing=!1,this._isFirstGlyph=!0,this._hubs=new Map,this._sylHubIds=[];for(let M=0;M<n;M++)this._queue.push(this._makeItem(o[M],r[M],a[M],s[M],l[M],u[M],_[M],c[M],!0))}else{for(let M=p;M<n;M++){M>0&&this._maybeRegisterHub(M-1,t);let g=[];if(i&&i[M]){const w=a[M].z>=.65,k=i[M-1],N=i[M],I=M>0&&!!k?.jong&&N.cho==="ㅇ",O=!!N.jong,S=[w,I,O].filter(Boolean).length,m=S>=2?2:S>=1?1:0;if(m>0){const T=this._pickHubTargets(m,M);g=T.map(P=>P.center),this._sylHubIds[M]=T.map(P=>P.id)}}const d=h?h[M]:!1,b=this._makeItem(o[M],r[M],a[M],s[M],l[M],u[M],_[M],c[M],d,g,g.length);b.syl=i?.[M]??null,this._queue.push(b)}n>p&&p>0&&this._growing&&(this._growUniforms.u_end.value.copy(s[p-1]),this._forceComplete=!0)}this._prevSylCount=n,this._growing||this._dequeue()}_maybeRegisterHub(t,n){const i=n.chos[t];if(i.y>=.75)return;const o=n.amps[t],r=new Ve((i.x-.5)*2,(i.y-.5)*2,(i.z-.5)*2).multiplyScalar(o*.6*(n.scale??1)),a=n.centers[t].clone().add(r);this._hubs.set(t,{id:t,center:a,connections:0})}_rebake(t,n){const{starts:i,centers:o,chos:r,ends:a,jungs:s,amps:l,yangseong:u,diphthong:_}=t;for(const[c,h]of this._hubs){const p=r[c],v=new Ve((p.x-.5)*2,(p.y-.5)*2,(p.z-.5)*2).multiplyScalar(l[c]*.6*(t.scale??1));h.center=o[c].clone().add(v)}this._queue=[],this._growing=!1,this._forceComplete=!1,this._isFirstGlyph=!0,this._rebaking=n>0;for(let c=0;c<n;c++){const h=(this._sylHubIds[c]??[]).map(p=>this._hubs.get(p)?.center).filter(Boolean);this._queue.push(this._makeItem(i[c],o[c],r[c],a[c],s[c],l[c],u[c],_[c],!0,h,h.length))}}_pickHubTargets(t,n=0){const i=co("myc-hub",n),o=[],r=new Set;for(let a=0;a<t;a++){const s=[...this._hubs.entries()].filter(([v])=>!r.has(v));if(s.length===0)break;const l=s.map(([,v])=>v.connections+1),u=l.reduce((v,M)=>v+M,0);let _=i()*u,c=s[s.length-1];for(let v=0;v<s.length;v++)if(_-=l[v],_<=0){c=s[v];break}const[h,p]=c;p.connections++,r.add(h),o.push(p)}return o}dispose(){cancelAnimationFrame(this._raf),window.removeEventListener("resize",this._onResize),this._growTarget?.dispose(),this._accumTarget?.dispose(),this._prevTarget?.dispose(),this._pathTarget?.dispose(),this._ghostTarget?.dispose(),this._ghostTarget2?.dispose(),this._renderer?.dispose();const t=this._renderer?.domElement;this._ownCanvas&&t?.parentNode&&t.parentNode.removeChild(t)}screenToWorld(t,n){const i=window.innerWidth,o=window.innerHeight,{ro:r,camMat:a,fov:s}=this._calcCamera(),l=new Ve((t*2-1)*(i/o),1-n*2,-s).applyMatrix3(a).normalize();return r.clone().addScaledVector(l,-r.z/l.z)}pathBox(t){const n=window.innerWidth,i=window.innerHeight,o=this._toScreen(t.center);let r=0,a=0,s=0,l=0;for(let _=0;_<=151;_++){const c=_<=150?Ng(t.center,t.cho,t.jung.x,t.jung.y,t.jung.z,t.amp,_/150,t.yang,t.diph):t.center.clone().add(t.end),h=this._toScreen(c),p=(h.u-o.u)*n,v=(h.v-o.v)*i;r=Math.max(r,-p),a=Math.max(a,p),s=Math.max(s,-v),l=Math.max(l,v)}const u=(this._toScreen(t.center.clone().add(new Ve(Fg,0,0))).u-o.u)*n;return{l:r+u,r:a+u,t:s+u,b:l+u}}_toScreen(t){const n=window.innerWidth,i=window.innerHeight,{ro:o,camMat:r,fov:a}=this._calcCamera(),s=t.clone().sub(o).applyMatrix3(r.clone().transpose()),l=-s.z/a;return{u:(s.x/l/(n/i)+1)/2,v:(1-s.y/l)/2,t:l}}_shiftAtDepth(t,n,i=0){const{camMat:o}=this._calcCamera(),{t:r}=this._toScreen(t),a=window.innerWidth,s=window.innerHeight;return t.clone().add(new Ve(-2*n*(a/s)*r,2*i*r,0).applyMatrix3(o))}setScrollAxis(t){t!==this._scrollAxis&&(this._scrollAxis=t,this._scrollTarget=this._scrollPos=this._scrollBase=0,this._scrollJump=!0)}scrollTo(t){const n=Math.max(0,t)*this._renderer.getPixelRatio();if(this._scrollTarget=n,this._scrollJump||n<this._scrollPos){this._scrollJump=!1,this._scrollPos=n,this._scrollBase=Math.round(n);return}const i=window.innerWidth,o=window.innerHeight,r=this._scrollAxis==="y"?this._rect?o-(this._rect.y+this._rect.h):o*.1:this._rect?i-(this._rect.x+this._rect.w):i*.1,a=Math.max(1,r*.8*this._renderer.getPixelRatio()),s=Math.round(n-a)-this._scrollBase;s>0&&this._shiftAccum(s)}disperse(){const t=this._renderer,n=this._ghostUniforms;n.u_accumTex.value=this._accumTarget.texture,n.u_ghostTex.value=this._ghostTarget.texture,n.u_ghostT.value=this._dispUniforms.u_ghostT.value,t.setRenderTarget(this._ghostTarget2),t.render(this._ghostScene,this._quadCam),t.setRenderTarget(null),[this._ghostTarget,this._ghostTarget2]=[this._ghostTarget2,this._ghostTarget],this._dispUniforms.u_ghostTex.value=this._ghostTarget.texture,this._dispUniforms.u_ghostT.value=0,this._ghostStart=performance.now()}get scrollBase(){return this._scrollBase/(this._renderer?.getPixelRatio()??1)}get shownScrollBase(){return this._shownScrollBase/(this._renderer?.getPixelRatio()??1)}get rebaking(){return this._rebaking}setRect(t){this._rect=t}setD3Displace(t){this._d3Displace=!!t,this._growUniforms&&(this._growUniforms.u_d3Displace.value=this._d3Displace?1:0)}isIdle(){return!this._growing&&this._queue.length===0&&!this._pendingUpdate}finishGrowing(){(this._growing||this._queue.length>0)&&(this._forceFinish=!0)}flushQueue(){const t=n=>requestAnimationFrame(()=>requestAnimationFrame(n));return this.finishGrowing(),!this._growing&&this._queue.length===0?new Promise(t):new Promise(n=>{const i=()=>{!this._growing&&this._queue.length===0?t(n):requestAnimationFrame(i)};requestAnimationFrame(i)})}captureFrame(){const t=this._accumTarget.width,n=this._accumTarget.height,i=new Uint8Array(t*n*4);this._renderer.readRenderTargetPixels(this._accumTarget,0,0,t,n,i);const o=document.createElement("canvas");o.width=t,o.height=n;const r=o.getContext("2d"),a=r.createImageData(t,n);for(let s=0;s<n;s++){const l=(n-1-s)*t*4,u=s*t*4;a.data.set(i.subarray(l,l+t*4),u)}return r.putImageData(a,0,0),o.toDataURL("image/png")}clearAccum(){this._pendingUpdate=null,this._queue=[],this._growing=!1,this._forceFinish=!1,this._isFirstGlyph=!0,this._prevSylCount=0,this._hubs=new Map,this._sylHubIds=[],this._bakedCenters=[],this._scrollTarget=this._scrollPos=this._scrollBase=0,this._scrollJump=!0;const t=this._renderer.getClearColor(new Tt),n=this._renderer.getClearAlpha();this._renderer.setClearColor(0,0),this._renderer.setRenderTarget(this._accumTarget),this._renderer.clear(),this._renderer.setRenderTarget(this._prevTarget),this._renderer.clear(),this._renderer.setRenderTarget(null),this._renderer.setClearColor(t,n)}_makeItem(t,n,i,o,r,a,s,l,u,_=[],c=0,h=this._curScale){return{scale:h,start:t.clone(),center:n.clone(),cho:i.clone(),end:o.clone(),jung:r.clone(),amp:a,yang:s,diph:l,instant:u,hubCenters:_.map(p=>p.clone()),connCount:c}}_bakePath(){const t=this._renderer.getRenderTarget();this._renderer.setRenderTarget(this._pathTarget),this._renderer.render(this._pathScene,this._quadCam),this._renderer.setRenderTarget(t)}_dequeue(){if(this._queue.length===0)return;const t=this._queue.shift(),n=this._growUniforms;n.u_start.value.copy(t.start),n.u_center.value.copy(t.center),n.u_cho.value.copy(t.cho),n.u_end.value.copy(t.end),n.u_jung.value.copy(t.jung),n.u_amp.value=t.amp,n.u_yangseong.value=t.yang,n.u_diphthong.value=t.diph,n.u_hubCenters.value[0].copy(t.hubCenters[0]??new Ve),n.u_hubCenters.value[1].copy(t.hubCenters[1]??new Ve),n.u_connCount.value=t.connCount??0,n.u_glyphScale.value=t.scale??1,this._bakePath(),n.u_growT.value=0,this._growStart=this._clock.getElapsedTime(),this._growing=!0,this._instantBake=t.instant,!t.instant&&t.syl&&this.onSyllableStart?.(t.syl)}_stepScroll(){if(this._scrollPos===this._scrollTarget)return;this._scrollPos+=(this._scrollTarget-this._scrollPos)*Yg,Math.abs(this._scrollTarget-this._scrollPos)<.5&&(this._scrollPos=this._scrollTarget);const t=Math.round(this._scrollPos)-this._scrollBase;t>0&&this._shiftAccum(t)}_shiftAccum(t){const n=this._renderer,i=this._accumTarget,o=Math.floor(i.width),r=Math.floor(i.height);this._shiftUniforms.u_src.value=i.texture,this._shiftUniforms.u_resolution.value.set(o,r);const a=this._scrollAxis==="y";this._shiftUniforms.u_shift.value.set(a?0:t,a?-t:0),n.setRenderTarget(this._prevTarget),n.render(this._shiftScene,this._quadCam),n.setRenderTarget(null),this._accumTarget=this._prevTarget,this._prevTarget=i,this._dispUniforms.u_accumTex.value=this._accumTarget.texture,this._accumUniforms.u_bckbuffer.value=this._prevTarget.texture,this._scrollBase+=t;const s=a?0:t/(window.innerWidth*n.getPixelRatio()),l=a?t/(window.innerHeight*n.getPixelRatio()):0,u=c=>{const h=this._toScreen(c);return this.screenToWorld(h.u-s,h.v-l)},_=(c,h,p)=>{const v=u(h).sub(h);c.add(v),h.add(v);for(const M of p)M.copy(this._shiftAtDepth(M,s,l))};this._bakedCenters=this._bakedCenters.map(u);for(const c of this._hubs.values())c.center=this._shiftAtDepth(c.center,s,l);for(const c of this._queue)_(c.start,c.center,c.hubCenters);if(this._pendingUpdate){const[c,h]=this._pendingUpdate;for(let p=0;p<h;p++)_(c.starts[p],c.centers[p],[])}if(this._growing){const c=this._growUniforms;_(c.u_start.value,c.u_center.value,c.u_hubCenters.value.slice(0,c.u_connCount.value)),this._bakePath()}}_swapAndAccum(t){const n=this._prevTarget;this._prevTarget=this._accumTarget,this._accumTarget=n,this._accumUniforms.u_bckbuffer.value=this._prevTarget.texture,this._accumUniforms.u_isFirst.value=t?1:0,this._dispUniforms.u_accumTex.value=this._accumTarget.texture,this._renderer.setRenderTarget(this._accumTarget),this._renderer.render(this._accumScene,this._quadCam)}async warmUp(){const t=this._renderer;if(!t||!this._growScene||!this._accumScene)return!1;const n=t.getRenderTarget();t.setRenderTarget(this._growTarget);const i=t.compileAsync(this._growScene,this._quadCam);t.setRenderTarget(this._accumTarget);const o=t.compileAsync(this._accumScene,this._quadCam);return t.setRenderTarget(n),await Promise.all([i,o]),!0}_flushInstant(){if(!(this._growing&&this._instantBake))return;const t=performance.now();for(;this._growing&&this._instantBake&&(this._growUniforms.u_growT.value=1,this._renderer.setRenderTarget(this._growTarget),this._renderer.render(this._growScene,this._quadCam),this._swapAndAccum(this._isFirstGlyph),this._isFirstGlyph=!1,this._growing=!1,this._dequeue(),!!(this._growing&&this._instantBake));)if(this._renderer.readRenderTargetPixels(this._accumTarget,0,0,1,1,this._syncPx),performance.now()-t>Xg)return;!this._growing&&this._queue.length===0&&this._renderDisplay()}_animate=t=>{if(this._raf=requestAnimationFrame(this._animate),this._fastBake&&this._flushInstant(),t-this._lastTime<this._FRAME_INTERVAL-4)return;if(this._lastTime=t,this._growUniforms.u_time.value=this._clock.getElapsedTime(),this._stepScroll(),this._ghostStart!==null){const i=(performance.now()-this._ghostStart)/Gg;this._dispUniforms.u_ghostT.value=Math.min(1,i),i>=1&&(this._ghostStart=null)}if(this._fastBake&&this._growing&&this._instantBake)return;if(!this._growing){if(this._queue.length)return;this._renderDisplay();return}let n;if(this._instantBake){n=1,this._growUniforms.u_growT.value=1,this._renderer.setRenderTarget(this._growTarget),this._renderer.render(this._growScene,this._quadCam),this._swapAndAccum(this._isFirstGlyph),this._isFirstGlyph=!1,this._growing=!1,requestAnimationFrame(()=>{this._growing||this._dequeue()});return}else{const i=this._growUniforms.u_growT.value;n=this._forceComplete||this._forceFinish?1:i+(1-i)*.08,this._forceComplete=!1,this._growUniforms.u_growT.value=n>=.98?1:n}this._renderer.setRenderTarget(this._growTarget),this._renderer.render(this._growScene,this._quadCam),this._swapAndAccum(this._isFirstGlyph),this._isFirstGlyph=!1,this._renderDisplay(),n>=1&&(this._growing=!1,this._dequeue(),this._forceFinish&&this._queue.length===0&&!this._growing&&(this._forceFinish=!1))};_renderDisplay(){const t=Math.max(0,Math.round(this._scrollBase-this._scrollPos));if(this._dispUniforms.u_view.value.set(this._scrollAxis==="y"?0:-t,this._scrollAxis==="y"?t:0),this._renderer.setRenderTarget(null),this._renderer.render(this._dispScene,this._quadCam),this._shownScrollBase=this._scrollBase-t,this._rebaking=!1,this._pendingUpdate){const n=this._pendingUpdate;this._pendingUpdate=null,this.update(...n)}}get viewHeight(){const t=window.innerHeight;return this._maxAspect?Math.max(t,window.innerWidth/this._maxAspect):t}_calcCamera(){const t=this._camPos.clone(),i=this._camTarget.clone().clone().sub(t).normalize(),o=new Ve(0,1,0),r=new Ve().crossVectors(i,o).normalize(),a=new Ve().crossVectors(r,i).normalize(),s=new ct().set(r.x,r.y,r.z,a.x,a.y,a.z,-i.x,-i.y,-i.z),l=1/Math.tan(Uc.degToRad(45)/2)*(this.viewHeight/window.innerHeight);return{ro:t,camMat:s,fov:l}}_makeQuadScene(t,n,i){const o=new Dc;return o.add(new gn(new sr(2,2),new wn({uniforms:i,vertexShader:t,fragmentShader:n}))),o}_onResize=()=>{const t=window.innerWidth,n=window.innerHeight,i=this._renderer.getPixelRatio(),o=t*i,r=n*i;this._renderer.setSize(t,n),this._growTarget.setSize(o,r),this._accumTarget.setSize(o,r),this._prevTarget.setSize(o,r),this._ghostTarget.setSize(o,r),this._ghostTarget2.setSize(o,r),this._dispUniforms.u_ghostT.value=1,this._ghostStart=null;const a=new yt(o,r);this._growUniforms.u_resolution.value.copy(a),this._accumUniforms.u_resolution.value.copy(a),this._dispUniforms.u_resolution.value.copy(a),this._ghostUniforms.u_resolution.value.copy(a);const{ro:s,camMat:l,fov:u}=this._calcCamera();this._growUniforms.u_ro.value.copy(s),this._growUniforms.u_camMat.value.copy(l),this._growUniforms.u_fov.value=u,this._pendingUpdate=null,this._queue=[],this._growing=!1,this._isFirstGlyph=!0,this._scrollJump=!0}}const qg={sora:xf,signal:Jm,dandelion:Ig,mycelium:Kg};class t0{constructor(t=null){this._canvas=t,this._current=null,this._name=null}async setReceiver(t,n={}){if(this._name===t)return;this._current&&(this._current.dispose(),this._current=null);const i=qg[t];if(!i)throw new Error(`Unknown receiver: ${t}`);if(this._canvas?.parentNode){try{this._canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}const o=document.createElement("canvas");o.id=this._canvas.id,o.className=this._canvas.className,o.style.cssText=this._canvas.style.cssText,this._canvas.parentNode.replaceChild(o,this._canvas),this._canvas=o}this._current=new i(n),this._name=t,this._current.onSyllableStart=o=>this.onSyllableStart?.(o,t),this._current.onBeadStep=o=>this.onBeadStep?.(o,t),await this._current.init(this._canvas)}update(...t){this._current?.update(...t)}get name(){return this._name}get current(){return this._current}dispose(){this._current?.dispose(),this._current=null,this._name=null}}export{t0 as R,Qg as a,e0 as g,Jg as n,vo as r,jg as s,Zg as t};
