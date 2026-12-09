document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-btn'),links=document.querySelector('.nav-links');
 if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰'})}
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const items=[...document.querySelectorAll('.reveal')];
 if('IntersectionObserver' in window&&!reduce){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const siblings=[...e.target.parentElement.querySelectorAll(':scope > .reveal')];e.target.style.transitionDelay=Math.max(0,siblings.indexOf(e.target))*85+'ms';e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
  items.forEach(el=>io.observe(el));
 }else items.forEach(el=>el.classList.add('visible'));
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 // A few lightweight decorative bubbles rise through the hero; no external library required.
 const visual=document.querySelector('.hero-visual');
 if(visual&&!reduce){
  for(let i=0;i<7;i++){const bubble=document.createElement('span');bubble.className='ambient-bubble';bubble.setAttribute('aria-hidden','true');bubble.style.setProperty('--x',(8+i*13)+'%');bubble.style.setProperty('--delay',(-i*1.7)+'s');bubble.style.setProperty('--size',(7+(i%3)*5)+'px');visual.appendChild(bubble)}
 }
 const form=document.querySelector('#contact-form');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),subject=encodeURIComponent('Aquanic website enquiry — '+d.get('name')),body=encodeURIComponent('Name: '+d.get('name')+'\\nPhone: '+d.get('phone')+'\\nEmail: '+d.get('email')+'\\n\\nMessage: '+d.get('message'));window.location.href='mailto:hello.aquanic@gmail.com?subject='+subject+'&body='+body});
});