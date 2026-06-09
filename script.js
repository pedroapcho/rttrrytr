
const products={
  audiovisual:{
    barato:{name:'DJI Mini 4 Pro',price:'Desde S/ 3,990',img:'assets/images/products/dji-mini-4-pro.webp',badge:'Audiovisual eficiente',why:'Drone compacto y estable para contenido comercial, inmobiliarias, redes y viajes. Es el punto más equilibrado para empezar sin comprar de más.',specs:[['4K HDR','Video'],['Omni','Sensores'],['Creator','Balance']],alts:[['DJI Neo','opción de entrada más económica'],['DJI Air 3S','salto profesional de cámara'],['DJI Avata 2','opción FPV dinámica']]},
    caro:{name:'DJI Air 3S',price:'Desde S/ 5,190',img:'assets/images/products/dji-air-3s.webp',badge:'Audiovisual avanzado',why:'Opción más profesional para trabajos pagados, sesiones largas, inmobiliarias premium, turismo y piezas comerciales.',specs:[['1” CMOS','Sensor'],['46 min','Autonomía'],['Pro','Producción']],alts:[['DJI Mini 4 Pro','más portable y económico'],['DJI Avata 2','tomas FPV dinámicas'],['DJI Neo','entrada para redes']]}
  },
  ingenieria:{
    barato:{name:'DJI Mavic 3 Enterprise',price:'Cotizar paquete enterprise',img:'assets/images/products/mavic-3-enterprise.webp',badge:'Ingeniería eficiente',why:'Solución enterprise ligera para inspección, mapeo y operaciones técnicas sin subir a una plataforma pesada.',specs:[['RTK','Precisión'],['Mapeo','Datos'],['B2B','Operación']],alts:[['Mavic 3 Thermal','inspección térmica'],['Matrice 4E','más capacidad enterprise'],['Zenmuse L2','LiDAR / topografía']]},
    caro:{name:'DJI Matrice 4E',price:'Cotizar solución completa',img:'assets/images/products/matrice-4e.webp',badge:'Ingeniería avanzada',why:'Plataforma enterprise para operaciones técnicas, sensores, continuidad y mayor exigencia de trabajo.',specs:[['RTK','Alta precisión'],['Enterprise','Escalable'],['Sensores','Especializados']],alts:[['Mavic 3 Enterprise','entrada técnica'],['Matrice 350 RTK','plataforma robusta'],['Zenmuse L2','LiDAR / topografía']]}
  },
  agricultura:{
    barato:{name:'DJI Mavic 3 Multispectral',price:'Cotizar paquete agro',img:'assets/images/products/mavic-3-multispectral.webp',badge:'Agricultura eficiente',why:'Recomendado para monitoreo de cultivos, diagnóstico multispectral y toma de decisiones antes de ir a aplicación pesada.',specs:[['NDVI','Cultivos'],['Mapeo','Campo'],['Agro','Diagnóstico']],alts:[['Agras T25','aplicación compacta'],['Agras T50','máxima cobertura'],['DJI Mini 4 Pro','registro visual básico']]},
    caro:{name:'DJI Agras T50',price:'Cotizar por hectáreas',img:'assets/images/products/agras-t50.webp',badge:'Agricultura avanzada',why:'Para aplicación agrícola, fumigación y cobertura de hectáreas con una operación productiva en campo.',specs:[['Campo','Aplicación'],['Hectáreas','Cobertura'],['Agro','Productividad']],alts:[['Agras T25','operación compacta'],['Mavic 3M','monitoreo previo'],['Agras T50','máxima cobertura']]}
  },
  asesoria:{
    barato:{name:'DJI Mini 4 Pro',price:'Desde S/ 3,990',img:'assets/images/products/dji-mini-4-pro.webp',badge:'Asesoría recomendada',why:'Si todavía no estás seguro, el DJI Mini 4 Pro es el punto de partida más equilibrado para contenido, inmobiliaria, marcas y trabajos comerciales ligeros.',specs:[['4K HDR','Video'],['Omni','Sensores'],['Creator','Balance']],alts:[['DJI Neo','opción de entrada más económica'],['DJI Air 3S','salto profesional de cámara'],['DJI Avata 2','opción FPV dinámica']]},
    caro:{name:'DJI Air 3S',price:'Desde S/ 5,190',img:'assets/images/products/dji-air-3s.webp',badge:'Asesoría avanzada',why:'Si buscas más margen profesional pero aún quieres revisar antes de cotizar, el DJI Air 3S es una base sólida para comparar.',specs:[['1” CMOS','Sensor'],['46 min','Autonomía'],['Pro','Producción']],alts:[['DJI Mini 4 Pro','más portable y económico'],['DJI Avata 2','tomas FPV dinámicas'],['Mavic 3 Enterprise','si tu objetivo ya es técnico']]}
  }
};

