const toggle=document.querySelector('.menu');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}document.getElementById('year').textContent=new Date().getFullYear();
/* scroll reveal */
(()=>{const sel='.cta-strip,.quote-pair figure,.principle-list li,.role,.talk-grid>*,.patent-grid article,.timeline li,.article-list a,.pull,.hero-text,.hero-visual,.numbers-grid>div,.profile-grid>*,.impact-head,.impact-cards article,.expertise-head,.focus-grid article,.ideas-grid>*,.quote-section>*,.contact-grid>*';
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
let cur='overview';
function show(first){let h=decodeURIComponent(location.hash.slice(1));if(h==='connect'){window.openContact&&window.openContact();h=first?'':cur;}let el=h&&document.getElementById(h);let panel=el&&(el.classList.contains('panel')?el:el.closest('.panel'));
if(!panel){panel=panels[0];el=null;}
cur=panel.id;panels.forEach(p=>p.classList.toggle('active',p===panel));
tabs.forEach(a=>{const on=a.dataset.tab===panel.id;a.classList.toggle('active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
document.title=(panel.id==='overview'?'':names[panel.id]+' | ')+'Kumar Krishnagi'+(panel.id==='overview'?' | Enterprise AI & Transformation':'');
requestAnimationFrame(()=>{(el&&el!==panel)?el.scrollIntoView():window.scrollTo({top:0,behavior:first?'auto':'smooth'});});}
addEventListener('hashchange',()=>show(false));show(true);})();


/* Get in touch popup */
(()=>{const m=document.getElementById('contact-modal');if(!m)return;const cta=document.querySelector('[data-modal="contact-modal"]');let back=null;
function open(){if(!m.hidden)return;back=document.activeElement;m.hidden=false;document.body.classList.add('modal-open');cta&&cta.classList.add('active');m.querySelector('.modal-close').focus();}
function close(){if(m.hidden)return;m.hidden=true;document.body.classList.remove('modal-open');cta&&cta.classList.remove('active');if(location.hash==='#connect')history.replaceState(null,'',location.pathname+location.search+'#'+(document.querySelector('.panel.active')||{}).id);back&&back.focus&&back.focus();}
window.openContact=open;
m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.modal-close'))close();});
addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'&&!m.hidden){const f=[...m.querySelectorAll('a[href],button')];const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
document.querySelectorAll('a[href="#connect"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open();}));
})();
