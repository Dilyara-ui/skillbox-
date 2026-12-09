const courses=[
{t:'UX/UI-дизайнер',c:'design',tag:'Дизайн',d:'Создавайте удобные и красивые интерфейсы',dur:'8 месяцев',e:'🖥️',bg:'linear-gradient(135deg,#a64fd6,#e0589c)'},
{t:'Python-разработчик',c:'code',tag:'Программирование',d:'Пишите код, работайте с данными и создавайте приложения',dur:'10 месяцев',e:'🐍',bg:'linear-gradient(135deg,#2a8fb0,#3c6fd6)'},
{t:'Маркетинг в digital',c:'business',tag:'Бизнес',d:'Продвигайте бренды и товары в интернете',dur:'6 месяцев',e:'📣',bg:'linear-gradient(135deg,#c9923a,#7a5a2a)'},
{t:'Аналитика данных',c:'code',tag:'Аналитика',d:'Работайте с данными и находите инсайты',dur:'7 месяцев',e:'📊',bg:'linear-gradient(135deg,#6a3bd6,#3a1f80)'},
{t:'Графический дизайн',c:'design',tag:'Дизайн',d:'Делайте логотипы, постеры и фирменный стиль',dur:'5 месяцев',e:'🎨',bg:'linear-gradient(135deg,#e0589c,#c9923a)'},
{t:'Управление проектами',c:'business',tag:'Бизнес',d:'Ведите команды и запускайте проекты в срок',dur:'4 месяца',e:'🗂️',bg:'linear-gradient(135deg,#2fb3c9,#2a6a90)'}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let cat='all';
const grid=$('#grid');
function render(){
 const q=$('#search').value.trim().toLowerCase();
 const list=courses.filter(x=>(cat==='all'||x.c===cat)&&(x.t+x.d+x.tag).toLowerCase().includes(q));
 grid.innerHTML=list.map(x=>`<article class="card"><div><span class="tag">${x.tag}</span><h3>${x.t}</h3><p>${x.d}<br>Длительность: ${x.dur}</p><button class="btn btn-white" data-course="${x.t}" data-d="${x.d}">Выбрать курс</button></div><div class="thumb" style="background:${x.bg}">${x.e}</div></article>`).join('');
 $('#empty').hidden=list.length>0;
}
$('#search').addEventListener('input',render);
$$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(c=>c.classList.remove('on'));b.classList.add('on');cat=b.dataset.cat;render()});
render();
// модальное окно
const modal=$('#modal');
function openModal(t,d){$('#m-title').textContent=t;$('#m-text').textContent=d;modal.hidden=false;$('#m-close').focus()}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-course]');if(b)openModal(b.dataset.course,b.dataset.d+'. Оставьте почту внизу страницы, и мы свяжемся с вами.');
 const m=e.target.closest('[data-modal]');if(m)openModal('Skillbox',m.dataset.modal);
 if(e.target===modal||e.target.id==='m-close')modal.hidden=true;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.hidden=true});
// меню
const burger=$('.burger'),menu=$('.menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.onclick=()=>menu.classList.remove('open');
// подсветка активного пункта
const links=$$('.menu a');
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'})
 .observe&&['home','catalog','about','contacts'].forEach(id=>{
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+id))}),{rootMargin:'-40% 0px -55% 0px'}).observe(document.getElementById(id));
 });
// счётчики
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;io.unobserve(e.target);
 const el=e.target,end=+el.dataset.count,dec=+el.dataset.dec||0,suf=el.dataset.suffix||'',t0=performance.now();
 (function tick(t){const p=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-p,3));
  el.textContent=v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+suf;if(p<1)requestAnimationFrame(tick)})(t0);
}),{threshold:.6});
$$('[data-count]').forEach(el=>io.observe(el));
// параллакс фона
addEventListener('mousemove',e=>{
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 $$('.orb').forEach((o,i)=>o.style.transform=`translate(${x*(i+1)*30}px,${y*(i+1)*30}px)`);
});
// форма
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#msg').textContent='Спасибо! Мы напишем на '+$('#email').value+' в течение дня.';e.target.reset()});