const comparisonLibrary={
  'DJI Neo':{name:'DJI Neo',price:'Desde S/ 1,099',img:'assets/images/products/dji-neo.webp',badge:'Entrada creator',why:'Opción compacta para empezar en redes y contenido ligero con una inversión más controlada.',specs:[['Compacto','Formato'],['4K','Video'],['Entrada','Creator']]},
  'DJI Mini 4 Pro':{name:'DJI Mini 4 Pro',price:'Desde S/ 3,990',img:'assets/images/products/dji-mini-4-pro.webp',badge:'Creator balanceado',why:'Buen equilibrio entre portabilidad, calidad y funciones para contenido, inmobiliaria y trabajos comerciales.',specs:[['4K HDR','Video'],['Omni','Sensores'],['Creator','Balance']]},
  'DJI Air 3S':{name:'DJI Air 3S',price:'Desde S/ 5,190',img:'assets/images/products/dji-air-3s.webp',badge:'Audiovisual avanzado',why:'Cámara más sólida y mayor autonomía para producción profesional y entregas pagadas.',specs:[['1” CMOS','Sensor'],['46 min','Autonomía'],['Pro','Producción']]},
  'DJI Avata 2':{name:'DJI Avata 2',price:'Cotizar kit FPV',img:'assets/images/products/dji-avata-2.webp',badge:'FPV dinámico',why:'Para tomas inmersivas, dinámicas y contenido con sensación de movimiento.',specs:[['FPV','Vuelo'],['Inmersivo','Tomas'],['Dinámico','Contenido']]},
  'Mavic 3 Enterprise':{name:'DJI Mavic 3 Enterprise',price:'Cotizar paquete enterprise',img:'assets/images/products/mavic-3-enterprise.webp',badge:'Ingeniería eficiente',why:'Solución enterprise ligera para inspección, mapeo y operaciones técnicas.',specs:[['RTK','Precisión'],['Mapeo','Datos'],['B2B','Operación']]},
  'Mavic 3 Thermal':{name:'DJI Mavic 3 Thermal',price:'Cotizar solución térmica',img:'assets/images/products/mavic-3-thermal.webp',badge:'Inspección térmica',why:'Para inspección, seguridad y termografía sin subir a una plataforma más pesada.',specs:[['Térmico','Sensor'],['RTK','Precisión'],['Inspección','Activos']]},
  'Matrice 4E':{name:'DJI Matrice 4E',price:'Cotizar solución completa',img:'assets/images/products/matrice-4e.webp',badge:'Enterprise escalable',why:'Mayor capacidad enterprise para sensores, operación técnica y continuidad de trabajo.',specs:[['Enterprise','Plataforma'],['RTK','Precisión'],['Escalable','Operación']]},
  'Matrice 350 RTK':{name:'DJI Matrice 350 RTK',price:'Cotizar plataforma robusta',img:'assets/images/products/matrice-350-rtk.webp',badge:'Plataforma robusta',why:'Pensado para misiones exigentes, sensores y operación técnica de mayor nivel.',specs:[['Robusto','Frame'],['RTK','Precisión'],['Industrial','Uso']]},
  'Zenmuse L2':{name:'Zenmuse L2',price:'Cotizar sensor LiDAR',img:'assets/images/products/zenmuse-l2.webp',badge:'Sensor LiDAR',why:'Sensor para nube de puntos y trabajos topográficos avanzados con plataforma compatible.',specs:[['LiDAR','Sensor'],['Topografía','Uso'],['Avanzado','Flujo']]},
  'Mavic 3M':{name:'DJI Mavic 3 Multispectral',price:'Cotizar solución agro',img:'assets/images/products/mavic-3-multispectral.webp',badge:'Agro monitoreo',why:'Monitoreo de cultivos y decisiones agronómicas antes de aplicación pesada.',specs:[['NDVI','Cultivo'],['Mapeo','Campo'],['Agro','Monitoreo']]},
  'Agras T25':{name:'DJI Agras T25',price:'Cotizar kit agrícola',img:'assets/images/products/agras-t25.webp',badge:'Aplicación agrícola',why:'Entrada a aplicación agrícola para productividad en campo con menor escala.',specs:[['Campo','Operación'],['Aplicación','Trabajo'],['Agro','Producción']]},
  'Agras T50':{name:'DJI Agras T50',price:'Cotizar alto rendimiento',img:'assets/images/products/agras-t50.webp',badge:'Alto rendimiento',why:'Mayor cobertura y productividad para operación agrícola exigente.',specs:[['Hectáreas','Cobertura'],['Producción','Escala'],['Agro','Aplicación']]}
};

