/* Original portraits stay underneath. The hand rotates as one piece;
   the bow and fingers share a single translation along the bow hair. */
function portraitGestures(portrait,tags){
  const actors=tags.map(t=>t.querySelector('.side-avatar'));
  function layer(host,w,h,cls) {
    const el=document.createElement('canvas')
    el.width=w; el.height=h;el.className=cls;el.hidden=true
    el.setAttribute('aria-hidden','true')
    host.insertBefore(el,host.firstChild)
    return el.getContext('2d')
  }
  function paint(c,p,style){ c.fillStyle=style;c.fill(new Path2D(p)) }
  function stroke(c,p,style,w){
    c.strokeStyle=style;c.lineWidth=w;c.stroke(new Path2D(p))
  }
  function grad(c,x,y,u,v,...colors){
    let g=c.createLinearGradient(x,y,u,v)
    colors.forEach((s,j)=>g.addColorStop(j/(colors.length-1),s))
    return g
  }
  function clip(c,path,fn){
    c.save();c.clip(new Path2D(path));fn();c.restore()
  }
  function plate(width){
    let el=document.createElement('canvas')
    el.width=el.height=width
    return el.getContext('2d')
  }
  function wave(img){
    const base=plate(832)
    base.drawImage(img,0,0);base.translate(30,300)
    const cuff='M81 228 Q87 223 91 232 L150 256 Q157 259 160 254 L175 286 L66 286Z'
    const fingers='M88 236 C86 217 85 185 86 159 L78 101 C76 83 91 81 95 100 L105 149 Q109 151 109 139 L112 71 C113 54 131 54 131 70 L129 137 Q130 142 133 139 L145 63 C149 45 166 49 164 66 L156 143 Q158 149 160 144 L176 81 C181 61 195 64 193 84 L183 151 Q179 185 185 192 L210 165 C233 142 246 163 228 179 C209 201 202 215 186 230 Q174 242 149 257 L144 270 L85 247Z'
    clip(base,'M75 224 L64 66 Q116 36 177 41 L195 61 L199 91 L191 126 L204 153 L236 150 L243 165 L224 199 L198 229 L170 255 L150 265 L83 230Z',()=>{
      base.fillStyle=grad(base,60,92,184,221,'#101222','#131629','#2a1d2b')
      base.fillRect(50,25,212,254)
      for(let j=0;j<12;j++){
        base.beginPath()
        base.arc(100+(j*43)%83,70+(j*53)%137,j%4===0?2.2:1,0,Math.PI*2)
        base.fillStyle=j%3?'#ffdd8a83':'#ffeeca47';base.fill()
      }
      paint(base,'M193 30 Q191 99 197 152 Q215 180 188 212 L168 259 L244 253 L252 122Z','#100b0c')
      for(let j=0;j<6;j++)stroke(base,'M'+(231+j*4)+' 145 Q'+(222+j*3)+' 203 '+(174+j*4)+' 247','#63443291',1.3)
    })
    return (c,t)=>{
      c.drawImage(base.canvas,0,0)
      c.save();c.translate(30,300)
      c.save();c.translate(119,242);c.rotate(t);c.translate(-119,-242)
      const skin=grad(c,93,234,160,261,'#ffdfb6','#f4b992','#995043')
      paint(c,'M90 222 L149 242 L145 274 L91 252Z',skin)
      clip(c,fingers,()=>c.drawImage(img,-30,-300))
      c.restore()
      paint(c,'M89 229 Q124 243 153 252 L145 260 L89 245Z',grad(c,89,232,151,254,'#ffe7c6','#f3ad8b','#ac6744'))
      clip(c,cuff,()=>c.drawImage(img,-30,-300))
      c.restore()
    }
  }

  function cello(img){
    const base=plate(1216)
    base.drawImage(img,0,0);base.translate(180,380)
    const reach='M79 279 L119 279 Q120 260 145 241 Q145 199 191 183 L222 176 Q262 193 254 230 L215 246 L205 260 L211 326 L228 332 L219 361 L89 323Z'
    clip(base,reach,()=>{
      base.fillStyle=grad(base,83,200,218,325,'#021832','#011630','#031532')
      base.fillRect(70,164,205,235)
      paint(base,'M211 170 Q207 267 252 258 L296 226 L290 146Z',grad(base,219,169,251,242,'#91412a','#5a1407','#481409'))
    })
    // Reveal the wood, strings and skirt from either side of the resting bow.
    // Resample a narrow strip in bow-aligned coordinates. The hidden area
    // follows the grain of the cello rather than copying a second bridge.
    const strip=plate(560)
    strip.setTransform(1,.0,0,1,16,70)
    strip.transform(1/1.132,-.33/1.132,.4/1.132,1/1.132,0,0)
    strip.drawImage(img,-370,-700)
    const surface=plate(560)
    surface.fillStyle=grad(surface,0,0,0,43,'#fff','#ffffff95','#0000')
    surface.fillRect(0,0,560,43)
    surface.globalCompositeOperation='source-in'
    surface.drawImage(strip.canvas,0,58,560,5,0,0,560,43)
    base.save()
    base.translate(190,320);base.transform(1,.33,-.4,1,0,0)
    base.drawImage(strip.canvas,16,103,464,4,16,-6,464,38)
    base.drawImage(surface.canvas,60,0,418,43,60,-6,418,38)
    base.restore()
    clip(base,'M625 460 Q655 470 652 512 L702 520 L702 441 L620 441Z',()=>base.drawImage(img,-180,-380))
    paint(base,'M272 343 L301 360 L331 387 L318 414 L268 394Z','#041631')
    for(let j=0;j<4;j++){
      const x=356+j*13
      stroke(base,'M'+x+' '+(369+j*4)+' l-19 40','#5c382b',2.8)
      stroke(base,'M'+(x+.9)+' '+(369+j*4)+' l-19 40','#ffe0b7a8',1.4)
    }
    const bow='M81 282 L123 295 L190 321 L216 330 L211 343 L182 333 L178 343 L95 320 L101 294 L81 291Z'
    const ribbon='M102 318 L627 487 L626 495 L102 322Z'
    const hand='M149 242 Q168 225 196 246 C203 263 210 285 196 301 L190 333 Q188 349 173 344 L168 341 Q162 351 154 339 Q142 348 136 324 Q112 324 124 284 Q127 263 149 242Z'
    return (c,t)=>{
      c.drawImage(base.canvas,0,0)
      c.save();c.translate(180,380)
      // The sleeve aperture stays put. A rounded forearm joins it to the wrist.
      const dx=t,dy=t*.335
      const wx=172+dx,wy=246+dy
      const ex=193+dx*.55,ey=209+dy*.72
      const arm='M219 176 Q'+ex+' '+(ey-28)+' '+(ex-23)+' '+(ey-11)+
        ' Q'+(ex-38)+' '+ey+' '+(wx-24)+' '+(wy+4)+
        ' Q'+wx+' '+(wy+17)+' '+(wx+24)+' '+(wy+4)+
        ' Q'+(ex+13)+' '+(ey+32)+' 255 226 Q249 179 219 176Z'
      paint(c,arm,grad(c,ex-16,ey-21,ex+18,ey+38,'#ffe6c3','#ffc297','#e88059','#9a301d'))
      c.translate(dx,dy)
      paint(c,ribbon,grad(c,105,319,622,490,'#c8a98c','#ffe2c2','#f4c5aa','#fff0dd'))
      stroke(c,'M184 326 Q427 420 623 470 Q635 471 633 492','#4c120e',10)
      stroke(c,'M191 324 Q430 415 625 468','#a4442d',2.4)
      paint(c,'M621 471 Q634 476 621 493 L648 498 L646 493 Q640 492 639 478 Q636 464 621 466Z','#480f0b')
      clip(c,bow,()=>c.drawImage(img,-180,-380))
      clip(c,hand,()=>c.drawImage(img,-180,-380))
      const wrist=c.createRadialGradient(171,247,4,171,247,25)
      wrist.addColorStop(0,'#ffcca4');wrist.addColorStop(1,'#ffc89c00')
      c.fillStyle=wrist;c.fillRect(148,221,48,54)
      c.restore()
    }
  }
  const players=actors.map((el,i)=>({
    image:el.querySelector('img'),ctx:layer(el,600,600,'gesture'),
    start:null, render:null, duration:i?2460:1670, width:i?1216:832
  }))
  function start(i,now){
    const p=players[i-1]
    if(!p||!p.ctx||p.image.naturalWidth!==p.width)return
    if(p.start!==null&&now-p.start<p.duration-150)return
    if(!p.render)p.render=(i===1?wave:cello)(p.image)
    p.start=now
  }
  function pose(p,amount){
    const c=p.ctx,k=c.canvas.width/p.width
    c.setTransform(k,0,0,k,0,0);p.render(c,amount);c.canvas.hidden=false
  }
  function updatePlayers(now){
    players.forEach((p,i)=>{
      if(p.start===null)return
      const u=Math.max(0,(now-p.start)/p.duration)
      if(u>=1){p.ctx.canvas.hidden=true;p.start=null;return}
      const a=Math.sin(Math.PI*u)
      p.ctx.canvas.style.opacity=Math.min(1,u*32,(1-u)*32).toFixed(3)
      if(i===0){
        const s=Math.sin(u*Math.PI*5)
        pose(p,a**.62*(s*.234-.052))
      }else{
        const s=-Math.sin(u*Math.PI*4);pose(p,(s>0?41:62)*s*Math.min(1,a*2.8))
      }
    })
  }
  // A few tapered strands with fixed roots. The lower controls trail the
  // pointer impulse, so the free tips settle after the upper sections.
  const hair=layer(portrait,1549,1600,'strands')
  let wind=0,tip=0,speed=0,tipSpeed=0,prev=null
  function strand(c,pts,w,color){
    const [a,b,d,e,f,h,j,k]=pts
    c.beginPath();c.moveTo(a,b)
    c.bezierCurveTo(d-w,e,f-w*.56,h,j,k)
    c.bezierCurveTo(f+w*.56,h,d+w,e,a,b)
    c.fillStyle=color;c.fill();c.lineWidth=.55;c.strokeStyle=color;c.stroke()
  }
  function drawHair(){
    hair.setTransform(2,0,0,2,0,0);hair.clearRect(0,0,775,800)
    const left=-wind*.8, end=-tip*.93
    const sheen=grad(hair,0,280,0,719,'#17110e00','#937c60','#3b3431','#bdac8d','#4c434800')
    const lock=[182,272,164+left,409,165+end*1.31,521,136+end*.73,714]
    strand(hair,lock,7,'#0e0c0dfc')
    strand(hair,[181,282,162+left,409,163+end*1.31,521,136+end*.73,714],1.3,sheen)
    for(let i=0;i<9;i++){
      const a=i*1.13,s=Math.sin(i*.4),k=1.16-i*.048
      const points=[184+a,275+2*i,155+a+left*.75*k,390,166-2*s+a+end*1.5*k,536,146+a+end*.33*k,675+i*8]
      strand(hair,points,i%3===0?3:1.2,['#221b1bef','#09080afa','#251e19e8','#131215eb'][i%4])
      if(i===4)strand(hair,[points[0],points[1],points[2]-1,points[3],points[4]-1,points[5],points[6],points[7]],.68,sheen)
    }
    strand(hair,[181,295,154+left,443,147+1.7*end,582,133+end*.78,720],1.1,'#261c1cf5')
    strand(hair,[180,298,142+left,452,163+end*1.7,509,128+end*.82,687],.7,sheen)
    for(let i=0;i<7;i++){
      const a=i*.65,k=1+i/12
      strand(hair,[602-a,235,633-a+wind*.57,353,612-a+tip*1.23*k,490,625-a+tip*.41*k,637-i*5],1.8,['#0c0d16f0','#201c20ed','#3436479e'][i%3])
    }
    const rim=grad(hair,0,292,0,685,'#16203000','#8094b1','#4a5e7e','#16203000')
    strand(hair,[609,282,647+wind,406,605+tip*1.83,514,633+tip*.52,661],4,'#0d1017')
    strand(hair,[609,282,650+wind,406,608+tip*1.83,514,633+tip*.52,661],.9,rim)
    strand(hair,[617,295,646+wind*.72,454,600+tip*2.3,467,637+tip,686],.52,rim)
    strand(hair,[560,396,623+wind,433,559+tip*1.6,484,601+tip*.43,582],.66,'#725f51a6')
    hair.canvas.hidden=false
  }
  function tick(now,dt,pointer,box){
    updatePlayers(now)
    if(!hair||!box.width)return
    const u=pointer?(pointer.x-box.left)/box.width:-1
    const v=pointer?(pointer.y-box.top)/box.height:-1
    const near=u>.04&&u<.96&&v>.08&&v<1
    if(near){
      if(!prev)speed=68
      else speed+=Math.min(16,Math.abs(u-prev.u)*154+Math.abs(v-prev.v)*69)
      speed=Math.min(speed,94)
      prev={u,v}
    }else prev=null
    // Damped springs use substeps to remain consistent at low frame rates.
    const steps=Math.ceil(dt/8)||1,h=dt/1000/steps
    for(let j=0;j<steps;j++){
      speed+=((near?2.6:0)-wind)*118*h-11*speed*h
      wind+=speed*h
      tipSpeed+=((wind*1.32-tip)*90-9*tipSpeed)*h
      tip+=tipSpeed*h
    }
    if(!near&&Math.abs(wind)+Math.abs(tip)+Math.abs(speed)+Math.abs(tipSpeed)<.08){
      if(!hair.canvas.hidden)hair.canvas.hidden=true
      wind=tip=speed=tipSpeed=0
    }else{
      if(!hair.canvas.hidden&&Math.abs(speed)+Math.abs(tipSpeed)<.04&&near)return
      drawHair()
      hair.canvas.style.opacity=Math.min(1,Math.hypot(wind,tip,speed*.056,tipSpeed*.066)*.32).toFixed(3)
    }
  }
  function reset(){
    players.forEach(p=>{p.start=null;if(p.ctx)p.ctx.canvas.hidden=true})
    if(hair)hair.canvas.hidden=true
    wind=tip=speed=tipSpeed=0;prev=null
  }
  return {tick,start,reset}
}
