const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
// Service/package links preselect the matching enquiry option.
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{const select=document.querySelector('select[name="service"]');if(select){const wanted=link.dataset.service;const match=[...select.options].find(o=>o.text.toLowerCase()===wanted.toLowerCase());if(match)select.value=match.value;}}));
// Turn the quote form into a WhatsApp message; the visitor confirms sending in WhatsApp.
document.querySelector('#quoteForm')?.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(event.currentTarget);const lines=['Hello Grounds Force Solutions, I would like a quotation.','',`Name: ${data.get('name')}`,`Phone: ${data.get('phone')||'Not provided'}`,`Location: ${data.get('location')}`,`Service: ${data.get('service')}`,`Details: ${data.get('details')||'Not provided'}`];const url='https://wa.me/263784776198?text='+encodeURIComponent(lines.join('\n'));window.open(url,'_blank','noopener,noreferrer');});
document.querySelector('#year').textContent=new Date().getFullYear();
// Keep the navigation highlight aligned with the section currently in view.
const sections=[...document.querySelectorAll('main section[id], main section.hero')];const navLinks=[...document.querySelectorAll('.nav a')];if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const id=entry.target.id||'top';navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>observer.observe(section));}