let step=0;
const total=5;
const answers={};
const qs=[...document.querySelectorAll('.question')];
const bars=[...document.querySelectorAll('.bar')];
const prev=document.getElementById('prev');
const next=document.getElementById('next');
const label=document.getElementById('stepLabel');
const nav=document.getElementById('quizNav');
const result=document.getElementById('result');
const isMobileLike=window.matchMedia('(hover: none), (pointer: coarse)').matches;

let compareBase=null;
let compareAlt=null;
let activeSlide='base';
let revealTimer=null;
let scrollIdleTimer=null;

function $(id){return document.getElementById(id)}
function clone(obj){return JSON.parse(JSON.stringify(obj))}
function render(){
  qs.forEach((q,i)=>{q.classList.remove('aero-exit');q.classList.toggle('active',i===step)});
  bars.forEach((b,i)=>{b.classList.toggle('active',i===step);b.classList.toggle('done',i<step)});
  label.textContent=String(step+1).padStart(2,'0')+' / 05';
  prev.style.visibility=step===0?'hidden':'visible';
  next.textContent=step===total-1?'Ver resultado →':'Siguiente →';
}
function labelType(t){return ({audiovisual:'Audiovisual',ingenieria:'Ingeniería',agricultura:'Agricultura',asesoria:'Asesoría'})[t]||'Asesoría'}
function labelBudget(b){return b==='caro'?'Presupuesto avanzado':'Presupuesto eficiente'}
function labelLevel(l){return ({basico:'inicio / básico',profesional:'profesional / comercial',tecnico:'técnico avanzado',campo:'campo / operación'})[l]||'por definir'}
function labelExperience(e){return ({inicio:'usuario que está empezando',intermedio:'usuario con experiencia',equipo:'equipo que necesita soporte',empresa:'compra para empresa'})[e]||'usuario por definir'}
function finalType(){
  let t=answers.use||answers.type||'asesoria';
  if(t==='audiovisual' && answers.level==='tecnico') t='ingenieria';
  if(t==='audiovisual' && answers.level==='campo') t='agricultura';
  return t;
}
function finalBudget(){
  let b=answers.budget||'barato';
  if(answers.level==='tecnico'||answers.level==='campo'||answers.experience==='equipo'||answers.experience==='empresa') b='caro';
  if(answers.budget==='barato' && answers.level==='basico') b='barato';
  return b;
}
function normalizeName(name){
  const aliases={'Air 3S':'DJI Air 3S','Mavic 3M':'Mavic 3M','Matrice':'Matrice 4E','Agras':'Agras T25'};
  return aliases[name]||name;
}
function getCompareItem(name){
  const key=normalizeName(name);
  if(comparisonLibrary[key]) return clone(comparisonLibrary[key]);
  return {name:key,price:'Cotizar con Studio VR',img:'assets/images/products/dji-mini-4-pro.webp',badge:'Comparativa',why:`Te mostramos ${key} como alternativa para revisar con Studio VR.`,specs:[['Comparar','Ruta'],['Stock','Consultar'],['Asesoría','Studio VR']]};
}
function specsHTML(specs, cls='spec'){
  return (specs||[]).map(s=> cls==='slide-spec'
    ? `<div class="slide-spec"><b>${s[0]}</b><span>${s[1]}</span></div>`
    : `<div class="spec"><b>${s[0]}</b><span>${s[1]}</span></div>`
  ).join('');
}
function setMainDetails(item){
  $('resultBadge').textContent=item.badge;
  $('resultWhy').textContent=item.why;
  $('resultSpecs').innerHTML=specsHTML(item.specs,'spec');
  const msg=`Hola Studio VR, quiero cotizar o comparar ${item.name} después de usar el Drone Finder.`;
  $('waResult').href='https://wa.me/51976075630?text='+encodeURIComponent(msg);
}
function setBaseCard(item){
  $('resultImg').src=item.img;
  $('resultImg').alt=item.name;
  $('resultName').textContent=item.name;
  $('resultPrice').textContent=item.price;
  $('resultShort').textContent=item.why;
  $('resultSlideSpecs').innerHTML=specsHTML(item.specs,'slide-spec');
  $('pairBaseImg').src=item.img; $('pairBaseImg').alt=item.name; $('pairBaseName').textContent=item.name; $('pairBaseDesc').textContent=item.why;
}
function setAltCard(item){
  $('compareImg').src=item.img;
  $('compareImg').alt=item.name;
  $('compareName').textContent=item.name;
  $('comparePrice').textContent=item.price;
  $('compareShort').textContent=item.why;
  $('compareSlideSpecs').innerHTML=specsHTML(item.specs,'slide-spec');
  $('pairAltImg').src=item.img; $('pairAltImg').alt=item.name; $('pairAltName').textContent=item.name; $('pairAltDesc').textContent=item.why;
}
function setSlide(which='base'){
  if(!compareAlt) which='base';
  activeSlide=which;
  document.querySelectorAll('.compare-slide').forEach(slide=>slide.classList.toggle('active', slide.dataset.slide===which));
  document.querySelectorAll('.compare-dot').forEach(d=>d.classList.toggle('active', d.dataset.target===which));
  $('compareMode').textContent = which==='alt' ? 'Modelo comparado' : 'Modelo base';
  setMainDetails(which==='alt' ? compareAlt : compareBase);
}
function hidePair(){
  clearTimeout(revealTimer);
  const pair=$('comparePair');
  if(pair){pair.classList.remove('visible'); pair.setAttribute('aria-hidden','true');}
}
function showPair(){
  const pair=$('comparePair');
  if(pair && compareAlt){pair.classList.add('visible'); pair.setAttribute('aria-hidden','false');}
}
function schedulePair(){
  if(!compareAlt) return;
  clearTimeout(revealTimer);
  revealTimer=setTimeout(showPair,4000);
}
function isCarouselInView(){
  const shell=$('compareShell');
  if(!shell) return false;
  const r=shell.getBoundingClientRect();
  return r.top < window.innerHeight*0.92 && r.bottom > window.innerHeight*0.12;
}
function renderAltButtons(alts){
  $('alts').innerHTML=(alts||[]).map(a=>`<button class="alt" type="button" data-alt="${a[0]}"><span><b>${a[0]}</b><small>${a[1]}</small></span></button>`).join('');
  document.querySelectorAll('#alts .alt').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('#alts .alt').forEach(b=>b.classList.remove('is-active'));
      btn.classList.add('is-active');
      compareAlt=getCompareItem(btn.dataset.alt);
      setAltCard(compareAlt);
      $('compareShell').classList.remove('single');
      $('compareNav').hidden=false;
      $('compareContextTitle').textContent='Comparativa visual';
      $('compareContextText').textContent=`Estás comparando ${compareBase.name} con ${compareAlt.name}. Usa las flechas o puntos del carrusel para alternar entre ambos modelos.`;
      hidePair();
      setSlide('alt');
      if(isMobileLike){ clearTimeout(scrollIdleTimer); scrollIdleTimer=setTimeout(()=>{ if(isCarouselInView()) schedulePair(); },250); }
    });
  });
}
function loadDefaultComparison(){
  const firstAlt=compareBase?.alts?.[0]?.[0];
  compareAlt=firstAlt ? getCompareItem(firstAlt) : null;
  if(compareAlt){
    setAltCard(compareAlt);
    $('compareShell').classList.remove('single');
    $('compareNav').hidden=false;
    $('compareContextTitle').textContent='Comparativa visual';
    $('compareContextText').textContent=`Estás comparando ${compareBase.name} con ${compareAlt.name}. Haz click en las flechas o puntos para ver el otro modelo.`;
  } else {
    $('compareShell').classList.add('single');
    $('compareNav').hidden=true;
  }
}
function showResult(){
  const t=finalType();
  const b=finalBudget();
  compareBase=clone(products[t][b]);
  compareAlt=null; activeSlide='base';
  hidePair();
  setBaseCard(compareBase);
  $('resultProfile').textContent=`${labelType(t)} · ${labelBudget(b)}`;
  $('resultIntentLine').textContent=`Perfil: ${labelLevel(answers.level)} · ${labelExperience(answers.experience)}.\nSiguiente paso: ${answers.intent==='demo'?'demo o asesoría':answers.intent==='cotizar'?'cotización por WhatsApp':answers.intent==='comparar'?'comparar modelos':'recomendación inicial'}.`;
  renderAltButtons(compareBase.alts);
  loadDefaultComparison();
  setSlide('base');
  $('quiz').classList.add('hidden');
  nav.classList.add('hidden');
  $('progress').classList.add('hidden');
  result.classList.add('active');
  result.scrollIntoView({behavior:'smooth',block:'center'});
}
function toggleSlideAndReveal(target=null){
  if(!compareAlt) return;
  hidePair();
  if(target==='base' || target==='alt') setSlide(target);
  else setSlide(activeSlide==='base' ? 'alt' : 'base');
  schedulePair();
}

