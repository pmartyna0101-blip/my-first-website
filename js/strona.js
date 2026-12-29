(function(){
  const d=document,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
  const spokojnie=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const F=window.FIRMA||{},O=window.OFERTY||[];
  const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // krótkie słowa nie zostają na końcu wiersza
  const t=s=>esc(s).replace(/(^|[\s\u00a0(])([aiouwzAIOUWZ]) /g,'$1$2\u00a0');

  /* dane firmy */
  $$('[data-firma]').forEach(e=>{
    const k=e.dataset.firma,v=F[k]; if(!v) return;
    if(k==='adres'){e.textContent=v;return}
    const a=d.createElement('a');a.textContent=v;
    a.href=k==='email'?'mailto:'+v:'tel:'+v.replace(/[^+\d]/g,'');e.replaceChildren(a);
  });

  /* portrety: szuka pliku .jpg, potem .jpeg, .png, .webp; gdy go nie ma, zostaje kolorowe pole */
  $$('[data-portret]').forEach(i=>{
    const r=['jpeg','png','webp'];
    const dalej=()=>{const k=r.shift();if(k)i.src='portrety/'+i.dataset.portret+'.'+k;else i.remove()};
    i.addEventListener('error',dalej);
    if(i.complete&&!i.naturalWidth)dalej();
  });

  /* menu w telefonie */
  const mb=$('.gora__przycisk');
  const menu=o=>{d.documentElement.classList.toggle('menu-otwarte',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Zamknij':'Menu'};
  mb.addEventListener('click',()=>menu(mb.getAttribute('aria-expanded')!=='true'));
  d.addEventListener('keydown',e=>{if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){menu(false);mb.focus()}});
  matchMedia('(min-width:821px)').addEventListener('change',()=>menu(false));

  /* początek strony głównej */
  const start=$('.start');
  if(start){
    const gora=$('.gora'),kontakt=$('.start__kontakt'),napis=$(spokojnie?'.start__slowo--1':'.start__zdanie');let czeka=false;
    const ruch=()=>{czeka=false;
      const r=start.getBoundingClientRect(),droga=r.height-innerHeight;
      if(!spokojnie){let p=Math.min(1,Math.max(0,-r.top/(droga*.8)));p=p*p*(3-2*p);start.style.setProperty('--p',p.toFixed(4));gora.classList.toggle('w-ruchu',p>.04&&p<.75);if(kontakt)kontakt.inert=p>.04}
      // nagłówek dostaje białe tło, zanim wjedzie pod niego duży napis
      gora.classList.toggle('na-wodzie',napis.getBoundingClientRect().top>(spokojnie?44:80));
    };
    addEventListener('scroll',()=>{if(!czeka){czeka=true;requestAnimationFrame(ruch)}},{passive:true});
    addEventListener('resize',ruch);ruch();

    /* licznik: z Warszawy (52°13′) nad morze (54°10′) */
    const l=$('.licznik');let bylo=true;
    try{bylo=sessionStorage.getItem('licznik');sessionStorage.setItem('licznik','1')}catch(e){}
    if(!bylo&&!spokojnie&&scrollY<10&&!location.hash){
      const b=$('b',l),s=$('span',l),od=52*60+13,doo=54*60+10,czas=1500;let t0;
      const koniec=()=>{l.classList.add('koniec');setTimeout(()=>l.remove(),480)};
      l.classList.add('widac');
      const krok=n=>{t0??=n;const x=Math.min(1,(n-t0)/czas),q=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,m=Math.round(od+(doo-od)*q);
        b.textContent=Math.floor(m/60)+'°'+String(m%60).padStart(2,'0')+'′';
        if(x===1){s.textContent='Kołobrzeg';setTimeout(koniec,420)}else requestAnimationFrame(krok)};
      requestAnimationFrame(krok);
      ['wheel','touchstart','keydown','click'].forEach(z=>addEventListener(z,koniec,{once:true,passive:true}));
    } else l.remove();
  }

  /* oferty */
  const link=o=>'nieruchomosc.html?oferta='+encodeURIComponent(o.kod);
  const karta=o=>`<a class="karta" href="${link(o)}"><div class="karta__zdjecie odslon"><img src="zdjecia/${esc(o.zdjecia[0])}" alt="" loading="lazy"></div><div class="karta__dane"><strong>${t(o.nazwa)}</strong><span>${esc(o.metraz)}</span><span class="opis-cichy">${t(o.miejsce)}</span><span>${esc(o.cena)}</span></div></a>`;
  if(!window.OFERTY_PRZYKLADOWE) $$('.przyklad').forEach(e=>e.remove());
  const wyb=$('.wybrane');
  if(wyb) wyb.innerHTML=(wyb.dataset.kody.split(',').map(k=>O.find(o=>o.kod===k)).filter(Boolean)).map(karta).join('');

  const ind=$('.indeks');
  if(ind){
    const kafle=$('.kafle'),pod=$('.podglad'),mysz=matchMedia('(hover:hover) and (min-width:821px)').matches;
    const P=new URLSearchParams(location.search);
    let rynek=['wybrzeze','warszawa','trudne'].includes(P.get('rynek'))?P.get('rynek'):'wszystkie',widok=mysz?'lista':'zdjecia';
    const pokaz=()=>{
      const L=O.filter(o=>rynek==='wszystkie'||(rynek==='trudne'?o.trudna:o.region===rynek));
      $$('a,p',ind).forEach(a=>a.remove());
      ind.insertAdjacentHTML('beforeend',L.map(o=>`<a href="${link(o)}" data-z="${esc(o.zdjecia[0])}"><span>${esc(o.kod)}</span><span>${t(o.nazwa)}</span><span>${t(o.typ)}</span><span>${t(o.miejsce)}</span><span>${esc(o.metraz)}</span><span>${esc(o.cena)}</span></a>`).join('')||'<p style="padding:20px 0">Teraz nie mamy tu ofert. Napisz, czego szukasz.</p>');
      kafle.innerHTML=L.map(karta).join('');
      ind.hidden=widok!=='lista';kafle.hidden=widok!=='zdjecia';pod.classList.remove('widac');
      $$('[data-rynek]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rynek===rynek));
      $$('[data-widok]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.widok===widok));
      obserwuj();
    };
    $('.filtry').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rynek=b.dataset.rynek||rynek;widok=b.dataset.widok||widok;pokaz()});
    if(mysz){
      const img=$('img',pod);O.forEach(o=>{new Image().src='zdjecia/'+o.zdjecia[0]});
      ind.addEventListener('pointermove',e=>{
        const a=e.target.closest('a');if(!a){pod.classList.remove('widac');return}
        const n='zdjecia/'+a.dataset.z;if(img.getAttribute('src')!==n)img.src=n;
        const w=pod.offsetWidth,h=pod.offsetHeight;
        pod.style.transform=`translate(${Math.min(innerWidth-w-16,e.clientX+28)}px,${Math.max(64,Math.min(innerHeight-h-16,e.clientY-h/2))}px)`;
        pod.classList.add('widac');
      });
      ind.addEventListener('pointerleave',()=>pod.classList.remove('widac'));
    }
    var pokazOferty=pokaz;
  }

  const jedna=$('#oferta');
  if(jedna){
    const o=O.find(x=>x.kod===new URLSearchParams(location.search).get('oferta'));
    if(!o) jedna.innerHTML='<div class="czolo"><h1>Nie ma takiej oferty</h1><p><a href="nieruchomosci.html">Zobacz wszystkie nieruchomości</a></p></div>';
    else{
      d.title=o.nazwa+', '+o.miejsce+' | Martyna Piasecka Nadmorskie Nieruchomości';
      const f=[['Cena',o.cena],['Powierzchnia',o.metraz],['Rodzaj',o.typ],['Miejsce',o.miejsce],['Pokoje',o.pokoje],['Rok budowy',o.rok],['Numer oferty',o.kod]].filter(x=>x[1]);
      jedna.innerHTML=`<section class="oferta__czolo"><a href="nieruchomosci.html">Wszystkie nieruchomości</a><h1>${t(o.nazwa)}</h1>
      <div class="oferta__zdjecia"><div class="oferta__fakty"><dl class="fakty">${f.map(x=>`<div><dt>${x[0]}</dt><dd>${t(x[1])}</dd></div>`).join('')}</dl></div><div class="oferta__glowne"><img src="zdjecia/${esc(o.zdjecia[0])}" alt="${esc(o.nazwa)}"></div></div></section>
      <section class="sekcja siatka"><p class="oferta__opis sredni">${t(o.opis)}</p><div class="oferta__akcja">${window.OFERTY_PRZYKLADOWE?'<p class="przyklad">Oferta przykładowa, pokazuje układ strony.</p>':''}<p>Chcesz obejrzeć tę nieruchomość albo dostać rzuty i dokumenty?</p><a class="przycisk" href="kontakt.html?oferta=${encodeURIComponent(o.kod)}">Zapytaj o ofertę</a></div></section>
      <section class="galeria siatka" aria-label="Zdjęcia">${o.zdjecia.slice(1,3).map(z=>`<figure class="odslon"><img src="zdjecia/${esc(z)}" alt="${esc(o.nazwa)}, kolejne zdjęcie" loading="lazy"></figure>`).join('')}</section>`;
    }
  }

  /* usługi: otwarcie z linku */
  const otworz=()=>{const e=location.hash&&d.getElementById(decodeURIComponent(location.hash.slice(1)));if(e&&e.tagName==='DETAILS'){$$('details.usluga').forEach(x=>x.open=x===e);e.scrollIntoView()}};
  addEventListener('hashchange',otworz);otworz();

  /* pokaz slajdów */
  const pk=$('.pokaz');
  if(pk){
    const S=$$('.slajd',pk),b=$('.pokaz__dalej',pk),nr=$('[data-nr]',pk),op=$('[data-op]',pk);let i=0;
    const idz=n=>{S[i].classList.remove('jest');i=(n+S.length)%S.length;S[i].classList.add('jest');pk.style.background=S[i].dataset.tlo;nr.textContent=(i+1)+'/'+S.length;op.textContent=S[i].dataset.podpis};
    b.addEventListener('click',e=>idz(e.detail&&e.clientX<innerWidth*.3?i-1:i+1));
    b.addEventListener('pointermove',e=>b.style.cursor=e.clientX<innerWidth*.3?'w-resize':'e-resize');
    b.addEventListener('keydown',e=>{if(e.key==='ArrowRight')idz(i+1);if(e.key==='ArrowLeft')idz(i-1)});
    idz(0);
  }

  /* formularz */
  const fo=$('.formularz');
  if(fo){
    const P=new URLSearchParams(location.search),kod=P.get('oferta'),o=O.find(x=>x.kod===kod);
    // temat wybrany w usługach, np. kontakt.html?temat=wycena
    const temat=new Map([['sprzedaz','Sprzedaż nieruchomości'],['premium','Sprzedaż nieruchomości'],['deweloperzy','Inwestycja deweloperska'],['trudne','Trudna nieruchomość'],['wycena','Wycena'],['swiadectwa','Świadectwo energetyczne'],['kreacja','Marketing i kreacja']]).get(P.get('temat'));
    const opcja=temat&&[...fo.temat.options].find(x=>x.text.replace(/\s+/g,' ').trim()===temat);
    if(opcja)opcja.selected=true;
    if(o){fo.temat.value='Kupno nieruchomości';fo.wiadomosc.value=`Pytam o ofertę ${o.kod}, ${o.nazwa} (${o.miejsce}).\n`}
    fo.addEventListener('submit',e=>{e.preventDefault();const k=$('.komunikat',fo);
      if(!F.email){k.textContent='Formularz jeszcze nie wysyła wiadomości. Zacznie działać, gdy w pliku dane/firma.js pojawi się adres e-mail agencji.';return}
      const tresc=`${fo.wiadomosc.value}\n\n${fo.imie.value}\n${fo.kontakt.value}`;
      location.href=`mailto:${F.email}?subject=${encodeURIComponent(fo.temat.value)}&body=${encodeURIComponent(tresc)}`;
      k.textContent='Otworzyliśmy Twój program pocztowy z gotową wiadomością. Wystarczy ją wysłać.';
    });
  }

  /* odsłanianie zdjęć */
  let ob;
  function obserwuj(){
    if(spokojnie||!('IntersectionObserver' in window)){$$('.odslon').forEach(e=>e.classList.add('jest'));return}
    // obserwujemy rodzica, bo przycięty element nie zgłasza widoczności
    ob??=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){$$(':scope>.odslon',x.target).forEach(e=>e.classList.add('jest'));ob.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
    $$('.odslon:not(.jest)').forEach(e=>ob.observe(e.parentElement));
  }
  if(typeof pokazOferty==='function')pokazOferty();else obserwuj();
})();
