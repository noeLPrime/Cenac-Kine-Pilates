const button=document.querySelector('.menu-button'),nav=document.querySelector('#navigation');if(button&&nav){button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');button.setAttribute('aria-expanded','false')}})}
/* Call buttons: phones and tablets call the cabinet; computers (mouse, no touch) scroll to the footer phone numbers. */
const desktop=window.matchMedia('(hover: hover) and (pointer: fine)'),contact=document.getElementById('contact');
document.querySelectorAll('a.button[href^="tel:"]').forEach(a=>a.addEventListener('click',e=>{if(desktop.matches&&contact){e.preventDefault();contact.scrollIntoView({behavior:'smooth'})}}));

/* Prestations menu: hover or focus opens it on computers; a click or tap opens and closes it. */
document.querySelectorAll('.nav-dropdown').forEach(d=>{const t=d.querySelector('.nav-toggle');if(!t)return;const set=o=>{d.classList.toggle('open',o);t.setAttribute('aria-expanded',String(o))};
t.addEventListener('click',e=>{e.stopPropagation();set(!d.classList.contains('open'))});
document.addEventListener('click',e=>{if(!d.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})});
