const FIELD_W=840, FIELD_H=500;
const ink='#304c40', deep='#224b45';
function poly(p,points,fill,edge='',w=2){
  p.beginPath();p.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)p.lineTo(points[i],points[i+1]);
  p.closePath();if(fill){p.fillStyle=fill;p.fill();}
  if(edge){p.strokeStyle=edge;p.lineWidth=w;p.stroke();}
}
function ellipse(p,x,y,rx,ry,color,angle=0,edge='',w=1){
  p.beginPath();p.ellipse(x,y,rx,ry,angle,0,Math.PI*2);p.fillStyle=color;p.fill();
  if(edge){p.lineWidth=w;p.strokeStyle=edge;p.stroke();}
}
function stroke(p,points,color,w=1){
  p.beginPath();p.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)p.lineTo(points[i],points[i+1]);
  p.strokeStyle=color;p.lineWidth=w;p.stroke();
}
function curve(p,points,color,w=1){
  p.beginPath();p.moveTo(points[0],points[1]);p.bezierCurveTo(...points.slice(2,8));p.lineWidth=w;p.strokeStyle=color;p.stroke();
}
function rng(s){return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);}
function circle(p,x,y,r,c){ellipse(p,x,y,r,r,c);}
function gull(p,x,y,k,col){
  curve(p,[x-10*k,y-1*k,x-5*k,y-4*k,x-2*k,y-1*k,x,y+2*k],col,1.7*k);
  curve(p,[x,y+2*k,x+2*k,y-2*k,x+5*k,y-5*k,x+9*k,y-5*k],col,1.7*k);
}
function drawLighthouse(p){
  p.save();p.translate(680,127);
  poly(p,[-18,5,-12,-66,10,-66,20,5],'#f9e8be',deep);
  poly(p,[-15,-31,-14,-46,13,-46,15,-32],'#cc624c');
  poly(p,[6,-65,10,-65,20,5,11,5],'#b09c7a');
  poly(p,[-15,-62,-15,-68,14,-68,14,-62],'#3f6253',deep);
  poly(p,[-10,-68,-10,-83,9,-83,9,-68],'#e9c36c',deep,1.5);
  stroke(p,[-4,-82,-4,-69,3,-69,3,-82],deep,1);
  poly(p,[-15,-83,0,-94,15,-83],'#b95346',deep);
  stroke(p,[0,-94,0,-100],deep,2);circle(p,0,-99,2,'#b96844');
  for(const y of [-55,-22]){p.fillStyle=deep;p.fillRect(-4,y,5,8);}
  poly(p,[-49,4,-49,-10,-27,-20,-11,-10,-11,5],'#e9d6ad',deep);
  poly(p,[-54,-9,-33,-24,-9,-12,-13,-7,-33,-17,-48,-7],'#ab5a47',deep,1.4);
  p.fillStyle=deep;p.fillRect(-36,-6,6,11);p.restore();
}
function grass(p,x,y,s,color){
  stroke(p,[x-3*s,y-5*s,x,y,x+2*s,y-8*s],color,1.4*s);
  stroke(p,[x,y,x+5*s,y-3*s],color,1.2*s);
}
function wildflower(p,x,y,s,t){
  const hue=t?'#f4ce74':'#fff1cd';
  curve(p,[x,y,x+1*s,y-8*s,x-4*s,y-11*s,x-2*s,y-18*s],'#446c4d',1.5*s);
  ellipse(p,x-3*s,y-7*s,4*s,1.4*s,'#64824d',.6);
  for(let k=0;k<5;k++){let a=k*1.256;ellipse(p,x-2*s+Math.cos(a)*3*s,y-18*s+Math.sin(a)*3*s,2.9*s,1.6*s,hue,a);}
  circle(p,x-2*s,y-18*s,1.8*s,'#bc833c');
}
function cloud(p,x,y,s){
  const col='#f6eacf';
  ellipse(p,x,y,46*s,5*s,col);
  ellipse(p,x-7*s,y-4*s,17*s,8*s,col);
  ellipse(p,x+9*s,y-5*s,13*s,10*s,col);
}
function cliff(p,pts,face,top){
  poly(p,pts,face);
  const ridge=pts.slice(0,-4);
  stroke(p,ridge,top,5);
}
function drawCoast(seasonIndex,rain){
  const c=document.createElement('canvas');c.width=FIELD_W*2;c.height=FIELD_H*2;
  const p=c.getContext('2d');p.scale(2,2);p.lineCap='round';p.lineJoin='round';
  const r=rng(911), sky=rain?'#b4c9bb':['#a9d3c7','#b1d2cc','#e5cca7'][seasonIndex];
  p.fillStyle=sky;p.fillRect(0,0,840,500);
  circle(p,136,55,28,rain?'#e3dec4':'#ffe5a8');cloud(p,198,63,.74);cloud(p,442,33,1.12);cloud(p,65,31,.55);cloud(p,769,52,.8);
  poly(p,[0,111,49,98,73,96,110,83,157,79,204,94,241,95,271,110,329,103,370,88,408,91,433,104,482,111,520,127,0,148],'#88afa1');
  poly(p,[0,121,53,106,96,106,130,96,172,100,233,113,277,118,310,111,364,106,403,110,475,124,0,143],'#709d91');
  p.fillStyle=rain?'#75a9a4':'#73b5b1';p.fillRect(0,123,840,113);
  for(let i=0;i<210;i++){const x=r()*840,y=125+r()*98,l=(2+r()*22)*(y/180);stroke(p,[x,y,x+l,y],i%4?'#a1ccc0':'#dce2c5',.6+r()*1.2);}
  cliff(p,[338,157,383,147,422,137,467,140,493,131,545,128,582,117,615,123,655,107,694,107,740,98,785,103,840,84,840,159,338,170],'#789385','#9ab39a');
  cliff(p,[545,152,579,140,598,139,621,128,648,129,665,121,691,118,731,111,762,115,792,110,840,107,840,153,545,164],'#d0b58b','#a1ae77');
  for(let i=0;i<88;i++){
    let x=609+r()*235,y=132+r()*17;
    stroke(p,[x,y,x-3-r()*5,y+3+r()*7],i%3?'#b2a580':'#8f9f82',1);
  }
  drawLighthouse(p);
  for(const g of [[285,44,.9],[310,41,.56],[575,68,.68],[540,52,.43],[340,53,.4]])gull(p,...g,'#496d63');
  for(const [x,y] of [[475,153],[506,150],[542,144]]){
    stroke(p,[x-4,y,x+5,y],'#d4e3c8',1.2);stroke(p,[x+6,y+2,x+13,y+2],'#bad7c4',.8);
  }
  const grassTone=['#a7b578','#afba73','#c8b271'][seasonIndex];
  poly(p,[0,169,33,168,54,176,89,172,126,178,187,176,235,182,298,174,343,181,407,176,471,180,506,169,555,169,600,150,639,147,683,155,733,147,790,142,840,151,840,500,0,500],grassTone);
  for(let i=0;i<1900;i++){
    let x=r()*840,y=178+r()*322,s=.4+(y-160)/430;
    if(i%6===0)grass(p,x,y,s,'#82975e');
    else stroke(p,[x,y,x+1+r()*5,y-1],i%3?'#bfc087':'#91a56b',.75);
  }
  for(const [x,y] of [[3,178],[58,181],[117,184],[177,184],[239,187],[299,184],[358,187],[421,185],[481,185],[544,180],[603,169],[660,167],[721,162],[780,157],[837,158]]){
    stroke(p,[x,y-12,x,y+10],'#8e7050',5);stroke(p,[x-1,y-12,x-1,y+7],'#e0be86',2);
  }
  curve(p,[0,167,166,177,398,185,555,168],'#8c8966',2);
  curve(p,[555,168,658,155,735,148,840,144],'#8c8966',2);
  // The winding delivery path divides the garden from the cliff-edge flower meadow.
  const path=[620,169,655,167,687,190,732,228,747,267,785,292,840,311,840,500,695,500,694,455,713,405,716,354,700,299,675,249,661,210];
  poly(p,path,'#d1b889');
  for(let i=0;i<220;i++){let x=700+r()*140,y=325+r()*175;stroke(p,[x,y,x+2+r()*4,y-1],'#bba57a',.9);}
  for(let i=0;i<145;i++){
    let x=r()*840,y=179+r()*317;
    if((x<65 || x>770 || y>476 || y<204) && !(x>620&&x<750&&y<245))
      wildflower(p,x,y,.38+(y-160)/460,i%3===0);
  }
  // Small irregular paper fibers give painted shapes a shared printed surface.
  for(let i=0;i<17000;i++){
    p.fillStyle=i%2?'rgba(255,241,193,.10)':'rgba(57,76,58,.055)';
    p.fillRect(r()*840,r()*500,r()*1.8+.25,.45+r());
  }
  return c;
}
