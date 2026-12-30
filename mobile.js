(()=>{
const $=s=>document.querySelector(s),nav=$('#siteNav'),lang=$('#langBtn'),mobile=matchMedia('(max-width:767px)')
const en=()=>document.documentElement.classList.contains('lang-en')
const tr=s=>s.split('|')[+en()]||s.split('|')[0]
const make=(tag,id,where)=>{const el=document.createElement(tag);el.id=id;el.className='mobileOnly';where.append(el);return el}
const menu=make('button','menu',nav),links=nav.querySelector('div')
links.id='sections';menu.setAttribute('aria-controls','sections')
function open(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.ariaLabel=tr(v?'关闭菜单|Close menu':'展开菜单|Open menu')}
menu.onclick=()=>open(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)open(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){open(false);menu.focus()}})

const products=[
['灵记|LingJi','#9bc6ff','灵记 · 礼物与日常|LingJi · Gifts & planning','https://hanlingzhan.github.io/lingji/',[
['礼物推荐|Gift ideas','给朋友过生日，送什么好？|What would make their day?','灵记根据朋友的喜好、场合和预算挑选礼物。点一下人物，看看为什么这份礼物适合对方。|LingJi matches gifts to interests, occasions and budgets. Pick a friend to see what makes a gift a good fit.','lingji/demo-anniversary.jpg'],
['纪念日|Dates','离生日还有几天？|How many days until their birthday?','置顶重要的日子，在时间线上看未来一年的生日、周年和天数里程碑。点「礼物」就能开始挑选。|Pin birthdays and milestones, see the next twelve months at a glance and open gift ideas from any occasion.','lingji/demo-dates.png'],
['日历提醒|Calendar','提前三天，记得挑礼物|Remember the gift in time','在月历里用颜色区分生活、课程和科研。点开一件事，设置提前提醒或定期重复。|Color-code personal plans, classes and research. Open an event to set a reminder or make it repeat.','lingji/demo-calendar.png'],
['每日工作台|Dashboard','今天先做什么？|Plan the day','日程、待办和科研任务放在同一页，早上打开就知道先做哪一件事。|See your schedule, tasks and recent research in one place.','lingji/demo-dashboard.jpg'],
['论文推荐|Papers','把感兴趣的论文存下来|Build a reading list','浏览推荐论文，收藏到文库，再按阅读状态跟进。|Explore recommendations, save papers and track reading progress.','lingji/demo-papers.png'],
['AI 资讯|AI news','追踪 AI 领域的新消息|Follow AI news','按方向筛选学术会议，查看投稿倒计时和 AI 资讯。|Filter conferences by topic and see deadlines alongside AI headlines.','lingji/demo-news.jpg']]],
['灵职|LingZhi','#8be3c2','灵职 · AI 求职助手|LingZhi · Job assistant','#contact',[
['岗位匹配|Match','从哪里找合适的岗位？|Where should I look?','勾选招聘来源，集中抓取岗位，也能从右侧直接打开招聘网站。|Select job sources to collect openings or visit a recruiting site directly.','lingzhi/demo-jobs.png'],
['定制简历|Résumé','同一份经历，投不同的岗位|Tailor your résumé','粘贴职位描述，挑选简历模板，生成简历后查看岗位匹配度。|Paste the job description, pick a template and review the match score.','lingzhi/demo-resume.png'],
['模拟面试|Interview','按目标岗位练习面试|Practice for a specific role','填写岗位描述、公司和方向，生成模拟面试题，并从历史记录继续练习。|Enter the job description, employer and role to generate questions and revisit past sessions.','lingzhi/interview.png']]],
['WRCB','#c9aeff','WRCB · 银行科技外包管理|WRCB · Bank IT outsourcing','#contact',[
['合同比对|Contracts','两版合同，改动在哪里？|What changed in the contract?','并排核对外包合同的新旧版本，按颜色区分新增、修改和删除的条款，导出比对报告。|Review highlighted changes in two versions side by side.','wrcb/wrcb-contract-diff.png'],
['监管信息抓取|Fetch updates','自动获取最新监管动态|Get regulatory updates','在「监管与司法监测」中选好数据源和时间范围，立即抓取公开监管处罚与司法公示，也能设置每天定时抓取。|Choose sources and a date range to fetch public enforcement actions and judicial notices. Run it now or on a daily schedule.','wrcb/demo-fetch.png'],
['外包商台账|Vendors','哪些外包商的合同快到期？|Look up a vendor','筛选外包商，核对合作状态、评级和合同到期日。|Filter vendors by status and review ratings and contract expiry dates.','wrcb/vendors.png'],
['监管监测|Monitoring','追踪监管与司法动态|Review compliance items','在同一张表里筛选公开监管和司法信息，逐条跟进相关事项。|Filter compliance records and inspect the status of each item.','wrcb/wrcb-regulatory.png']]],
['Clinical Hand','#8edfee','Clinical Hand · 手部筛查|Clinical Hand · Screening','#contact',[
['小程序采集|Capture','拍一张手部照片|Capture a hand photo','在小程序里上传手部照片，选择左手或右手，记录本次筛查。|Upload a hand photo and select the left or right hand.','clinical-hand/clinical-mini-program.jpg'],
['网页报告|Report','对照画面看分析结果|Review the analysis','把手部姿态分析和对应的动作画面放在一份报告里，方便复核。|Review pose analysis alongside the corresponding hand movements.','clinical-hand/clinical-web-report.jpg']]]]
products[0][4].push(
 ['多设备同步|Device sync','电脑上记，手机上接着看|Pick up where you left off','在电脑、手机和平板间同步记录。离线时先保存在本机，联网后再合并更新。|Sync across computers, phones and tablets. Offline edits stay on the device and merge when you reconnect.','lingji/demo-sync.png'],
 ['密码加密|Encryption','给同步数据加一道密码|Protect synced data','可选端到端加密，上传前先在本机加密。其他设备设置相同密码后，就能读取同步内容。|Turn on end-to-end encryption before uploading. Use the same password on your other devices to read synced data.','lingji/demo-password.png'],
 ['事项看板|Board','把课程和科研分开排|Separate study and research','把个人事务、课程作业和科研任务分栏，拖动卡片调整安排。|Drag cards across personal, study and research columns.','lingji/demo-board.png'],
 ['课程表|Classes','隔周的课也能排进去|Plan alternating weeks','按周次录入课程，支持 Excel 批量导入，排课时检查时间冲突。|Import a timetable from Excel and check for clashes.','lingji/demo-schedule.png'],
 ['单词复习|Words','按记忆情况安排复习|Review by recall','标记忘记、模糊或认识，把难词放进生词本，按计划复习。|Rate your recall and revisit difficult words.','lingji/words.jpg'],
 ['招聘追踪|Jobs','跟踪感兴趣的招聘信息|Track opportunities','按岗位类型和进度筛选，记录从关注、投递到面试的每一步。|Filter internships and graduate roles by status, from saved openings to interviews.','lingji/demo-jobs.jpg'])
