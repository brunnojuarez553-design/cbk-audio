
/* CBK premium AI concierge — available on every page loading app.js */
(()=>{
 if(document.getElementById('cbk-assistant'))return;
 const root=document.createElement('div');root.id='cbk-assistant';
 root.innerHTML=`<button class="cbk-ai-launch" type="button" aria-label="Abrir asistente virtual" aria-expanded="false"><span class="cbk-ai-orb"><img src="/assets/brand/cbk-shield-192.webp" alt="" aria-hidden="true" width="54" height="54"></span></button>
 <div class="cbk-ai-nudge" role="status" hidden><button type="button" class="cbk-ai-nudge-close" aria-label="Cerrar mensaje">×</button><strong>¿Necesitas ayuda con tu coche?</strong><span>Estoy aquí para resolver tus dudas y asesorarte.</span><button type="button" class="cbk-ai-nudge-open"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9 10h7m-7 4h5"/></svg> Hablar con el asistente <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></button></div>
 <section class="cbk-ai-panel" role="dialog" aria-modal="false" aria-label="Asistente virtual CBK" hidden>
 <header class="cbk-ai-header"><div class="cbk-ai-avatar"><img src="/assets/brand/cbk-shield-192.webp" alt="" aria-hidden="true" width="44" height="44"></div><div><strong>CBK CONCIERGE</strong><small><span class="cbk-ai-live"></span> ASISTENTE VIRTUAL · SEGURIDAD Y TECNOLOGÍA</small></div><button type="button" class="cbk-ai-close" aria-label="Cerrar asistente">×</button></header>
 <div class="cbk-ai-messages" aria-live="polite"><div class="cbk-ai-msg bot">¡Hola! Soy el asistente virtual de CBK. ¿En qué puedo ayudarte con tu vehículo? Puedo orientarte sobre seguridad IGLA, Toyota, GPS, audio y mucho más.</div></div>
 <div class="cbk-ai-chips"><button type="button" data-question="Quiero proteger mi coche con IGLA, ¿cómo funciona?">PROTECCIÓN IGLA</button><button type="button" data-question="¿Qué soluciones de seguridad ofrecéis para Toyota?">TOYOTA</button><button type="button" data-question="Quiero asesoramiento para mi vehículo">ASESORAMIENTO</button></div>
 <div class="cbk-ai-lead"><a class="cbk-ai-ready-wa" href="https://wa.me/34722193861" target="_blank" rel="noopener noreferrer" hidden>ENVIAR CONSULTA POR WHATSAPP ↗<small>REVISA Y ENVÍA EL MENSAJE EN WHATSAPP · NO ES UNA RESERVA</small></a><button type="button" class="cbk-ai-lead-toggle" aria-expanded="false"><svg class="cbk-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z"/></svg> PREPARAR MI CONSULTA POR WHATSAPP <span><svg class="cbk-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></button>
 <div class="cbk-ai-lead-body" hidden><p>Cuéntanos los detalles de tu coche para que podamos asesorarte mejor. Indica el servicio que te interesa y completa tu nombre, marca, modelo, año, transmisión y combustible para enviar tu consulta.</p>
 <div class="cbk-ai-fields"><label>Tu nombre<input name="name" maxlength="70" autocomplete="given-name" placeholder="¿Cómo te llamas?"></label><label>Marca del vehículo<input name="brand" maxlength="70" placeholder="Ej. Toyota"></label><label>Modelo<input name="model" maxlength="70" placeholder="Ej. Corolla Cross"></label><label>Año<input name="year" inputmode="numeric" maxlength="4" placeholder="Ej. 2024"></label><label>Transmisión<select name="transmission"><option value="">Seleccionar</option><option>Manual</option><option>Automático</option></select></label><label>Combustible<select name="fuel"><option value="">Seleccionar</option><option>Gasolina</option><option>Diésel</option><option>Híbrido</option><option>Híbrido enchufable</option><option>Eléctrico</option><option>Otro</option></select></label><label class="wide">Servicio que te interesa<textarea name="interest" rows="2" maxlength="450" placeholder="Ej. Instalar IGLA 231 y localizador GPS"></textarea></label></div>
 <a class="cbk-ai-whatsapp" target="_blank" rel="noopener noreferrer" href="https://wa.me/34722193861">ENVIAR CONSULTA A CBK POR WHATSAPP ↗</a><small class="cbk-ai-privacy">Al pulsar, se abrirá WhatsApp con los datos que hayas decidido compartir. Revisa el mensaje antes de enviarlo.</small></div></div>
 <form class="cbk-ai-compose"><input aria-label="Escribe tu consulta" maxlength="1800" placeholder="Escribe tu consulta..." required><button type="submit" aria-label="Enviar mensaje"><svg class="cbk-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/></svg></button></form>
 <div class="cbk-ai-foot">CBK CAR AUDIO & SECURITY · COLLADO VILLALBA</div></section>`;
 document.body.appendChild(root);
 // The assistant replaces the old floating WhatsApp shortcut; the WhatsApp handoff inside chat remains.
 document.querySelectorAll(".whatsapp-float").forEach(el=>el.remove());
 const launch=root.querySelector('.cbk-ai-launch'),panel=root.querySelector('.cbk-ai-panel'),close=root.querySelector('.cbk-ai-close'),messages=root.querySelector('.cbk-ai-messages'),form=root.querySelector('.cbk-ai-compose'),input=form.querySelector('input'),submit=form.querySelector('button'),leadToggle=root.querySelector('.cbk-ai-lead-toggle'),leadBody=root.querySelector('.cbk-ai-lead-body'),wa=root.querySelector('.cbk-ai-whatsapp'),readyWa=root.querySelector('.cbk-ai-ready-wa');
 const nudge=root.querySelector('.cbk-ai-nudge');let history=[],busy=false,nudgeDismissed=false,preferredTime='',handoffIntent=false;
 const dismissNudge=()=>{nudge.hidden=true;nudgeDismissed=true};
 nudge.querySelector('.cbk-ai-nudge-close').addEventListener('click',dismissNudge);
 nudge.querySelector('.cbk-ai-nudge-open').addEventListener('click',()=>open(true));
 window.setTimeout(()=>{if(panel.hidden&&!nudgeDismissed&&!document.hidden)nudge.hidden=false},45000);
 function open(show){if(show)dismissNudge();panel.hidden=!show;launch.setAttribute('aria-expanded',String(show));launch.classList.toggle('active',show);if(show)setTimeout(()=>input.focus(),100)}
 launch.addEventListener('click',()=>open(panel.hidden));close.addEventListener('click',()=>open(false));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)open(false)});
 leadToggle.addEventListener('click',()=>{leadBody.hidden=!leadBody.hidden;leadToggle.setAttribute('aria-expanded',String(!leadBody.hidden));if(!leadBody.hidden)leadBody.querySelector('input')?.focus()});
 const fields=['name','brand','model','year','transmission','fuel','interest'];
 const required=['name','brand','model','year','transmission','fuel'];
 const specificService=v=>{const n=String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return /\b(?:igla|antirrobo|inmovilizador(?:es)?|obd|alarma(?:s)?|gps|localizador(?:es)?|dashcam|carplay|android auto|pantalla(?:s)? multimedia|multimedia|audio|sonido|altavoces|insonorizacion|radar|camara(?:s)?|grabado|matriculas|vehiculo de sustitucion|coche de sustitucion)\b/.test(n)&&!/\b(?:no se|no tengo claro|sin decidir|por decidir|indeciso)\b/.test(n)};
 const isComplete=()=>specificService(details().interest)&&required.every(k=>details()[k].trim().length>0)&&/^(19|20)\d{2}$/.test(details().year);
 const updateHandoff=()=>{const complete=isComplete();readyWa.hidden=!(handoffIntent&&complete);wa.hidden=!complete;wa.setAttribute('aria-disabled',String(!complete));if(complete)whatsapp()};
 const details=()=>Object.fromEntries(fields.map(k=>[k,(root.querySelector('[name="'+k+'"]')?.value||'').trim()]));
 function whatsapp(){
  const d=details();
  const lines=['Hola David, quiero asesoramiento de CBK para mi vehículo.',''];
  if(d.name)lines.push('Nombre: '+d.name);
  const vehicle=[d.brand,d.model].filter(Boolean).join(' ');
  if(vehicle)lines.push('Vehículo: '+vehicle+(d.year?' ('+d.year+')':''));
  if(d.transmission)lines.push('Cambio: '+d.transmission);
  if(d.fuel)lines.push('Combustible: '+d.fuel);
  const last=history.filter(m=>m.role==='user').slice(-1)[0];
  const enquiry=d.interest;
  if(enquiry)lines.push('','Servicio solicitado: '+enquiry);
  if(preferredTime)lines.push('','Fecha/hora preferida (pendiente de confirmación): '+preferredTime);
  
  wa.href='https://wa.me/34722193861?text='+encodeURIComponent(lines.join('\n').replace(/\\n/g,'\n'));
  readyWa.href=wa.href;
 }
 root.querySelectorAll('.cbk-ai-fields input,.cbk-ai-fields select,.cbk-ai-fields textarea').forEach(el=>el.addEventListener('input',()=>{whatsapp();updateHandoff()}));wa.addEventListener('click',e=>{if(!isComplete()){e.preventDefault();return}whatsapp()});readyWa.addEventListener('click',e=>{if(!isComplete()){e.preventDefault();return}whatsapp()});whatsapp();updateHandoff();
 function cleanReply(value){return String(value||'').replace(/\\n/g,'\n').replace(/\[([^\]]*)\]\s*\(\s*https?:\/\/[^\s)]+\s*\)/gi,'').replace(/https?:\/\/[^\s<>)]+/gi,'').replace(/(?:^|\n)\s*👉?\s*\[?WhatsApp\s*[–—-]\s*Enviar consulta\]?\s*(?=\n|$)/gi,'').replace(/\*\*|__|`/g,'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()}
 function bubble(text,kind){const el=document.createElement('div');el.className='cbk-ai-msg '+kind;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el}
 async function send(value){
  const text=value.trim();if(!text||busy)return;window.cbkTrack?.('assistant_message');busy=true;submit.disabled=true;input.value='';
  bubble(text,'user');history.push({role:'user',content:text});const waiting=bubble('Escribiendo…','bot thinking');
  try{
   const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-16),details:details()})});
   const data=await res.json();if(!res.ok){if(data.collected)for(const k of fields){const el=root.querySelector('[name="'+k+'"]');if(el&&data.collected[k])el.value=data.collected[k]}throw Error(data.error||'No disponible');}
   waiting.remove();bubble(cleanReply(data.reply)||'Puedes continuar tu consulta con CBK.','bot');history.push({role:'assistant',content:data.reply});history=history.slice(-16);
   if(data.collected&&typeof data.collected==='object'){
    fields.forEach(k=>{const el=root.querySelector('[name="'+k+'"]');const value=data.collected[k];if(el&&k==='interest'&&data.serviceReady===false){el.value='';return}if(el&&typeof value==='string'&&value.trim()){const v=value.trim();if(el.tagName==='SELECT'){const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/a$/,'o');const option=[...el.options].find(o=>norm(o.value)===norm(v));if(option)el.value=option.value}else el.value=v}});
    if(typeof data.collected.preferredTime==='string'&&data.collected.preferredTime.trim())preferredTime=data.collected.preferredTime.trim();
   }
   handoffIntent=Boolean(data.handoff);
   updateHandoff();
   messages.scrollTop=messages.scrollHeight;
  }catch(e){waiting.remove();bubble('No hemos podido conectar. Indica el servicio y completa tu nombre, marca, modelo, año, transmisión y combustible en Preparar mi consulta para continuar por WhatsApp.','bot error');handoffIntent=true;updateHandoff()}
  finally{busy=false;submit.disabled=false;whatsapp();input.focus()}
 }
 form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
 document.querySelectorAll('[data-courtesy-assistant]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();open(true);send('Quiero consultar la disponibilidad del vehículo de sustitución gratuito mientras realizáis el servicio en mi coche.')}));
 root.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>send(b.dataset.question)));
})();
