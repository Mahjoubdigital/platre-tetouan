/* ============================================================
   Plâtre Expert · widgets.js (v1)
   · Asistente inteligente multilingüe (informa, responde, capta datos)
   · Banner PWA optimizado (no se solapa con el asistente ni con el 🎨)
   ============================================================ */
(function () {
'use strict';
if (window.__platreWidgets) return;
window.__platreWidgets = true;

var WA = '212670964030';
var MAIL = 'contact@professionnelsmaroc.click';

function curLang() { try { return localStorage.getItem('platre_lang') || 'fr'; } catch (e) { return 'fr'; } }
function t() { return T[curLang()] || T.fr; }
function fmt(s, o) { return (s || '').replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

var SVC = {
  fr: ['Plâtre traditionnel','Staff & moulures','Faux plafonds','Enduits décoratifs','Cloisons','Ravalement de façades','Corniches','Rosaces','Isolation'],
  es: ['Yeso tradicional','Staff y molduras','Falsos techos','Enlucidos decorativos','Tabiques','Rehabilitación de fachadas','Cornisas','Rosetones','Aislamiento'],
  en: ['Traditional plaster','Staff & moldings','False ceilings','Decorative finishes','Partitions','Facade renovation','Cornices','Rosettes','Insulation'],
  ar: ['جبس تقليدي','إسكايولا وقوالب','أسقف مستعارة','طلاءات زخرفية','فواصل','ترميم واجهات','كورنيش','زخارف','عزل']
};

var T = {
fr: {
  teaser:'Une question ? Un devis gratuit ? 👋', title:'Assistant Plâtre Expert', online:'En ligne · répond instantanément', ph:'Écrivez votre message…',
  hello:"Bonjour 👋 Je suis l'assistant virtuel de Plâtre Expert.\nJe peux vous informer, répondre à vos questions et préparer votre devis gratuit.\nQue souhaitez-vous faire ?",
  chips:['ℹ️ Nos services','💰 Devis & tarifs','📍 Zones & déplacement','🕒 Horaires','📝 Demander un devis','👤 Parler à un humain'],
  aServices:"Nous réalisons : plâtre traditionnel, staff & moulures, faux plafonds, enduits décoratifs (tadelakt, stuc), cloisons, corniches, rosaces, isolation et ravalement de façades.\nSouhaitez-vous un devis pour l'un de ces services ?",
  aPrice:"Le devis est 100% gratuit et sans engagement ✅\nLe prix dépend de la surface, du type de finition et des matériaux. Après une visite ou vos photos, nous vous donnons un prix ferme sous 24h.\nVoulez-vous que je prépare votre demande de devis ?",
  aZones:"Nous intervenons à Tétouan, Casablanca et partout au Maroc (Tanger, Rabat, Marrakech…).\nDéplacement et estimation gratuits pour les projets importants.",
  aHours:"Nous sommes disponibles du lundi au samedi, 8h00 – 19h00.\nSur WhatsApp, nous répondons 7j/7, souvent en moins de 10 minutes.",
  aHuman:"Bien sûr ! Vous pouvez parler directement à un artisan :\n📞 +212 670 964 030 (appel ou WhatsApp).\nOu je peux transmettre votre demande avec vos coordonnées 👇",
  askService:'Parfait ! Quel service vous intéresse ?', askCity:'Dans quelle ville / quartier se trouve le chantier ?', askName:'Merci ! Quel est votre nom ?',
  askPhone:'Merci {name} 🙏 Votre numéro de téléphone (WhatsApp de préférence) ?',
  askMsg:'Dernière étape : décrivez brièvement votre projet (surface, pièces, délai…). Ou écrivez « skip ».',
  summary:'✅ Demande prête ! Vérifiez :\n\n👤 {name}\n📞 {phone}\n🛠 {service}\n📍 {city}\n📝 {msg}\n\nComment voulez-vous l\'envoyer ?',
  sendWa:'📤 Envoyer sur WhatsApp', sendMail:'✉️ Envoyer par email', modify:'↺ Modifier',
  sent:'Parfait ! Votre demande est ouverte. Un artisan vous répondra très vite 🙏\nPuis-je vous aider avec autre chose ?',
  badPhone:'Hmm, ce numéro semble incomplet 😅 Pouvez-vous le réécrire avec l\'indicatif ? (ex : +212 6…)',
  thanks:'Avec plaisir 🙏 Autre chose ?', fallback:"Je ne suis pas sûr d'avoir compris 🤔 Voici ce que je sais faire :",
  chipsBack:['ℹ️ Nos services','💰 Devis & tarifs','📝 Demander un devis','👤 Parler à un humain'],
  waMsg:'Bonjour, voici ma demande préparée via le site :\n\n👤 Nom : {name}\n📞 Tél : {phone}\n🛠 Service : {service}\n📍 Ville : {city}\n📝 Projet : {msg}',
  waHi:'Bonjour, je vous contacte depuis le site Plâtre Expert.', mailSub:'Demande de devis – Plâtre Expert',
  pwaTitle:'Installez Plâtre Expert', pwaSub:'Accès rapide depuis votre écran d\'accueil, sans navigateur.', pwaBtn:'Installer',
  pwaIos:'Sur iPhone : partagez (⬆) puis « Sur l\'écran d\'accueil ».'
},
es: {
  teaser:'¿Una pregunta? ¿Presupuesto gratis? 👋', title:'Asistente Plâtre Expert', online:'En línea · responde al instante', ph:'Escribe tu mensaje…',
  hello:'Hola 👋 Soy el asistente virtual de Plâtre Expert.\nPuedo informarte, resolver tus dudas y preparar tu presupuesto gratis.\n¿Qué quieres hacer?',
  chips:['ℹ️ Nuestros servicios','💰 Presupuesto y precios','📍 Zonas y desplazamiento','🕒 Horarios','📝 Pedir presupuesto','👤 Hablar con una persona'],
  aServices:'Realizamos: yeso tradicional, staff y molduras, falsos techos, enlucidos decorativos (tadelakt, estuco), tabiques, cornisas, rosetones, aislamiento y rehabilitación de fachadas.\n¿Quieres presupuesto para alguno?',
  aPrice:'El presupuesto es 100% gratis y sin compromiso ✅\nEl precio depende de la superficie, el acabado y los materiales. Con una visita o tus fotos, te damos precio cerrado en 24h.\n¿Preparo tu solicitud de presupuesto?',
  aZones:'Trabajamos en Tetuán, Casablanca y todo Marruecos (Tánger, Rabat, Marrakech…).\nVisita y estimación gratuitas en proyectos importantes.',
  aHours:'Estamos de lunes a sábado, 8:00 – 19:00.\nPor WhatsApp respondemos 7 días a la semana, normalmente en menos de 10 minutos.',
  aHuman:'¡Claro! Puedes hablar directamente con un artesano:\n📞 +212 670 964 030 (llamada o WhatsApp).\nO puedo enviar tu solicitud con tus datos 👇',
  askService:'¡Perfecto! ¿Qué servicio te interesa?', askCity:'¿En qué ciudad / barrio está la obra?', askName:'¡Gracias! ¿Cuál es tu nombre?',
  askPhone:'Gracias {name} 🙏 ¿Tu teléfono (mejor WhatsApp)?',
  askMsg:'Último paso: describe brevemente tu proyecto (superficie, estancias, plazo…). O escribe « skip ».',
  summary:'✅ ¡Solicitud lista! Comprueba:\n\n👤 {name}\n📞 {phone}\n🛠 {service}\n📍 {city}\n📝 {msg}\n\n¿Cómo quieres enviarla?',
  sendWa:'📤 Enviar por WhatsApp', sendMail:'✉️ Enviar por email', modify:'↺ Modificar',
  sent:'¡Perfecto! Tu solicitud se abrió. Un artesano te responderá muy pronto 🙏\n¿Te ayudo con algo más?',
  badPhone:'Hmm, ese número parece incompleto 😅 ¿Lo escribes de nuevo con el prefijo? (ej: +212 6…)',
  thanks:'¡Un placer 🙏! ¿Algo más?', fallback:'No estoy seguro de haberte entendido 🤔 Esto es lo que sé hacer:',
  chipsBack:['ℹ️ Nuestros servicios','💰 Presupuesto y precios','📝 Pedir presupuesto','👤 Hablar con una persona'],
  waMsg:'Hola, esta es mi solicitud preparada desde la web:\n\n👤 Nombre: {name}\n📞 Tél: {phone}\n🛠 Servicio: {service}\n📍 Ciudad: {city}\n📝 Proyecto: {msg}',
  waHi:'Hola, les contacto desde la web Plâtre Expert.', mailSub:'Solicitud de presupuesto – Plâtre Expert',
  pwaTitle:'Instala Plâtre Expert', pwaSub:'Acceso rápido desde tu pantalla de inicio, sin navegador.', pwaBtn:'Instalar',
  pwaIos:'En iPhone: comparte (⬆) y elige «En pantalla de inicio».'
},
en: {
  teaser:'Any question? Free quote? 👋', title:'Plâtre Expert Assistant', online:'Online · instant replies', ph:'Type your message…',
  hello:'Hello 👋 I am the Plâtre Expert virtual assistant.\nI can inform you, answer your questions and prepare your free quote.\nWhat would you like to do?',
  chips:['ℹ️ Our services','💰 Quote & prices','📍 Areas & travel','🕒 Opening hours','📝 Request a quote','👤 Talk to a human'],
  aServices:'We do: traditional plaster, staff & moldings, false ceilings, decorative finishes (tadelakt, stucco), partitions, cornices, rosettes, insulation and facade renovation.\nWould you like a quote for any of these?',
  aPrice:'The quote is 100% free with no commitment ✅\nPrice depends on surface, finish and materials. After a visit or your photos, we give a firm price within 24h.\nShall I prepare your quote request?',
  aZones:'We work in Tetouan, Casablanca and all Morocco (Tangier, Rabat, Marrakech…).\nFree visit and estimate for significant projects.',
  aHours:'We are open Monday to Saturday, 8:00 – 19:00.\nOn WhatsApp we reply 7 days a week, usually in under 10 minutes.',
  aHuman:'Of course! You can talk directly to an artisan:\n📞 +212 670 964 030 (call or WhatsApp).\nOr I can send your request with your details 👇',
  askService:'Perfect! Which service are you interested in?', askCity:'Which city / area is the site in?', askName:'Thank you! What is your name?',
  askPhone:'Thanks {name} 🙏 Your phone number (WhatsApp preferred)?',
  askMsg:'Last step: briefly describe your project (surface, rooms, deadline…). Or type "skip".',
  summary:'✅ Request ready! Check:\n\n👤 {name}\n📞 {phone}\n🛠 {service}\n📍 {city}\n📝 {msg}\n\nHow do you want to send it?',
  sendWa:'📤 Send on WhatsApp', sendMail:'✉️ Send by email', modify:'↺ Edit',
  sent:'Perfect! Your request opened. An artisan will reply very soon 🙏\nCan I help with anything else?',
  badPhone:'Hmm, that number looks incomplete 😅 Could you rewrite it with the country code? (e.g. +212 6…)',
  thanks:'My pleasure 🙏 Anything else?', fallback:"I'm not sure I understood 🤔 Here is what I can do:",
  chipsBack:['ℹ️ Our services','💰 Quote & prices','📝 Request a quote','👤 Talk to a human'],
  waMsg:'Hello, here is my request prepared from the website:\n\n👤 Name: {name}\n📞 Phone: {phone}\n🛠 Service: {service}\n📍 City: {city}\n📝 Project: {msg}',
  waHi:'Hello, I contact you from the Plâtre Expert website.', mailSub:'Quote request – Plâtre Expert',
  pwaTitle:'Install Plâtre Expert', pwaSub:'Quick access from your home screen, no browser needed.', pwaBtn:'Install',
  pwaIos:'On iPhone: tap share (⬆) then "Add to Home Screen".'
},
ar: {
  teaser:'سؤال؟ عرض سعر مجاني؟ 👋', title:'مساعد Plâtre Expert', online:'متصل · رد فوري', ph:'اكتب رسالتك…',
  hello:'مرحبا 👋 أنا المساعد الافتراضي لـ Plâtre Expert.\nيمكنني إعلامك والإجابة على أسئلتك وتحضير عرض سعر مجاني.\nماذا تود أن تفعل؟',
  chips:['ℹ️ خدماتنا','💰 عرض السعر والأسعار','📍 المناطق والتنقل','🕒 أوقات العمل','📝 طلب عرض سعر','👤 التحدث مع شخص'],
  aServices:'ننفذ: الجبس التقليدي، الإسكايولا والقوالب، الأسقف المستعارة، الطلاءات الزخرفية (تدلاكت، ستوكو)، الفواصل، الكورنيش، الزخارف، العزل وترميم الواجهات.\nهل تريد عرض سعر لأحدها؟',
  aPrice:'عرض السعر مجاني 100% وبدون التزام ✅\nالسعر يعتمد على المساحة والتشطيب والمواد. بعد زيارة أو صورك، نعطيك سعرا نهائيا خلال 24 ساعة.\nهل أحضر طلب عرض السعر؟',
  aZones:'نعمل في تطوان والدار البيضاء وكل المغرب (طنجة، الرباط، مراكش…).\nالزيارة والتقدير مجانيان للمشاريع المهمة.',
  aHours:'نحن متاحون من الاثنين إلى السبت، 8:00 – 19:00.\nعلى واتساب نرد 7 أيام في الأسبوع، غالبا في أقل من 10 دقائق.',
  aHuman:'بالطبع! يمكنك التحدث مباشرة مع حرفي:\n📞 +212 670 964 030 (اتصال أو واتساب).\nأو يمكنني إرسال طلبك مع بياناتك 👇',
  askService:'ممتاز! أي خدمة تهمك؟', askCity:'في أي مدينة / حي يقع المشروع؟', askName:'شكرا! ما اسمك؟',
  askPhone:'شكرا {name} 🙏 رقم هاتفك (يفضل واتساب)؟',
  askMsg:'خطوة أخيرة: صف مشروعك باختصار (المساحة، الغرف، الأجل…). أو اكتب « skip ».',
  summary:'✅ الطلب جاهز! تحقق:\n\n👤 {name}\n📞 {phone}\n🛠 {service}\n📍 {city}\n📝 {msg}\n\nكيف تريد إرساله؟',
  sendWa:'📤 إرسال عبر واتساب', sendMail:'✉️ إرسال بالبريد', modify:'↺ تعديل',
  sent:'رائع! تم فتح طلبك. سيرد عليك حرفي قريبا 🙏\nهل أساعدك في شيء آخر؟',
  badPhone:'يبدو الرقم غير كامل 😅 هل تكتبه من جديد مع المفتاح؟ (مثلا +212 6…)',
  thanks:'بسرور 🙏 شيء آخر؟', fallback:'لم أفهم جيدا 🤔 هذا ما أستطيع فعله:',
  chipsBack:['ℹ️ خدماتنا','💰 عرض السعر','📝 طلب عرض سعر','👤 التحدث مع شخص'],
  waMsg:'مرحبا، هذا طلبي المحضر من الموقع:\n\n👤 الاسم: {name}\n📞 الهاتف: {phone}\n🛠 الخدمة: {service}\n📍 المدينة: {city}\n📝 المشروع: {msg}',
  waHi:'مرحبا، أتواصل معكم من موقع Plâtre Expert.', mailSub:'طلب عرض سعر – Plâtre Expert',
  pwaTitle:'ثبّت Plâtre Expert', pwaSub:'وصول سريع من شاشتك الرئيسية، بدون متصفح.', pwaBtn:'تثبيت',
  pwaIos:'على آيفون: شارك (⬆) ثم « على الشاشة الرئيسية ».'
}
};

/* ---------- CSS ---------- */
var CSS = ''
+ '#pw-btn{position:fixed;right:18px;bottom:18px;z-index:99985;width:58px;height:58px;border-radius:50%;border:0;background:linear-gradient(135deg,#f01879,#29b6d8);color:#fff;font-size:24px;cursor:pointer;box-shadow:0 12px 30px rgba(240,24,121,.4);display:grid;place-items:center;transition:.2s}'
+ '#pw-btn:hover{transform:scale(1.06)}'
+ '#pw-btn .dot{position:absolute;top:6px;right:6px;width:12px;height:12px;border-radius:50%;background:#16a34a;border:2px solid #fff}'
+ '#pw-btn::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 0 rgba(240,24,121,.5);animation:pwPulse 2.4s infinite}'
+ '@keyframes pwPulse{0%{box-shadow:0 0 0 0 rgba(240,24,121,.45)}70%{box-shadow:0 0 0 16px rgba(240,24,121,0)}100%{box-shadow:0 0 0 0 rgba(240,24,121,0)}}'
+ '#pw-teaser{position:fixed;right:86px;bottom:32px;z-index:99984;background:#fff;border:1px solid #e3e8f0;border-radius:12px;padding:9px 12px;font:600 12.5px/1.3 "Segoe UI",system-ui,sans-serif;color:#12233d;box-shadow:0 10px 26px rgba(13,27,46,.16);max-width:210px;display:none}'
+ '#pw-teaser.show{display:block}'
+ '#pw-panel{position:fixed;right:18px;bottom:86px;z-index:99986;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 120px));background:#fff;border-radius:20px;box-shadow:0 30px 80px rgba(13,27,46,.3);display:flex;flex-direction:column;overflow:hidden;transform:translateY(14px) scale(.98);opacity:0;visibility:hidden;transition:.25s}'
+ '#pw-panel.open{transform:none;opacity:1;visibility:visible}'
+ '#pw-head{background:linear-gradient(135deg,#f01879,#29b6d8);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}'
+ '#pw-head .av{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-size:19px}'
+ '#pw-head b{font:800 14.5px/1.2 "Segoe UI",system-ui,sans-serif;display:block}'
+ '#pw-head small{font-size:11px;opacity:.9}'
+ '#pw-head .x{margin-left:auto;background:none;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}'
+ '#pw-msgs{flex:1;overflow:auto;padding:14px;background:#f8fafc;display:flex;flex-direction:column;gap:8px}'
+ '#pw-msgs .m{max-width:85%;padding:10px 12px;border-radius:14px;font:400 13.5px/1.55 "Segoe UI",system-ui,sans-serif;white-space:pre-line}'
+ '#pw-msgs .m.bot{background:#fff;border:1px solid #e3e8f0;color:#12233d;border-bottom-left-radius:4px}'
+ '#pw-msgs .m.user{background:linear-gradient(135deg,#f01879,#29b6d8);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}'
+ '#pw-msgs .m.typing{display:flex;gap:4px;align-items:center;padding:12px 14px}'
+ '#pw-msgs .m.typing i{width:7px;height:7px;border-radius:50%;background:#94a3b8;animation:pwT 1s infinite}'
+ '#pw-msgs .m.typing i:nth-child(2){animation-delay:.15s}#pw-msgs .m.typing i:nth-child(3){animation-delay:.3s}'
+ '@keyframes pwT{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}'
+ '#pw-chips{display:flex;flex-wrap:wrap;gap:6px;padding:9px 12px;background:#fff;border-top:1px solid #e3e8f0}'
+ '#pw-chips button{font:600 12px/1 "Segoe UI",system-ui,sans-serif;color:#12233d;background:#f6f8fb;border:1px solid #e3e8f0;border-radius:999px;padding:8px 11px;cursor:pointer;transition:.15s}'
+ '#pw-chips button:hover{border-color:#f01879;color:#f01879}'
+ '#pw-chips button.go{background:linear-gradient(135deg,#f01879,#ff5aa0);border-color:transparent;color:#fff}'
+ '#pw-bar{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #e3e8f0}'
+ '#pw-bar input{flex:1;border:1px solid #e3e8f0;border-radius:999px;padding:10px 14px;font:500 13.5px "Segoe UI",system-ui,sans-serif;color:#12233d}'
+ '#pw-bar input:focus{outline:0;border-color:#f01879}'
+ '#pw-bar button{width:42px;height:42px;border-radius:50%;border:0;background:linear-gradient(135deg,#f01879,#29b6d8);color:#fff;font-size:17px;cursor:pointer;flex:none}'
+ '#pw-pwa{position:fixed;left:18px;bottom:76px;z-index:99980;max-width:340px;background:#fff;border:1px solid #e3e8f0;border-radius:14px;box-shadow:0 14px 40px rgba(13,27,46,.18);padding:12px 14px;display:none;align-items:center;gap:10px}'
+ '#pw-pwa.show{display:flex}'
+ '#pw-pwa .ic{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#f01879,#29b6d8);color:#fff;display:grid;place-items:center;font-size:18px;flex:none}'
+ '#pw-pwa b{font:700 13px/1.2 "Segoe UI",system-ui,sans-serif;color:#12233d;display:block}'
+ '#pw-pwa small{font-size:11.5px;color:#64748b;display:block;margin:2px 0 6px}'
+ '#pw-pwa .in{background:linear-gradient(135deg,#f01879,#ff5aa0);color:#fff;border:0;border-radius:8px;padding:8px 12px;font:700 12px "Segoe UI",system-ui,sans-serif;cursor:pointer}'
+ '#pw-pwa .xx{background:none;border:0;color:#94a3b8;font-size:16px;cursor:pointer;line-height:1}'
+ 'html[dir="rtl"] #pw-btn{right:auto;left:18px}'
+ 'html[dir="rtl"] #pw-teaser{right:auto;left:86px}'
+ 'html[dir="rtl"] #pw-panel{right:auto;left:18px}'
+ 'html[dir="rtl"] #pw-msgs .m.user{align-self:flex-start}'
+ 'html[dir="rtl"] #pw-head .x{margin-left:0;margin-right:auto}'
+ '@media (max-width:700px){#pw-pwa{left:12px;right:12px;top:76px;bottom:auto;max-width:none}#pw-panel{bottom:84px;height:min(560px,calc(100vh - 110px))}}';
var stl = document.createElement('style'); stl.textContent = CSS; document.head.appendChild(stl);

/* ---------- DOM asistente ---------- */
var btn = document.createElement('button'); btn.id = 'pw-btn'; btn.innerHTML = '💬<span class="dot"></span>'; btn.setAttribute('aria-label','Assistant'); document.body.appendChild(btn);
var teaser = document.createElement('div'); teaser.id = 'pw-teaser'; document.body.appendChild(teaser);
var panel = document.createElement('div'); panel.id = 'pw-panel';
panel.innerHTML = ''
+ '<div id="pw-head"><span class="av">🏛️</span><span><b id="pw-hT"></b><small id="pw-hS"></small></span><button class="x" id="pw-x" aria-label="Close">×</button></div>'
+ '<div id="pw-msgs"></div>'
+ '<div id="pw-chips"></div>'
+ '<div id="pw-bar"><input id="pw-in" type="text"><button id="pw-send" aria-label="Send">➤</button></div>';
document.body.appendChild(panel);
var msgs = panel.querySelector('#pw-msgs'), chipsBox = panel.querySelector('#pw-chips'), input = panel.querySelector('#pw-in');
panel.querySelector('#pw-hT').textContent = t().title;
panel.querySelector('#pw-hS').textContent = t().online;
input.placeholder = t().ph;

/* ---------- DOM banner PWA ---------- */
var pwa = document.createElement('div'); pwa.id = 'pw-pwa';
pwa.innerHTML = '<span class="ic">📱</span><span style="flex:1"><b id="pw-pwaT"></b><small id="pw-pwaS"></small><button class="in" id="pw-pwaI"></button></span><button class="xx" id="pw-pwaX" aria-label="Close">×</button>';
document.body.appendChild(pwa);
var pwaT = pwa.querySelector('#pw-pwaT'), pwaS = pwa.querySelector('#pw-pwaS'), pwaI = pwa.querySelector('#pw-pwaI');
pwaT.textContent = t().pwaTitle; pwaS.textContent = t().pwaSub; pwaI.textContent = t().pwaBtn;

/* ---------- motor de conversación ---------- */
var step = null, lead = {}, greeted = false;

function addMsg(who, text) { var d = document.createElement('div'); d.className = 'm ' + who; d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
function showTyping() { var d = document.createElement('div'); d.className = 'm bot typing'; d.innerHTML = '<i></i><i></i><i></i>'; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
function setChips(arr) { chipsBox.replaceChildren(); (arr || []).forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = function () { userSay(c); }; chipsBox.appendChild(b); }); chipsBox.style.display = (arr && arr.length) ? '' : 'none'; }
function setActions(arr) { chipsBox.replaceChildren(); (arr || []).forEach(function (a) { var b = document.createElement('button'); b.type = 'button'; b.className = 'act' + (a.cls ? ' ' + a.cls : ''); b.textContent = a.label; b.onclick = a.fn; chipsBox.appendChild(b); }); chipsBox.style.display = 'flex'; }
function bot(text, chips, actions) { var ty = showTyping(); setTimeout(function () { ty.remove(); addMsg('bot', text); if (actions) setActions(actions); else setChips(chips); }, 600 + Math.random() * 400); }
function userSay(text) { addMsg('user', text); handle(text); }

function saveLead() { try { var a = JSON.parse(localStorage.getItem('platre_leads') || '[]'); a.push({ ts: Date.now(), lang: curLang(), name: lead.name, phone: lead.phone, service: lead.service, city: lead.city, msg: lead.msg }); localStorage.setItem('platre_leads', JSON.stringify(a)); } catch (e) {} }
function openWA(txt) { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(txt), '_blank'); }
function sendWA() { saveLead(); openWA(fmt(t().waMsg, lead)); step = null; bot(t().sent, t().chipsBack); }
function sendMail() { saveLead(); location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(t().mailSub) + '&body=' + encodeURIComponent(fmt(t().waMsg, lead)); step = null; bot(t().sent, t().chipsBack); }
function startFlow() { step = 'service'; lead = {}; bot(t().askService, SVC[curLang()]); }
function showSummary() { step = null; bot(fmt(t().summary, lead), null, [{ label: t().sendWa, fn: sendWA, cls: 'go' }, { label: t().sendMail, fn: sendMail }, { label: t().modify, fn: startFlow }]); }

function flow(text) {
  var L = t();
  if (step === 'service') { lead.service = text; step = 'city'; bot(L.askCity); return; }
  if (step === 'city') { lead.city = text; step = 'name'; bot(L.askName); return; }
  if (step === 'name') { lead.name = text; step = 'phone'; bot(fmt(L.askPhone, { name: text })); return; }
  if (step === 'phone') { if (!/^[+0-9][0-9()\s-]{7,}$/.test(text.trim())) { bot(L.badPhone); return; } lead.phone = text.trim(); step = 'msg'; bot(L.askMsg); return; }
  if (step === 'msg') { lead.msg = /^skip$/i.test(text.trim()) ? '—' : text.trim(); showSummary(); return; }
}

function handle(text) {
  if (step) { flow(text); return; }
  var L = t(), n = norm(text);
  if (/demander un devis|pedir presupuesto|request a quote|طلب عرض|📝/.test(n)) { startFlow(); return; }
  if (/humain|personne|appel|humano|persona|human|person|إنسان|شخص|اتصال|👤|whatsapp/.test(n)) { bot(L.aHuman, null, [{ label: '📞 +212 670 964 030', fn: function () { openWA(L.waHi); }, cls: 'go' }, { label: '📝 ' + L.chips[4], fn: startFlow }]); return; }
  if (/prix|tarif|precio|price|سعر|ميزانية|devis|presupuesto|quote|💰/.test(n)) { bot(L.aPrice, L.chipsBack); return; }
  if (/zone|ville|tetouan|casablanca|zona|ciudad|where|city|منطقة|مدينة|📍/.test(n)) { bot(L.aZones, L.chipsBack); return; }
  if (/horaire|heure|ouvert|horario|hours|open|ساعات|دوام|🕒/.test(n)) { bot(L.aHours, L.chipsBack); return; }
  if (/service|prestation|servicio|خدمات|ℹ️/.test(n)) { bot(L.aServices, L.chipsBack); return; }
  if (/merci|gracias|thank|شكر/.test(n)) { bot(L.thanks, L.chipsBack); return; }
  if (/bonjour|salut|hello|hola|مرحبا|سلام|👋/.test(n)) { bot(L.hello, L.chips); return; }
  bot(L.fallback, L.chips);
}

/* ---------- eventos asistente ---------- */
btn.onclick = function () {
  panel.classList.add('open'); teaser.classList.remove('show');
  var d = btn.querySelector('.dot'); if (d) d.style.display = 'none';
  panel.dir = curLang() === 'ar' ? 'rtl' : 'ltr';
  if (!greeted) { greeted = true; bot(t().hello, t().chips); }
  input.focus();
};
panel.querySelector('#pw-x').onclick = function () { panel.classList.remove('open'); };
function send() { var v = input.value.trim(); if (!v) return; input.value = ''; userSay(v); }
panel.querySelector('#pw-send').onclick = send;
input.addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
setTimeout(function () { if (!panel.classList.contains('open')) { teaser.textContent = t().teaser; teaser.classList.add('show'); setTimeout(function () { teaser.classList.remove('show'); }, 9000); } }, 4500);

/* ---------- PWA ---------- */
var deferred = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; pwaMaybe(); });
window.addEventListener('appinstalled', function () { pwaHide(); });
function pwaInstalled() { try { return matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (e) { return false; } }
function pwaDismissed() { try { return localStorage.getItem('platre_pwa_dismissed') === '1'; } catch (e) { return false; } }
function pwaHide() { pwa.classList.remove('show'); try { localStorage.setItem('platre_pwa_dismissed', '1'); } catch (e) {} }
function pwaMaybe() { if (pwaInstalled() || pwaDismissed()) return; setTimeout(function () { pwa.classList.add('show'); }, 6000); }
pwaI.onclick = function () {
  if (deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; pwaHide(); }); }
  else { pwaS.textContent = t().pwaIos; }
};
pwa.querySelector('#pw-pwaX').onclick = pwaHide;
pwaMaybe();

/* ---------- cambio de idioma ---------- */
var ls = document.getElementById('langSelect');
if (ls) ls.addEventListener('change', function () {
  panel.querySelector('#pw-hT').textContent = t().title;
  panel.querySelector('#pw-hS').textContent = t().online;
  input.placeholder = t().ph;
  teaser.textContent = t().teaser;
  pwaT.textContent = t().pwaTitle; pwaS.textContent = t().pwaSub; pwaI.textContent = t().pwaBtn;
  panel.dir = curLang() === 'ar' ? 'rtl' : 'ltr';
});
})();