products[1][4].push(['经历库|Experience','把旧简历拆成可复用的经历|Build an experience library','导入 PDF 或 Word，核对拆分出的项目和工作经历，再选出适合目标岗位的内容。|Import a résumé, confirm extracted experience and reuse it for future applications.','lingzhi/demo-library.png'])
products[2][4].splice(2,0,['风险审查|Risk review','哪些合同条款值得复核？|Review flagged clauses','对照审查规则检查外包合同，定位风险提示，回到对应条款逐项复核。|Check an outsourcing contract against review rules and revisit flagged clauses.','wrcb/contracts_rev_new.png'])
products[2][4].push(
 ['事项提醒|Deadlines','提前安排到期事项|Track deadlines','集中查看临近到期和逾期任务，用桌面提醒跟进后续安排。|Track upcoming and overdue work with desktop reminders.','wrcb/quick_reminders.png'],
 ['外包商评分|Scoring','记录外包商评价|Record vendor reviews','按评价项目填写评分，查看各项得分和汇总结果。|Record assessment scores and review totals.','wrcb/titles_vendors_score.png'],
 ['办公知识库|Knowledge','把常用资料放在手边|Keep reference material handy','通过关键词查找日常办公条目，选中后在右侧查看详细内容。|Search office references and open an entry beside the list.','wrcb/titles_tools_kb.png'])
