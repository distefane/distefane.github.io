(() => {
  'use strict';
  const cfg = window.MC_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const menu = $('.menu-toggle'), nav = $('#nav');
  function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');menu.textContent='☰';}
  menu?.addEventListener('click', () => {const open = nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');menu.textContent=open?'×':'☰';});
  document.addEventListener('keydown', e => {if(e.key==='Escape' && nav?.classList.contains('open')) {closeMenu();menu.focus();}});
  nav?.addEventListener('click', e => {if(e.target.closest('a'))closeMenu();});
  const slides = [
    {image:'meraki-1',title:'Tu hogar lejos de casa.',href:'hospedaje.html',alt:'Ilustración conceptual de un interior residencial moderno',label:'Ver hospedaje'},
    {image:'industrial',title:'El espacio para crecer.',href:'comercial.html',alt:'Ilustración conceptual de una ofibodega',label:'Ver espacios comerciales'},
    {image:'future',title:'Nuevos horizontes en 2027.',href:'proyectos.html',alt:'Ilustración conceptual de apartamentos futuros',label:'Ver futuros proyectos'}
  ];
  $$('[data-slide]').forEach(btn => btn.addEventListener('click', () => {
    const i=Number(btn.dataset.slide), slide=slides[i];
    $('#hero-img').src=`assets/${slide.image}.svg`; $('#hero-img').alt=slide.alt;
    $('#hero-index').textContent=`0${i+1} / 03`; $('#hero-title').textContent=slide.title;
    $('#hero-link').href=slide.href; $('#hero-link').setAttribute('aria-label',slide.label);
    $$('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  }));
  $$('[data-filter-group]').forEach(group => {
    const catalog=$('[data-catalog]'); if(!catalog)return;
    const items=$$('[data-category]',catalog), count=$('.result-count',group), noun=count.textContent.includes('propiedades')?'propiedad':'espacio';
    $$('[data-filter]',group).forEach(btn=>btn.addEventListener('click',()=>{
      const val=btn.dataset.filter;
      $$('[data-filter]',group).forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      items.forEach(item=>{item.hidden=val!=='all'&&item.dataset.category!==val;});
      const n=items.filter(item=>!item.hidden).length;count.textContent=`${n} ${noun==='propiedad'?(n===1?'propiedad':'propiedades'):(n===1?'espacio':'espacios')}`;
    }));
  });
  const interest = new URLSearchParams(location.search).get('interes');
  const select=$('#interes');if(interest&&select&&[...select.options].some(o=>o.value===interest))select.value=interest;
  const phone=String(cfg.whatsapp||'').trim();
  if(/^\d{8,15}$/.test(phone)){
    const url=`https://wa.me/${phone}?text=${encodeURIComponent('Hola, me interesa recibir información sobre sus espacios.')}`;
    $$('[data-whatsapp],[data-whatsapp-inline]').forEach(a=>{a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.hidden=false;a.setAttribute('aria-label','Contactar por WhatsApp');const span=$('span',a);if(span)span.textContent='WhatsApp';});
  }
  function httpsUrl(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:'';}catch{return '';}}
  $$('[data-social]').forEach(box=>Object.entries(cfg.social||{}).forEach(([name,url])=>{const safe=httpsUrl(url);if(!safe)return;const a=document.createElement('a');a.href=safe;a.textContent=name+' ↗';a.target='_blank';a.rel='noopener noreferrer';box.append(a);}));
  $$('[data-form]').forEach(form=>{
    const endpoint=httpsUrl(form.dataset.form==='newsletter'?cfg.newsletterEndpoint:cfg.contactEndpoint);
    const status=$('.form-status',form), note=$('[data-form-note]',form), button=$('button[type=submit]',form);
    note.textContent=endpoint?'Los datos se utilizarán para gestionar tu solicitud.':'Modo demostración: aún no se ha conectado un servicio de envío. No se guardan ni se transmiten datos.';
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      if(!endpoint){status.textContent='Formulario validado. No se ha enviado información porque esta es una demostración.';return;}
      button.disabled=true;status.textContent='Enviando…';
      try{const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});if(!res.ok)throw Error('No se pudo enviar');status.textContent=form.dataset.form==='newsletter'?'Solicitud de suscripción enviada.':'Consulta enviada. Gracias por contactarnos.';form.reset();}catch{status.textContent='No se pudo enviar. Intenta nuevamente más tarde.';}finally{button.disabled=false;}
    });
  });
  $$('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
    $$('.section').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');observer.observe(el);}});document.body.classList.add('reveal-ready');
  }
})();
