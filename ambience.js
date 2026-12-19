/* Lulu ambience: nature soundscapes for each world, synthesized live with Web Audio (no audio files).
   Usage: const amb=new LuluAmbience(); amb.play(worldIndex); amb.stop(); amb.setVolume(0..1)
   play() must first be called from a tap or click (browser rule). */
(function(root){
const R=(a,b)=>a+Math.random()*(b-a);
function LuluAmbience(){this.ac=null;this.scene=null;this.vol=.7;this.cur=-1;}
const P=LuluAmbience.prototype;
P.ctx=function(){
  if(!this.ac){const AC=root.AudioContext||root.webkitAudioContext;if(!AC)return null;const ac=this.ac=new AC();
    this.master=ac.createGain();this.master.gain.value=this.vol;this.master.connect(ac.destination);
    const sr=ac.sampleRate,len=sr*10,fade=Math.floor(sr*.6);
    const mk=gen=>{const raw=new Float32Array(len+fade);gen(raw);let m=0;for(const v of raw)m+=v;m/=raw.length;let pk=0;for(let i=0;i<raw.length;i++){raw[i]-=m;pk=Math.max(pk,Math.abs(raw[i]));}
      const buf=ac.createBuffer(1,len,sr),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=raw[i]/pk*.9;
      for(let i=0;i<fade;i++){const t=i/fade;d[i]=(raw[i]*Math.sqrt(t)+raw[len+i]*Math.sqrt(1-t))/pk*.9;} // seamless loop: crossfade tail into head
      return buf;};
    const w=mk(r=>{for(let i=0;i<r.length;i++)r[i]=Math.random()*2-1;});
    const b=mk(r=>{let l=0;for(let i=0;i<r.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;r[i]=l;}});
    this.pink=mk(r=>{let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;for(let i=0;i<r.length;i++){const x=Math.random()*2-1;
      b0=.99886*b0+x*.0555179;b1=.99332*b1+x*.0750759;b2=.969*b2+x*.153852;b3=.8665*b3+x*.3104856;b4=.55*b4+x*.5329522;b5=-.7616*b5-x*.016898;r[i]=b0+b1+b2+b3+b4+b5+b6+x*.5362;b6=x*.115926;}});
    this.white=w;this.brown=b;
    const vl=ac.sampleRate*3.5,vb=ac.createBuffer(2,vl,ac.sampleRate);
    for(let c=0;c<2;c++){const d=vb.getChannelData(c);for(let i=0;i<vl;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/vl,2.6);}
    this.verb=ac.createConvolver();this.verb.buffer=vb;this.verb.connect(this.master);}
  if(this.ac.state==='suspended')this.ac.resume();
  return this.ac;
};
P.setVolume=function(v){this.vol=v;if(this.master)this.master.gain.setTargetAtTime(v,this.ac.currentTime,.1);};
P.stop=function(){const s=this.scene;this.scene=null;this.cur=-1;if(!s)return;s.alive=false;s.timers.forEach(clearTimeout);
  const t=this.ac.currentTime;s.out.gain.cancelScheduledValues(t);s.out.gain.setTargetAtTime(0,t,.25);
  setTimeout(()=>{s.nodes.forEach(n=>{try{n.stop&&n.stop();}catch(e){}try{n.disconnect();}catch(e){}});},1500);};
P.play=function(i){
  const ac=this.ctx();if(!ac)return;if(this.cur===i&&this.scene)return;this.stop();this.cur=i;
  const out=ac.createGain();out.gain.value=0;out.connect(this.master);out.gain.setTargetAtTime(1,ac.currentTime,.6);
  const wet=ac.createGain();wet.gain.value=1;wet.connect(this.verb);
  const s=this.scene={alive:true,timers:[],nodes:[out,wet],out};
  const T=n=>{s.nodes.push(n);return n;};
  const noise=(type)=>{const n=T(ac.createBufferSource());n.buffer=type==='w'?this.white:type==='p'?this.pink:this.brown;n.loop=true;n.start(0,R(0,9));return n;};
  const filt=(type,f,q)=>{const n=T(ac.createBiquadFilter());n.type=type;n.frequency.value=f;n.Q.value=q||.7;return n;};
  const gain=v=>{const g=T(ac.createGain());g.gain.value=v;return g;};
  const lfo=(rate,depth,param)=>{const o=T(ac.createOscillator());o.frequency.value=rate;const g=T(ac.createGain());g.gain.value=depth;o.connect(g).connect(param);o.start();};
  const bed=(type,ft,f,q,v,dest)=>{const n=noise(type),fl=filt(ft,f,q),g=gain(v);n.connect(fl).connect(g).connect(dest||out);return {fl,g};};
  const wind=(f,q,v,gust,drift)=>{const n=noise('b'),hp=filt('highpass',70,.5),bp=filt('bandpass',f,q),lp=filt('lowpass',f*2.2,.5),g=gain(v);
    let tail=g;if(ac.createStereoPanner){const pan=T(ac.createStereoPanner());lfo(R(.02,.04),.6,pan.pan);g.connect(pan);tail=pan;}
    n.connect(hp).connect(bp).connect(lp).connect(g);tail.connect(out);lfo(R(.03,.06),drift,bp.frequency);lfo(R(.05,.09),gust,g.gain);return {bp,g};};
  const every=(a,b,fn)=>{const go=()=>{if(!s.alive)return;fn();s.timers.push(setTimeout(go,R(a,b)));};s.timers.push(setTimeout(go,R(a,b)*.5));};
  const env=(g,t,a,peak,dec)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec);};
  const tone=(type,f,peak,a,dec,dest,bend)=>{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
    if(bend)bend(o.frequency,t);env(g,t,a,peak,dec);o.connect(g).connect(dest);o.start(t);o.stop(t+a+dec+.05);};
  const bell=(f,v,dryV,wetV)=>{[[1,1],[2.76,.5],[5.4,.25],[8.93,.12]].forEach(([m,a])=>{const g=ac.createGain();g.gain.value=1;
    const d=ac.createGain();d.gain.value=dryV;const w=ac.createGain();w.gain.value=wetV;g.connect(d).connect(out);g.connect(w).connect(wet);
    tone('sine',f*m,v*a,.005,2.8/m+.4,g);});};
  const burst=(dur,ft,f,v,dest)=>{const t=ac.currentTime,n=ac.createBufferSource();n.buffer=this.white;const fl=ac.createBiquadFilter();fl.type=ft;fl.frequency.value=f;
    const g=ac.createGain();env(g,t,.002,v,dur);n.connect(fl).connect(g).connect(dest||out);n.start(t,R(0,9));n.stop(t+dur+.05);};

  if(i===0){ // ice: cold soft wind, airy hiss, ice crystals tinkling
    wind(460,1.3,.5,.22,180);wind(820,1.6,.16,.1,250);
    every(500,2200,()=>{const f=R(2600,4600);tone('sine',f,R(.02,.05),.003,R(.4,.9),wet);tone('sine',f*1.5,R(.008,.02),.003,.3,out);});
  }else if(i===1){ // desert: warm wind with gusts, blowing sand, distant camel bell
    wind(600,1.1,.5,.25,220);
    const sd=bed('p','bandpass',2600,1.2,.012);lfo(.07,.01,sd.g.gain);
    every(5000,11000,()=>{const f=R(620,760);bell(f,.05,.15,.9);if(Math.random()<.6)s.timers.push(setTimeout(()=>s.alive&&bell(f*1.01,.035,.15,.9),R(350,600)));});
  }else if(i===2){ // forest: leaves rustling, soft breeze, birds, crickets
    wind(420,1,.3,.12,120);
    const r=bed('p','bandpass',2400,1.1,.03);lfo(.21,.025,r.g.gain);
    every(1200,4200,()=>{const base=R(2200,3600),n=2+((Math.random()*4)|0);
      for(let k=0;k<n;k++)s.timers.push(setTimeout(()=>s.alive&&tone('sine',base,R(.05,.1),.004,.08,out,(fr,t)=>{fr.exponentialRampToValueAtTime(base*R(1.3,1.7),t+.05);fr.exponentialRampToValueAtTime(base*.9,t+.09);}),k*R(90,140)));});
    every(2500,6000,()=>{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),am=ac.createOscillator(),ag=ac.createGain();
      o.frequency.value=R(4200,4800);am.type='square';am.frequency.value=R(24,32);ag.gain.value=.5;const dur=R(.6,1.3);
      env(g,t,.05,R(.008,.016),dur);const mix=ac.createGain();mix.gain.value=.5;am.connect(ag).connect(mix.gain);
      o.connect(mix).connect(g).connect(out);o.start(t);am.start(t);o.stop(t+dur+.1);am.stop(t+dur+.1);});
  }else if(i===3){ // crystal cave: deep drone, crystal hum, echoing water drips
    bed('b','lowpass',170,.7,.4);
    [220,221.6,330.4].forEach((f,k)=>{const o=T(ac.createOscillator());o.frequency.value=f;const g=gain(k===2?.006:.012);o.connect(g).connect(out);o.start();lfo(R(.05,.12),.006,g.gain);});
    every(700,2600,()=>{const f=R(900,1700);const bend=(fr,t)=>{fr.exponentialRampToValueAtTime(f*.45,t+.035);fr.exponentialRampToValueAtTime(f*1.3,t+.09);};
      tone('sine',f,R(.05,.1),.002,.12,wet,bend);tone('sine',f,R(.02,.04),.002,.1,out,bend);});
  }else if(i===4){ // volcano: deep rumble, crackling fire, bubbling lava
    const r=bed('b','lowpass',110,.7,.75);lfo(.13,.25,r.g.gain);
    every(25,220,()=>burst(R(.003,.012),'highpass',R(1800,4500),R(.04,.16)));
    every(500,1800,()=>{const f=R(110,220);tone('sine',f,R(.06,.12),.005,.12,out,(fr,t)=>fr.exponentialRampToValueAtTime(f*2.4,t+.1));});
    every(4000,9000,()=>burst(.25,'lowpass',300,.35));
  }else if(i===5){ // fog castle: whistling wind through walls, low wind, distant tolling bell
    wind(330,1.2,.45,.2,120);
    const wh=bed('p','bandpass',540,18,.16);lfo(.045,200,wh.fl.frequency);lfo(.07,.08,wh.g.gain);
    every(6500,13000,()=>{bell(R(150,175),.08,.1,1.1);});
  }
};
root.LuluAmbience=LuluAmbience;
})(typeof window!=='undefined'?window:this);
