// Coordinates refer only to the eye strip of audrey-3d-playful-cutout.png.
// The portrait underneath remains a static image, including on click.
function portraitEyes(host) {
  const img=host.querySelector('img');
  const surface=document.createElement('canvas');
  const g=surface.getContext('2d');
  if(!g) return {tick(){},reset(){}};
  const W=1773,H=1831,ox=550,oy=515;
  const left=60, top=108;
  surface.width=610; surface.height=158;
  Object.assign(surface.style,{
    left:(ox+left)*100/W+'%', top:(oy+top)*100/H+'%',
    width:surface.width*100/W+'%', height:surface.height*100/H+'%'
  });
  surface.className='gaze';
  surface.setAttribute('aria-hidden','true');
  host.appendChild(surface);
  g.translate(-left,-top);

  // Outer corner to inner corner, at equal horizontal intervals.
  const eyes=[
    {side:1, outer:112,inner:261,cx:192,cy:188,r:42.7,
     upper:[198,181,169,162,159,159,162,169,181,198,218],
     lower:[198,215,224,228,229,228,226,223,220,218,218],
     colors:['#8c5043','#f0e4db','#fff6f2','#e7d4d0','#ae8177'],
     skin:['#f79f73','#ef9771','#f3a883','#f6b590','#efa47d']},
    {side:-1,outer:611,inner:454,cx:522,cy:184,r:43.7,
     upper:[192,174,162,155,152,151,154,160,171,190,215],
     lower:[192,205,213,218,220,220,219,218,216,215,215],
     colors:['#905653','#d4d0e1','#ebecfb','#dbcbca','#995e51'],
     skin:['#cf887a','#e59b80','#f0ac8a','#f8b78e','#ed9b75']}
  ];
  const clamp=t=>Math.max(0,Math.min(1,t));
  const smooth=t=>t*t*(3-2*t);
  function curve(arr,t){
    const u=clamp(t)*10,k=Math.min(9,Math.floor(u)),v=u-k;
    const a=arr[Math.max(0,k-1)],b=arr[k],c=arr[k+1],d=arr[Math.min(10,k+2)];
    return b+.5*v*((c-a)+v*((2*a-5*b+4*c-d)+v*(-a+3*b-3*c+d)));
  }
  const X=(e,t)=>e.outer+(e.inner-e.outer)*t;
  const Y=(e,t,blink)=>curve(e.upper,t)*(1-blink)+curve(e.lower,t)*blink;
  function trace(path,e,blink,back=false){
    for(let j=0;j<=60;j++){
      const t=back?1-j/60:j/60;
      path.lineTo(X(e,t),Y(e,t,blink));
    }
  }
  function gradient(c,e,values){
    const f=c.createLinearGradient(e.outer,0,e.inner,0);
    values.forEach((color,i)=>f.addColorStop(i/(values.length-1),color));
    return f;
  }
  // Cached soft-edged skin under the upper lashes, confined to each socket.
  function lid(e){
    const pad=document.createElement('canvas');
    pad.width=surface.width; pad.height=surface.height;
    const c=pad.getContext('2d');
    c.translate(-left,-top);
    const shape=new Path2D();
    shape.moveTo(e.outer-37*e.side,e.upper[0]+5);
    for(let j=0;j<=60;j++){
      const t=j/60;
      shape.lineTo(X(e,t)-e.side*14*(1-t),Y(e,t,0)-16-28*(1-t)-9*Math.sin(Math.PI*t));
    }
    shape.lineTo(e.inner+e.side*3,e.upper[10]+4);
    for(let j=60;j>=0;j--){
      const t=j/60;
      shape.lineTo(X(e,t),curve(e.lower,t)+7);
    }
    shape.closePath();
    c.filter='blur(6px)';
    c.fillStyle='#fff';c.fill(shape);
    c.filter='none';
    c.globalCompositeOperation='source-in';
    c.fillStyle=gradient(c,e,e.skin);c.fillRect(left,top,pad.width,pad.height);
    c.globalCompositeOperation='source-atop';
    const glow=c.createRadialGradient(e.cx,182,0,e.cx,186,74);
    glow.addColorStop(0,'#ffdfbfa8');glow.addColorStop(.64,'#ffa5834a');glow.addColorStop(1,'#a0342025');
    c.fillStyle=glow;c.fillRect(left,top,pad.width,pad.height);
    // Subtle crease stays above the moving lash line.
    const crease=new Path2D();
    for(let j=0;j<=60;j++){
      const t=j/60;
      crease.lineTo(X(e,t),curve(e.upper,t)-9*Math.sin(Math.PI*t));
    }
    c.strokeStyle=gradient(c,e,['#91311600','#a3452336','#88301653','#7a2c155c','#87231000']);
    c.lineWidth=3.4;c.filter='blur(2.1px)';c.stroke(crease);
    return pad;
  }
  for(const e of eyes)e.lid=lid(e);
  function lashes(e,b){
    const p=new Path2D();
    const y=t=>Y(e,t,b)-1-1.2*b*Math.sin(Math.PI*t);
    p.moveTo(e.outer-22*e.side,y(0)-6);
    p.quadraticCurveTo(e.outer-10*e.side,y(0),e.outer,y(0)-5);
    for(let j=0;j<=60;j++){
      const t=j/60,thick=(1-t)*6+Math.sin(Math.PI*t)*3;
      p.lineTo(X(e,t),y(t)-thick);
    }
    for(let j=60;j>=0;j--){
      const t=j/60;
      p.lineTo(X(e,t),y(t)+2.2*(1-t)+Math.sin(Math.PI*t)*1.9);
    }
    p.closePath();
    g.save();
    g.shadowColor='#862e22b0';g.shadowBlur=6;g.shadowOffsetY=-3;
    g.fillStyle=gradient(g,e,['#672517','#290708','#270303','#49130b','#9c3921']);
    g.fill(p);
    g.shadowBlur=0;g.shadowOffsetY=0;
    for(let j=0;j<17;j++){
      const t=j*.043, u=X(e,t),v=y(t)-3;
      const len=(1-t)*(18+3*Math.sin(j*4.2));
      const d=e.side*len, lift=len*(.44+.92*t-1.02*b);
      const lash=new Path2D();
      lash.moveTo(u+e.side*3,v-1);
      lash.quadraticCurveTo(u-d*.57,v+1,u-d,v-lift);
      lash.quadraticCurveTo(u-d*.56,v+2,u-e.side*2,v+2);
      g.fillStyle='rgba(53,9,5,'+(.87-t*.62)+')';
      g.fill(lash);
    }
    g.restore();
  }
  function drawEye(e,dx,dy,b){
    if(b>0){
      g.save();g.globalAlpha=smooth(clamp(b*6));g.drawImage(e.lid,left,top);g.restore();
    }
    if(b<1){
      g.save();
      const opening=new Path2D();
      trace(opening,e,b);trace(opening,e,1,true);opening.closePath();
      g.clip(opening);
      g.fillStyle=gradient(g,e,e.colors);
      g.fillRect(left,top,surface.width,surface.height);
      const x=e.cx+dx,y=e.cy+dy;
      // Copy the original iris and its catchlights at 1:1, no rescaling.
      g.save();
      g.beginPath();g.arc(x,y,e.r,0,2*Math.PI);g.clip();
      g.fillStyle='#421408';g.fillRect(x-47,y-47,94,94);
      const start=e.cy-39,end=e.side===1?227:220;
      g.drawImage(img,ox+e.cx-47,oy+start,94,end-start,x-47,start+dy,94,end-start);
      g.restore();
      g.strokeStyle='#2a0707bd';g.lineWidth=1.55;
      g.beginPath();g.arc(x,y,e.r,0,Math.PI*2);g.stroke();
      const shadow=new Path2D();trace(shadow,e,b);
      g.strokeStyle='#310e0bbb';g.lineWidth=3.5;
      g.shadowBlur=8;g.shadowOffsetY=3;g.shadowColor='#310202d4';g.stroke(shadow);
      g.shadowBlur=15;g.shadowOffsetY=6;g.stroke(shadow);
      g.restore();
    }
    if(b>0){g.save();g.globalAlpha=smooth(clamp(7*b));lashes(e,b);g.restore()}
  }
  let x=0,y=0,dirty=false,blinkAt=0,prior=-1;
  function reset(){
    if(dirty)g.clearRect(left,top,surface.width,surface.height);
    dirty=false;blinkAt=x=y=0;prior=-1;
  }
  function tick(now,dt,point,box){
    if(img.naturalWidth!==W||img.naturalHeight!==H||!box.width)return;
    if(!blinkAt)blinkAt=now+1750+Math.random()*1200;
    const elapsed=now-blinkAt;
    // Fast closure, brief contact, slower reopening.
    let blink=0;
    if(elapsed>=0){
      if(elapsed<87)blink=smooth(elapsed/87);
      else if(elapsed<124)blink=1;
      else if(elapsed<284)blink=1-smooth((elapsed-124)/160);
      else blinkAt=now+2900+Math.random()*3700;
    }
    const dx=point?(point.x-box.left-box.width*.512)/(box.width*.54):0;
    const dy=point?(point.y-box.top-box.height*.383)/(box.height*.58):0;
    const len=Math.sqrt(.6+dx*dx+dy*dy);
    const weight=1-Math.exp(-dt/(point?83:145));
    const tx=dx/len*12,ty=dy/len*5.5;
    const nx=x+(tx-x)*weight,ny=y+(ty-y)*weight;
    if(Math.abs(nx-x)+Math.abs(ny-y)<.007&&prior===blink&&(!dirty||point))return;
    x=nx;y=ny;prior=blink;
    g.clearRect(left,top,surface.width,surface.height);
    dirty=blink>0||Math.abs(x)+Math.abs(y)>.12;
    if(dirty){
      surface.style.opacity=String(smooth(clamp(Math.max(blink*12,Math.hypot(x,y)/2.2))));
      for(const e of eyes)drawEye(e,x,y,blink);
    }
  }
  return {tick,reset};
}
