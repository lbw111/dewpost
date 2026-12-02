function leaf(p,x,y,dx,dy,width,fill,vein='#486d4c'){
  const n=Math.hypot(dx,dy)||1,nx=-dy/n*width,ny=dx/n*width;
  p.beginPath();p.moveTo(x,y);
  p.bezierCurveTo(x+dx*.30+nx,y+dy*.30+ny,x+dx*.83+nx*.7,y+dy*.83+ny*.7,x+dx,y+dy);
  p.bezierCurveTo(x+dx*.69-nx,y+dy*.69-ny,x+dx*.29-nx*.60,y+dy*.29-ny*.60,x,y);
  p.fillStyle=fill;p.fill();p.lineWidth=1.15;p.strokeStyle=vein;p.stroke();
  stroke(p,[x,y,x+dx*.80,y+dy*.8],vein,.85);
}
function drawRadish(p,age){
  if(age>=2){
    p.beginPath();p.moveTo(-12,-1);p.bezierCurveTo(-14,-14,11,-16,13,-5);
    p.bezierCurveTo(14,4,3,9,0,12);p.bezierCurveTo(-5,8,-11,6,-12,-1);
    p.fillStyle='#d66056';p.fill();p.strokeStyle='#824d46';p.lineWidth=1.6;p.stroke();
    curve(p,[0,11,-1,15,3,15,3,18],'#ead6b2',1.8);
    curve(p,[-8,-2,-7,-6,-5,-7,-3,-7],'#ffad84',2.3);
  }
  const y=age===2?-10:-1,s=age===0?.43:age===1?.7:1;
  p.save();p.translate(0,y);p.scale(s,s);
  leaf(p,0,0,-22,-20,7,'#7c9958');leaf(p,0,0,17,-26,7,'#9eb466');
  leaf(p,0,0,-7,-35,8,'#5b8354');leaf(p,0,0,25,-12,6,'#6c995c');
  p.restore();
}
function peaFlower(p,x,y){
  ellipse(p,x-2,y-1,4,3,'#edd7be',-.8);ellipse(p,x+2,y,4,3,'#fcf0d7',.6);
  ellipse(p,x,y+2,3,2,'#d1a6ac');
}
function drawPea(p,age){
  let s=[.33,.56,.80,1][age];p.save();p.scale(s,s);
  if(age>0){stroke(p,[-12,3,-3,-62],'#ad956b',2);stroke(p,[13,3,6,-59],'#b19b70',2);stroke(p,[-7,-39,9,-37],'#d4bd88',1.5);}
  curve(p,[0,0,-12,-27,15,-36,3,-58],'#416b4e',2.6);
  for(const [x,y,d] of [[0,-8,-1],[-2,-19,1],[1,-31,-1],[5,-43,1],[4,-50,-1]]){
    leaf(p,x,y,d*17,-9,5.6,d>0?'#719357':'#7a9f68');
    leaf(p,x+d*5,y-3,d*3,-14,4,'#98ad70');
  }
  curve(p,[3,-56,10,-75,22,-60,13,-60],'#5a855c',1.6);
  if(age>=2){peaFlower(p,-11,-40);peaFlower(p,13,-48);}
  if(age===3){
    for(const [x,y,a] of [[-12,-33,.36],[10,-45,-.4],[9,-22,-.2]]){
      p.save();p.translate(x,y);p.rotate(a);
      p.beginPath();p.moveTo(0,0);p.bezierCurveTo(-7,5,-6,18,0,24);p.bezierCurveTo(6,16,5,6,0,0);
      p.fillStyle='#a4b966';p.fill();p.lineWidth=1.5;p.strokeStyle='#426947';p.stroke();
      for(let j=6;j<20;j+=5)circle(p,-.2,j,1.5,'#d5d992');p.restore();
    }
  }
  p.restore();
}
function sunFace(p,x,y,size){
  p.save();p.translate(x,y);p.scale(size,size);
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7;
    ellipse(p,Math.cos(a)*10,Math.sin(a)*10,8.8,3.4,i%2?'#efb849':'#f7cf67',a,'#b98134',.8);
  }
  circle(p,0,0,8.5,'#88552f');circle(p,-1,-1,6.4,'#784831');
  for(let i=0;i<13;i++){let a=i*2.4;circle(p,Math.cos(a)*Math.sqrt(i)*1.7,Math.sin(a)*Math.sqrt(i)*1.7,.8,'#d79b4d');}
  p.restore();
}
function drawSunbell(p,age){
  let s=[.27,.43,.63,.82,1][age];p.save();p.scale(s,s);
  curve(p,[0,0,4,-24,-6,-45,1,-62],'#4d7248',3.2);
  leaf(p,1,-17,-24,-15,7.4,'#719356');leaf(p,-1,-28,24,-17,7.5,'#90a557');
  if(age>=2)leaf(p,-1,-39,-18,-15,6,'#6b8b4e');
  if(age===4)sunFace(p,1,-62,1);
  if(age===3){ellipse(p,0,-59,7,10,'#a6a74f',.3,'#658148');ellipse(p,1,-62,5.5,6.5,'#e5b74e');}
  p.restore();
}
function plant(p,type,age,x,y,s=1){
  p.save();p.translate(x,y);p.scale(s,s);
  if(age===0){
    stroke(p,[0,1,-1,-7],'#577747',1.5);
    leaf(p,-1,-6,-8,-4,3,'#99b570');leaf(p,-1,-6,7,-6,3,'#a6bd75');
  }else if(type===0)drawRadish(p,age);else if(type===1)drawPea(p,age);else if(type===2)drawSunbell(p,age);
  p.restore();
}
function drawCan(p,x,y,s,tilt=0){
  p.save();p.translate(x,y);p.scale(s,s);p.rotate(tilt);
  curve(p,[6,-6,11,-27,-8,-28,-10,-8],deep,5.7);
  curve(p,[6,-6,11,-27,-8,-28,-10,-8],'#a2c2af',2.9);
  poly(p,[-8,4,-18,1,-30,-12,-34,-8,-21,10,-7,15],'#76a79c',deep,1.8);
  ellipse(p,-33,-10,7,3.5,'#aec9b3',-.85,deep,1.4);
  poly(p,[-13,-7,11,-7,14,13,11,17,-13,16,-16,12],'#6b9e90',deep,2);
  ellipse(p,-1,-7,12,3.5,'#b0cab3',0,deep,1.2);
  stroke(p,[-11,-1,-10,10,-6,12],'#c7d6b7',2);
  stroke(p,[-12,13,10,14],'#477969',1.8);
  p.restore();
}
function gardener(p,x,y,scale,watering,step){
  p.save();p.translate(x,y);p.scale(scale,scale);
  ellipse(p,2,2,29,7,'rgba(49,70,46,.23)');
  const stride=Math.sin(step)*3;
  poly(p,[-13,-33,-1,-33,-3,-5+stride,-13,-3+stride],'#485a55',deep,2);
  poly(p,[0,-34,13,-32,18,-6-stride,6,-5-stride],'#61776a',deep,2);
  poly(p,[-14,-8+stride,-3,-9+stride,-3,-1+stride,-18,0+stride,-19,-4+stride],'#855b43',deep);
  poly(p,[6,-8-stride,17,-9-stride,20,-3-stride,17,0-stride,3,-1-stride],'#916649',deep);
  poly(p,[-14,-61,-2,-64,12,-61,18,-36,11,-29,-13,-31,-17,-36],'#dfae54',deep,2.2);
  poly(p,[-7,-59,-3,-54,5,-54,8,-61,11,-60,11,-43,15,-32,-11,-31,-11,-49],'#627f74',deep,1.6);
  poly(p,[-6,-45,5,-45,4,-39,-2,-37,-6,-40],'#8caaa0','#49685e',1);
  poly(p,[11,-62,20,-57,23,-43,15,-41,9,-53],'#d1a153',deep,1.5);
  poly(p,[14,-48,21,-49,21,-41,13,-34,8,-38],'#b17d51',deep,1.3);
  ellipse(p,-2,-76,15.5,19,'#c9956b',0,deep,2);
  poly(p,[-14,-78,-16,-73,-19,-71,-15,-69,-14,-65,-8,-62,1,-62,4,-69,-1,-77],'#d7a17a');
  poly(p,[2,-87,13,-84,15,-74,12,-65,6,-62,3,-66,4,-74,-1,-77],'#664c3c');
  circle(p,-10,-76,1.45,'#354b40');stroke(p,[-15,-68,-11,-67],'#965c4b',1.2);
  poly(p,[-14,-63,-7,-60,6,-64,9,-60,-2,-53,-9,-57],'#b75240',deep,1.2);
  poly(p,[4,-61,16,-60,23,-55,12,-56,7,-53],'#ca6542',deep,1);
  ellipse(p,0,-92,17,12,'#e1b66c',-.1,deep,1.8);
  poly(p,[-16,-89,13,-91,17,-85,-16,-83],'#ae553e',deep,1);
  ellipse(p,-3,-84,26,5.5,'#eace91',-.12,deep,1.7);
  curve(p,[-16,-92,-8,-97,0,-99,8,-97],'#ba935b',1);
  // The hand closes around the upper arc of the watering-can handle.
  const lift=watering?-4:0;
  drawCan(p,-26,-37+lift,1.05,watering?-.32:0);
  poly(p,[-10,-60,-16,-60,-21,-51+lift,-26,-53+lift,-30,-48+lift,-20,-45+lift,-14,-46+lift,-7,-54],'#deb05b',deep,1.8);
  ellipse(p,-26,-53+lift,4.5,3.8,'#d29a71',-.3,deep,1);
  p.restore();
}
