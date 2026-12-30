const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const arrow='<svg aria-hidden="true"><use href="#arr"/></svg>';
const scenes=[['station','中央反应站'],['ice','通信观测塔'],['snow','运输通道'],['air','基地鸟瞰']];
const shots=[['harbor','05　货橇进港'],['ridge','04　南坡测向'],['landing-preview','03　白障引航'],['echo-preview','02　冰下回声'],['clarity-station','01　余电'],['tide','浮标与潮位'],['brake','靠泊窗口'],['powered','反应站通电'],['ice','冰面通道'],['tunnel','地下维护层'],['lab','科研楼二层'],['rover','极地运输车'],['evac','北部撤离坪']];
const jobs=[
['剧情行动','STORY  /  01 — 05','harbor','从科研站的分线柜到 17 号渡口。深入井底复测信号，趁风歇点亮引航灯，在南坡驾驶雪地车，最后读潮选线、护送货橇入舱。'],
['能源恢复','POWER RESTORATION','powered','从地下配电室出发，校准观测天线。按 E 连接终端，保持对准，等指针进入青色区，让反应站重新亮起。'],
['极寒撤离','WHITEOUT','evac','在避难所领取信标，登上观测塔发出求救信号。气温持续下降，留出 40 点能源应急加热，赶往北部撤离坪。'],
['事故调查','BLACK BOX','lab','穿过科研楼与地下维护层，找齐四份事故记录。按 Tab 重读日志，在观测塔提交你的调查结论。'],
['无尽维护','ENDLESS SHIFT','tunnel','在电磁干扰与寒潮中抢修随机故障。每次超时损失 34 点稳定度。尽可能长久地守住电网，或暂停并移交值守。']];
function choose(list,n){all(list+' button').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))}
scenes.forEach(([src,name],i)=>{
 const b=document.createElement('button');b.setAttribute('aria-label',name);
 b.onclick=()=>{choose('.ticks',i);$('.back').src=src+'.jpg';$('#place').textContent=name;$('#counter').textContent='0'+(i+1)};
 $('.ticks').append(b);
});
choose('.ticks',0);
const strip=$('.strip'), popup=$('dialog');
let current=0;
function show(i){
 current=(i+shots.length)%shots.length;
 const [src,name]=shots[current];
 $('dialog img').src=src+'.png';$('dialog img').alt=name;
 $('.caption span').textContent=(current+1)+' / '+shots.length+'　'+name;
 if(!popup.open)popup.showModal();
}
shots.forEach(([src,name],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<img alt="" loading="lazy" src="'+src+'.png"><span>'+name+'<svg><use href="#go"/></svg></span>';
 b.onclick=()=>show(i);strip.append(b);
});
all('.arrows button').forEach((b,i)=>b.onclick=()=>{
 const limit=strip.scrollWidth-strip.clientWidth;
 const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
 const pos=strip.scrollLeft;
 strip.scrollTo({left:i?(pos>=limit-2?0:pos+step):(pos<=2?limit:pos-step),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
});
$('.close').onclick=()=>popup.close();
popup.onclick=e=>{if(e.target===popup)popup.close()};
popup.onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)};
all('.caption button').forEach((b,i)=>b.onclick=()=>show(current+(i?1:-1)));
jobs.forEach(([name,en,photo,desc],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<small>0'+(i+1)+'</small>'+name+arrow;
 b.onclick=()=>{choose('.choices',i);$('.detail img').src=photo+'.png';$('.detail small').textContent=en;$('.detail h3').textContent=name;$('.detail p').textContent=desc};
 $('.choices').append(b);
});
$('.choices button').click();
const links=all('nav a');
function track(){
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-3?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<=125).at(-1)||links[0];
 links.forEach(a=>a.classList.toggle('active',active===a));
}
addEventListener('scroll',track,{passive:true});track();