products[3][4].splice(1,0,
 ['观察记录|Observations','补充手部观察项|Add observations','选择手侧，记录第一骨间背侧肌的观察情况，也可以标记为无法判断。|Record the selected hand and observations, including an uncertain result.','clinical-hand/clinical-mini-program.jpg'],
 ['三维手型|3D hand','在网页里看三维手型|Inspect the 3D hand','在网页端对照手部照片和三维手型，查看不同姿态的结果。仅供研究参考。|Compare a photo with its reconstructed hand. For research only.','clinical-hand/clinical-web-report.jpg'])
const lab=make('div','lab',$('#projects'))
document.querySelectorAll('a[href="#projects"]').forEach(el=>{
 const i=['灵记','灵职','WRCB','Clinical Hand'].findIndex(n=>el.dataset.zh?.includes(n))
 if(i>=0)el.addEventListener('click',()=>{choose(i)})
})
const hand=make('div','visitors',$('.invite'))
let project=0,feature=0,dispose=()=>{}
const fastImage=file=>'screenshots/fast/'+file.split('/').pop()+'.webp'
let syncGift=()=>{}
function giftDemo(stage,caption,control){
 const people=[
  ['小夏|Xia','摄影 咖啡 简约|Photo Coffee Minimal','手冲咖啡礼盒|Pour-over coffee set','她喜欢咖啡，也偏爱简约的设计。白瓷滤杯配玻璃壶，刚好用来冲一杯晨间咖啡。|Xia loves coffee and clean lines. A porcelain dripper and glass carafe fit her morning ritual.'],
  ['阿森|Sen','露营 骑行 复古|Camp Cycling Retro','复古露营灯|Vintage camp lantern','他常骑车去露营，喜欢复古小物。黄铜提手方便挂在帐篷边，暖光也适合夜读。|Sen cycles to camp and likes vintage gear. The brass handle hangs by his tent for a warm reading light.']
 ]
 let person=0,results=false,timer,auto=!reduce.matches
 const tabs=document.createElement('span')
 tabs.className='giftSteps'
 caption.append(tabs)
 for(const label of ['人物档案|Profiles','推荐清单|Gift list']){
   const b=document.createElement('button')
   b.textContent=tr(label)
   tabs.append(b)
 }
 stage.classList.add('giftDemo')
 function plan(){
   clearTimeout(timer)
   control.textContent=tr(auto?'暂停演示|Pause demo':'播放演示|Play demo')
   control.ariaLabel=control.textContent
   control.classList.toggle('paused',!auto)
   if(auto&&inView&&!document.hidden&&!$("#screenMode")?.open)timer=setTimeout(()=>{results=!results;draw()},4100)
 }
 function select(i,show){
   auto=false
   stopCycle()
   person=i
   results=show
   draw()
 }
 function draw(){
   Array.from(tabs.children).forEach((btn,i)=>{
     btn.setAttribute('aria-pressed',results===Boolean(i))
     btn.onclick=()=>select(person,Boolean(i))
   })
   const [name,tags,title,why]=people[person].map(tr)
   if(!results){
     stage.innerHTML='<div class="recipients">'+people.map(([who,traits],i)=>
      '<button class="recipient theme'+i+'" aria-label="'+tr('查看礼物推荐|Show gift for')+' · '+tr(who)+'"><span class="portrait"><span class="giftArt"></span><b>'+tr(who)+'</b><span class="giftGo">↗</span></span><span class="traits">'+tr(traits).split(' ').map(t=>'<span>'+t+'</span>').join('')+'</span></button>').join('')+'</div>'
     stage.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
       const keyboard=button.matches(':focus-visible')
       select(i,true)
       if(keyboard)stage.querySelector('button').focus({preventScroll:true})
     })
   }else{
     stage.innerHTML='<div class="present theme'+person+'"><span class="giftArt"></span><div><small>'+tr('送给|For')+' '+name+'</small><b>'+title+'</b><p>'+why+'</p><button>← '+tr('换个人看看|Choose another')+'</button></div></div>'
     stage.querySelector('button').onclick=e=>{
       const keyboard=e.currentTarget.matches(':focus-visible')
       select(person,false)
       if(keyboard)stage.querySelectorAll('button')[person].focus({preventScroll:true})
     }
   }
   plan()
 }
 control.onclick=()=>{stopCycle();auto=!auto;plan()}
 syncGift=plan
 dispose=()=>{clearTimeout(timer);syncGift=()=>{}}
 draw()
}

