const rows=[
  {left:136,right:633,back:228,front:263},
  {left:96,right:663,back:312,front:354},
  {left:46,right:697,back:406,front:458}
];
function plotCenter(index){
  const row=rows[Math.floor(index/4)],col=index%4;
  return {x:row.left+(col+.5)*(row.right-row.left)/4,y:(row.back+row.front)/2};
}
function bedAt(x,y){
  let best=-1,distance=Infinity;
  for(let i=0;i<12;i++){
    let t=plotCenter(i),dx=(x-t.x)/((rows[Math.floor(i/4)].right-rows[Math.floor(i/4)].left)/8),dy=(y-t.y)/55;
    let score=dx*dx+dy*dy;
    if(Math.abs(dx)<1.02 && y>t.y-59 && y<t.y+28 && score<distance){best=i;distance=score;}
  }
  return best;
}
function drawBed(p,row,rIndex,g,selected,time){
  const {left:l,right:r,back:t,front:b}=row;
  const rgen=rng(73+rIndex),width=(r-l)/4;
  const backLeft=l+12,backRight=r-12;
  poly(p,[backLeft-6,t-7,backRight,t-7,r+8,b+7,l-8,b+7],'rgba(52,66,43,.25)');
  poly(p,[backLeft,t-7,backRight,t-7,r+4,b,l-4,b],'#b89161','#655c43',2);
  poly(p,[backLeft,t-2,backRight,t-2,r-2,b-2,l+2,b-2],'#916c4e','#6c5943',1.5);
  for(let j=0;j<4;j++){
    const idx=rIndex*4+j,bed=g.beds[idx],c=plotCenter(idx);
    const x0=backLeft+(backRight-backLeft)*j/4,x1=backLeft+(backRight-backLeft)*(j+1)/4;
    const x2=l+width*(j+1),x3=l+width*j;
    poly(p,[x0+2,t,x1-2,t,x2-2,b-3,x3+2,b-3],['#ad835b','#89674d','#68594b'][bed.wet]);
    for(let k=0;k<28;k++){
      const x=c.x+(rgen()-.5)*(width-13),y=t+2+rgen()*(b-t-8),a=rgen();
      stroke(p,[x,y,x+2+a*5,y-.4],bed.wet===2?'#827265':a>.5?'#ba916b':'#765d49',.7+a);
    }
    for(let u=0;u<4;u++){
      let x=c.x-width*.35+u*width*.2;
      curve(p,[x,t+3,x-4,t+12,x-6,b-12,x-9,b-5],bed.wet===2?'#594e46':'#806246',.95);
    }
    if(idx===selected){
      const f=4+Math.sin(time*.003);
      for(const [cx,cy,a,d] of [[x0+4,t+3,1,1],[x1-4,t+3,-1,1],[x2-5,b-4,-1,-1],[x3+5,b-4,1,-1]]){
        stroke(p,[cx+a*(9+f),cy,cx,cy,cx+a*1.2,cy+d*7],'#fff0af',2.5);
      }
    }
    if(bed.type<0){
      for(let a=-1;a<=1;a++){
        if(bed.tilled)ellipse(p,c.x+a*20,c.y,4,1.8,'#6e5644');
        else poly(p,[c.x+a*18-6,c.y+4,c.x+a*18-4,c.y-1,c.x+a*18+1,c.y-3,c.x+a*18+6,c.y+3],'#765e4c');
      }
    }
  }
  poly(p,[l-5,b-2,r+4,b-2,r+3,b+8,l-4,b+8],'#b48d61','#695c44',1.5);
  stroke(p,[l-2,b+1,r+1,b+1],'#dec092',1.6);
  for(let j=0;j<=8;j++){let x=l+(r-l)*j/8;circle(p,x,b+3,1.4,'#766448');}
  for(let j=0;j<4;j++){
    const idx=rIndex*4+j,bed=g.beds[idx],c=plotCenter(idx);if(bed.type<0)continue;
    const s=.77+rIndex*.14;
    const grouping=bed.type===2?[[-18,-2,.79],[13,3,1.07]]:bed.type===1?[[-13,-1,.86],[12,3,1.02]]:[[-22,-3,.84],[18,-3,.84],[0,5,1.04]];
    for(const [dx,dy,ss] of grouping){
      ellipse(p,c.x+dx*s+3,c.y+dy*s+4,13*s,3*s,'rgba(51,52,39,.25)');
      plant(p,bed.type,bed.age,c.x+dx*s,c.y+dy*s,ss*s);
    }
  }
  const x=l-17,y=b+1;
  stroke(p,[x+2,y-2,x+1,y+10],'#755f44',3);
  poly(p,[x-10,y-17,x+11,y-18,x+10,y-3,x-11,y-2],'#ead7a5','#876d4e',1.4);
  p.font='bold 10px Georgia';p.textAlign='center';p.fillStyle='#635d47';p.fillText(['I','II','III'][rIndex],x,y-6);
}
function mailbox(p,x,y){
  p.save();p.translate(x,y);stroke(p,[-1,1,-1,-34],'#725e48',6);
  poly(p,[-14,-53,9,-54,17,-47,16,-32,-14,-31],'#bd5948',deep,1.8);
  poly(p,[-14,-53,-4,-55,2,-50,2,-32,-14,-31],'#db795c',deep,1.3);
  stroke(p,[-10,-45,-2,-45],deep,2);stroke(p,[9,-43,9,-63,17,-63],'#e7b858',2.6);
  p.restore();
}
function createField(canvas){
  const p=canvas.getContext('2d');let cache,cacheKey='',last=0;
  let person={x:689,y:361},target={...person},effect=null,walker=0;
  function act(index,fx){
    let t=plotCenter(index);target={x:t.x+65,y:t.y+25};
    effect=fx?{kind:fx,at:performance.now(),...t}:null;
    if(fx==='water')person={...target};
  }
  function frame(time,g,selected){
    const dt=Math.min(50,time-last);last=time;
    const factor=1-Math.exp(-dt/130),dx=target.x-person.x,dy=target.y-person.y;
    person.x+=dx*factor;person.y+=dy*factor;if(Math.abs(dx)+Math.abs(dy)>1)walker+=dt*.014;
    const rainy=forecast(g.day)==='Rain',key=season(g)+'/'+rainy;
    if(key!==cacheKey){cache=drawCoast(season(g),rainy);cacheKey=key;}
    const dpr=Math.min(2,window.devicePixelRatio||1),w=Math.round(FIELD_W*dpr),h=Math.round(FIELD_H*dpr);
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    p.setTransform(dpr,0,0,dpr,0,0);p.lineCap='round';p.lineJoin='round';p.drawImage(cache,0,0,840,500);
    const phase=time*.00055;
    const bx=346+Math.sin(phase*.19)*48,by=137+Math.sin(phase)*.65;
    poly(p,[bx-12,by,bx+10,by,bx+5,by+4,bx-7,by+4],'#6b7364');
    poly(p,[bx-2,by-15,bx-2,by-1,bx-13,by-1],'#f9e8b7');poly(p,[bx,by-13,bx+7,by-1,bx,by-1],'#cb8062');
    mailbox(p,762,239);
    const elapsed=effect?time-effect.at:Infinity,pouring=effect?.kind==='water'&&elapsed<1100;
    let personDrawn=false;
    const figure=()=>{gardener(p,person.x,person.y,1.04+(person.y-350)/1000,pouring,walker);personDrawn=true;};
    rows.forEach((row,i)=>{if(!personDrawn && person.y<row.back)figure();drawBed(p,row,i,g,selected,time);});
    if(!personDrawn)figure();
    if(effect && elapsed<1150){
      const {x,y,kind}=effect,age=elapsed/1150;
      if(kind==='water'){
        for(let j=0;j<17;j++){let t=(age*2+j*.079)%1;
          let xx=x+5-21*t+Math.sin(j*7)*t*9,yy=y-34+t*t*40;
          stroke(p,[xx,yy,xx-1.5,yy+4],'#d7f0db',1.7);
        }
      }else{
        for(let j=0;j<10;j++){let a=j*.628;circle(p,x+Math.cos(a)*(5+20*age),y-11+Math.sin(a)*12*age-24*age,2*(1-age)+.4,kind==='sow'?'#c2d984':'#ffe4a0');}
      }
    }
    if(rainy){
      for(let j=0;j<52;j++){const x=(j*139+time*.08)%850,y=(j*113+time*.22)%510;stroke(p,[x,y,x-3,y+7],'rgba(238,246,225,.56)',1.3);}
    }
  }
  function reset(){person={x:689,y:361};target={...person};effect=null;walker=0;}
  return {act,frame,reset};
}
