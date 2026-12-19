/* Lulu core: board parsing, move simulation, solver and level generator.
   Shared by the game (browser) and tools/gen.js (node). */
(function(root){
const DIRS={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};
const DK=['U','D','L','R'];
const ARROW={'^':'U','v':'D','<':'L','>':'R'};

function parse(m){
  const H=m.length,W=Math.max(...m.map(r=>r.length));
  const P={W,H,g:[],gems:[],cracks:[],tp:{},gemBit:{},crackBit:{},partner:{},start:0,exit:0,hasKey:false};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const c=m[y][x]||' ',i=y*W+x;P.g.push(c);
    if(c==='S')P.start=i;
    else if(c==='E')P.exit=i;
    else if(c==='G'){P.gemBit[i]=P.gems.length;P.gems.push(i);}
    else if(c==='x'){P.crackBit[i]=P.cracks.length;P.cracks.push(i);}
    else if(c==='K')P.hasKey=true;
    else if(c>='1'&&c<='9')(P.tp[c]=P.tp[c]||[]).push(i);
  }
  for(const k in P.tp){const [a,b]=P.tp[k];if(b===undefined)throw new Error('teleporter without pair');P.partner[a]=b;P.partner[b]=a;}
  P.all=(1<<P.gems.length)-1;
  return P;
}
const init=P=>({p:P.start,g:0,k:0,b:0});

/* Returns null for an endless loop, {moved:false} when blocked,
   else {moved,res:'stop'|'fall'|'win',path,s}. path steps: {x,y,brk,fall,gem,key,win,turn,tp} */
function move(P,s,d){
  let [dx,dy]=DIRS[d];const W=P.W;
  let x=s.p%W,y=(s.p/W)|0,g=s.g,k=s.k,b=s.b,res='stop',n=0;const path=[];
  const tile=(x,y)=>{if(x<0||y<0||x>=W||y>=P.H)return ' ';const i=y*W+x,c=P.g[i];
    if(c==='x'&&(b>>P.crackBit[i]&1))return ' ';return c;};
  for(;;){
    if(++n>400)return null;
    const nx=x+dx,ny=y+dy,t=tile(nx,ny);
    if(t==='#'||(t==='D'&&!k))break;
    const step={x:nx,y:ny},ci=y*W+x;
    if(P.g[ci]==='x'&&!(b>>P.crackBit[ci]&1)){b|=1<<P.crackBit[ci];step.brk=ci;}
    if(t===' '){step.fall=1;path.push(step);res='fall';break;}
    x=nx;y=ny;const i=y*W+x;
    if(t==='G'&&!(g>>P.gemBit[i]&1)){g|=1<<P.gemBit[i];step.gem=i;}
    if(t==='K'&&!k){k=1;step.key=1;}
    path.push(step);
    if(t==='E'&&g===P.all){res='win';step.win=1;break;}
    if(t==='o')break;
    if(ARROW[t]){[dx,dy]=DIRS[ARROW[t]];step.turn=ARROW[t];}
    if(t>='1'&&t<='9'){const j=P.partner[i];x=j%W;y=(j/W)|0;path.push({x,y,tp:1});}
  }
  if(!path.length)return {moved:false};
  return {moved:true,res,path,s:{p:y*W+x,g,k,b}};
}
const skey=s=>s.p+','+s.g+','+s.k+','+s.b;

function solve(P,s0,cap){
  cap=cap||200000;s0=s0||init(P);
  const seen=new Map([[skey(s0),null]]);let q=[s0],states=0,falls=0;
  const prev=new Map();
  while(q.length){
    const nq=[];
    for(const s of q){
      states++;if(states>cap)return {capped:true,states};
      for(const d of DK){
        const r=move(P,s,d);if(!r||!r.moved)continue;
        if(r.res==='fall'){falls++;continue;}
        const kk=skey(r.s);
        if(r.res==='win'){const sol=[d];let c=skey(s);while(prev.has(c)){const [pk,pd]=prev.get(c);sol.unshift(pd);c=pk;}return {sol,states,falls};}
        if(!seen.has(kk)){seen.set(kk,1);prev.set(kk,[skey(s),d]);nq.push(r.s);}
      }
    }
    q=nq;
  }
  return {sol:null,states,falls};
}

/* ---------- generator ---------- */
function rng(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function gen(r,c){
  const ri=n=>Math.floor(r()*n);
  const W=c.w,H=c.h,G=[];for(let y=0;y<H;y++)G.push(new Array(W).fill(' '));
  const half=c.mirror?Math.ceil(W/2):W;
  const nr=2+ri(3);
  for(let k=0;k<nr;k++){const rw=2+ri(Math.max(1,half-1)),rh=2+ri(H-1),x0=ri(Math.max(1,half-rw+1)),y0=ri(Math.max(1,H-rh+1));
    for(let y=y0;y<Math.min(H,y0+rh);y++)for(let x=x0;x<Math.min(half,x0+rw);x++)G[y][x]='.';}
  if(c.mirror)for(let y=0;y<H;y++)for(let x=0;x<half;x++)G[y][W-1-x]=G[y][x];
  const isF=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&G[y][x]!==' ';
  const rock=[];
  for(let y=0;y<H;y++)for(let x=0;x<half;x++){if(!isF(x,y))continue;
    const edge=!isF(x-1,y)||!isF(x+1,y)||!isF(x,y-1)||!isF(x,y+1);
    if(edge?r()<c.edge:r()<c.rock)rock.push([x,y]);}
  for(const [x,y] of rock){G[y][x]='#';if(c.mirror)G[y][W-1-x]='#';}
  const free=()=>{for(let t=0;t<400;t++){const x=ri(W),y=ri(H);if(G[y][x]==='.')return[x,y];}return null;};
  const put=ch=>{const p=free();if(!p)return false;G[p[1]][p[0]]=ch;return true;};
  const n=v=>Array.isArray(v)?v[0]+ri(v[1]-v[0]+1):(v||0);
  let ok=true;
  for(let i=n(c.holes);i>0;i--)ok=put(' ')&&ok;
  for(let i=n(c.sand);i>0;i--)ok=put('o')&&ok;
  for(let i=n(c.cracks);i>0;i--)ok=put('x')&&ok;
  for(let i=n(c.arrows);i>0;i--)ok=put('^v<>'[ri(4)])&&ok;
  const tps=n(c.tps);for(let i=1;i<=tps;i++){ok=put(String(i))&&ok;ok=put(String(i))&&ok;}
  if(n(c.key)){ok=put('K')&&ok;for(let i=n(c.gates)||2;i>0;i--)ok=put('D')&&ok;}
  ok=put('S')&&ok;ok=put('E')&&ok;
  for(let i=n(c.gems);i>0;i--)ok=put('G')&&ok;
  if(!ok)return null;
  // trim empty rows/cols
  let rows=G.map(r=>r.join(''));
  while(rows.length&&!rows[0].trim())rows.shift();while(rows.length&&!rows[rows.length-1].trim())rows.pop();
  let l=0,rr=W;while(l<W&&rows.every(s=>s[l]===' '))l++;while(rr>l&&rows.every(s=>s[rr-1]===' '))rr--;
  return rows.map(s=>s.slice(l,rr));
}

/* necessity checks: a mechanic must matter for the solution */
function sub(m,f){return m.map(s=>s.replace(/./g,f));}
function needs(m,par,mech){
  const tryS=mm=>{try{const r=solve(parse(mm),null,60000);return r.capped?'cap':(r.sol?r.sol.length:0);}catch(e){return 0;}};
  for(const k of mech){
    let v;
    if(k==='sand')v=tryS(sub(m,c=>c==='o'?'.':c)),v=(v!==par);
    else if(k==='key')v=tryS(sub(m,c=>c==='D'?'#':c==='K'?'.':c))===0;
    else if(k==='tp')v=tryS(sub(m,c=>c>='1'&&c<='9'?'#':c))===0;
    else if(k==='crack')v=tryS(sub(m,c=>c==='x'?'.':c)),v=(v!==par);
    else if(k==='arrow')v=tryS(sub(m,c=>'^v<>'.includes(c)?'#':c))===0;
    else if(k==='edge')v=true;
    if(!v)return false;
  }
  return true;
}
function evaluate(m,mech){
  let P;try{P=parse(m);}catch(e){return null;}
  const r=solve(P,null,80000);if(!r.sol)return null;
  const par=r.sol.length;
  if(mech&&mech.length&&!needs(m,par,mech))return null;
  return {par,sol:r.sol.join(''),states:r.states,falls:r.falls,score:par*10+Math.log2(r.states+1)*3+Math.min(r.falls,40)*.3};
}

const api={DIRS,DK,ARROW,parse,init,move,solve,rng,gen,evaluate};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LuluCore=api;
})(this);
