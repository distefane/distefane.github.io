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
  // Los archivos pueden estar en JPG, PNG o WebP (también extensiones en mayúsculas).
  const extensions = ['jpg','jpeg','png','webp','avif','JPG','JPEG','PNG','WEBP','AVIF'];
  const photos = cfg.photos || {};
  const photoCache = new Map();
  const pending = new WeakMap();
  function loadPhoto(img, key){
    const token = Symbol(); pending.set(img,token);
    img.dataset.photo=key; img.classList.remove('loaded');
    const candidates = [photos[key],photoCache.get(key),...extensions.map(ext=>`assets/${key}.${ext}`)].filter(Boolean);
    const unique=[...new Set(candidates)];
    let i=0;
    function next(){
      if(pending.get(img)!==token)return;
      if(i>=unique.length){img.removeAttribute('src');return;}
      const url=unique[i++]; const test=new Image();
      test.onload=()=>{if(pending.get(img)!==token)return;photoCache.set(key,url);img.src=url;img.classList.add('loaded');};
      test.onerror=next; test.src=url;
    }
    next();
  }
  $$('img[data-photo]').forEach(img=>loadPhoto(img,img.dataset.photo));
  const slides = [
    ['meraki1','Meraki 10 · 1802','meraki101802'],
    ['meraki2','Meraki 10 · 1902','meraki101902'],
    ['meraki3','Meraki 10 · 1405','meraki101405'],
    ['brunello','Brunello · 1004','brunello1004'],
    ['shift','Shift · 611D','shift611d']
  ];
  $$('[data-slide]').forEach(btn=>btn.addEventListener('click',()=>{
    const i=Number(btn.dataset.slide),[key,title,slug]=slides[i];
    const img=$('#hero-img'); img.alt=`Apartamento ${title}`;
    $('.hero-image .photo-placeholder').textContent=title;
    loadPhoto(img,key);
    $('#hero-index').textContent=`0${i+1} / 05`;
    $('#hero-title').textContent=title;
    $('#hero-link').href=`https://www.airbnb.com/h/${slug}`;
    $('#hero-link').setAttribute('aria-label',`Ver ${title} en Airbnb`);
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
})();