function cinematic(stage,[fx,fy,z],title,overviewZoom=1){
 dispose()
 const img=stage.querySelector('img'),control=$('#motion')
 const caption=stage.previousElementSibling
 caption.className='screenTitle'
 caption.textContent=[tr(products[project][0]),title].join(' / ')

 if(project===0&&feature===0)return giftDemo(stage,caption,control)
 let paused=reduce.matches,visible=false,anim
 function update(){
   const action=paused?tr('播放演示|Play demo'):tr('暂停演示|Pause demo')
   stage.ariaLabel=control.ariaLabel=action
   control.textContent=tr(paused?'播放放大|Play zoom':'暂停放大|Pause zoom')
   control.classList.toggle('paused',paused)
   if(anim){if(visible&&!paused)anim.play();else anim.pause()}
 }
 function build(){
   if(!img.naturalWidth||!stage.clientWidth)return
   anim?.cancel()
   const w=stage.clientWidth,h=stage.clientHeight,ratio=img.naturalHeight/img.naturalWidth
   const form=/demo-(sync|password)\.png\.webp$/.test(img.src)
   const base=form?Math.min(w,h/ratio):Math.max(w,h/ratio)
   img.style.width=base+'px';img.style.height=base*ratio+'px'
   const offset=(view,size,focus)=>size<=view?(view-size)/2:Math.min(0,Math.max(view-size,view/2-focus*size))
   const pos=(n,x,y)=>'translate('+offset(w,base*n,x)+'px,'+offset(h,base*ratio*n,y)+'px) scale('+n+')'
   const overview=overviewZoom>1?pos(overviewZoom,0,0):pos(1,.5,ratio>1.4?Math.max(.08,fy-.065):ratio>.91?.23:.5)
   const detail=pos(z*(mobile.matches&&z>=1.5?1.14:1),fx,fy)
   const frame=(transform,offset)=>({transform,offset,easing:'cubic-bezier(.25,.08,.18,1)'})
   const duration=7400
   anim=img.animate([frame(overview,0),frame(overview,.16),frame(detail,.39),frame(detail,.76),frame(overview,.95),frame(overview,1)],{duration,iterations:Infinity,fill:'both'})
   anim.pause();anim.currentTime=paused?duration/2:0;update()
 }
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()},{threshold:.15})
 const ro=new ResizeObserver(build);ro.observe(stage);io.observe(stage)
 img.onload=build
 stage.onclick=control.onclick=()=>{stopCycle();paused=!paused;update()}
 dispose=()=>{io.disconnect();ro.disconnect();img.onload=null;if(anim){anim.onfinish=null;anim.cancel()}}
}
// Keep the four screens mounted so their transforms interpolate in depth.
lab.innerHTML=`
 <div class="projectBar"><div id="pick"></div><button id="cycle"></button></div>
 <div id="detail">
   <div id="copy"></div>
   <div id="visual">
     <div id="deck"></div>
     <div id="steps"><button id="motion"></button><button id="previous">←</button><b></b><button id="following">→</button></div>
   </div>
   <div id="features"></div>
   <a id="more"></a>
 </div>`
