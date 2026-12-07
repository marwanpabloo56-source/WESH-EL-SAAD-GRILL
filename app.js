const WA="201150999769", SITE="مشويات وش السعد";
const ITEMS={"w1": {"n": "كفتة مشوية (ربع كيلو)", "p": 110, "i": "w1"}, "w2": {"n": "كباب لحم (ربع كيلو)", "p": 140, "i": "w2"}, "w3": {"n": "شيش طاووق (ربع كيلو)", "p": 110, "i": "w3"}, "w4": {"n": "ريش ضاني (ربع كيلو)", "p": 160, "i": "w4"}, "w5": {"n": "حمام مشوي", "p": 130, "i": "w5"}, "w6": {"n": "فرخة مشوية (نص)", "p": 180, "i": "w6"}, "w7": {"n": "طرب", "p": 120, "i": "w7"}, "w8": {"n": "ممبار", "p": 90, "i": "w8"}, "w9": {"n": "كفتة داوود باشا", "p": 150, "i": "w9"}, "w10": {"n": "سلطة طحينة", "p": 25, "i": "w10"}, "w11": {"n": "عيش بلدي", "p": 5, "i": "w11"}, "w12": {"n": "كولا", "p": 15, "i": "w12"}};
const cart={};
const fmt=n=>n.toLocaleString('en-US')+" ج.م";
const IMG=k=>(window.IMGDATA&&IMGDATA[k])||"";

/* nav + progress */
const nav=document.getElementById('nav'), prog=document.getElementById('prog');
function onScroll(){
  const y=window.scrollY||0;
  nav.classList.toggle('solid',y>40);
  const h=document.documentElement.scrollHeight-window.innerHeight;
  prog.style.width=(h>0?(y/h)*100:0)+'%';
  const bg=document.getElementById('heroBg');
  if(bg&&y<window.innerHeight*1.4) bg.style.transform='translate3d(0,'+(y*0.22).toFixed(1)+'px,0) scale(1.06)';
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* burger */
const burger=document.getElementById('burger'), mm=document.getElementById('mmenu');
if(burger){burger.onclick=()=>{const o=mm.classList.toggle('open');burger.classList.toggle('open',o);
  burger.setAttribute('aria-expanded',o?'true':'false');document.body.style.overflow=o?'hidden':'';};
  mm.querySelectorAll('a').forEach(a=>a.onclick=()=>{mm.classList.remove('open');burger.classList.remove('open');
    document.body.style.overflow='';});}

/* reveal */
const revs=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),
    {rootMargin:'0px 0px -6% 0px',threshold:.08});
  revs.forEach(el=>io.observe(el));
}else{revs.forEach(el=>el.classList.add('in'));}

/* counters */
const ar=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnts=document.querySelectorAll('[data-count]');
if('IntersectionObserver' in window){
  const io2=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target,target=parseInt(el.getAttribute('data-count'),10)||0,sfx=el.getAttribute('data-suffix')||'';
    let t0=null;
    const step=ts=>{if(!t0)t0=ts;const k=Math.min(1,(ts-t0)/1100);const v=Math.round(target*(1-Math.pow(1-k,3)));
      el.textContent=ar(v)+sfx;if(k<1)requestAnimationFrame(step);};
    requestAnimationFrame(step);io2.unobserve(el);
  }),{threshold:.4});
  cnts.forEach(el=>io2.observe(el));
}

/* chips active + smooth scroll */
const chips=[...document.querySelectorAll('.chip')];
chips.forEach(c=>{c.onclick=()=>{const t=document.getElementById(c.dataset.go);
  if(t){const y=t.getBoundingClientRect().top+window.scrollY-104;window.scrollTo({top:y,behavior:'smooth'});}};});
if('IntersectionObserver' in window){
  const secs=[...document.querySelectorAll('section.blk')];
  const io3=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){
    chips.forEach(c=>c.classList.toggle('active',c.dataset.go===e.target.id));}});},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(s=>io3.observe(s));
}

/* cart */
function add(id){cart[id]=(cart[id]||0)+1;render();toast('اتضاف للسلة ✓');if(navigator.vibrate)navigator.vibrate(12);}
function dec(id){if(!cart[id])return;cart[id]--;if(cart[id]<=0)delete cart[id];render();}
function render(){
  const ids=Object.keys(cart);let total=0,count=0;
  ids.forEach(id=>{total+=ITEMS[id].p*cart[id];count+=cart[id];});
  document.getElementById('cbCount').textContent=count;
  document.getElementById('cbTotal').textContent=fmt(total);
  document.getElementById('total').textContent=fmt(total);
  const b=document.getElementById('navBadge');b.textContent=count;b.classList.toggle('on',count>0);
  document.getElementById('cartbar').classList.toggle('show',count>0);
  const box=document.getElementById('items');
  if(!ids.length){box.innerHTML='<div class="empty">السلة فاضية.. اختار من المنيو فوق 👆</div>';}
  else{box.innerHTML=ids.map(id=>{const it=ITEMS[id];return '<div class="ci">'+
    '<img src="'+IMG(it.i)+'" alt="'+it.n+'">'+
    '<div class="ci-info"><div class="ci-name">'+it.n+'</div><div class="ci-price">'+fmt(it.p)+'</div></div>'+
    '<div class="qty"><button onclick="dec(\''+id+'\')">−</button><span>'+cart[id]+'</span>'+
    '<button onclick="add(\''+id+'\')">+</button></div></div>';}).join('');}
  document.getElementById('send').disabled=!ids.length;
}
function openCart(){document.getElementById('drawer').classList.add('open');document.getElementById('bg').classList.add('open');render();}
function closeCart(){document.getElementById('drawer').classList.remove('open');document.getElementById('bg').classList.remove('open');}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');
  clearTimeout(window._tt);window._tt=setTimeout(()=>t.classList.remove('show'),1500);}
function sendOrder(){
  const ids=Object.keys(cart);if(!ids.length)return;
  const nm=document.getElementById('nm').value.trim(),ph=document.getElementById('ph').value.trim(),
        ad=document.getElementById('ad').value.trim(),nt=document.getElementById('nt').value.trim();
  if(!nm||!ph||!ad){toast('اكتب الاسم والرقم والعنوان 🙏');return;}
  let total=0;const lines=['*أوردر جديد من موقع '+SITE+'*',''];
  ids.forEach((id,i)=>{const it=ITEMS[id];const sub=it.p*cart[id];total+=sub;
    lines.push((i+1)+'. '+it.n+' × '+cart[id]+' = '+fmt(sub));});
  lines.push('','الإجمالي: *'+fmt(total)+'*','','الاسم: '+nm,'الموبايل: '+ph,'العنوان: '+ad);
  if(nt)lines.push('ملاحظات: '+nt);
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n')),'_blank');
}
document.getElementById('cartbar').onclick=openCart;
document.getElementById('bg').onclick=closeCart;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart();});
