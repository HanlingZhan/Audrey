(()=>{
const $=s=>document.querySelector(s)
const dict={
'知识管理':'Knowledge','代表研究':'Research','求职 AI':'Careers','银行外包管理':'Bank IT outsourcing','医疗 AI':'Clinical AI',
'灵记 · 工作台':'LingJi · Dashboard','灵记 · 礼物推荐':'LingJi · Gift ideas','灵记 · 论文推荐':'LingJi · Paper recommendations','灵记 · AI 资讯':'LingJi · AI news',
'灵职 · 登录':'LingZhi · Sign in','灵职 · 简历知识库':'LingZhi · Experience library','灵职 · 智能简历':'LingZhi · Résumé builder','灵职 · 职位匹配':'LingZhi · Job matching',
'WRCB · 工作台':'WRCB · Dashboard','WRCB · 合规监管':'WRCB · Regulatory monitoring','WRCB · 合同比对':'WRCB · Contract comparison','WRCB · 外包商台账':'WRCB · Vendor register','WRCB · 办公助手':'WRCB · Office assistant',
'临床手 · 小程序':'Clinical Hand · Mini program','临床手 · 网页报告':'Clinical Hand · Web report',
'技术面 — 滑板人物':'Audrey with a skateboard','艺术面 — 坐着拉大提琴':'Audrey playing the cello','Audrey — 蓝裙子主形象':'Audrey in blue',
'DimHand 研究示意':'DimHand research overview','播放 DimHand 演示':'Play DimHand demo','播放 ICXR 演示':'Play ICXR demo'
}
const fields=[]
for(const el of document.querySelectorAll('.mq-cat,.mq-title,[alt],[aria-label]')){
 const k=el.matches('.mq-cat,.mq-title')?'textContent':el.hasAttribute('alt')?'alt':'ariaLabel'
 if(dict[el[k]])fields.push([el,k,el[k]])
}
function translate(){
 const en=document.documentElement.classList.contains('lang-en')
 for(const [el,k,txt] of fields)el[k]=en?dict[txt]:txt
}
$('#langBtn').addEventListener('click',translate);translate()
if(parent!==window&&location.search.includes('embedded')){
 document.documentElement.classList.add('embedded')
 addEventListener('message',e=>{if(e.source===parent&&e.data?.init)window.viewState.set(e.data.init)})
 $('#langBtn').addEventListener('click',()=>parent.postMessage({lang:document.documentElement.lang},'*'))
 return
}
const mode=document.createElement('button')
mode.id='modeSwitch'
const dialog=document.createElement('dialog');dialog.id='screenMode'
document.body.append(dialog)
function dock(){
 const nav=$('#siteNav')
 nav.insertBefore(mode,$('#menu'))
}
dock()
const mq=matchMedia('(max-width:767px)')
function label(){
 const phone=mq.matches===dialog.open
 const en=document.documentElement.lang==='en'
 mode.textContent=en?(phone?'Mobile':'Desktop'):(phone?'手机版':'电脑版')
 mode.title=en?(phone?'Switch to mobile':'Switch to desktop'):(phone?'切换到手机版':'切换到电脑版')
 mode.ariaLabel=mode.title
 mode.className=phone?'toPhone':'toPC'
}
function close(){
 dialog.close();dock();dialog.replaceChildren();label();mode.focus({preventScroll:true})
}
function size(){
 const f=dialog.querySelector('iframe')
 if(!f)return
 const phone=!mq.matches
 const w=phone?390:1366,scale=Math.min(1,innerWidth/w)
 const h=phone?Math.min(844,innerHeight-32):innerHeight/scale
 Object.assign(f.style,{width:w+'px',height:h+'px',transform:'translate(-50%,-50%) scale('+scale+')',borderRadius:phone?'22px':'0'})
}
mode.onclick=()=>{
 if(dialog.open){close();return}
 const state=window.viewState.read()
 const f=document.createElement('iframe')
 f.title='Audrey Zhan'
 f.onload=()=>f.contentWindow.postMessage({init:state},'*')
 f.src='index.html?embedded'
 dialog.append(f,mode);dialog.showModal();size();label()
}
addEventListener('message',e=>{
 if(e.source!==dialog.querySelector('iframe')?.contentWindow||!e.data?.lang)return
 if(document.documentElement.lang!==e.data.lang)$('#langBtn').click()
})
dialog.oncancel=e=>{e.preventDefault();close()}
dialog.onclick=e=>{if(e.target===dialog)close()}
mq.addEventListener('change',()=>dialog.open?close():label())
addEventListener('resize',size)
$('#langBtn').addEventListener('click',label)
label()
})()
