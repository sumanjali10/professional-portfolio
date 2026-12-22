const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
const filters=[...document.querySelectorAll('[data-filter]')],projects=[...document.querySelectorAll('.project[data-category]')];
filters.forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.filter;filters.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));projects.forEach(p=>{p.hidden=f!=='all'&&!p.dataset.category.split(' ').includes(f)})}));
