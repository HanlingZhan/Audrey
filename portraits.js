(() => {
  const hero = document.querySelector('#hero');
  const portrait = hero.querySelector('.magnet');
  const eyes = portraitEyes(portrait);
  const tags = [...hero.querySelectorAll('.side-tag')];
  const gestures = portraitGestures(portrait,tags);
  const controls = [portrait, ...tags];
  const grid = hero.querySelector('.hero-keyboard-bg');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const ease = t => Math.exp(-t*t);
  const labels = [
    ['点亮发饰','Light up the flower'],
    ['滑板女孩挥手','Wave hello'],
    ['大提琴手拉琴','Move the cello bow']
  ];
  let pointer = null, hovered = -1, focused = -1, pressed = -1, release;
  let active = true, frame = 0, last = 0, painted = -100, bounds, center;
  let light=0, lightX=0, lightY=0, wave=null;
  const cells=[];
  const animations=[[],[],[]];
  const accents=[
    [[.26,.28,'✦',-7,-13],[.217,.256,'✧',-12,-20],[.295,.232,'✦',8,-17]],
    [[.83,.35,'✦',2,-8],[.70,.22,'✧',-4,-7],[.25,.29,'✦',2,-6]],
    [[.73,.47,'♪',7,-24],[.23,.44,'♫',-5,-23],[.79,.32,'♪',1,-19]]
  ];
  // Decorations live outside the image. The source pixels never change.
  const marks=accents.map((items,i)=>items.map(([u,v,glyph,dx,dy])=>{
    const host=i?tags[i-1].querySelector('.side-avatar'):portrait;
    const el=document.createElement('span');
    el.setAttribute('aria-hidden','true');
    el.className='portrait-accent'+(i===1?' tech':'');
    el.textContent=glyph;
    el.style.left=u*100+'%';el.style.top=v*100+'%';
    host.append(el);
    return {el,dx,dy};
  }));
  function sizes(){
    bounds=grid.getBoundingClientRect();
    center=portrait.parentElement.getBoundingClientRect();
    if(!ctx)return;
    const ratio=Math.min(2,devicePixelRatio);
    canvas.width=Math.round(bounds.width*ratio);
    canvas.height=Math.round(bounds.height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    cells.length=0;
    for(let j=0;j*32<bounds.height;j++)for(let i=0;i*32<bounds.width;i++){
      const path=new Path2D();
      path.roundRect(i*32+4,j*32+4,24,24,5);
      cells.push({path,u:i*32+16,v:j*32+16,phase:i*.43+j*.61,
        base:[.089,.05,.06,.10][2*(j%2)+i%2]});
    }
    painted=-100;
  }
  function draw(now){
    if(!ctx||now-painted<40)return;
    painted=now;
    // The original 32px key pattern stays fixed. Only brightness changes.
    ctx.clearRect(0,0,bounds.width,bounds.height);
    ctx.fillStyle='#c8dcff';
    const age=wave?(now-wave.start)/1000:2;
    const pulse=age < 1.65 ? .105*(1-age/1.65):0;
    if(!pulse)wave=null;
    for(const {u,v,phase,path,base} of cells){
      const idle=base*(1+.29*Math.sin(now*.00135-phase)+.16*Math.sin(now*.0019+phase*1.9));
      const near=light*.088*Math.exp(-((u-lightX)**2+(v-lightY)**2)/15800);
      const ripple=wave?pulse*ease((Math.hypot(u-wave.u,v-wave.v)-age*415)/64):0;
      ctx.globalAlpha=Math.min(.215,idle+near+ripple);
      ctx.fill(path);
    }
  }
  function loop(now){
    frame=0;
    if(reduced.matches){refresh();return} if(!active||document.hidden)return;
    const dt=Math.min(55,now-last); last=now;
    const side=pressed>=0?pressed:focused>=0?focused:hovered;
    const f=1-Math.exp(-dt/145);
    light+=((pointer||side>0?1:0)-light)*f;
    if(side>0||pointer){
      const u=side>0?bounds.width*(side===1?.18:.82):pointer.x-bounds.left;
      const v=side>0?bounds.height*.46:pointer.y-bounds.top;
      lightX+=(u-lightX)*(light<.2?1:f*1.38);
      lightY+=(v-lightY)*(light<.2?1:f*1.38);
    }
    gestures.tick(now,dt,pointer,center);
    eyes.tick(now,dt,pointer,center);
    draw(now);
    frame=requestAnimationFrame(loop);
  }
  function effect(i){
    if(reduced.matches||!active)return;
    animations[i].forEach(a=>a.cancel());
    const start=performance.now();
    if(i)gestures.start(i,start);
    wave={u:bounds.width*[.5,.12,.88][i],v:bounds.height*.46,start};
    animations[i]=marks[i].map(({el,dx,dy},j)=>{
      const scale=(j===0?1:.68)*(i===0?Math.min(1.12,center.width/500):.82);
      const pose=(p,s)=>'translate(-50%,-50%) translate('+dx*p+'px,'+dy*p+'px) scale('+s*scale+')';
      return el.animate([
        {transform:pose(0,.4),opacity:0},
        {transform:pose(.27,1),opacity:.98,offset:.32},
        {transform:pose(1,.6),opacity:0}
      ],{duration:i===2?1210:910,delay:j*160,easing:'ease-out'});
    });
  }
  function labelsForLanguage(){
    const en=Number(document.documentElement.classList.contains('lang-en'));
    controls.forEach((button,i)=>button.setAttribute('aria-label',labels[i][en]));
  }
  controls.forEach((button,i)=>{
    button.tabIndex=0;button.setAttribute('role','button');
    button.querySelector('img').draggable=false;
    button.addEventListener('pointerenter',e=>{
      if(e.pointerType==='touch')return;
      hovered=i;
      if(i)effect(i);
    });
    button.addEventListener('pointerleave',()=>{if(hovered===i)hovered=-1});
    button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))focused=i});
    button.addEventListener('blur',()=>{focused=-1});
    button.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)button.click()}
    });
    button.addEventListener('click',()=>{
      clearTimeout(release);pressed=i;
      tags.forEach((tag,j)=>tag.classList.toggle('engaged',i===j+1));
      release=setTimeout(()=>{pressed=-1;tags.forEach(t=>t.classList.remove('engaged'))},1350);
      effect(i);
    });
  });
  labelsForLanguage();
  new MutationObserver(labelsForLanguage).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType!=='touch'||e.buttons)pointer={x:e.clientX,y:e.clientY};
  },{passive:true});
  hero.addEventListener('pointerup',e=>{if(e.pointerType==='touch')pointer=null});
  function leave(){pointer=null;hovered=-1}
  hero.addEventListener('pointerleave',leave);
  hero.addEventListener('pointercancel',leave);
  window.addEventListener('blur',leave);
  function refresh(){
    cancelAnimationFrame(frame);
    const running=active&&!reduced.matches&&!document.hidden;
    hero.classList.toggle('sleeping',!running);
    if(ctx)grid.classList.toggle('live',!reduced.matches);
    if(running){sizes();frame=requestAnimationFrame(loop)}
    else{
      gestures.reset();
      eyes.reset();
      leave();light=0;wave=null;
      animations.flat().forEach(a=>a.cancel());
    }
  }
  if(ctx){canvas.setAttribute('aria-hidden','true');grid.append(canvas)}
  new ResizeObserver(sizes).observe(grid);
  new ResizeObserver(sizes).observe(hero);
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;refresh()}).observe(hero);
  window.addEventListener('scroll',()=>{if(active){bounds=grid.getBoundingClientRect();center=portrait.parentElement.getBoundingClientRect()}},{passive:true});
  document.addEventListener('visibilitychange',refresh);
  reduced.addEventListener('change',refresh);
  refresh();
})();
