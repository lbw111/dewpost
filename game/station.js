const byId=id=>document.getElementById(id);
const canvas=byId('field'),field=createField(canvas),dialog=byId('dialog');
const storeKey='dewpost.garden.1';
let garden=newGarden(),selected=6,seed=0,tool='water',sound=true,toastTimer=0;
try{
  const old=JSON.parse(localStorage.getItem(storeKey));
  if(old && old.beds?.length===12 && Number.isInteger(old.day) && old.day>=1 && old.day<=9 && Number.isInteger(old.route) && old.route>=0 && old.route<=3)garden=old;
  sound=localStorage.getItem('dewpost.sound')!=='off';
}catch{}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(garden));}catch{}}
function notify(text){
  const toast=byId('toast');toast.textContent=text;toast.classList.add('on');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('on'),2300);
}
function toolSelect(next){
  tool=next;document.querySelectorAll('[data-tool]').forEach(b=>{b.classList.toggle('active',b.dataset.tool===tool);b.setAttribute('aria-pressed',b.dataset.tool===tool);});
  document.querySelectorAll('.crop-stock').forEach((b,i)=>b.classList.toggle('selected',next==='sow'&&i===seed));
  byId('specimen-name').textContent=crops[seed].name;
  byId('cycle').textContent=crops[seed].days+' wet nights';
  growthChart(byId('stages'),seed);
}
function inspect(){
  const b=garden.beds[selected],c=crops[b.type],state=c?(b.age===c.days?'Ready to harvest':b.age===0?'Seedling':(c.days-b.age)+' nights to ripen'):(b.tilled?'Ready to sow':'Sow tool to loosen');
  byId('inspect').textContent='BED '+['I','II','III'][Math.floor(selected/4)]+'·'+(selected%4+1)+'   '+(c?c.name:'Open soil')+' / '+state;
  byId('soil').textContent=['Dry soil','Damp soil','Soaked soil'][b.wet];
}
function refresh(){
  const s=season(garden),day=garden.day,order=routes[Math.min(garden.route,2)];
  byId('route-count').textContent=garden.route+' / 3 parcels';
  byId('daynum').textContent='Day '+String(day).padStart(2,'0')+' / 09';
  byId('season').textContent=shifts[s];
  byId('sky').textContent=({Bright:'☼ Bright',Breezy:'≈ Breezy',Rain:'☂ Rain'})[forecast(day)];
  byId('days').replaceChildren(...Array.from({length:9},(_,i)=>{
    const el=document.createElement('span');el.className='date '+(day===i+1?'active':day>i+1?'past':'');
    el.title=shifts[Math.floor(i/3)]+' · '+forecast(i+1);el.textContent=i+1;return el;
  }));
  byId('bonus').textContent='In season: '+crops[s].short+' +1 per harvest';
  byId('water-meter').replaceChildren(...Array.from({length:6},(_,i)=>{
    const el=document.createElement('i');el.className='drop '+(i>=garden.water?'empty':'');return el;
  }));
  byId('water-meter').setAttribute('aria-label',garden.water+' of 6 charges');
  document.querySelectorAll('.crop-stock').forEach((btn,i)=>{
    btn.children[1].textContent=garden.seeds[i];btn.children[2].textContent=garden.basket[i];
    btn.title='Sow '+crops[i].name+' · '+crops[i].days+' watered nights · '+crops[i].yield+' harvest';
  });
  byId('order-num').textContent=String(Math.min(3,garden.route+1)).padStart(2,'0')+' / 03';
  byId('destination').textContent=garden.route<3?order.name:'Route complete';
  postageArt(byId('stamp'),Math.min(garden.route,2));
  byId('request').replaceChildren(...order.ask.flatMap((n,i)=>{
    if(!n)return [];const el=document.createElement('span');
    el.className='needs '+(garden.basket[i]>=n?'met':'');
    el.textContent=crops[i].short+' '+Math.min(n,garden.basket[i])+'/'+n;return [el];
  }));
  byId('dispatch').disabled=!canSend(garden)||garden.finished;
  byId('end-day').innerHTML=garden.finished?'View log <span>↗</span>':'End day <span>→</span>';
  byId('sound').textContent=sound?'♫':'×';byId('sound').setAttribute('aria-pressed',sound);
  toolSelect(tool);inspect();save();
}
function act(index){
  selected=index;const result=tend(garden,index,tool,seed);
  field.act(index,result.fx);if(result.fx)playSound(result.fx,sound);
  notify(result.text);refresh();
}
function pickSeed(i){
  seed=i;toolSelect('sow');notify('Sow '+crops[i].name+' • '+crops[i].days+' watered nights');
}
function showDialog(html,actions){
  byId('dialog-body').innerHTML=html;
  byId('dialog-actions').replaceChildren(...actions.map(([label,fn])=>{
    const b=document.createElement('button');b.textContent=label;b.onclick=()=>{dialog.close();fn?.();};return b;
  }));
  if(!dialog.open)dialog.showModal();
}
function showEnd(){
  const won=garden.route===3;
  showDialog('<div class="section-label">Gullstamp postmark · Day '+garden.day+'</div><h2>'+(won?'Signed & delivered':'Last boat out')+'</h2><p>'+ (won?'The three coastal stations have their parcels. Your harvest sailed with the tide.':'The nine-day sailing season has closed. The post boat carries everything you sealed.')+'</p><ul><li>Parcels sent: '+garden.route+' of 3</li><li>Produce harvested: '+garden.harvests+'</li><li>Postmarks earned: '+garden.stamps+'</li></ul>',[['New season',resetGame],['View garden']]);
}
function resetGame(){
  garden=newGarden();seed=0;selected=6;tool='water';field.reset();refresh();notify('A new mail route begins.');
}
function guide(){
  const instructions=[
    '<div class="section-label">Station handbook</div><h2>The field guide</h2>',
    '<p>Fill three parcels before the last boat leaves on day nine.</p><ul>',
    '<li><b>Water</b> holds for two nights. One wet night advances a crop one stage. Rain soaks the beds at dawn.</li>',
    '<li><b>Sow</b> a seed from Station stores. After harvest, loosen the soil with Sow, then plant. Radish takes 2 wet nights, pea 3, sunbell 4.</li>',
    '<li><b>Harvest</b> ripe beds for produce and one seed. The seasonal crop yields an extra item.</li>',
    '<li><b>Seal &amp; send</b> an order to unlock the next address and restock one seed of each kind.</li></ul>',
    '<p>1–3 tools · Arrows select · Space works · [ ] cycle seeds · E end day · P send · ? guide.</p>'
  ].join('');
  showDialog(instructions,[['Back to garden'],['Restart…',confirmReset]]);
}
function confirmReset(){
  showDialog('<div class="section-label">Route log</div><h2>Start over?</h2><p>This replaces your saved garden with a new nine-day route.</p>',[['Keep garden'],['Start over',resetGame]]);
}
function nextDay(){
  if(garden.finished){showEnd();return;}
  const text=endDay(garden);playSound('day',sound);refresh();
  if(garden.finished){showEnd();return;}
  const overlay=byId('dayturn');overlay.classList.remove('turn');void overlay.offsetWidth;overlay.classList.add('turn');
  notify(text);
}
function dispatch(){
  const dest=routes[garden.route]?.name;if(!sendParcel(garden))return;
  playSound('send',sound);refresh();
  if(garden.finished)showEnd();else notify('Postmarked for '+dest+' • seeds restocked');
}
brandArt(byId('brandmark'));
document.querySelectorAll('[data-tool]').forEach(b=>{
  toolArt(b.querySelector('canvas'),b.dataset.tool);
  b.onclick=()=>{toolSelect(b.dataset.tool);if(tool==='sow')notify('Sow '+crops[seed].name+' • select a crop in stores');};
});
crops.forEach((c,i)=>{
  const b=document.createElement('button');b.className='crop-stock';
  b.innerHTML='<span class="crop-name"><canvas class="crop-icon" width="62" height="68"></canvas>'+c.short+'</span><strong></strong><strong></strong>';
  inventoryArt(b.querySelector('canvas'),i);b.onclick=()=>pickSeed(i);byId('inventory').append(b);
});
function pointerBed(e){
  const rect=canvas.getBoundingClientRect();return bedAt((e.clientX-rect.left)/rect.width*FIELD_W,(e.clientY-rect.top)/rect.height*FIELD_H);
}
canvas.onpointermove=e=>{let i=pointerBed(e);if(i>=0&&i!==selected){selected=i;inspect();}};
canvas.onclick=e=>{let i=pointerBed(e);if(i>=0)act(i);};
byId('end-day').onclick=nextDay;byId('dispatch').onclick=dispatch;byId('guide').onclick=guide;
byId('sound').onclick=()=>{
  sound=!sound;try{localStorage.setItem('dewpost.sound',sound?'on':'off');}catch{}
  coastMusic(sound);refresh();if(sound)playSound('sow',true);
};
document.addEventListener('pointerdown',()=>coastMusic(sound));
document.addEventListener('keydown',()=>coastMusic(sound));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMusic();});
document.addEventListener('keydown',e=>{
  if(dialog.open || e.metaKey || e.ctrlKey || e.altKey || e.repeat)return;
  const key=e.key.toLowerCase(),arrows={arrowleft:-1,arrowright:1,arrowup:-4,arrowdown:4};
  if(key in arrows){selected=Math.max(0,Math.min(11,selected+arrows[key]));canvas.focus({preventScroll:true});inspect();}
  else if('123'.includes(key)&&key.length===1){toolSelect(['water','sow','pick'][Number(key)-1]);}
  else if(key===' '){if(e.target instanceof HTMLButtonElement)return;act(selected);}
  else if(key==='['||key===']')pickSeed((seed+(key===']'?1:2))%3);
  else if(key==='e')nextDay();else if(key==='p')dispatch();else if(key==='?')guide();else return;
  e.preventDefault();
});
function animate(time){field.frame(time,garden,selected);requestAnimationFrame(animate);}
refresh();requestAnimationFrame(animate);
