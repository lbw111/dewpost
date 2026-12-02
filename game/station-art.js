function brandArt(canvas){
  let p=canvas.getContext('2d');p.scale(2,2);p.lineJoin='round';p.lineCap='round';
  const light='#f6e5af',gold='#deae60';
  p.save();p.translate(34,30);p.rotate(-.1);
  poly(p,[-24,-12,14,-12,14,11,-24,11],null,light,2.6);
  stroke(p,[-23,-11,-5,2,12,-11],light,2.2);
  stroke(p,[-23,10,-11,-1],light,1.5);stroke(p,[13,10,2,-1],light,1.5);
  curve(p,[9,-10,16,-21,22,-23,31,-25],gold,2);
  leaf(p,15,-16,2,-12,3.8,gold,gold);leaf(p,19,-19,12,-1,3.5,gold,gold);
  for(let i=0;i<3;i++)stroke(p,[-33-i*2,-6+i*5,-27,-6+i*5],gold,1.8);
  p.restore();
}
function toolArt(canvas,tool){
  const p=canvas.getContext('2d');p.save();p.scale(2,2);p.lineCap='round';p.lineJoin='round';
  if(tool==='water'){drawCan(p,29,23,.73);}
  if(tool==='sow'){
    p.translate(23,18);p.rotate(-.22);
    poly(p,[-11,-13,11,-13,11,14,-11,14],'#e9d695',deep,1.7);
    poly(p,[-11,-13,11,-13,11,-8,-11,-8],'#ab6451',deep,1);
    leaf(p,-4,7,9,-12,4.4,'#85a167');
  }
  if(tool==='pick'){
    curve(p,[10,22,10,2,33,2,35,22],'#755e43',3);
    poly(p,[6,17,39,17,35,30,12,30],'#c7a36a',deep,1.6);
    stroke(p,[8,20,37,20],'#eee0a9',2);
    for(let i=13;i<36;i+=6)stroke(p,[i,21,i+1,28],'#987950',1);
  }
  p.restore();
}
function inventoryArt(canvas,i){
  const p=canvas.getContext('2d');p.scale(2,2);p.lineCap='round';p.lineJoin='round';
  if(i===0)plant(p,0,2,16,23,.56);
  if(i===1)plant(p,1,3,15,33,.45);
  if(i===2){stroke(p,[15,30,14,17],'#648756',1.7);leaf(p,15,26,9,-6,3,'#84a065');sunFace(p,13,12,.54);}
}
function growthChart(canvas,i){
  const p=canvas.getContext('2d'),c=crops[i];p.clearRect(0,0,480,116);p.save();p.scale(2,2);p.lineCap='round';p.lineJoin='round';
  const xs=[40,120,200],ages=[0,Math.max(1,c.days-2),c.days];
  xs.forEach((x,k)=>{
    ellipse(p,x+1,52,17,2.5,'#dbd5b5');plant(p,i,ages[k],x,50,i===2?.59:.68);
    if(k<2){stroke(p,[x+24,36,x+51,36],'#a3b198',1);stroke(p,[x+47,33,x+51,36,x+47,39],'#a3b198',1);}
  });p.restore();
}
function postageArt(canvas,id){
  const p=canvas.getContext('2d');p.clearRect(0,0,112,128);p.save();p.scale(2,2);
  const colors=['#598575','#9e665a','#7d8460'],base=colors[id%3],paper='#f8edcb';
  p.fillStyle=base;p.fillRect(1,1,54,62);p.strokeStyle=paper;p.lineWidth=.8;p.strokeRect(5,5,46,54);
  for(let i=2;i<64;i+=6){circle(p,1,i,1.6,paper);circle(p,55,i,1.6,paper);}
  for(let i=2;i<57;i+=6){circle(p,i,1,1.7,paper);circle(p,i,63,1.7,paper);}
  p.fillStyle=paper;p.font='bold 7px Georgia';p.textAlign='center';p.fillText('DEW POST',28,13);
  if(id===0){
    poly(p,[20,46,23,26,30,26,34,46],paper);
    poly(p,[21,26,27,18,32,26],paper);stroke(p,[24,33,30,33],base,2);
  }else if(id===1){
    poly(p,[10,40,45,40,37,47,19,47],paper);poly(p,[27,20,27,38,13,38],paper);
    poly(p,[29,24,40,37,29,37],paper);
  }else{gull(p,27,32,1.35,paper);gull(p,38,38,.46,paper);}
  for(let i=0;i<2;i++)curve(p,[9,47+i*3,17,44+i*3,33,52+i*3,46,45+i*3],paper,.9);
  p.font='bold 6px Georgia';p.fillText('COASTAL MAIL',28,57);p.restore();
}
function playSound(kind,enabled){
  if(!enabled)return;
  try{
    const audio=playSound.context ||= new AudioContext();
    void audio.resume().catch(()=>{});
    const notes={water:[660,880,754],dig:[140,185],sow:[330,440],harvest:[520,650,780],day:[440,550,660],send:[392,494,587,784]}[kind];
    if(!notes)return;
    notes.forEach((freq,i)=>{
      const osc=audio.createOscillator(),gain=audio.createGain(),start=audio.currentTime+i*.08;
      osc.type=kind==='water'?'sine':'triangle';osc.frequency.value=freq;
      gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.04,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+.19);
      osc.connect(gain).connect(audio.destination);osc.start(start);osc.stop(start+.20);
    });
  }catch{}
}
const tideSong = [64,67,71,0,69,67,64,0,62,66,69,0,67,62,59,0,60,64,67,71,69,0,67,64,62,0,66,69,64,0,0,0];
let musicTimer=0,musicBeat=0;
function stopMusic(){clearInterval(musicTimer);musicTimer=0;}
function coastMusic(enabled){
  if(!enabled || document.hidden){stopMusic();return;}
  if(musicTimer)return;
  try{
    const a=playSound.context ||= new AudioContext();void a.resume().catch(()=>{});
    const pluck=(midi,gainValue,length)=>{
      const t=a.currentTime,osc=a.createOscillator(),env=a.createGain();
      osc.type='sine';osc.frequency.value=440*2**((midi-69)/12);
      env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(gainValue,t+.035);
      env.gain.exponentialRampToValueAtTime(.0001,t+length);
      osc.connect(env).connect(a.destination);osc.start(t);osc.stop(t+length+.02);
    };
    musicTimer=setInterval(()=>{
      if(document.hidden){stopMusic();return;}
      const i=musicBeat++%tideSong.length,n=tideSong[i];
      if(n)pluck(n,.014,.82);
      if(i%8===0)pluck([48,43,45,43][i/8],.019,2.1);
    },500);
  }catch{}
}
