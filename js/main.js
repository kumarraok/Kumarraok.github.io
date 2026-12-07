const toggle=document.querySelector('.menu');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}document.getElementById('year').textContent=new Date().getFullYear();
/* scroll reveal */
(()=>{const sel='.wid-grid li,.cta-strip,.quote-pair figure,.principle-list li,.role,.talk-grid>*,.patent-grid article,.timeline li,.article-list a,.pull,.hero-text,.hero-visual,.numbers-grid>div,.profile-grid>*,.impact-head,.impact-cards article,.expertise-head,.focus-grid article,.ideas-grid>*,.quote-section>*,.contact-grid>*';
const els=[...document.querySelectorAll(sel)];els.forEach(e=>{e.classList.add('reveal');const sib=[...e.parentElement.children].indexOf(e);e.style.setProperty('--d',(sib%4)*0.08+'s');});
if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('in'));return;}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});els.forEach(e=>io.observe(e));})();

/* count-up numbers */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
document.querySelectorAll('.numbers strong').forEach(el=>{const m=el.firstChild.textContent.match(/^(\D*)(\d+)(\D*)$/);if(!m)return;const [,pre,n,post]=m,end=+n,suf=el.querySelector('span');
const io=new IntersectionObserver(([x])=>{if(!x.isIntersecting)return;io.disconnect();const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1200,1),v=Math.round(end*(1-Math.pow(1-p,3)));el.firstChild.textContent=pre+v+post;if(p<1)requestAnimationFrame(f);})(t0);});io.observe(el);});})();

/* lazy YouTube embed (loads only on click) */
document.querySelectorAll('.video[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title='TEDx talk';b.replaceChildren(f);},{once:true}));

/* tabs: hash routing between panels; deep links to inner sections still work */
(()=>{const panels=[...document.querySelectorAll('.panel')],tabs=[...document.querySelectorAll('.nav a[data-tab]')];if(!panels.length)return;
const names={overview:'Overview',career:'Career & Impact',expertise:'Expertise',innovation:'Innovation',connect:'Connect'};
function show(first){const h=decodeURIComponent(location.hash.slice(1));let el=h&&document.getElementById(h);let panel=el&&(el.classList.contains('panel')?el:el.closest('.panel'));
if(!panel){panel=panels[0];el=null;}
panels.forEach(p=>p.classList.toggle('active',p===panel));
tabs.forEach(a=>{const on=a.dataset.tab===panel.id;a.classList.toggle('active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
document.title=(panel.id==='overview'?'':names[panel.id]+' | ')+'Kumar Krishnagi'+(panel.id==='overview'?' | Chief AI Officer · AI in Banking':'');
requestAnimationFrame(()=>{(el&&el!==panel)?el.scrollIntoView():window.scrollTo({top:0,behavior:first?'auto':'smooth'});});}
addEventListener('hashchange',()=>show(false));show(true);})();

/* phones: show first 6 patents, expand on demand */
(()=>{const b=document.querySelector('.show-more'),g=document.getElementById('patent-grid');if(!b||!g)return;
b.addEventListener('click',()=>{const on=g.classList.toggle('expanded');b.setAttribute('aria-expanded',String(on));b.firstChild.textContent=on?'Show fewer patents ':'Show all 12 patents ';b.querySelector('span').textContent=on?'↑':'↓';});})();
