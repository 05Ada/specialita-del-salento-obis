
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const euro=n=>n.toFixed(2).replace('.',',')+' €';const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cart=JSON.parse(localStorage.getItem('salento-cart')||'{}');
function saveCart(){localStorage.setItem('salento-cart',JSON.stringify(cart));$$('.cart-count').forEach(e=>e.textContent=Object.values(cart).reduce((a,b)=>a+b,0))}
function stepper(i){const q=cart[i.id]||0;return q?`<span class="step"><button onclick="chg(${i.id},-1)" aria-label="Togli">−</button><b>${q}</b><button onclick="chg(${i.id},1)" aria-label="Aggiungi">+</button></span>`:`<button class="add" onclick="chg(${i.id},1)">Aggiungi</button>`}
function chg(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];saveCart();renderMenu(false);renderFeatured();renderOrder()}
function card(i){return `<article class="card"><span class="photo"><img src="${i.img}" alt="${esc(i.name)}" loading="lazy"></span><div class="pad"><span class="badge">${i.cat}</span><h3>${esc(i.name)}</h3><p class="desc">${esc(i.desc)}</p><div class="row"><span class="price">${euro(i.price)}</span>${stepper(i)}</div></div></article>`}
let activeCat='Tutte';
function renderMenu(){const el=$('#menuGrid');if(!el)return;const q=($('#search')?.value||'').toLowerCase();const list=MENU.filter(i=>(activeCat==='Tutte'||i.cat===activeCat)&&(!q||(i.name+' '+i.desc+' '+i.cat).toLowerCase().includes(q)));el.innerHTML=list.map(card).join('')}
function renderFeatured(){const el=$('#featured');if(el)el.innerHTML=[MENU[12],MENU[13],MENU[20]].map(card).join('')}
function renderOrder(){const el=$('#orderLines');if(!el)return;const items=MENU.filter(i=>cart[i.id]);el.innerHTML=items.length?items.map(i=>`<div class="line"><span><b>${esc(i.name)}</b><br>${stepper(i)}</span><b>${euro(i.price*cart[i.id])}</b></div>`).join(''):'<p class="muted">Il carrello è vuoto. Scegli qualcosa dal menu.</p>';const tot=items.reduce((a,i)=>a+i.price*cart[i.id],0);$('#orderTotal').textContent=euro(tot)}
function sendOrder(e){e.preventDefault();const items=MENU.filter(i=>cart[i.id]);if(!items.length)return alert('Carrello vuoto');const f=new FormData(e.target);const tot=items.reduce((a,i)=>a+i.price*cart[i.id],0);const txt=`Ciao Specialità del Salento! Vorrei ordinare:\n`+items.map(i=>`${cart[i.id]} x ${i.name} — ${euro(i.price*cart[i.id])}`).join('\n')+`\nTotale: ${euro(tot)}\nNome: ${f.get('nome')}\nModalità: ${f.get('modo')}\nNote: ${f.get('note')||'-'}`;open('https://wa.me/'+OBIS_CONFIG.WHATSAPP+'?text='+encodeURIComponent(txt),'_blank')}
const HOURS={0:[[12,14.5],[18,22]],1:[],2:[[12,14.5],[18.5,22]],3:[[12,14.5],[18.5,22]],4:[[12,14.5],[18.5,22]],5:[[12,14.5],[18.5,22]],6:[[12,14.5],[18.5,22]]};
function romeNow(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Rome'}))}
function isOpen(){const d=romeNow(),h=d.getHours()+d.getMinutes()/60;return HOURS[d.getDay()].some(([a,b])=>h>=a&&h<b)}
function renderOpen(){$$('.open-status').forEach(e=>{e.classList.toggle('open',isOpen());e.innerHTML=`<span class="dot"></span>${isOpen()?'Aperto adesso':'Chiuso adesso'}`})}
function allergens(i){const d=(i.name+' '+i.desc).toLowerCase(),a=[];if(/frisa|panino|calzone|rustico|orecchiette|supplì|frittelle|anelli|olive|pasticciotto|bombette|polpette/.test(d))a.push('glutine');if(/mozzarella|besciamella|fontina|grana|crema|formaggio/.test(d))a.push('latte');if(/tonno|gamber|calamaro/.test(d))a.push('pesce/crostacei');if(/uovo|pasticciotto/.test(d))a.push('uova');return a.length?a.join(', '):'chiedi al locale'}
function answer(q0){const q=q0.toLowerCase();const found=[...MENU].sort((a,b)=>b.name.length-a.name.length).find(i=>q.includes(i.name.toLowerCase().replace(/ \d+ pz/,''))||q.split(' ').some(w=>w.length>5&&i.name.toLowerCase().includes(w)));
 if(/orari|aperto|chiuso|chiude/.test(q))return `Adesso risulta ${isOpen()?'aperto':'chiuso'}. Orari: lunedì chiuso; martedì–sabato 12:00–14:30 e 18:30–22:00; domenica 12:00–14:30 e 18:00–22:00.`;
 if(/allerg/.test(q)&&found)return `${found.name}: allergeni probabili ${allergens(found)}. Per allergie gravi conferma sempre al 329 396 2052.`;
 if(found)return `${found.name}: ${found.desc}. Prezzo ${euro(found.price)}. Allergeni probabili: ${allergens(found)}.`;
 if(/consigli|specialit|tipico/.test(q))return 'Ti consiglio rustico classico, frisa pomodoro e origano, orecchiette al sugo e pasticciotto per finire.';
 if(/dove|indirizzo|telefono/.test(q))return 'Siamo in Via Barbara Melzi 48, 20025 Legnano. Telefono 329 396 2052.';
 if(/fedelt|premio|qr|punti/.test(q))return 'Nella pagina Fedeltà puoi registrarti, ricevere il codice premio e invitare un amico per accumulare punti.';
 return 'Posso aiutarti con menu, prezzi, ingredienti, allergeni e orari. Prova: “Quanto costa il rustico?”'}
function initChrome(){const page=document.body.dataset.page;document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div class="topin"><a class="logo" href="index.html">Specialità <span>del Salento</span><small>LEGNANO</small></a><nav class="desk">${[['index','Home'],['menu','Menu'],['contatti','Contatti']].map(([p,t])=>`<a href="${p}.html">${t}</a>`).join('')}</nav></div></header>`);
 document.body.insertAdjacentHTML('beforeend',`<nav class="mobile-nav">${[['index','Home'],['menu','Menu'],['contatti','Orari']].map(([p,t])=>`<a class="${page===p?'active':''}" href="${p}.html">${t}</a>`).join('')}</nav>
 <button class="backtop" id="backTop" aria-label="Torna su">↑</button><button class="chatbtn" id="chatBtn">Chatbot</button>
 <div class="chat" id="chat"><div class="chathead">Chatbot</div><div class="msgs" id="msgs"></div><form class="chatform" id="chatForm"><input id="chatInput" placeholder="Chiedi menu, prezzi, allergeni…"><button class="btn red">Invia</button></form><div class="poweredwrap"><img class="powered" src="immagini/powered-by-obis.png" alt="powered by OBIS"></div></div>`);
 const bt=$('#backTop');addEventListener('scroll',()=>bt.classList.toggle('show',scrollY>500),{passive:true});bt.onclick=()=>scrollTo({top:0,behavior:'smooth'});
 const panel=$('#chat'),msgs=$('#msgs');const add=(t,c)=>{msgs.innerHTML+=`<div class="msg ${c}">${esc(t)}</div>`;msgs.scrollTop=msgs.scrollHeight};add('Ciao! Sono il chatbot di Specialità del Salento. Vuoi un consiglio tipico o un prezzo?','bot');
 $('#chatBtn').onclick=()=>{panel.classList.toggle('open');$('#chatBtn').textContent=panel.classList.contains('open')?'Chiudi':'Chatbot'};
 $('#chatForm').onsubmit=e=>{e.preventDefault();const v=$('#chatInput').value;if(!v.trim())return;add(v,'me');$('#chatInput').value='';setTimeout(()=>add(answer(v),'bot'),250)};
 saveCart();renderOpen();setInterval(renderOpen,30000)}
document.addEventListener('DOMContentLoaded',()=>{initChrome();renderFeatured();renderMenu();renderOrder();
 $$('.cat').forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;$$('.cat').forEach(x=>x.classList.toggle('active',x===b));renderMenu()})});

document.addEventListener('input',e=>{if(e.target.id==='search')renderMenu()});
