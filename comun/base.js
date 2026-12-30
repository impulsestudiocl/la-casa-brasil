/* Funciones comunes: menú, horario, consultas y Google Analytics */
const GA_ID=''; /* Pegar aquí el ID de medición del cliente (G-XXXXXXX). Vacío = no mide nada. */
const $=s=>document.querySelector(s);

if(GA_ID&&document.body.dataset.analytics==='si'){
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.append(s);
  window.dataLayer=window.dataLayer||[];const gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID);
}

const cab=$('.cabecera'),ab=$('.abrir');
const cerrar=()=>{cab.classList.remove('abierta');ab.setAttribute('aria-expanded',false);ab.textContent='Menú'};
ab.addEventListener('click',()=>{const o=cab.classList.toggle('abierta');ab.setAttribute('aria-expanded',o);ab.textContent=o?'Cerrar':'Menú'});
$('.enlaces').addEventListener('click',e=>{if(e.target.closest('a'))cerrar()});
addEventListener('keydown',e=>{if(e.key==='Escape')cerrar()});

/* abierto o cerrado, en hora de Santiago */
{
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Santiago',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),h=+p.hour;
  const t=d!==1&&h>=12&&h<21?'Abierto ahora, hasta las 21:00':d!==1&&h<12?'Cerrado ahora. Abrimos hoy a las 12:00':d===0?'Cerrado ahora. Abrimos el martes a las 12:00':'Cerrado ahora. Abrimos mañana a las 12:00';
  document.querySelectorAll('[data-estado]').forEach(e=>e.textContent=t);
}

/* formulario de consultas: arma el mensaje, la persona decide si lo envía */
const f=$('#consulta');
if(f){
  const c=f.elements;
  c.fecha.min=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago'}).format(new Date());
  if(new URLSearchParams(location.search).get('motivo')==='evento')c.motivo.value='Cotizar un evento';
  const esLunes=()=>c.fecha.value&&new Date(c.fecha.value+'T12:00').getDay()===1;
  c.fecha.addEventListener('change',()=>{$('#lunes').hidden=!esLunes()});
  f.addEventListener('submit',e=>{
    e.preventDefault();
    if(esLunes()){$('#lunes').hidden=false;c.fecha.focus();return}
    const d=c.fecha.value.split('-').reverse().join('/');
    const t=[`Hola, soy ${c.nombre.value.trim()}.`,`Motivo: ${c.motivo.value.toLowerCase()}.`,d&&`Fecha: ${d}.`,c.personas.value&&`Personas: ${c.personas.value}.`,c.mensaje.value.trim()].filter(Boolean).join(' ');
    open('https://wa.me/56958264404?text='+encodeURIComponent(t),'_blank','noopener');
  });
}
