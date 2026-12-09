const courses=[
{t:'UX/UI-дизайнер',tag:'Профессия',d:'Создавайте удобные и логичные интерфейсы',dur:'8 месяцев · Онлайн',price:'390 000',e:`<svg viewBox="0 0 48 48" width="56" height="56" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="30" height="24" rx="3"/><path d="M6 16h30M28 26l10 8-4.500 1 2.500 5-3 1.500-2.500-5-4 3z"/></svg>`,bg:'linear-gradient(160deg,#c05be0,#7a3fd0)'},
{t:'Python-разработчик',tag:'Профессия',d:'Пишите логику и создавайте приложения',dur:'10 месяцев · Онлайн',price:'450 000',e:`<svg viewBox="0 0 48 48" width="56" height="56" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="11" width="30" height="21" rx="2"/><path d="M4 38h40M21 17l-4 5 4 5M27 17l4 5-4 5"/></svg>`,bg:'linear-gradient(160deg,#4aa6c8,#2f5fb8)'},
{t:'Маркетинг в digital',tag:'Курс',d:'Продвигайте бренды и товары в интернете',dur:'6 месяцев · Онлайн',price:'280 000',e:`<svg viewBox="0 0 48 48" width="56" height="56" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20v8l22 9V11zM8 20h-2v8h2M30 17c4 1 6 4 6 7s-2 6-6 7M13 28l2 9h5l-2-8"/></svg>`,bg:'linear-gradient(160deg,#d6a24a,#7a5a2a)'},
{t:'Аналитика данных',tag:'Курс',d:'Работайте с данными и находите инсайты',dur:'7 месяцев · Онлайн',price:'320 000',e:`<svg viewBox="0 0 48 48" width="56" height="56" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 40V8M8 40h34M16 32V24M25 32V18M34 32V12M16 18l9-6 9-4"/></svg>`,bg:'linear-gradient(160deg,#7a4be0,#3a1f80)'}];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// ---- каталог ----
const grid=$('#grid');
function render(){
 if(!grid)return;
 const q=($('#search')?$('#search').value:'').trim().toLowerCase();
 const list=courses.map((x,i)=>({...x,i})).filter(x=>(x.t+x.d+x.tag).toLowerCase().includes(q));
 grid.innerHTML=list.map(x=>`<article class="card"><div><span class="tag">${x.tag}</span><h3>${x.t}</h3><p>${x.d}</p><p class="dur">${x.dur} · от ${x.price} ₸</p><button class="btn btn-white" data-course="${x.i}">Выбрать курс ↗</button></div><div class="thumb" style="background:${x.bg}">${x.e}</div></article>`).join('');
 $('#empty').hidden=list.length>0;
}
if($('#search'))$('#search').addEventListener('input',render);
render();
// ---- окна ----
const modal=$('#modal'),book=$('#book');
function openModal(t,d){$('#m-title').textContent=t;$('#m-text').textContent=d;modal.hidden=false;$('#m-close').focus()}
function openBook(i){
 const c=courses[i];
 $('#b-photo').style.background=c.bg;$('#b-photo').innerHTML=c.e;
 $('#b-tag').textContent=c.tag;$('#b-name').textContent=c.t;$('#b-desc').textContent=c.d+'. '+c.dur;
 $('#b-price').textContent='от '+c.price+' ₸';
 $('#b-msg').textContent='';$('#book-form').reset();
 book.hidden=false;$('#book-form [name=name]').focus();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-course]');if(b)openBook(+b.dataset.course);
 if(e.target===modal||e.target.id==='m-close')modal.hidden=true;
 if(e.target===book||e.target.id==='b-x')book.hidden=true;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){modal.hidden=true;book.hidden=true}});
$('#book-form').addEventListener('submit',e=>{
 e.preventDefault();
 const n=e.target.name.value.trim();
 $('#b-msg').textContent='Спасибо, '+n+'! Мы свяжемся с вами в ближайшее время.';
 e.target.reset();
});
$('#book-form [name=phone]').addEventListener('input',e=>{e.target.value=e.target.value.replace(/[^0-9+()\s-]/g,'')});
// ---- меню ----
const burger=$('.burger'),menu=$('.menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.onclick=()=>menu.classList.remove('open');
$$('.soon').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openModal('Скоро','Этот раздел появится позже.')}));
const links=$$('.menu a[href^="#"]:not(.soon)');
['home','catalog','about'].forEach(id=>{const el=document.getElementById(id);if(!el)return;
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+id))}),{rootMargin:'-40% 0px -55% 0px'}).observe(el)});
// ---- счётчики ----
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;io.unobserve(e.target);
 const el=e.target,end=+el.dataset.count,dec=+el.dataset.dec||0,suf=el.dataset.suffix||'',t0=performance.now();
 (function tick(t){const p=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-p,3));
  el.textContent=v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,' ').replace('.',',')+suf;if(p<1)requestAnimationFrame(tick)})(t0);
}),{threshold:.6});
$$('[data-count]').forEach(el=>io.observe(el));
// ---- параллакс фона ----
addEventListener('mousemove',e=>{
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 $$('.orb').forEach((o,i)=>o.style.transform=`translate(${x*(i+1)*30}px,${y*(i+1)*30}px)`);
});