const deck=$('#deck'),pick=$('#pick'),cycle=$('#cycle')
const cards=products.map((_,i)=>{
 const tab=document.createElement('button')
 tab.onclick=()=>choose(i)
 pick.append(tab)
 const card=document.createElement('div')
 card.className='projectPane'
 card.innerHTML='<div class="screenTitle"></div><button class="screen"></button>'
 deck.append(card)
 return card
})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let cycling=!reduce.matches,inView=false,timer,progress
function schedule(){
 syncGift()
 clearTimeout(timer)
 progress?.cancel()
 lab.classList.toggle('cycling',cycling)
 cycle.ariaLabel=cycle.title=tr(cycling?'暂停作品轮播|Pause carousel':'播放作品轮播|Play carousel')
 cycle.classList.toggle('playing',cycling)
 $('#copy').setAttribute('aria-live',cycling?'off':'polite')
 if(!cycling||!inView||document.hidden||$('#screenMode')?.open)return
 reserveSpace()
 progress=pick.children[project].animate([{backgroundSize:'0% 2px'},{backgroundSize:'100% 2px'}],{duration:8000,fill:'forwards'})
 timer=setTimeout(()=>{project=(project+1)%cards.length;feature=0;render()},8000)
}
function stopCycle(){cycling=false;schedule()}
function choose(i){
 cycling=false
 project=(i+cards.length)%cards.length
 feature=0
 render()
}
cycle.onclick=()=>{cycling=!cycling;schedule()}
// Fetch near the section, but only start the two timers when it can be read.
const warm=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return
 deck.style.setProperty('--gift-art',"url('screenshots/fast/gift-atlas.png.webp')")
 warm.disconnect()
},{rootMargin:'850px 0px'})
warm.observe(deck)
let freshVisit=true
new IntersectionObserver(entries=>{
 const entry=entries[entries.length-1]
 const ratio=entry.intersectionRect.height/Math.min(entry.boundingClientRect.height,entry.rootBounds?.height||innerHeight)
 if(!entry.isIntersecting)freshVisit=true
 const active=ratio>=.6
 if(inView===active)return
 inView=active
 if(inView&&freshVisit){
   freshVisit=false
   if(cycling){project=0;feature=0;render();return}
 }
 schedule()
},{threshold:Array.from({length:21},(_,i)=>i/20),rootMargin:'-60px 0px 0px'}).observe(deck)
document.addEventListener('visibilitychange',schedule)
document.addEventListener('beforetoggle',e=>{if(e.target.id==='screenMode')requestAnimationFrame(schedule)},true)
reduce.addEventListener('change',()=>{cycling=!reduce.matches;render()})
lab.addEventListener('focusin',e=>{if(e.target!==cycle&&e.target.matches(':focus-visible'))stopCycle()})
let swipe
deck.addEventListener('touchstart',e=>{swipe=e.touches.length===1?e.touches[0]:null},{passive:true})
deck.addEventListener('touchend',e=>{
 if(!swipe)return
 const end=e.changedTouches[0],dx=end.clientX-swipe.clientX
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(end.clientY-swipe.clientY)*1.35){
   if(e.cancelable)e.preventDefault()
   choose(project+(dx<0?1:-1))
 }
 swipe=null
},{passive:false})

// Short phone labels keep all links and their full accessible names.
const summaries=[
 ['科研主线|Research','让机器读懂复杂环境下的手势。|Tracking hands in motion and low light.','手部重建 ↗|3D hands ↗','灵巧手 ↗|Robotics ↗','光惯融合 ↗|Fusion ↗'],
 ['探索发现|Projects','把研究和灵感做成日常工具。|Small tools for everyday tasks.','灵记 · 礼物 ↗|LingJi ↗','灵职 · 求职 ↗|LingZhi ↗','WRCB ↗|WRCB ↗'],
 ['生活碎片|Life','离开屏幕，用身体感受世界。|My life away from screens.','🎻 大提琴|🎻 Cello','🏕️ 露营|🏕️ Camping','🎤 唱歌|🎤 Singing','🛹 滑板|🛹 Skating']
]
function compactResearch(){
 document.querySelectorAll('.research-item').forEach((item,i)=>{
  item.querySelectorAll('.research-title,.research-desc,.research-tag').forEach((el,j)=>{
   const full=en()?el.dataset.en:el.dataset.zh
   el.textContent=mobile.matches?tr(summaries[i][j]):full
   if(el.href)el.ariaLabel=full
  })
 })
}

