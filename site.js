const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelector('.copy').addEventListener('click',async e=>{const email=e.currentTarget.dataset.copy;const status=document.querySelector('.copy-status');try{await navigator.clipboard.writeText(email);status.textContent='Copied to clipboard';}catch{status.textContent='Select and copy the email address above.'}});
const links=[...nav.querySelectorAll('a[href^="#"]')];
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-15% 0px -55% 0px'});
document.querySelectorAll('section[id]').forEach(section=>observer.observe(section));