document.querySelectorAll('.option').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const q=btn.closest('.question');
    q.querySelectorAll('.option').forEach(b=>b.classList.remove('selected'));
    btn.classList.add('selected');
    answers[btn.dataset.key]=btn.dataset.value;
    q.classList.add('aero-exit');
    if(step<total-1){setTimeout(()=>{step++; q.classList.remove('aero-exit'); render();},240)}
  });
});
prev.addEventListener('click',()=>{ if(step>0){step--; render();} });
next.addEventListener('click',()=>{
  const q=qs[step];
  let selected=q.querySelector('.option.selected');
  if(!selected){ selected=q.querySelector('.option'); selected.classList.add('selected'); answers[selected.dataset.key]=selected.dataset.value; }
  if(step<total-1){ step++; render(); } else showResult();
});
$('comparePrev').addEventListener('click',()=>toggleSlideAndReveal());
$('compareNext').addEventListener('click',()=>toggleSlideAndReveal());
document.querySelectorAll('.compare-dot').forEach(dot=>dot.addEventListener('click',()=>toggleSlideAndReveal(dot.dataset.target)));
['compareShell','compareNav'].forEach(id=>{ const el=$(id); if(el) el.addEventListener('mouseenter',()=>{ if(!isMobileLike && compareAlt) schedulePair(); }); });
if(isMobileLike){
  window.addEventListener('scroll',()=>{
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer=setTimeout(()=>{ if(compareAlt && result.classList.contains('active') && isCarouselInView()) schedulePair(); },220);
  },{passive:true});
}
$('restart').addEventListener('click',()=>{
  Object.keys(answers).forEach(k=>delete answers[k]);
  compareBase=null; compareAlt=null; activeSlide='base';
  hidePair(); clearTimeout(scrollIdleTimer);
  document.querySelectorAll('.option.selected').forEach(b=>b.classList.remove('selected'));
  document.querySelectorAll('#alts .alt').forEach(a=>a.classList.remove('is-active'));
  step=0;
  $('quiz').classList.remove('hidden'); nav.classList.remove('hidden'); $('progress').classList.remove('hidden'); result.classList.remove('active');
  render(); $('finder').scrollIntoView({behavior:'smooth'});
});
render();