function description(category,heading,desc){
 return '<small>'+tr(category)+'</small><h3>'+tr(heading)+'</h3><p>'+tr(desc)+'</p>'
}
function pills(features,current){
 return features.map(([n],i)=>'<button aria-pressed="'+(i===current)+'" class="'+(i===current?'chosen':'')+'">'+tr(n)+'</button>').join('')
}
// Reserve enough space for each project's first slide at the current width.
let measured=''
function reserveSpace(){
 if(!cycling||!inView)return
 const key=[$('#copy').offsetWidth,en(),mobile.matches,document.fonts.status].join('/')
 if(measured===key)return
 measured=key
 const boxes=['copy','features'].map(id=>{
   const original=$('#'+id),el=original.cloneNode(false)
   el.removeAttribute('aria-live')
   el.style.cssText='position:absolute;visibility:hidden;pointer-events:none;top:0;left:0;min-height:0;width:'+original.offsetWidth+'px'
   lab.append(el)
   return el
 })
 const heights=[0,0]
 for(const [,,category,,items] of products){
   boxes[0].innerHTML=description(category,items[0][1],items[0][2])
   boxes[1].innerHTML=pills(items,0)
   boxes.forEach((el,i)=>heights[i]=Math.max(heights[i],el.offsetHeight))
 }
 boxes.forEach((el,i)=>{lab.style.setProperty('--'+el.id+'-height',heights[i]+'px');el.remove()})
}
new ResizeObserver(reserveSpace).observe($('#copy'))
document.fonts.ready.then(()=>{measured='';reserveSpace()})
function render(){
 const [name,color,category,url,features]=products[project]
 const [label,heading,desc,file]=features[feature]
 const num=n=>String(n).padStart(2,'0')
 lab.style.setProperty('--accent',color)
 lab.ariaLabel=tr('作品轮播|Project carousel')
 const old=$('#shot')
 if(old)old.removeAttribute('id')
 cards.forEach((card,i)=>{
   const pos=(i-project+products.length)%products.length
   const active=i===project
   const [name,tint,,,items]=products[i]
   const tab=pick.children[i]
   tab.textContent=tr(name)
   tab.classList.toggle('chosen',active)
   tab.setAttribute('aria-pressed',active)
   card.dataset.position=['front','next','back','prev'][pos]
   card.style.setProperty('--accent',tint)
   card.inert=pos===2
   let screen=card.lastElementChild
   const interactive=active&&i===0&&feature===0
   if(interactive||screen.tagName!=='BUTTON'){
     const next=document.createElement(interactive?'div':'button')
     next.className='screen'
     screen.replaceWith(next)
     screen=next
   }
   screen.tabIndex=active&&!interactive?0:-1
   if(active){
     screen.id='shot'
     if(!interactive)screen.innerHTML='<img src="'+fastImage(file)+'" alt="'+tr(label)+'">'
   }else{
     card.firstElementChild.textContent=tr(name)
     screen.ariaLabel=tr('切换到 |Show ')+tr(name)
     screen.onclick=()=>choose(i)
     const src=fastImage(items[0][3])
     if(screen.firstChild?.getAttribute('src')!==src)screen.innerHTML='<img loading="lazy" decoding="async" src="'+src+'" alt="">'
   }
 })
 $('#copy').innerHTML=description(category,heading,desc)
 $('#steps b').textContent=num(feature+1)+'　/　'+num(features.length)
 $('#features').innerHTML=pills(features,feature)
 $('#more').href=url
 const external=url.startsWith('https://')
 $('#more').target=external?'_blank':'_self'
 $('#more').rel=external?'noopener noreferrer':''
 $('#more').textContent=tr(external?'打开灵记|Open LingJi':'联系我了解项目|Ask about this project')+' ↗'
 $('#previous').ariaLabel=tr('上一项功能|Previous feature')
 $('#following').ariaLabel=tr('下一项功能|Next feature')
 const targets=[
 [[.397,.288,2.24],[.414,.357,2.1],[.498,.606,2.35],[.423,.518,1.92],[.58,.445,1.62],[.746,.417,2.05],[.5,.608,1.055],[.5,.42,1.055],[.47,.617,1.78],[.52,.51,1.74],[.50,.47,1.65],[.373,.43,1.86]],
 [[.385,.319,1.82],[.363,.265,2.08],[.406,.295,2.08],[.763,.252,1.93]],
 [[.566,.694,1.64],[.157,.133,2.12],[.292,.485,1.95],[.756,.265,1.93],[.61,.51,1.76],[.341,.55,1.84],[.274,.496,1.6],[.645,.304,1.59]],
 [[.5,.405,1.12],[.51,.72,1.1],[.51,.54,1.43],[.45,.293,1.18]]
 ]
 cinematic($('#shot'),targets[project][feature],tr(label),file==='wrcb/demo-fetch.png'?1.38:1)
 function select(i){stopCycle();feature=(i+features.length)%features.length;render()}
 $('#previous').onclick=()=>select(feature-1)
 $('#following').onclick=()=>select(feature+1)
 features.forEach((_,i)=>$('#features').children[i].onclick=()=>{
   select(i);$('#features').children[i].focus({preventScroll:true})
 })
 schedule()
}
let lit=false
try{lit=localStorage.getItem('audrey-sharpa')==='yes'}catch{}
// Wrist, then four landmarks per finger, from the base to the fingertip.
// The coordinates use the square Sharpa artwork, including its transparent border.
const landmarks=[
 [259,437],
 [313,391],[391,308],[451,267],[478,238],
 [318,261],[332,174],[340,115],[343,82],
 [282,256],[280,169],[278,108],[276,76],
 [247,267],[231,181],[224,122],[219,90],
 [207,282],[185,197],[169,143],[160,110]
]
function stars(replay=false){
 const points=landmarks.map(([x,y],i)=>{
   const delay=i===0?0:80+((i-1)%4)*105+Math.floor((i-1)/4)*22
   return '<i style="left:'+x/5.2+'%;top:'+y/5.2+'%;--delay:'+delay+'ms"></i>'
 }).join('')
 const label=tr(lit?'击掌成功！|High five!':'击个掌？|High five?')
 hand.innerHTML='<button id="highfive" class="'+(lit?'lit':'')+(replay?' replay':'')+'"><span class="model" aria-hidden="true"><img loading="lazy" src="screenshots/fast/sharpa.png.webp" alt="">'+points+'</span><span class="thanks"><strong aria-live="polite">'+label+'</strong></span></button>'
 $('#highfive').ariaLabel=tr(lit?'击掌成功，21 个关键点已点亮，再击一次|All 21 landmarks lit. High five again':'击个掌？|High five?')
 $('#highfive').onclick=()=>{lit=true;try{localStorage.setItem('audrey-sharpa','yes')}catch{}stars(true);$('#highfive').focus({preventScroll:true})}
}
function sync(){
 open(false)
 if(mobile.matches){nav.insertBefore(lang,menu);lang.textContent=tr('EN|ZH')}
 else{links.append(lang);lang.textContent=tr('EN|ZH')}

 compactResearch();render();stars()
}
mobile.addEventListener('change',sync);lang.addEventListener('click',sync);sync()

window.viewState={
 read:()=>({project,feature,cycling,en:en(),anchor:[...document.querySelectorAll('section,footer')].filter(el=>el.getBoundingClientRect().top<innerHeight*.42).pop()?.id||'hero'}),
 set:s=>{project=s.project;feature=s.feature;cycling=s.cycling&&!reduce.matches;if(en()!==s.en)lang.click();else render();requestAnimationFrame(()=>document.getElementById(s.anchor)?.scrollIntoView({behavior:'instant'}))}
}
})()