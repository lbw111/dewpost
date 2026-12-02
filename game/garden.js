const crops = [
  {name:'Coral radish', short:'Radish', days:2, yield:1, color:'#cc493d'},
  {name:'Tide pea', short:'Pea', days:3, yield:2, color:'#487559'},
  {name:'Sunbell', short:'Sunbell', days:4, yield:3, color:'#d89828'}
];
const routes = [
  {name:'Lantern Point', note:'For the lighthouse keeper', ask:[2,2,0]},
  {name:'Wren Inlet', note:'For the ferry galley', ask:[2,3,4]},
  {name:'North Spit', note:'For the last mailboat', ask:[4,5,7]}
];
const shifts = ['Spring','Summer','Autumn'];
const weather = ['Bright','Breezy','Rain','Bright','Rain','Breezy','Bright','Rain','Bright'];
function newGarden(){
  const stock = [[2,4],[1,1],[0,2],[-1,0],[1,3],[2,2],[0,1],[2,4],[0,2],[-1,0],[1,2],[0,0]];
  return {day:1, route:0, water:6, stamps:0, seeds:[4,3,2], basket:[1,0,1], harvests:0,
    beds:stock.map(([type,age],i)=>({type,age,wet:[1,2,0,1][i%4],tilled:true})), finished:false};
}
function season(g){ return Math.floor((g.day-1)/3)%3; }
function forecast(day){ return weather[(day-1)%9]; }
function canSend(g){ const route=routes[g.route]; return !!route && route.ask.every((n,i)=>g.basket[i]>=n); }
function tend(g,index,tool,seed){
  if(g.finished)return {text:'The last boat has sailed.'};
  const b=g.beds[index], c=crops[b.type];
  if(tool==='water'){
    if(b.wet>=2)return {text:'Soil is already soaked.'};
    if(!g.water)return {text:'Can empty. End day to refill.'};
    b.wet=2;g.water--;return {text:'Watered • holds for two nights',fx:'water'};
  }
  if(tool==='sow'){
    if(c)return {text:c.name+' already grows here.'};
    if(!b.tilled){b.tilled=true;return {text:'Soil loosened • sow here now',fx:'dig'};}
    if(!g.seeds[seed])return {text:'Out of seeds. Harvest or send a parcel.'};
    b.type=seed;b.age=0;b.tilled=true;g.seeds[seed]--;
    return {text:crops[seed].name+' sown',fx:'sow'};
  }
  if(!c)return {text:'Open bed • choose Sow and a seed.'};
  if(b.age<c.days)return {text:c.name+' • '+(c.days-b.age)+' watered night(s) to harvest'};
  const bonus=season(g)===b.type?1:0, amount=c.yield+bonus;
  g.basket[b.type]+=amount;g.seeds[b.type]++;g.harvests+=amount;
  b.type=-1;b.age=0;b.tilled=false;
  return {text:'+'+amount+' '+c.short+' • +1 seed'+(bonus?' • in season!':''),fx:'harvest'};
}
function endDay(g){
  if(g.finished)return '';
  if(g.day===9){g.finished=true;return 'The last mailboat has sailed.';}
  g.day++;const rain=forecast(g.day)==='Rain';let grown=0;
  for(const b of g.beds){
    if(b.wet && b.type>=0 && b.age<crops[b.type].days){b.age++;grown++;}
    b.wet=rain?2:Math.max(0,b.wet-1);
  }
  g.water=6;return 'Day '+g.day+' • '+grown+' beds grew'+(rain?' • rain soaked every bed':' • can refilled');
}
function sendParcel(g){
  if(g.finished || !canSend(g))return false;
  const order=routes[g.route];
  order.ask.forEach((n,i)=>{g.basket[i]-=n;g.seeds[i]++;});
  g.stamps+=3;g.route++;if(g.route===routes.length)g.finished=true;
  return true;
}
