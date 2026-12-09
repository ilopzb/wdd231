export function setupNavigation(){
 const toggle=document.querySelector('.nav-toggle');const nav=document.querySelector('.site-nav');
 if(!toggle||!nav)return;
 toggle.addEventListener('click',()=>{const expanded=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!expanded));toggle.setAttribute('aria-label',expanded?'Open navigation':'Close navigation');nav.classList.toggle('is-open',!expanded)});
 nav.addEventListener('click',event=>{if(event.target.closest('a')){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');nav.classList.remove('is-open')}});
}
