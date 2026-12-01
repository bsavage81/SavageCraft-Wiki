(() => {
 'use strict';
 const input=document.getElementById('search');
 const cards=[...document.querySelectorAll('.card')];
 const sections=[...document.querySelectorAll('main section')];
 // Index visible editorial content only; collapsed reward/favor text stays out of search.
 const searchable=new Map(cards.map(card=>{const clone=card.cloneNode(true);clone.querySelectorAll('.spoiler').forEach(e=>e.remove());if(clone.matches('.spoiler'))return[card,clone.querySelector('summary').textContent.toLowerCase()];return[card,clone.textContent.toLowerCase().replaceAll('fish meal','fishmeal fish meal')]}));
 function filter(){
  const words=input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count=0;
  for(const card of cards){const match=words.every(w=>searchable.get(card).includes(w));card.hidden=!match;if(match)count++;}
  sections.forEach(s=>s.hidden=![...s.querySelectorAll('.card')].some(c=>!c.hidden));
  document.getElementById('empty').hidden=count!==0;
  document.getElementById('search-status').textContent=words.length?`${count} matching entries · reward spoilers stay closed`:`${cards.length} entries · search by item, creature, or activity`;
 }
 document.getElementById('clear').addEventListener('click',()=>{input.value='';filter();input.focus()});
 input.addEventListener('input',filter);
 input.addEventListener('keydown',e=>{if(e.key==='Escape'){input.value='';filter()}});
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
  const target=document.getElementById(a.getAttribute('href').slice(1));
  if(target){input.value='';filter();if(target.id==='home')document.querySelectorAll('nav a').forEach(link=>link.removeAttribute('aria-current'));target.setAttribute('tabindex','-1');requestAnimationFrame(()=>target.focus({preventScroll:true}));}
 }));
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}),{rootMargin:'-15% 0px -60% 0px'});
 sections.forEach(s=>observer.observe(s));
 filter();
})();
