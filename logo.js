/* ============================================================
Plâtre Expert · logo.js (v7.5)
Sistema de administración de logo, biblioteca, extras y pop-ups
Adaptado a los servicios de plâtre / staff / moulures
============================================================ */
(function () {
'use strict';
if (window.__platreLogoLoaded) return;
window.__platreLogoLoaded = true;

var KEY = 'site_logo',
    SLOTS_KEY = 'platre_slots',
    EXTRAS_KEY = 'platre_extras',
    SVC_KEY = 'platre_svc_content',
    DB_NAME = 'platre-media',
    STORE = 'images',
    REMOTE_KEY = 'platre_remote';

var SB_URL_DEFAULT = 'https://qeycohtusmucrgmnzjqf.supabase.co';
var WA_PHONE = '212670964030';
var IS_ADMIN = /admin/i.test(location.pathname) || /panel|administraci/i.test(document.title || '');

var DEF = { h: 40, circle: false, fav: true, rmBg: false, tol: 18,
            bgColor: '#ffffff', textOn: false,
            c1: '#f01879', c2: '#29b6d8', textFooter: false };

var HEADINGS = 'h1,h2,h3,h4,h5,p';
var VISUAL = '[class*="media"],[class*="thumb"],[class*="visual"],[class*="cover"],[class*="photo"],[class*="image"],figure';

var bc = null;
try { bc = new BroadcastChannel('platre-media'); } catch (e) {}

/* ---------- SLOTS (servicios + galería de Plâtre Expert) ---------- */
var SLOTS = [
  { id: 'hero', label: 'Portada (hero)', hint: '1200×1200 (1:1)' },
  { id: 'painter', label: 'Foto del equipo (Nosotros)', hint: '800×800 (1:1)' },
  { id: 'paint_cans', label: 'Fondo del banner (materiales)', hint: '2000×600 (~4:1)' },
  { id: 'platre_traditionnel', label: 'Service · Plâtre traditionnel', hint: '1600×800 (2:1)',
    titles: ['platre traditionnel','yeso tradicional','traditional plaster','الجبس التقليدي'] },
  { id: 'staff_moulures', label: 'Service · Staff et moulures', hint: '1600×800 (2:1)',
    titles: ['staff et moulures','staff y molduras','staff and moldings','الإسكايولا والقوالب'] },
  { id: 'faux_plafonds', label: 'Service · Faux plafonds', hint: '1600×800 (2:1)',
    titles: ['faux plafonds','falsos techos','false ceilings','الأسقف المستعارة'] },
  { id: 'enduits_decoratifs', label: 'Service · Enduits décoratifs', hint: '1600×800 (2:1)',
    titles: ['enduits decoratifs','enlucidos decorativos','decorative finishes','الطلاءات الزخرفية'] },
  { id: 'cloisons', label: 'Service · Cloisons', hint: '1600×800 (2:1)',
    titles: ['cloisons','tabiques','partitions','الفواصل'] },
  { id: 'ravalement', label: 'Service · Ravalement de façades', hint: '1600×800 (2:1)',
    titles: ['ravalement','rehabilitacion','facade renovation','ترميم الواجهات'] },
  { id: 'corniches', label: 'Service · Corniches classiques', hint: '1600×800 (2:1)',
    titles: ['corniches','cornisas','cornices','الكورنيش'] },
  { id: 'rosaces', label: 'Service · Rosaces décoratives', hint: '1600×800 (2:1)',
    titles: ['rosaces','rosetones','rosettes','الزخارف الدائرية'] },
  { id: 'isolation', label: 'Service · Isolation thermique', hint: '1600×800 (2:1)',
    titles: ['isolation','aislamiento','insulation','العزل'] },
  { id: 'salon', label: 'Galerie · Salon marocain moderne', hint: '1600×1200 (4:3)',
    titles: ['salon marocain','salon moderno','modern living','صالون عصري'] },
  { id: 'villa', label: 'Galerie · Villa avec staff', hint: '1600×1200 (4:3)',
    titles: ['villa staff','villa escayola','villa staff','فيلا'] },
  { id: 'hotel', label: 'Galerie · Hôtel de luxe', hint: '1600×1200 (4:3)',
    titles: ['hotel luxe','hotel lujo','luxury hotel','فندق فاخر'] },
  { id: 'bureau', label: 'Galerie · Bureau professionnel', hint: '1600×1200 (4:3)',
    titles: ['bureau','oficina','office','مكتب'] },
  { id: 'salle', label: 'Galerie · Salle à manger', hint: '1600×1200 (4:3)',
    titles: ['salle manger','comedor','dining room','غرفة طعام'] },
  { id: 'commerce', label: 'Galerie · Commerce rénové', hint: '1600×1200 (4:3)',
    titles: ['commerce','comercio','shop','متجر'] }
];

var GALLERY_IDS = { salon:1, villa:1, hotel:1, bureau:1, salle:1, commerce:1 };

var ALIAS = [
  [/platre|traditional|yeso/, 'platre_traditionnel'],
  [/staff|moulur|escayola|moldur/, 'staff_moulures'],
  [/faux|plafond|techo|ceiling|سقف/, 'faux_plafonds'],
  [/enduit|decorati|estuco|stuc|tadelakt/, 'enduits_decoratifs'],
  [/cloison|tabique|partition|فاصل/, 'cloisons'],
  [/ravalem|facade|fachada/, 'ravalement'],
  [/corniche|كورنيش/, 'corniches'],
  [/rosace|roset|زخرف/, 'rosaces'],
  [/isolati|aislami|عزل/, 'isolation'],
  [/hero|portada/, 'hero'],
  [/painter|equipo|platrier/, 'painter'],
  [/paint_cans|banner|materia/, 'paint_cans'],
  [/salon/, 'salon'], [/villa/, 'villa'], [/hotel/, 'hotel'],
  [/bureau|oficina|office/, 'bureau'],
  [/salle|dining|comedor/, 'salle'], [/commerce|shop/, 'commerce']
];

/* ---------- almacenamiento local ---------- */
function readLogo(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&(s.img||s.textOn))return s;}catch(e){}return null;}
function writeLogo(s){localStorage.setItem(KEY,JSON.stringify(s));}
function readSlots(){try{return JSON.parse(localStorage.getItem(SLOTS_KEY)||'{}')||{};}catch(e){return{};}}
function writeSlots(m){try{localStorage.setItem(SLOTS_KEY,JSON.stringify(m));}catch(e){}ping();}
function readExtras(){try{return JSON.parse(localStorage.getItem(EXTRAS_KEY)||'null')||{services:[],gallery:[]};}catch(e){return{services:[],gallery:[]};}}
function writeExtras(x){try{localStorage.setItem(EXTRAS_KEY,JSON.stringify(x));}catch(e){}ping();}
function readSvcContent(){try{return JSON.parse(localStorage.getItem(SVC_KEY)||'null')||{};}catch(e){return{};}}
function writeSvcContent(x){try{localStorage.setItem(SVC_KEY,JSON.stringify(x));}catch(e){}ping();}
function ping(){try{localStorage.setItem('platre_ping',String(Date.now()));}catch(e){}if(bc)try{bc.postMessage({t:'sync'});}catch(e){}}
function stFrom(s){s=s||{};return{h:s.h||DEF.h,circle:!!s.circle,fav:s.fav!==false,rmBg:!!s.rmBg,tol:s.tol!=null?s.tol:DEF.tol,bgColor:s.bgColor||DEF.bgColor,textOn:!!s.textOn,c1:s.c1||DEF.c1,c2:s.c2||DEF.c2,textFooter:!!s.textFooter};}

/* ---------- IndexedDB ---------- */
var _db=null;
function openDB(){
  if(_db)return _db;
  _db=new Promise(function(res,rej){
    if(!('indexedDB' in window))return rej(new Error('idb'));
    var r=indexedDB.open(DB_NAME,1);
    r.onupgradeneeded=function(){if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'id'});};
    r.onsuccess=function(){var d=r.result;d.onversionchange=function(){d.close();_db=null;};res(d);};
    r.onerror=function(){_db=null;rej(r.error);};
    r.onblocked=function(){_db=null;rej(new Error('blocked'));};
  });
  return _db;
}
function dbAll(){return openDB().then(function(d){return new Promise(function(res,rej){var rq=d.transaction(STORE,'readonly').objectStore(STORE).getAll();rq.onsuccess=function(){res(rq.result||[]);};rq.onerror=function(){rej(rq.error);};});});}
function dbPut(recs){var a=Array.isArray(recs)?recs:[recs];return openDB().then(function(d){return new Promise(function(res,rej){var tx=d.transaction(STORE,'readwrite');a.forEach(function(r){tx.objectStore(STORE).put(r);});tx.oncomplete=function(){res();};tx.onerror=function(){rej(tx.error);};tx.onabort=function(){rej(tx.error);};});});}
function dbDel(ids){var a=Array.isArray(ids)?ids:[ids];return openDB().then(function(d){return new Promise(function(res,rej){var tx=d.transaction(STORE,'readwrite');a.forEach(function(i){tx.objectStore(STORE).delete(i);});tx.oncomplete=function(){res();};tx.onerror=function(){rej(tx.error);};});});}

/* ---------- utilidades ---------- */
function readFile(file){return new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){res(String(fr.result));};fr.onerror=function(){rej(fr.error);};fr.readAsDataURL(file);});}
function loadImg(src){return new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i);};i.onerror=function(){rej(new Error('img'));};i.src=src;});}
function raster(im,maxSide,mime,q){
  var w=im.naturalWidth||maxSide,h=im.naturalHeight||maxSide,k=Math.min(1,maxSide/Math.max(w,h));
  var cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(w*k));cv.height=Math.max(1,Math.round(h*k));
  var cx=cv.getContext('2d');if(mime==='image/jpeg'){cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);}
  cx.drawImage(im,0,0,cv.width,cv.height);
  return{url:cv.toDataURL(mime||'image/png',q),w:cv.width,h:cv.height};
}
function hexRgb(hex){var m=/^#?([0-9a-f]{6})$/i.exec(hex||'');if(!m)return[255,255,255];var n=parseInt(m[1],16);return[(n>>16)&255,(n>>8)&255,n&255];}
function removeBG(im,tol,hex){
  var w=im.naturalWidth||512,h=im.naturalHeight||512,cv=document.createElement('canvas');cv.width=w;cv.height=h;
  var cx=cv.getContext('2d');cx.drawImage(im,0,0,w,h);
  var d=cx.getImageData(0,0,w,h),a=d.data,t=hexRgb(hex),thr=(tol/100)*441.673,fe=26;
  for(var i=0;i<a.length;i+=4){if(a[i+3]===0)continue;var dr=a[i]-t[0],dg=a[i+1]-t[1],db=a[i+2]-t[2],dist=Math.sqrt(dr*dr+dg*dg+db*db);if(dist<=thr)a[i+3]=0;else if(dist<thr+fe)a[i+3]=Math.round(a[i+3]*(dist-thr)/fe);}
  cx.putImageData(d,0,0);return cv.toDataURL('image/png');
}
function processPhoto(file){
  if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type))return Promise.reject(new Error('tipo'));
  if(file.size>12*1024*1024)return Promise.reject(new Error('grande'));
  return readFile(file).then(function(raw){
    if(file.type==='image/svg+xml'&&raw.length<500000)return{url:raw,w:0,h:0,mime:file.type};
    return loadImg(raw).then(function(im){
      if(file.type==='image/png'&&raw.length<400000&&Math.max(im.naturalWidth,im.naturalHeight)<=1600)return{url:raw,w:im.naturalWidth,h:im.naturalHeight,mime:file.type};
      var r=raster(im,1600,'image/jpeg',0.82);r.mime='image/jpeg';return r;
    });
  });
}
function processLogoFile(file){
  if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type))return Promise.reject(new Error('tipo'));
  if(file.size>4*1024*1024)return Promise.reject(new Error('grande'));
  return readFile(file).then(function(raw){
    if(file.type==='image/svg+xml'&&raw.length<500000)return{orig:raw,name:file.name};
    return loadImg(raw).then(function(im){var w=im.naturalWidth||512,h=im.naturalHeight||512;var orig=(Math.max(w,h)<=512&&raw.length<500000)?raw:raster(im,512).url;return{orig:orig,name:file.name};});
  });
}
function extOf(u){var m=/^data:(image\/[a-z+.-]+)/i.exec(u||'');var map={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/svg+xml':'svg'};return(m&&map[m[1].toLowerCase()])||'png';}
function download(u,name){var a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();}
function norm(s){return(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sig(u){return u.length+'|'+u.slice(-40);}
function uid(){return 'img-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);}
function fileErr(e){return e&&e.message==='grande'?'La imagen es demasiado grande.':'Formato no compatible. Usa PNG, SVG, JPG o WebP.';}
function looksImg(v){return typeof v==='string'&&v.length>100&&v.trim().indexOf('data:image')===0;}
function dataURLtoBlob(u){
  var m=/^data:([^;,]+)(;base64)?,/.exec(u);var mime=m?m[1]:'image/png';
  var data=u.slice(u.indexOf(',')+1);
  if(u.indexOf('base64')>-1){var bin=atob(data);var arr=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);return new Blob([arr],{type:mime});}
  return new Blob([decodeURIComponent(data)],{type:mime});
}

/* ---------- Supabase ---------- */
var sbCfg=null,sessionKey=null;
function jwtRole(tok){try{var p=JSON.parse(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));return p.role;}catch(e){return null;}}
function isBadSbUrl(u){return!u||/^https:\/\/x+\.supabase\.co\/?$/i.test(u)||/(^|[.\/])(tu|your|example)[-.]/i.test(u);}
function findCreds(text){
  if(!text)return null;
  var urls=text.match(/https:\/\/[a-z0-9-]+\.supabase\.co/ig)||[];
  var url=null;
  for(var u=0;u<urls.length;u++){if(!isBadSbUrl(urls[u])){url=urls[u];break;}}
  if(!url)url=SB_URL_DEFAULT;
  var keys=text.match(/eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{4,}/g)||[];
  for(var i=0;i<keys.length;i++)if(jwtRole(keys[i])==='anon')return{url:url.replace(/\/+$/,''),key:keys[i]};
  return null;
}
function scanLocalText(){
  var txt='';
  Array.prototype.forEach.call(document.scripts,function(s){if(s.textContent)txt+=s.textContent+'\n';});
  try{for(var i=0;i<localStorage.length;i++){var v=localStorage.getItem(localStorage.key(i));if(v&&v.indexOf('eyJ')>-1&&v.length<30000)txt+=v+'\n';}}catch(e){}
  return txt;
}
function getCreds(){
  if(sbCfg)return Promise.resolve(sbCfg);
  try{var c=JSON.parse(localStorage.getItem('platre_sb_cfg')||'null');if(c&&c.key&&!isBadSbUrl(c.url)){sbCfg=c;return Promise.resolve(c);}if(c&&isBadSbUrl(c.url)){try{localStorage.removeItem('platre_sb_cfg');}catch(e2){}}}catch(e){}
  var f=findCreds(scanLocalText());
  if(f){sbCfg=f;try{localStorage.setItem('platre_sb_cfg',JSON.stringify(f));}catch(e){}return Promise.resolve(f);}
  var srcs=Array.prototype.slice.call(document.scripts).map(function(s){return s.src;}).filter(function(u){return u&&u.indexOf(location.origin)===0;});
  var chain=Promise.resolve(null);
  srcs.forEach(function(u){chain=chain.then(function(found){if(found)return found;return fetch(u).then(function(r){return r.text();}).then(function(t){return findCreds(t);}).catch(function(){return null;});});});
  return chain.then(function(found){
    if(found){sbCfg=found;try{localStorage.setItem('platre_sb_cfg',JSON.stringify(found));}catch(e){}return found;}
    return fetch(new URL('admin.html',location.href).href,{cache:'no-cache'}).then(function(r){return r.text();}).then(function(html){
      var g=findCreds(html);
      if(g){sbCfg=g;try{localStorage.setItem('platre_sb_cfg',JSON.stringify(g));}catch(e){}}
      return g;
    }).catch(function(){return null;});
  });
}
function getSession(){
  try{
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i),v=localStorage.getItem(k);
      if(!v||v.indexOf('access_token')<0||v.length>30000)continue;
      var o=JSON.parse(v);
      var s=o&&(o.currentSession||o.session||o);
      if(s&&s.access_token){sessionKey=k;return s;}
    }
  }catch(e){}
  return null;
}
function persistSession(s){if(sessionKey){try{localStorage.setItem(sessionKey,JSON.stringify(s));}catch(e){}}}
function freshToken(force){
  var s=getSession();
  if(!s)return Promise.resolve(null);
  var now=Math.floor(Date.now()/1000);
  if(!force&&s.expires_at&&s.expires_at>now+60)return Promise.resolve(s.access_token);
  if(!s.refresh_token)return Promise.resolve(s.expires_at&&s.expires_at>now?s.access_token:null);
  return getCreds().then(function(c){
    if(!c)return null;
    return fetch(c.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:s.refresh_token})})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(j){
      if(j&&j.access_token){
        var merged={};for(var k in s)merged[k]=s[k];for(var k2 in j)merged[k2]=j[k2];
        persistSession(merged);
        return j.access_token;
      }
      return null;
    }).catch(function(){return null;});
  });
}
function sbHeaders(c,token,json){var h={apikey:c.key,Authorization:'Bearer '+(token||c.key)};if(json)h['Content-Type']='application/json';return h;}
function sbGetRows(){
  return getCreds().then(function(c){
    if(!c)return null;
    return fetch(c.url+'/rest/v1/site_media?select=id,data,updated_at&id=in.(logo,slots,library,extra_services,extra_gallery,svc_content)',{headers:sbHeaders(c),cache:'no-store'})
    .then(function(r){if(r.status===404)return{missing:true};return r.ok?r.json():null;})
    .then(function(rows){if(!rows||rows.missing)return rows;var m={};rows.forEach(function(r){m[r.id]=r;});return m;})
    .catch(function(){return null;});
  });
}
function sbUpsert(id,data,token){
  return getCreds().then(function(c){
    if(!c)throw new Error('nocreds');
    var h=sbHeaders(c,token,true);h.Prefer='resolution=merge-duplicates,return=minimal';
    return fetch(c.url+'/rest/v1/site_media',{method:'POST',headers:h,body:JSON.stringify([{id:id,data:data,updated_at:new Date().toISOString()}])})
    .then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(r.status+':'+t);});});
  });
}
function sbUpload(path,blob,token){
  return getCreds().then(function(c){
    if(!c)throw new Error('nocreds');
    var h=sbHeaders(c,token);h['Content-Type']=blob.type||'application/octet-stream';h['x-upsert']='true';
    return fetch(c.url+'/storage/v1/object/site-images/'+path,{method:'POST',headers:h,body:blob})
    .then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(r.status+':'+t);});});
  });
}
function publicUrl(path,v){return(sbCfg?sbCfg.url:SB_URL_DEFAULT)+'/storage/v1/object/public/site-images/'+path+'?v='+(v||1);}
function gatherOld(){
  var out=[],seen={};
  function push(key,url){if(!url||key==null)return;key=String(key);if(!key||seen[key])return;seen[key]=1;out.push({key:key,url:url});}
  function extract(o,fb){
    if(!o||typeof o!=='object')return;
    var idf=['id','key','slot','slotKey','imgKey','name','target'],uf=['img','image','data','dataURL','url','src','photo','value'],idk=null,url=null;
    Object.keys(o).forEach(function(p){var v=o[p];if(looksImg(v)){if(!url||uf.indexOf(p)>-1)url=v.trim();}else if(typeof v==='string'&&idf.indexOf(p)>-1&&!idk)idk=v;});
    if(url)push(idk||fb,url);
    Object.keys(o).forEach(function(p){var v=o[p];if(v&&typeof v==='object')extract(v,idk||fb);else if(looksImg(v)&&!url)push(idk||p,v.trim());});
  }
  try{
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);
      if(k===KEY||k===SLOTS_KEY||k===EXTRAS_KEY||k===SVC_KEY||k===REMOTE_KEY||k==='site_texts'||k.indexOf('platre_')===0||k.indexOf('sb-')===0)continue;
      var v=localStorage.getItem(k);if(!v||v.indexOf('data:image')<0)continue;
      if(looksImg(v)){push(k,v.trim());continue;}
      try{var o=JSON.parse(v);if(o&&typeof o==='object')Object.keys(o).forEach(function(p){var val=o[p];if(looksImg(val))push(p,val.trim());else if(val&&typeof val==='object')extract(val,p);});}catch(e){}
    }
  }catch(e){}
  return Promise.resolve(out);
}
function slotFor(key){var k=norm(key);for(var i=0;i<ALIAS.length;i++)if(ALIAS[i][0].test(k))return ALIAS[i][1];return null;}

/* ============================================================
MODO WEB
============================================================ */
if(!IS_ADMIN){
  (function injectPreHide(){
    if(document.getElementById('al-prehide'))return;
    var st=document.createElement('style');st.id='al-prehide';
    st.textContent=
      'html:not(.al-logo-ready) [class*="logo" i] img,html:not(.al-logo-ready) [class*="logo" i] svg,html:not(.al-logo-ready) [class*="brand" i] img,html:not(.al-logo-ready) [class*="brand" i] svg,html:not(.al-logo-ready) header img,html:not(.al-logo-ready) header svg,html:not(.al-logo-ready) img[class*="logo" i],html:not(.al-logo-ready) svg[class*="logo" i]{visibility:hidden!important}'+
      'html:not(.al-logo-ready) [class*="logo" i],html:not(.al-logo-ready) [class*="brand" i]{background-color:transparent!important;background-image:none!important}';
    (document.head||document.documentElement).appendChild(st);
  })();
    (function injectMobileCSS(){
    if(document.getElementById('al-mobile'))return;
    var st=document.createElement('style');st.id='al-mobile';
    st.textContent=
      '@media (max-width:700px){'+
      '[data-arij-slot]:not([data-arij-slot="__logo"]){display:block!important;visibility:visible!important;opacity:1!important;min-height:120px!important}'+
      '[data-arij-slot]:not([data-arij-slot="__logo"]) img{display:block!important;visibility:visible!important;opacity:1!important;object-fit:cover!important;width:100%!important;height:100%!important;min-height:120px!important}'+
      '}';
    (document.head||document.documentElement).appendChild(st);
  })();
  function markReady(){document.documentElement.classList.add('al-logo-ready');}
  setTimeout(markReady,1500);

  var snaps=new Map(),favLink=null,favOrig=null,favMade=false,appliedOnce=false,sched=null,remoteCache=null;
  var libWeb=[],slotsWeb={};
  var svcTplHTML=null,galTplHTML=null,lbEl=null;
  try{remoteCache=JSON.parse(localStorage.getItem(REMOTE_KEY)||'null');}catch(e){}

  function setAttr(el,n,v){if(v==null)el.removeAttribute(n);else el.setAttribute(n,v);}
  function snap(el){if(snaps.has(el))return;snaps.set(el,{css:el.style.cssText,src:el.getAttribute('src'),srcset:el.getAttribute('srcset'),sizes:el.getAttribute('sizes')});}
  function unpaint(el){
    var sn=snaps.get(el);if(!sn)return;
    el.style.cssText=sn.css;
    if(el.tagName==='IMG'){setAttr(el,'src',sn.src);setAttr(el,'srcset',sn.srcset);setAttr(el,'sizes',sn.sizes);var p=el.parentElement;if(p&&p.tagName==='PICTURE')p.querySelectorAll('source').forEach(function(so){setAttr(so,'srcset',sn.srcset);});}
    if(el.__arijIm){el.__arijIm.remove();el.__arijIm=null;}
    if(el.__arijImgs){el.__arijImgs.forEach(function(o){setAttr(o.im,'src',o.src);setAttr(o.im,'srcset',o.srcset);o.im.style.objectFit=o.fit;});el.__arijImgs=null;}
    el.querySelectorAll('[data-arij-hide]').forEach(function(ch){ch.style.display='';delete ch.dataset.arijHide;});
    delete el.dataset.arijSlot;delete el.dataset.arijSig;delete el.dataset.arijText;delete el.dataset.arijDetail;delete el.dataset.arijBroken;
    snaps.delete(el);
  }
  function q(sel){return Array.prototype.slice.call(document.querySelectorAll(sel));}
  function box(n){try{return n.getBoundingClientRect();}catch(e){return{width:0,height:0,top:0,bottom:0};}}
  function big(n,w,h){var r=box(n);return r.width>=(w||100)&&r.height>=(h||60);}
  function clsOf(n){return(n.className&&n.className.toString)?n.className.toString():'';}
  function shown(n){try{var cs=getComputedStyle(n);return cs.display!=='none'&&cs.visibility!=='hidden';}catch(e){return false;}}
  function broken(im){return im.tagName==='IMG'&&im.complete&&im.naturalWidth===0;}
  function isMobile(){return window.innerWidth<700;}
  function cleanBroken(){
    q('img').forEach(function(im){
      if(im.dataset.arijHide)return;
      if(im.dataset.arijSlot)return;
      if(broken(im)&&shown(im)){snap(im);im.style.display='none';im.dataset.arijBroken='1';}
    });
  }
  function hideMobileInstallBanner(){
    var small=isMobile();
    var rx=/Installez l.application|Installer Plâtre/i;
    q('[data-arij-banner]').forEach(function(el){
      var t=(el.textContent||'').trim();
      if(!(t.length<=260&&rx.test(t))){el.removeAttribute('data-arij-banner');el.style.display='';}
    });
    q('div,section,aside,form').forEach(function(el){
      if(el.closest('#arij-logo-mod'))return;
      var t=(el.textContent||'').trim();
      if(t.length>260||!rx.test(t))return;
      if(el.querySelector('section,article,nav,header,footer'))return;
      var target=el;var p=el.parentElement,hops=0;
      while(p&&p!==document.body&&hops<4){
        var pt=(p.textContent||'').trim();
        if(pt.length<=260&&rx.test(pt)&&!p.querySelector('section,article,nav,header,footer')){target=p;p=p.parentElement;hops++;}
        else break;
      }
      target.setAttribute('data-arij-banner','1');
      target.style.display=small?'none':'';
    });
  }
  function brandRoots(footer){
    var roots=new Set(),zones=q('header, nav');
    if(footer)zones=zones.concat(q('footer'));
    zones.forEach(function(z){z.querySelectorAll('[class*="logo" i],[class*="brand" i]').forEach(function(el){roots.add(el);});z.querySelectorAll('a').forEach(function(a){if(/platre|expert/i.test(a.textContent||''))roots.add(a);});});
    q('[class*="logo" i]').forEach(function(el){roots.add(el);});
    return roots;
  }
  function iconTargets(){var out=[],seen=new Set();brandRoots(true).forEach(function(r){var icon=r.tagName==='IMG'?r:r.querySelector('img,svg');if(icon&&!seen.has(icon)){seen.add(icon);out.push(icon);}});return out;}
  function textTargets(footer){
    var map=new Map();
    brandRoots(footer).forEach(function(r){
      [r].concat(Array.prototype.slice.call(r.querySelectorAll('*'))).forEach(function(el){
        var t=(el.textContent||'').trim(),leaf=el.children.length===0;
        if(leaf||el.tagName==='A'){if(/^pl[aâ]tre$/i.test(t))map.set(el,'c1');else if(/^expert$/i.test(t))map.set(el,'c2');else if(leaf&&/^(pl[aâ]tre)\s+(expert)$/i.test(t))map.set(el,'split');}
      });
      if(r.tagName==='A'&&/^pl[aâ]tre$/i.test((r.textContent||'').trim())&&r.parentElement)r.parentElement.querySelectorAll('a').forEach(function(a){if(/^expert$/i.test((a.textContent||'').trim()))map.set(a,'c2');});
    });
    return map;
  }
  function currentLogo(){var s=readLogo();if(s)return s;if(remoteCache&&remoteCache.logo&&remoteCache.logo.data&&remoteCache.logo.data.img)return remoteCache.logo.data;return null;}
  function applyLogoSync(){
    var s=currentLogo();
    var want=s?sig(s.img||'')+'|'+s.h+'|'+s.circle+'|'+s.rmBg:'none';
    iconTargets().forEach(function(el){
      if(!s||!s.img){if(el.dataset.arijSlot==='__logo')unpaint(el);return;}
      if(el.dataset.arijSlot==='__logo'&&el.dataset.arijSig===want)return;
      snap(el);
      if(el.tagName==='IMG'){
        el.removeAttribute('srcset');el.removeAttribute('sizes');
        var p=el.parentElement;if(p&&p.tagName==='PICTURE')p.querySelectorAll('source').forEach(function(so){so.removeAttribute('srcset');});
        el.src=s.img;if(!el.alt)el.alt='Plâtre Expert';
        el.style.width=(s.h||40)+'px';el.style.height=(s.h||40)+'px';
        el.style.objectFit=s.circle?'cover':'contain';el.style.borderRadius=s.circle?'50%':'0';
        if(s.rmBg){el.style.background='transparent';var pp=el.parentElement;if(pp&&pp!==document.body){snap(pp);pp.style.background='transparent';}}
      }else{
        el.style.display='none';
        var im=el.__arijIm;if(!im){im=document.createElement('img');im.alt='Plâtre Expert';el.parentNode.insertBefore(im,el.nextSibling);el.__arijIm=im;}
        im.src=s.img;
        im.style.cssText='width:'+(s.h||40)+'px;height:'+(s.h||40)+'px;object-fit:'+(s.circle?'cover':'contain')+';border-radius:'+(s.circle?'50%':'0')+';display:inline-block;vertical-align:middle;background:transparent;';
        if(s.rmBg){var pp2=el.parentNode;if(pp2&&pp2!==document.body){snap(pp2);pp2.style.background='transparent';}}
      }
      el.dataset.arijSlot='__logo';el.dataset.arijSig=want;
    });
    if(s&&s.img&&s.fav!==false){
      if(!favLink){favLink=document.querySelector('link[rel~="icon"]');if(favLink)favOrig=favLink.getAttribute('href');else{favLink=document.createElement('link');favLink.rel='icon';document.head.appendChild(favLink);favMade=true;}}
      if(favLink.getAttribute('href')!==s.img)favLink.href=s.img;
    }else if(favLink){if(favMade)favLink.remove();else setAttr(favLink,'href',favOrig);favLink=null;favMade=false;}
    textTargets(s&&s.textFooter).forEach(function(kind,el){
      var col=s&&s.textOn?(kind==='c1'?(s.c1||DEF.c1):kind==='c2'?(s.c2||DEF.c2):'split'):'none';
      if(col==='none'){if(el.dataset.arijText)unpaint(el);return;}
      if(el.dataset.arijText===col)return;
      snap(el);
      if(kind==='split'){var m=/^(pl[aâ]tre)(\s+)(expert)$/i.exec((el.textContent||'').trim());if(m)el.innerHTML='<span style="color:'+(s.c1||DEF.c1)+'">'+m[1]+'</span>'+m[2]+'<span style="color:'+(s.c2||DEF.c2)+'">'+m[3]+'</span>';}
      else el.style.color=col;
      el.dataset.arijText=col;
    });
    appliedOnce=true;
    markReady();
  }
  function cardOf(el){
    var c=el.closest('article, li');
    if(c)return c;
    var n=el;
    while(n&&n!==document.body){
      var cls=clsOf(n);
      if(/card|service|svc|work|project|tile|galer|gallery/i.test(cls)&&!/media|thumb|icon|visual|image|img/i.test(cls)&&n.querySelector(HEADINGS))return n;
      n=n.parentElement;
    }
    return null;
  }
  function galleryImgIn(card){
    var imgs=Array.prototype.slice.call(card.querySelectorAll('img'));
    for(var i=0;i<imgs.length;i++){if(shown(imgs[i])||broken(imgs[i]))return imgs[i];}
    var svgs=Array.prototype.slice.call(card.querySelectorAll('svg'));
    for(var j=0;j<svgs.length;j++){if(shown(svgs[j])&&big(svgs[j],60,40))return svgs[j];}
    return null;
  }
  function mediaOf(el,slot){
    if(!el)return null;
    var t=el.tagName.toLowerCase();
    if(t==='picture')return el.querySelector('img')||el;
    if(t==='img'){if(GALLERY_IDS[slot])return el;if(big(el,60,40)||broken(el))return el;return null;}
    if(t==='svg')return el;
    if(slot==='paint_cans')return el;
    var card=cardOf(el)||el;
    if(GALLERY_IDS[slot]){var gi=galleryImgIn(card);if(gi)return gi;}
    var cands=Array.prototype.slice.call(card.querySelectorAll(VISUAL));
    for(var i=0;i<cands.length;i++){var c=cands[i];if(c.querySelector(HEADINGS))continue;if(big(c))return c;}
    var all=Array.prototype.slice.call(card.querySelectorAll('*'));
    for(var j=0;j<all.length;j++){
      var n=all[j];if(n.querySelector(HEADINGS))continue;
      var cs=getComputedStyle(n);
      if(cs.backgroundImage&&cs.backgroundImage!=='none'&&big(n))return n;
    }
    var kids=Array.prototype.slice.call(card.children);
    for(var k=0;k<kids.length;k++){var kk=kids[k];if(kk.querySelector(HEADINGS))continue;if(/^(div|figure|span|picture|a)$/i.test(kk.tagName)&&big(kk,80,50))return kk;}
    var imgs=Array.prototype.slice.call(card.querySelectorAll('img'));
    for(var m=0;m<imgs.length;m++)if(big(imgs[m])||broken(imgs[m]))return imgs[m];
    var fc=card.firstElementChild;
    if(fc&&/^(div|figure|picture|a)$/i.test(fc.tagName)&&!fc.querySelector(HEADINGS))return fc;
    var anyIm=card.querySelector('img');
    if(anyIm)return anyIm;
    return null;
  }
  function byTitle(secId,titles){
    var sec=document.getElementById(secId)||document.querySelector('[id*="'+secId+'"]');
    if(!sec||!titles)return[];
    var out=[];
    sec.querySelectorAll('h1,h2,h3,h4,h5,figcaption,strong,b').forEach(function(h){
      if(h.querySelector('img,svg'))return;
      var t=norm(h.textContent);
      for(var i=0;i<titles.length;i++)if(t&&t.indexOf(titles[i])>-1){out.push(h.closest('article,li,[class*="card"],[class*="work"],[class*="galer"]')||h.parentElement);break;}
    });
    return out;
  }
  function imgsByAlt(titles){
    var out=[];
    q('img').forEach(function(im){
      var a=norm(im.getAttribute('alt')||'');
      if(!a)return;
      for(var i=0;i<titles.length;i++)if(a.indexOf(titles[i])>-1){out.push(im);break;}
    });
    return out;
  }
  function targetsForSlot(slot){
    var def=null;for(var i=0;i<SLOTS.length;i++)if(SLOTS[i].id===slot)def=SLOTS[i];
    var els=q('[data-img="'+slot+'"],[data-slot="'+slot+'"],[data-image="'+slot+'"]');
    if(slot==='hero')els=els.concat(q('#inicio [class*="art"],#inicio [class*="visual"],#inicio [class*="illustration"],#inicio [class*="media"],#inicio svg'));
    else if(slot==='painter')els=els.concat(q('#sobre svg,#sobre [class*="circle"],#sobre img'));
    else if(slot==='paint_cans')els=els.concat(q('[class*="banner"],[class*="material"],[class*="materiaux"],[class*="materiales"]'));
    else if(def&&def.titles){
      els=els.concat(q('[data-service*="'+slot+'"],[data-id*="'+slot+'"],[id*="'+slot+'"],[class*="'+slot+'"]'));
      if(GALLERY_IDS[slot]){els=els.concat(imgsByAlt(def.titles));els=els.concat(byTitle('galeria',def.titles));}
      if(!els.length)els=byTitle(GALLERY_IDS[slot]?'galeria':'servicios',def.titles);
    }
    var seen=new Set(),out=[];
    els.forEach(function(el){
      if(!el||el.tagName==='SOURCE')return;
      var media=mediaOf(el,slot);
      if(!media||seen.has(media))return;
      if(media.dataset&&media.dataset.arijSlot==='__logo')return;
      seen.add(media);out.push(media);
    });
    return out;
  }
  function paint(el,url,slot){
    var s=sig(url);
    if(el.dataset.arijSlot===slot&&el.dataset.arijSig===s&&!(el.tagName==='IMG'&&broken(el)))return;
    snap(el);
    if(el.tagName==='IMG'){
      el.removeAttribute('srcset');el.removeAttribute('sizes');
      var p=el.parentElement;if(p&&p.tagName==='PICTURE')p.querySelectorAll('source').forEach(function(so){so.removeAttribute('srcset');});
      el.src=url;
      if(!el.getAttribute('alt'))el.alt='Plâtre Expert';
      el.style.objectFit='cover';el.style.width='100%';el.style.height='100%';el.style.display='block';
      if(isMobile())el.style.minHeight='150px';
      delete el.dataset.arijBroken;
    }else if(el.tagName.toLowerCase()==='svg'){
      el.style.display='none';
      var im=el.__arijIm;
      if(!im){im=document.createElement('img');im.alt='';im.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;';el.parentNode.insertBefore(im,el.nextSibling);el.__arijIm=im;}
      im.src=url;
      if(isMobile())im.style.minHeight='150px';
    }else{
      el.style.backgroundImage='url("'+url+'")';
      el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.style.backgroundRepeat='no-repeat';
      el.style.display='block';
      if(box(el).height<40||isMobile())el.style.minHeight='150px';
      var bigs=[];
      Array.prototype.slice.call(el.querySelectorAll('img')).forEach(function(im2){
        if(big(im2)||broken(im2)){bigs.push({im:im2,src:im2.getAttribute('src'),srcset:im2.getAttribute('srcset'),fit:im2.style.objectFit});im2.removeAttribute('srcset');im2.src=url;im2.style.objectFit='cover';im2.style.width='100%';im2.style.height='100%';im2.style.display='block';delete im2.dataset.arijBroken;}
      });
      el.__arijImgs=bigs;
      Array.prototype.slice.call(el.querySelectorAll('*')).forEach(function(ch){
        if(ch.dataset.arijHide)return;
        var r=box(ch);if(!r.width||!r.height)return;
        if(r.width<=120&&r.height<=120&&(!!ch.querySelector('img,svg')||(ch.textContent||'').trim().length<=4)){ch.dataset.arijHide='1';ch.style.display='none';}
      });
    }
    el.dataset.arijSlot=slot;el.dataset.arijSig=s;
  }
  function paintSlot(slot,url){
    var targets=targetsForSlot(slot);
    q('[data-arij-slot="'+slot+'"]').forEach(function(el){
      if(el.dataset.arijDetail||el.dataset.arijExtra)return;
      if(targets.indexOf(el)<0)unpaint(el);
    });
    targets.forEach(function(el){
      if(!url){if(el.dataset.arijSlot===slot)unpaint(el);return;}
      var card=el.closest('article,li,[class*="card"]');
      if(card&&card!==el&&card.dataset.arijSlot===slot&&!card.dataset.arijDetail)unpaint(card);
      paint(el,url,slot);
    });
  }
  function slotByHeading(txt){
    var t=norm(txt);
    for(var i=0;i<SLOTS.length;i++){
      var titles=SLOTS[i].titles;if(!titles)continue;
      for(var j=0;j<titles.length;j++)if(t.indexOf(titles[j])>-1)return SLOTS[i].id;
    }
    return null;
  }
  function resolveSlotUrl(slot){
    var lid=slotsWeb[slot];
    if(lid){for(var i=0;i<libWeb.length;i++)if(libWeb[i].id===lid)return libWeb[i].url;}
    var remote=(remoteCache&&remoteCache.slots&&remoteCache.slots.data)||{};
    if(remote[slot]&&remote[slot].path)return publicUrl(remote[slot].path,remote[slot].v);
    return null;
  }
  function resolveContent(id){
    var local=readSvcContent();
    if(local&&local[id])return local[id];
    var rem=(remoteCache&&remoteCache.svc_content&&remoteCache.svc_content.data)||null;
    if(rem&&rem[id])return rem[id];
    return null;
  }
  function detailMediaFor(h){
    var hb=box(h);if(!hb.width)return null;
    var c=h.parentElement,depth=0;
    while(c&&c!==document.body&&depth<7){
      var best=null,area=0;
      var nodes=c.querySelectorAll('*');
      for(var i=0;i<nodes.length;i++){
        var n=nodes[i];
        if(n===h||n.contains(h))continue;
        if(n.querySelector(HEADINGS))continue;
        var r=box(n);
        var t=n.tagName.toLowerCase(),cs=getComputedStyle(n),cls=clsOf(n);
        var isImg=t==='img'||t==='picture';
        if(!r.width&&!isImg)continue;
        if(r.bottom>hb.top+10)continue;
        if(!isImg&&(r.width<hb.width*0.72||r.height<50))continue;
        var visual=isImg||t==='svg'||(cs.backgroundImage&&cs.backgroundImage!=='none')||/media|thumb|visual|cover|photo|image|img|hero|banner/i.test(cls)||(cs.backgroundColor&&cs.backgroundColor!=='transparent'&&cs.backgroundColor!=='rgba(0, 0, 0, 0)');
        if(!visual)continue;
        var a=Math.max(r.width,1)*Math.max(r.height,1);
        if(isImg&&broken(n))a=1e9;
        if(a>area){area=a;best=n;}
      }
      if(best)return best.tagName==='PICTURE'?(best.querySelector('img')||best):best;
      c=c.parentElement;depth++;
    }
    return null;
  }
  function applyDetailContent(h,slot){
    var cont=resolveContent(slot);
    if(!cont)return;
    var node=h.parentElement,depth=0,modalC=null;
    while(node&&node!==document.body&&depth<6){
      if(node.querySelector('ul')&&node.querySelector('p')){modalC=node;break;}
      node=node.parentElement;depth++;
    }
    if(!modalC)return;
    if(cont.desc!=null&&cont.desc!==''){
      var p=modalC.querySelector('p');
      if(p&&p.textContent!==cont.desc)p.textContent=cont.desc;
    }
    if(cont.bullets&&cont.bullets.length){
      var ul=modalC.querySelector('ul');
      if(ul&&ul.textContent.trim()!==cont.bullets.join(' ')){
        ul.replaceChildren();
        cont.bullets.forEach(function(b){var li=document.createElement('li');li.textContent=b;ul.appendChild(li);});
      }
    }
  }
  function applyDetail(){
    var hs=q('h1,h2,h3,h4,h5');
    for(var i=0;i<hs.length;i++){
      var h=hs[i];
      var slot=slotByHeading(h.textContent);if(!slot)continue;
      var media=detailMediaFor(h);if(!media)continue;
      if(media.dataset.arijSlot==='__logo'||media.dataset.arijExtra)continue;
      var url=resolveSlotUrl(slot);
      if(url){paint(media,url,slot);media.dataset.arijDetail='1';}
      else if(media.dataset.arijDetail)unpaint(media);
      applyDetailContent(h,slot);
    }
  }
  function servicesGrid(){
    var sec=document.getElementById('servicios')||document.querySelector('[id*="servic"]');
    if(!sec)return null;
    var card=sec.querySelector('article,[class*="card"]');
    return card?card.parentElement:null;
  }
  function galleryGrid(){
    var sec=document.getElementById('galeria')||document.querySelector('[id*="galer"]');
    if(!sec)return null;
    var card=sec.querySelector('article,[class*="card"],figure');
    return card?card.parentElement:null;
  }
  function captureTemplates(){
    if(!svcTplHTML){var sg=servicesGrid();var c=sg&&sg.querySelector('article,[class*="card"]');if(c)svcTplHTML=c.outerHTML;}
    if(!galTplHTML){var gg=galleryGrid();var c2=gg&&gg.querySelector('article,[class*="card"],figure');if(c2)galTplHTML=c2.outerHTML;}
  }
  function fromHTML(html){var d=document.createElement('div');d.innerHTML=html;return d.firstElementChild;}
  function stripClone(c){
    c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach(function(n){n.removeAttribute('id');});
    [c].concat(Array.prototype.slice.call(c.querySelectorAll('*'))).forEach(function(n){
      ['arijSlot','arijSig','arijDetail','arijExtra','arijHide','arijBroken'].forEach(function(k){delete n.dataset[k];});
    });
    c.querySelectorAll('[data-arij-hide]').forEach(function(n){n.style.display='';});
    return c;
  }
  function currentExtras(){
    var local=readExtras();
    if(local&&((local.services&&local.services.length)||(local.gallery&&local.gallery.length)))return{services:local.services||[],gallery:local.gallery||[]};
    if(remoteCache){
      var s=(remoteCache.extra_services&&remoteCache.extra_services.data)||[];
      var g=(remoteCache.extra_gallery&&remoteCache.extra_gallery.data)||[];
      if((s&&s.length)||(g&&g.length))return{services:s,gallery:g};
    }
    return{services:[],gallery:[]};
  }
  function resolveExtraImg(it){
    if(it.img)return it.img;
    if(!it.imgId)return null;
    for(var i=0;i<libWeb.length;i++)if(libWeb[i].id===it.imgId)return libWeb[i].url;
    var remote=(remoteCache&&remoteCache.library&&remoteCache.library.data)||[];
    for(var j=0;j<remote.length;j++)if(remote[j].id===it.imgId&&remote[j].path)return publicUrl(remote[j].path,remote[j].v||remote[j].ts);
    return null;
  }
  function waLinkFor(title){
    var txt='Bonjour, je souhaite un devis pour le service : '+title;
    return 'https://wa.me/'+WA_PHONE+'?text='+encodeURIComponent(txt);
  }
  function openLightbox(url,title){
    if(!lbEl){
      lbEl=document.createElement('div');
      lbEl.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(10,12,20,.9);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;padding:20px;cursor:zoom-out';
      var im=document.createElement('img');im.style.cssText='max-width:92vw;max-height:82vh;object-fit:contain;border-radius:10px';lbEl.appendChild(im);
      var cap=document.createElement('div');cap.style.cssText='color:#fff;font:600 15px system-ui,sans-serif;text-align:center';lbEl.appendChild(cap);
      lbEl.addEventListener('click',function(){lbEl.style.display='none';});
      document.body.appendChild(lbEl);
    }
    lbEl.children[0].src=url;lbEl.children[1].textContent=title||'';
    lbEl.style.display='flex';
  }
  function openServiceModal(it){
    var cont=resolveContent(it.id)||{};
    var url=resolveExtraImg(it);
    var ov=document.createElement('div');
    ov.style.cssText='position:fixed;inset:0;z-index:99997;background:rgba(13,27,46,.55);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;padding:16px';
    var bx=document.createElement('div');
    bx.style.cssText='background:#fff;border-radius:18px;max-width:560px;width:100%;max-height:86vh;overflow:auto;position:relative;box-shadow:0 30px 80px rgba(13,27,46,.35)';
    if(url){var ban=document.createElement('div');ban.style.cssText='height:200px;background:url("'+url+'") center/cover no-repeat';bx.appendChild(ban);}
    var body=document.createElement('div');body.style.cssText='padding:20px 22px';
    var t=document.createElement('h3');t.textContent=it.title||'';t.style.cssText='font:800 20px/1.2 system-ui,sans-serif;margin:0 0 10px;color:#12233d';body.appendChild(t);
    var dsc=cont.desc||it.desc||'';
    if(dsc){var d=document.createElement('p');d.textContent=dsc;d.style.cssText='color:#475569;font:400 14px/1.6 system-ui,sans-serif;margin:0 0 12px';body.appendChild(d);}
    var bl=cont.bullets||it.bullets||[];
    if(bl.length){
      var ul=document.createElement('ul');ul.style.cssText='margin:0 0 14px;padding-left:18px;color:#475569;font:400 14px/1.7 system-ui,sans-serif';
      bl.forEach(function(b){var li=document.createElement('li');li.textContent=b;ul.appendChild(li);});
      body.appendChild(ul);
    }
    var a=document.createElement('a');a.href=waLinkFor(it.title||'service');a.target='_blank';a.rel='noopener';
    a.textContent='Demander un devis pour ce service';
    a.style.cssText='display:inline-block;background:#1f6fd6;color:#fff;font:700 14px system-ui,sans-serif;padding:11px 18px;border-radius:999px;text-decoration:none';
    body.appendChild(a);
    bx.appendChild(body);
    var x=document.createElement('button');x.textContent='×';
    x.style.cssText='position:absolute;top:10px;right:12px;width:36px;height:36px;border-radius:50%;border:0;background:#12233d;color:#fff;font-size:20px;cursor:pointer';
    x.onclick=function(){ov.remove();};
    bx.appendChild(x);
    ov.appendChild(bx);
    ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
    document.body.appendChild(ov);
  }
  function renderExtras(){
    captureTemplates();
    q('[data-arij-extra]').forEach(function(n){n.remove();});
    var ex=currentExtras();
    var sg=servicesGrid();
    if(sg&&svcTplHTML&&ex.services.length){
      ex.services.forEach(function(it){
        var c=stripClone(fromHTML(svcTplHTML));
        var url=resolveExtraImg(it);
        var h=c.querySelector('h3,h4');if(h)h.textContent=it.title||'';
        var p=c.querySelector('p');if(p)p.textContent=it.desc||'';
        var chip=c.querySelector('[class*="icon"],[class*="chip"]');if(chip&&it.icon)chip.textContent=it.icon;
        var im=c.querySelector('img');
        var media=c.querySelector('[class*="media"],[class*="thumb"],[class*="visual"],figure');
        if(url){
          if(im){im.src=url;im.removeAttribute('srcset');im.style.objectFit='cover';im.style.width='100%';im.style.height='100%';im.style.display='block';}
          else if(media){media.style.backgroundImage='url("'+url+'")';media.style.backgroundSize='cover';media.style.backgroundPosition='center';media.style.display='block';if(isMobile())media.style.minHeight='150px';}
        }else{if(im)im.style.display='none';if(media)media.style.backgroundImage='';}
        c.setAttribute('data-arij-extra','service');
        c.style.cursor='pointer';
        c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();openServiceModal(it);},true);
        sg.appendChild(c);
      });
    }
    var gg=galleryGrid();
    if(gg&&galTplHTML&&ex.gallery.length){
      ex.gallery.forEach(function(it){
        var c=stripClone(fromHTML(galTplHTML));
        var url=resolveExtraImg(it);
        var h=c.querySelector('h3,h4,strong,b,figcaption');if(h)h.textContent=it.title||'';
        var tag=c.querySelector('[class*="tag"],[class*="cat"],[class*="badge"]');if(tag&&it.tag)tag.textContent=it.tag;
        var im=c.querySelector('img');
        if(url){
          if(im){im.src=url;im.removeAttribute('srcset');im.style.display='block';im.style.objectFit='cover';im.style.width='100%';im.style.height='100%';}
          else{var m2=c.querySelector('[class*="media"],figure,div');if(m2){m2.style.backgroundImage='url("'+url+'")';m2.style.backgroundSize='cover';m2.style.backgroundPosition='center';m2.style.display='block';if(isMobile())m2.style.minHeight='150px';}}
          c.style.cursor='zoom-in';
          c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();openLightbox(url,it.title);},true);
        }else if(im){im.style.display='none';}
        c.setAttribute('data-arij-extra','gallery');
        gg.appendChild(c);
      });
    }
  }
  function applySlots(){
    var localSlots=readSlots();
    var remote=(remoteCache&&remoteCache.slots&&remoteCache.slots.data)||{};
    slotsWeb=localSlots;
    dbAll().then(function(imgs){
      libWeb=imgs;
      var byId={};imgs.forEach(function(r){byId[r.id]=r;});
      SLOTS.forEach(function(def){
        var url=null,lid=localSlots[def.id],lr=lid&&byId[lid];
        if(lr)url=lr.url;
        else if(remote[def.id]&&remote[def.id].path)url=publicUrl(remote[def.id].path,remote[def.id].v);
        paintSlot(def.id,url);
      });
      applyDetail();
      renderExtras();
      cleanBroken();
    }).catch(function(){
      SLOTS.forEach(function(def){
        var url=(remote[def.id]&&remote[def.id].path)?publicUrl(remote[def.id].path,remote[def.id].v):null;
        paintSlot(def.id,url);
      });
      applyDetail();
      renderExtras();
      cleanBroken();
    });
  }
  function run(){applyLogoSync();applySlots();hideMobileInstallBanner();}
  function applyRemote(){
    sbGetRows().then(function(m){
      if(!m||m.missing)return;
      remoteCache=m;
      try{localStorage.setItem(REMOTE_KEY,JSON.stringify(m));}catch(e){}
      run();
    });
  }
  applyLogoSync();
  cleanBroken();
  hideMobileInstallBanner();
  var mo=new MutationObserver(function(){if(!appliedOnce){applyLogoSync();return;}clearTimeout(sched);sched=setTimeout(run,50);});
  mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','class','style','hidden','aria-hidden']});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){captureTemplates();run();applyRemote();});
  else{captureTemplates();run();applyRemote();}
  window.addEventListener('load',function(){captureTemplates();run();applyRemote();cleanBroken();});
  [300,1000,2500].forEach(function(ms){setTimeout(function(){run();cleanBroken();},ms);});
  if(isMobile()){var mn=0;var miv=setInterval(function(){run();cleanBroken();if(++mn>10)clearInterval(miv);},1200);}
  window.addEventListener('pageshow',function(){run();});
  setInterval(applyRemote,120000);
  var rzT=null;
  function onResize(){clearTimeout(rzT);rzT=setTimeout(function(){hideMobileInstallBanner();run();},200);}
  window.addEventListener('resize',onResize);
  window.addEventListener('orientationchange',onResize);
  var scT=null;
  window.addEventListener('scroll',function(){if(scT)return;scT=setTimeout(function(){scT=null;run();},400);},{passive:true});
  document.addEventListener('click',function(){setTimeout(run,30);setTimeout(run,220);},true);
  window.addEventListener('storage',function(e){if(e.key===KEY||e.key===SLOTS_KEY||e.key===EXTRAS_KEY||e.key===SVC_KEY||e.key==='platre_ping')run();});
   if(bc)bc.onmessage=run;
}

/* ============================================================
MODO ADMIN
============================================================ */
var CSS = ''
+ '#arij-logo-btn{position:fixed;left:18px;bottom:18px;z-index:99990;display:flex;align-items:center;gap:8px;padding:11px 16px;border-radius:999px;background:#fff;color:#12233d;border:1px solid #ffd3e6;box-shadow:0 10px 30px rgba(240,24,121,.28);font:700 14px/1 "Segoe UI",system-ui,sans-serif;cursor:pointer;transition:.18s}'
+ '#arij-logo-btn:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(240,24,121,.4);border-color:#f01879}'
+ '#arij-logo-btn .al-dot{width:9px;height:9px;border-radius:50%;background:#94a3b8}'
+ '#arij-logo-btn .al-dot.ok{background:#16a34a;box-shadow:0 0 7px #16a34a}'
+ '#arij-logo-btn .al-dot.warn{background:#f59e0b;box-shadow:0 0 7px #f59e0b}'
+ '#arij-logo-mod{position:fixed;inset:0;z-index:99991;display:flex;align-items:center;justify-content:center;padding:16px}'
+ '#arij-logo-mod[hidden]{display:none}'
+ '#arij-logo-mod *{box-sizing:border-box;margin:0}'
+ '#arij-logo-mod [hidden]{display:none!important}'
+ '#arij-logo-mod .al-scrim{position:absolute;inset:0;background:rgba(13,27,46,.5);backdrop-filter:blur(2px)}'
+ '#arij-logo-mod .al-panel{position:relative;width:min(980px,100%);max-height:min(90vh,860px);display:flex;flex-direction:column;background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(13,27,46,.35);color:#12233d;font:400 14px/1.5 "Segoe UI",system-ui,sans-serif;animation:alPop .22s cubic-bezier(.2,.9,.3,1.15);overflow:hidden}'
+ '@keyframes alPop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}'
+ '#arij-logo-mod .al-top{display:flex;align-items:center;gap:10px;padding:16px 22px 0}'
+ '#arij-logo-mod .al-top h3{font:800 18px/1.2 "Segoe UI",system-ui,sans-serif;margin-right:auto}'
+ '#arij-logo-mod .al-x{background:none;border:0;font-size:22px;line-height:1;color:#64748b;cursor:pointer;padding:4px 8px;border-radius:8px}'
+ '#arij-logo-mod .al-x:hover{color:#f01879;background:#fff0f7}'
+ '#arij-logo-mod .al-tabs{display:flex;gap:6px;padding:12px 22px 0;border-bottom:1px solid #f1e3ec;flex-wrap:wrap}'
+ '#arij-logo-mod .al-tabs button{font:700 13px/1 "Segoe UI",system-ui,sans-serif;color:#64748b;background:none;border:0;border-bottom:3px solid transparent;padding:10px 14px;cursor:pointer}'
+ '#arij-logo-mod .al-tabs button[aria-selected="true"]{color:#f01879;border-bottom-color:#f01879}'
+ '#arij-logo-mod .al-tabs .n{background:#fff0f7;color:#f01879;border-radius:999px;padding:2px 8px;font-size:11px;margin-left:6px}'
+ '#arij-logo-mod .al-body{overflow:auto;padding:18px 22px 22px;scrollbar-width:thin;scrollbar-color:#f7a8cb #fdf2f8}'
+ '#arij-logo-mod .al-body::-webkit-scrollbar{width:10px}'
+ '#arij-logo-mod .al-body::-webkit-scrollbar-track{background:#fdf2f8}'
+ '#arij-logo-mod .al-body::-webkit-scrollbar-thumb{background:#f7a8cb;border-radius:8px;border:2px solid #fdf2f8}'
+ '#arij-logo-mod .al-body::-webkit-scrollbar-thumb:hover{background:#f01879}'
+ '#arij-logo-mod .al-badge{font:700 11.5px/1 "Segoe UI",system-ui,sans-serif;padding:6px 10px;border-radius:999px;background:#f1f5f9;color:#64748b;white-space:nowrap}'
+ '#arij-logo-mod .al-badge.ok{background:#e8f7ee;color:#16a34a}'
+ '#arij-logo-mod .al-badge.warn{background:#fef3c7;color:#b45309}'
+ '#arij-logo-mod .al-sub{font-size:12.5px;color:#64748b;margin-bottom:14px}'
+ '#arij-logo-mod .al-chips{display:flex;gap:6px;margin-bottom:8px}'
+ '#arij-logo-mod .al-chips button{font:600 12px/1 "Segoe UI",system-ui,sans-serif;color:#64748b;background:#f6f8fb;border:1px solid #e3e8f0;border-radius:8px;padding:6px 11px;cursor:pointer}'
+ '#arij-logo-mod .al-chips button[aria-pressed="true"]{background:#f01879;border-color:#f01879;color:#fff}'
+ '#arij-logo-mod .al-stage{border:1px solid #f1e3ec;border-radius:14px;padding:16px;background:#fff}'
+ '#arij-logo-mod .al-stage[data-bg="dark"]{background:#0d1b2e;border-color:#0d1b2e}'
+ '#arij-logo-mod .al-mock{display:flex;align-items:center;gap:10px;min-height:56px}'
+ '#arij-logo-mod .al-pv{display:grid;place-items:center;min-width:44px}'
+ '#arij-logo-mod .al-pv.checker{background:repeating-conic-gradient(#e9edf3 0 25%,#fff 0 50%) 0 0/12px 12px;border-radius:10px;padding:4px}'
+ '#arij-logo-mod .al-ph{width:40px;height:40px;border:2px dashed #f7a8cb;border-radius:50%;display:grid;place-items:center;font-size:16px}'
+ '#arij-logo-mod .al-word{font:800 18px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.5px;white-space:nowrap}'
+ '#arij-logo-mod .al-word b:last-child{margin-left:5px}'
+ '#arij-logo-mod .al-favrow{display:flex;align-items:center;gap:9px;margin-top:10px;font-size:12px;color:#64748b}'
+ '#arij-logo-mod .al-fav{width:28px;height:28px;border-radius:6px;border:1px solid #e3e8f0;background:#f6f8fb;display:grid;place-items:center;overflow:hidden;font-size:10px;color:#94a3b8}'
+ '#arij-logo-mod .al-dz{margin-top:14px;border:2px dashed #f7a8cb;border-radius:14px;padding:16px;text-align:center;cursor:pointer;transition:.18s;background:#fffafc}'
+ '#arij-logo-mod .al-dz:hover,#arij-logo-mod .al-dz.drag{border-color:#f01879;background:#fff0f7}'
+ '#arij-logo-mod .al-dz strong{font-size:14px}'
+ '#arij-logo-mod .al-dz p{font-size:12px;color:#64748b;margin-top:3px}'
+ '#arij-logo-mod .al-name{font-size:12px;color:#0d9488;margin-top:7px;min-height:16px;word-break:break-all}'
+ '#arij-logo-mod .al-sec{margin-top:16px;padding-top:14px;border-top:1px dashed #f1e3ec}'
+ '#arij-logo-mod .al-sec h4{font:800 11.5px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.8px;text-transform:uppercase;color:#94a3b8;margin-bottom:4px}'
+ '#arij-logo-mod .al-ctl{margin-top:12px}'
+ '#arij-logo-mod .al-ctl label{display:flex;justify-content:space-between;font:600 12.5px/1 "Segoe UI",system-ui,sans-serif;color:#475569;margin-bottom:6px}'
+ '#arij-logo-mod .al-ctl output{color:#f01879;font-weight:800}'
+ '#arij-logo-mod input[type=range]{width:100%;accent-color:#f01879;cursor:pointer}'
+ '#arij-logo-mod .al-colorline{display:flex;gap:8px;align-items:center}'
+ '#arij-logo-mod input[type=color]{width:46px;height:36px;border:1px solid #e3e8f0;border-radius:8px;padding:2px;background:#fff;cursor:pointer;flex:none}'
+ '#arij-logo-mod .al-hex,#arij-logo-mod .al-in{flex:1;min-width:0;font:600 13px/1 "Segoe UI",system-ui,sans-serif;color:#12233d;background:#fff;border:1px solid #e3e8f0;border-radius:8px;padding:9px 10px}'
+ '#arij-logo-mod textarea.al-in{width:100%;font:600 13px/1.5 "Segoe UI",system-ui,sans-serif;color:#12233d;background:#fff;border:1px solid #e3e8f0;border-radius:8px;padding:9px 10px;resize:vertical;display:block}'
+ '#arij-logo-mod .al-hint{font-size:11.5px;color:#94a3b8;margin-top:8px}'
+ '#arij-logo-mod .al-hint.warn{color:#b45309}'
+ '#arij-logo-mod .al-hint.ok{color:#16a34a}'
+ '#arij-logo-mod .al-tg{display:flex;align-items:center;gap:9px;cursor:pointer;font:600 13px/1.2 "Segoe UI",system-ui,sans-serif;color:#475569;margin-top:12px}'
+ '#arij-logo-mod .al-tg input{position:absolute;opacity:0;width:0}'
+ '#arij-logo-mod .al-tk{width:40px;height:22px;border-radius:999px;background:#e3e8f0;position:relative;transition:.18s;flex:none}'
+ '#arij-logo-mod .al-tk::after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);transition:.18s}'
+ '#arij-logo-mod .al-tg input:checked+.al-tk{background:#f01879}'
+ '#arij-logo-mod .al-tg input:checked+.al-tk::after{left:20px}'
+ '#arij-logo-mod .al-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;padding-top:14px;border-top:1px solid #f1e3ec}'
+ '#arij-logo-mod .al-actions.sub{border-top:0;padding-top:0;margin-top:8px}'
+ '#arij-logo-mod .al-btn{font:700 13px/1 "Segoe UI",system-ui,sans-serif;border-radius:11px;padding:10px 15px;cursor:pointer;border:1px solid #e3e8f0;background:#fff;color:#12233d;transition:.16s}'
+ '#arij-logo-mod .al-btn:hover:not(:disabled){transform:translateY(-1px);border-color:#f01879;box-shadow:0 6px 16px rgba(240,24,121,.2)}'
+ '#arij-logo-mod .al-btn:disabled{opacity:.45;cursor:not-allowed}'
+ '#arij-logo-mod .al-btn.primary{background:linear-gradient(135deg,#f01879,#ff5aa0);border-color:transparent;color:#fff;box-shadow:0 6px 18px rgba(240,24,121,.4)}'
+ '#arij-logo-mod .al-btn.save{border:2px solid #f01879;color:#f01879}'
+ '#arij-logo-mod .al-btn.cloud{background:linear-gradient(135deg,#1f6fd6,#29b6d8);border-color:transparent;color:#fff;box-shadow:0 6px 18px rgba(41,182,216,.4)}'
+ '#arij-logo-mod .al-btn.sm{padding:7px 11px;font-size:12px;border-radius:9px}'
+ '#arij-logo-mod .al-btn.danger{color:#e11d48;border-color:#fecdd3}'
+ '#arij-logo-mod .al-msg{font-size:12.5px;margin-top:10px;min-height:18px;color:#64748b}'
+ '#arij-logo-mod .al-msg.ok{color:#16a34a}'
+ '#arij-logo-mod .al-msg.err{color:#e11d48}'
+ '#arij-logo-mod .al-msg button{background:none;border:0;color:#f01879;font:700 12.5px "Segoe UI",system-ui,sans-serif;cursor:pointer;text-decoration:underline;margin-left:6px}'
+ '#arij-logo-mod .al-note{margin-top:12px;font-size:12px;color:#64748b;background:#f8fafc;border-left:3px solid #ffc61a;border-radius:8px;padding:9px 11px}'
+ '#arij-logo-mod .al-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}'
+ '#arij-logo-mod .al-toolbar .al-in{flex:1;min-width:160px}'
+ '#arij-logo-mod select.al-in{flex:0 0 auto;cursor:pointer}'
+ '#arij-logo-mod .al-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px}'
+ '#arij-logo-mod .al-card{border:1px solid #e3e8f0;border-radius:14px;overflow:hidden;background:#fff;transition:.16s;position:relative}'
+ '#arij-logo-mod .al-card:hover{border-color:#f01879;box-shadow:0 8px 22px rgba(240,24,121,.16)}'
+ '#arij-logo-mod .al-card.sel{outline:2px solid #f01879;outline-offset:-2px}'
+ '#arij-logo-mod .al-card .th{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#f6f8fb;cursor:pointer}'
+ '#arij-logo-mod .al-card .cb{position:absolute;top:8px;left:8px;width:20px;height:20px;accent-color:#f01879;cursor:pointer}'
+ '#arij-logo-mod .al-card .use{position:absolute;top:8px;right:8px;font:700 10px/1 "Segoe UI",system-ui,sans-serif;background:#e8f7ee;color:#16a34a;border-radius:999px;padding:4px 8px}'
+ '#arij-logo-mod .al-card .bd{padding:9px 10px}'
+ '#arij-logo-mod .al-card .nm{font:700 12.5px/1.3 "Segoe UI",system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+ '#arij-logo-mod .al-card .mt{font-size:11px;color:#94a3b8;margin:3px 0 7px}'
+ '#arij-logo-mod .al-card select{width:100%;font:600 11px/1.25 "Segoe UI",system-ui,sans-serif;color:#12233d;border:1px solid #e3e8f0;border-radius:8px;padding:6px;background:#fff;margin-bottom:7px;cursor:pointer}'
+ '#arij-logo-mod .al-card .row{display:flex;gap:5px}'
+ '#arij-logo-mod .al-empty{padding:34px;text-align:center;color:#94a3b8;border:1px dashed #e3e8f0;border-radius:14px;font-size:13px}'
+ '#arij-logo-mod .al-empty b{display:block;font-size:26px;margin-bottom:6px}'
+ '#arij-logo-mod .al-row{border:1px solid #e3e8f0;border-radius:12px;padding:10px;margin-bottom:10px;background:#fff}'
+ '#arij-logo-mod .al-row label{display:block;font:600 11px/1 "Segoe UI",system-ui,sans-serif;color:#475569;margin:6px 0 3px}'
+ '#arij-logo-mod .al-row input,#arij-logo-mod .al-row select{width:100%;font:600 13px/1.2 "Segoe UI",system-ui,sans-serif;color:#12233d;background:#fff;border:1px solid #e3e8f0;border-radius:8px;padding:8px 10px}'
+ '#arij-logo-mod .al-row .foot{display:flex;justify-content:flex-end;gap:6px;margin-top:8px}'
+ '#arij-logo-mod .al-drawer{position:absolute;top:0;right:0;bottom:0;width:min(360px,92%);background:#fff;border-left:1px solid #f1e3ec;box-shadow:-16px 0 40px rgba(13,27,46,.18);padding:18px;overflow:auto;animation:alSlide .22s ease;scrollbar-width:thin;scrollbar-color:#f7a8cb #fdf2f8}'
+ '@keyframes alSlide{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}'
+ '#arij-logo-mod .al-drawer img{width:100%;border-radius:12px;background:repeating-conic-gradient(#e9edf3 0 25%,#fff 0 50%) 0 0/12px 12px;margin:10px 0}'
+ '#arij-logo-mod .al-drawer h4{font:800 14px/1.2 "Segoe UI",system-ui,sans-serif}'
+ '#arij-logo-mod .al-kv{font-size:12px;color:#64748b;margin:4px 0}'
+ '#arij-toasts{position:fixed;right:18px;bottom:18px;z-index:99999;display:flex;flex-direction:column;gap:8px;max-width:min(380px,92vw)}'
+ '#arij-toasts .t{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e3e8f0;border-left:4px solid #29b6d8;border-radius:12px;padding:11px 13px;font:600 13px/1.4 "Segoe UI",system-ui,sans-serif;color:#12233d;box-shadow:0 14px 40px rgba(13,27,46,.2);animation:alT .25s ease}'
+ '#arij-toasts .t.ok{border-left-color:#16a34a}#arij-toasts .t.err{border-left-color:#e11d48}#arij-toasts .t.warn{border-left-color:#f59e0b}'
+ '#arij-toasts .t button{background:none;border:0;color:#f01879;font:700 12.5px "Segoe UI",system-ui,sans-serif;cursor:pointer;text-decoration:underline}'
+ '#arij-toasts .t .x{margin-left:auto;color:#94a3b8;text-decoration:none;font-size:15px}'
+ '@keyframes alT{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}'
+ '@media (max-width:640px){#arij-logo-btn{left:12px;bottom:12px}#arij-logo-mod .al-body{padding:14px}#arij-logo-mod .al-grid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}}'
+ '@media (prefers-reduced-motion:reduce){#arij-logo-btn,#arij-logo-mod *,#arij-toasts *{animation:none!important;transition:none!important}}';

var style=document.createElement('style');style.textContent=CSS;document.head.appendChild(style);
var toasts=document.createElement('div');toasts.id='arij-toasts';toasts.setAttribute('role','status');document.body.appendChild(toasts);
function toast(msg,type,undo){
  while(toasts.children.length>=4)toasts.removeChild(toasts.firstChild);
  var t=document.createElement('div');t.className='t '+(type||'');
  var s=document.createElement('span');s.textContent=msg;t.appendChild(s);
  var gone=false;function dismiss(){if(!gone){gone=true;t.remove();}}
  if(undo){var b=document.createElement('button');b.textContent='Deshacer';b.onclick=function(){undo();dismiss();};t.appendChild(b);}
  var x=document.createElement('button');x.className='x';x.textContent='×';x.onclick=dismiss;t.appendChild(x);
  toasts.appendChild(t);setTimeout(dismiss,undo?8000:4200);
}

var saved=readLogo(),pending=null,st=stFrom(saved),dirty=false,viewImg=null,cache={},seq=0;
var extras=readExtras(),svcContent=readSvcContent();
function sourceOrig(){return pending?pending.orig:(saved?(saved.orig||saved.img):null);}
function refreshImage(){
  var src=sourceOrig();
  if(!src){viewImg=null;renderLogo();return Promise.resolve(null);}
  if(!st.rmBg){viewImg=src;renderLogo();return Promise.resolve(src);}
  var k='R'+st.tol+'|'+st.bgColor+'|'+src.length+'|'+src.slice(-64);
  if(cache.key===k){viewImg=cache.url;renderLogo();return Promise.resolve(cache.url);}
  var my=++seq;
  return loadImg(src).then(function(im){var u=removeBG(im,st.tol,st.bgColor);if(my!==seq)return viewImg;cache={key:k,url:u};viewImg=u;renderLogo();return u;}).catch(function(){viewImg=src;renderLogo();return src;});
}

var lib=[],slots=readSlots(),sel=new Set(),query='',filter='all',sort='recent',drawerId=null,rescued=0,publishing=false,pendingItem=null;

var btn=document.createElement('button');btn.id='arij-logo-btn';btn.type='button';btn.innerHTML='🎨  <span>Logo e imágenes</span>  <i class="al-dot"></i>';
btn.style.display='none';

var mod=document.createElement('div');mod.id='arij-logo-mod';mod.hidden=true;
mod.innerHTML=''
+ '<div class="al-scrim"></div>'
+ '<div class="al-panel" role="dialog" aria-modal="true" aria-label="Logo e imágenes">'
+ '  <div class="al-top"><h3>Logo e imágenes de la web</h3><span class="al-badge" data-r="badge">Original</span><button class="al-x" type="button" data-r="close" aria-label="Cerrar">×</button></div>'
+ '  <div class="al-tabs" role="tablist">'
+ '    <button type="button" role="tab" data-tab="logo" aria-selected="true">🎨 Logo</button>'
+ '    <button type="button" role="tab" data-tab="lib" aria-selected="false">🖼 Biblioteca <span class="n" data-r="libCount">0</span></button>'
+ '    <button type="button" role="tab" data-tab="extras" aria-selected="false">➕ Extras <span class="n" data-r="exCount">0</span></button>'
+ '    <button type="button" role="tab" data-tab="popups" aria-selected="false">📝 Pop-ups</button>'
+ '  </div>'
+ '  <div class="al-body">'
+ '    <div data-pane="logo">'
+ '      <p class="al-sub">El logo se aplica antes del primer pintado y sin destello amarillo. Guarda y luego <b>publica</b>. Icono ideal: <b>512×512</b>.</p>'
+ '      <div class="al-chips"><button type="button" data-bg="light" aria-pressed="true">Fondo claro</button><button type="button" data-bg="dark" aria-pressed="false">Fondo oscuro</button></div>'
+ '      <div class="al-stage" data-bg="light" data-r="stage"><div class="al-mock"><span class="al-pv" data-r="pv"></span><span class="al-word"><b data-r="w1">Plâtre</b><b data-r="w2">Expert</b></span></div></div>'
+ '      <div class="al-favrow"><span class="al-fav" data-r="fav"></span><span>Icono de pestaña (favicon)</span></div>'
+ '      <div class="al-dz" data-r="dz" role="button" tabindex="0"><strong>Arrastra tu icono aquí o haz clic</strong><p>PNG · SVG · JPG · WebP — máx. 4 MB · ideal 512×512</p></div>'
+ '      <input type="file" data-r="file" hidden accept="image/png,image/svg+xml,image/jpeg,image/webp">'
+ '      <p class="al-name" data-r="name"></p>'
+ '      <div class="al-ctl"><label>Tamaño del icono <output data-r="sizeOut">40px</output></label><input type="range" data-r="size" min="24" max="72" step="1" value="40"></div>'
+ '      <label class="al-tg"><input type="checkbox" data-r="circle"><span class="al-tk"></span>Recorte circular</label>'
+ '      <label class="al-tg"><input type="checkbox" data-r="favTg" checked><span class="al-tk"></span>Usar también como icono de pestaña</label>'
+ '      <div class="al-sec"><h4>Fondo del icono</h4>'
+ '        <label class="al-tg"><input type="checkbox" data-r="rmBg"><span class="al-tk"></span>Quitar el fondo (dejarlo transparente)</label>'
+ '        <div data-r="rmOpts" hidden><div class="al-ctl"><label>Tolerancia <output data-r="tolOut">18</output></label><input type="range" data-r="tol" min="0" max="60" step="1" value="18"></div>'
+ '        <div class="al-ctl"><label>Color de fondo a eliminar</label><div class="al-colorline"><input type="color" data-r="bgColor" value="#ffffff"></div></div></div>'
+ '      </div>'
+ '      <div class="al-sec"><h4>Texto del logo</h4>'
+ '        <label class="al-tg"><input type="checkbox" data-r="textOn"><span class="al-tk"></span>Cambiar el color de «Plâtre» y «Expert»</label>'
+ '        <div data-r="textOpts" hidden>'
+ '          <div class="al-ctl"><label>Color de Plâtre</label><div class="al-colorline"><input type="color" data-r="c1" value="#f01879"><input class="al-hex" data-r="c1hex" value="#f01879" maxlength="7"></div></div>'
+ '          <div class="al-ctl"><label>Color de Expert</label><div class="al-colorline"><input type="color" data-r="c2" value="#29b6d8"><input class="al-hex" data-r="c2hex" value="#29b6d8" maxlength="7"></div></div>'
+ '          <label class="al-tg"><input type="checkbox" data-r="textFooter"><span class="al-tk"></span>Aplicar también en el pie de página</label>'
+ '        </div>'
+ '      </div>'
+ '      <div class="al-actions"><button class="al-btn primary" type="button" data-r="apply" disabled>✓ Aplicar a la web</button><button class="al-btn save" type="button" data-r="save" disabled>💾 Guardar configuración</button></div>'
+ '      <div class="al-actions sub"><button class="al-btn sm" type="button" data-r="restore" disabled>↺ Restaurar original</button><button class="al-btn sm" type="button" data-r="download" disabled>⬇ Descargar icono</button><button class="al-btn sm" type="button" data-r="export">⤓ Exportar config.</button><button class="al-btn sm" type="button" data-r="import">⤒ Importar config.</button><input type="file" data-r="importFile" hidden accept="application/json,.json"></div>'
+ '      <p class="al-msg" data-r="msg"></p>'
+ '    </div>'
+ '    <div data-pane="lib" hidden>'
+ '      <p class="al-sub">Sube fotos, asígnalas a un hueco y pulsa <b>Publicar en la web</b>. Los huecos sin imagen quedan limpios.</p>'
+ '      <div class="al-dz" data-r="libDz" role="button" tabindex="0"><strong>Arrastra fotos aquí o haz clic para subir varias</strong><p>JPG · PNG · WebP · SVG — máx. 12 MB cada una</p></div>'
+ '      <input type="file" data-r="libFiles" hidden multiple accept="image/png,image/svg+xml,image/jpeg,image/webp">'
+ '      <div class="al-toolbar" style="margin-top:12px">'
+ '        <input class="al-in" data-r="search" type="search" placeholder="Buscar imagen…">'
+ '        <select class="al-in" data-r="filter"><option value="all">Todas</option><option value="used">En uso</option><option value="unused">Sin usar</option><option value="rescued">Rescatadas</option></select>'
+ '        <select class="al-in" data-r="sort"><option value="recent">Recientes</option><option value="name">Nombre</option><option value="size">Tamaño</option></select>'
+ '        <button class="al-btn sm danger" type="button" data-r="bulkDel" disabled>🗑 Eliminar (<span data-r="selCount">0</span>)</button>'
+ '      </div>'
+ '      <div class="al-grid" data-r="grid"></div>'
+ '      <div class="al-empty" data-r="empty" hidden><b>🖼</b>No hay imágenes todavía. Sube fotos o pulsa «Rescatar».</div>'
+ '      <div class="al-actions sub"><button class="al-btn cloud" type="button" data-r="publish">☁ Publicar en la web</button><button class="al-btn sm" type="button" data-r="rescue">🛟 Rescatar imágenes</button></div>'
+ '      <p class="al-hint" data-r="cloudStat">Comprobando Supabase…</p>'
+ '      <p class="al-hint" data-r="libStat"></p>'
+ '      <p class="al-note">ℹ️ Requiere el SQL en Supabase (tabla <b>site_media</b> + bucket <b>site-images</b>) y estar <b>con sesión iniciada</b>.</p>'
+ '    </div>'
+ '    <div data-pane="extras" hidden>'
+ '      <p class="al-sub">Crea <b>servicios</b> y <b>proyectos de galería</b> nuevos. Con <b>⬆ Imagen</b> subes y asignas la foto en un paso.</p>'
+ '      <div class="al-sec"><h4>Servicios adicionales</h4><div data-r="svcList"></div><div class="al-actions sub"><button class="al-btn sm" type="button" data-r="addSvc">＋ Añadir servicio</button></div></div>'
+ '      <div class="al-sec"><h4>Proyectos adicionales (galería)</h4><div data-r="galList"></div><div class="al-actions sub"><button class="al-btn sm" type="button" data-r="addGal">＋ Añadir proyecto</button></div></div>'
+ '      <div class="al-actions"><button class="al-btn primary" type="button" data-r="saveExtras">💾 Guardar y publicar extras</button></div>'
+ '      <input type="file" data-r="rowFile" hidden accept="image/png,image/svg+xml,image/jpeg,image/webp">'
+ '      <p class="al-msg" data-r="extrasMsg"></p>'
+ '    </div>'
+ '    <div data-pane="popups" hidden>'
+ '      <p class="al-sub">Edita el <b>contenido del pop-up</b> que se abre al hacer clic en un servicio.</p>'
+ '      <div class="al-ctl"><label>Servicio</label><select class="al-in" data-r="svcSel"></select></div>'
+ '      <div class="al-ctl"><label>Descripción del pop-up</label><textarea class="al-in" data-r="svcDesc" rows="4"></textarea></div>'
+ '      <div class="al-ctl"><label>Viñetas (una por línea)</label><textarea class="al-in" data-r="svcBullets" rows="5"></textarea></div>'
+ '      <div class="al-actions"><button class="al-btn primary" type="button" data-r="saveSvc">💾 Guardar contenido del pop-up</button></div>'
+ '      <p class="al-msg" data-r="svcMsg"></p>'
+ '    </div>'
+ '  </div>'
+ '  <div class="al-drawer" data-r="drawer" hidden></div>'
+ '</div>';

document.body.appendChild(btn);document.body.appendChild(mod);
function R(n){return mod.querySelector('[data-r="'+n+'"]');}
var elBadge=R('badge'),elPv=R('pv'),elW1=R('w1'),elW2=R('w2'),elFav=R('fav'),elDz=R('dz'),elFile=R('file'),elName=R('name'),elSize=R('size'),elSizeOut=R('sizeOut'),elCircle=R('circle'),elFavTg=R('favTg'),elRmBg=R('rmBg'),elRmOpts=R('rmOpts'),elTol=R('tol'),elTolOut=R('tolOut'),elBgColor=R('bgColor'),elTextOn=R('textOn'),elTextOpts=R('textOpts'),elC1=R('c1'),elC1hex=R('c1hex'),elC2=R('c2'),elC2hex=R('c2hex'),elTextFooter=R('textFooter'),elApply=R('apply'),elSave=R('save'),elRestore=R('restore'),elDownload=R('download'),elExport=R('export'),elImport=R('import'),elImportFile=R('importFile'),elMsg=R('msg'),elStage=R('stage'),elGrid=R('grid'),elEmpty=R('empty'),elSearch=R('search'),elFilter=R('filter'),elSort=R('sort'),elBulkDel=R('bulkDel'),elSelCount=R('selCount'),elLibStat=R('libStat'),elLibCount=R('libCount'),elDrawer=R('drawer'),elLibDz=R('libDz'),elLibFiles=R('libFiles'),elPublish=R('publish'),elCloudStat=R('cloudStat');
var elExCount=R('exCount'),elSvcList=R('svcList'),elGalList=R('galList'),elAddSvc=R('addSvc'),elAddGal=R('addGal'),elSaveExtras=R('saveExtras'),elExtrasMsg=R('extrasMsg'),elRowFile=R('rowFile');
var elSvcSel=R('svcSel'),elSvcDesc=R('svcDesc'),elSvcBullets=R('svcBullets'),elSaveSvc=R('saveSvc'),elSvcMsg=R('svcMsg');

/* ---- puerta de sesión ---- */
var authed=false,validating=false,lastTok=null,lastOk=false;
function isVis(n){try{var cs=getComputedStyle(n);return cs.display!=='none'&&cs.visibility!=='hidden'&&cs.opacity!=='0';}catch(e){return false;}}
function loginVisible(){var p=document.querySelector('input[type="password"]');return!!(p&&isVis(p));}
function setAuthed(v){
  if(v===authed)return;
  authed=v;
  btn.style.display=v?'':'none';
  if(!v&&!mod.hidden)mod.hidden=true;
}
function gateCheck(){
  var s=getSession();
  if(loginVisible()||!s){lastTok=null;lastOk=false;setAuthed(false);return;}
  if(authed)return;
  if(validating)return;
  if(lastTok===s.access_token&&lastOk===false)return;
  validating=true;lastTok=s.access_token;
  freshToken(false).then(function(t){
    validating=false;lastOk=!!t;
    setAuthed(!!t&&!loginVisible());
  }).catch(function(){validating=false;lastOk=false;});
}
setInterval(gateCheck,1200);

['input','change','click'].forEach(function(ev){mod.addEventListener(ev,function(e){e.stopPropagation();});});
mod.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&/s/i.test(e.key)){e.preventDefault();e.stopPropagation();doSave('save');return;}e.stopPropagation();});
mod.querySelectorAll('.al-tabs button').forEach(function(b){
  b.addEventListener('click',function(){
    mod.querySelectorAll('.al-tabs button').forEach(function(x){x.setAttribute('aria-selected','false');});
    b.setAttribute('aria-selected','true');
    mod.querySelectorAll('[data-pane]').forEach(function(p){p.hidden=p.getAttribute('data-pane')!==b.dataset.tab;});
    if(b.dataset.tab==='lib'){renderLib();checkCloud();}
    if(b.dataset.tab==='extras'){renderExtrasAdmin();}
    if(b.dataset.tab==='popups'){fillSvcSelect();loadSvc();}
  });
});
function open(){
  if(!authed){gateCheck();return;}
  mod.hidden=false;renderLogo();renderLib();renderExtrasAdmin();fillSvcSelect();loadSvc();checkCloud();elDz.focus();
}
function close(){mod.hidden=true;closeDrawer();btn.focus();}
btn.addEventListener('click',open);
R('close').addEventListener('click',close);
mod.querySelector('.al-scrim').addEventListener('click',close);
document.addEventListener('keydown',function(e){if(!mod.hidden&&e.key==='Escape'){if(drawerId)closeDrawer();else close();}});
mod.querySelectorAll('.al-chips button').forEach(function(b){b.addEventListener('click',function(){mod.querySelectorAll('.al-chips button').forEach(function(x){x.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed','true');elStage.dataset.bg=b.dataset.bg;});});

function msg(t,c,undo){elMsg.className='al-msg'+(c?' '+c:'');elMsg.textContent=t||'';if(undo){var b=document.createElement('button');b.textContent='Deshacer';b.onclick=undo;elMsg.appendChild(b);}}

function renderLogo(){
  elPv.replaceChildren();elFav.replaceChildren();
  elPv.classList.toggle('checker',!!(st.rmBg&&viewImg));
  if(viewImg){
    var im=document.createElement('img');im.src=viewImg;im.alt='';
    im.style.cssText='width:'+st.h+'px;height:'+st.h+'px;object-fit:'+(st.circle?'cover':'contain')+';border-radius:'+(st.circle?'50%':'0')+';display:block;background:transparent;';
    elPv.appendChild(im);
    if(st.fav){var fi=document.createElement('img');fi.src=viewImg;fi.style.cssText='max-width:22px;max-height:22px;object-fit:contain;';elFav.appendChild(fi);}else elFav.textContent='—';
  }else{var ph=document.createElement('span');ph.className='al-ph';ph.textContent='🖌️';elPv.appendChild(ph);elFav.textContent='—';}
  elW1.style.color=st.textOn?st.c1:DEF.c1;elW2.style.color=st.textOn?st.c2:DEF.c2;
  elRmOpts.hidden=!st.rmBg;elTextOpts.hidden=!st.textOn;
  var pend=pending||dirty;
  elBadge.textContent=pend?'Sin guardar':saved?'Aplicado ✓':'Original';
  elBadge.className='al-badge'+(pend?' warn':saved?' ok':'');
  elApply.disabled=!(pend&&(sourceOrig()||st.textOn));
  elSave.disabled=!(sourceOrig()||st.textOn||saved);
  elRestore.disabled=!(saved||pending||dirty);
  elDownload.disabled=!viewImg;
  var c=pending||saved;elName.textContent=c&&c.name?'✓ '+c.name:'';
  elSizeOut.textContent=st.h+'px';elTolOut.textContent=st.tol;
  btn.querySelector('.al-dot').className='al-dot'+(pend?' warn':saved?' ok':'');
}
function syncInputs(){elSize.value=st.h;elCircle.checked=st.circle;elFavTg.checked=st.fav;elRmBg.checked=st.rmBg;elTol.value=st.tol;elBgColor.value=st.bgColor;elTextOn.checked=st.textOn;elTextFooter.checked=st.textFooter;elC1.value=st.c1;elC1hex.value=st.c1;elC2.value=st.c2;elC2hex.value=st.c2;}
function markDirty(){dirty=true;renderLogo();}
function handleLogoFile(f){if(!f)return;processLogoFile(f).then(function(p){pending=p;dirty=false;refreshImage();msg('Icono cargado. Pulsa «Aplicar» o «Guardar configuración».');}).catch(function(e){msg(fileErr(e),'err');});}
elDz.addEventListener('click',function(){elFile.click();});
elDz.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();elFile.click();}});
['dragover','dragenter'].forEach(function(ev){elDz.addEventListener(ev,function(e){e.preventDefault();elDz.classList.add('drag');});});
['dragleave','drop'].forEach(function(ev){elDz.addEventListener(ev,function(e){e.preventDefault();elDz.classList.remove('drag');});});
elDz.addEventListener('drop',function(e){handleLogoFile(e.dataTransfer.files&&e.dataTransfer.files[0]);});
elFile.addEventListener('change',function(){handleLogoFile(this.files&&this.files[0]);this.value='';});
elSize.addEventListener('input',function(){st.h=+this.value;markDirty();});
elCircle.addEventListener('change',function(){st.circle=this.checked;markDirty();});
elFavTg.addEventListener('change',function(){st.fav=this.checked;markDirty();});
elRmBg.addEventListener('change',function(){st.rmBg=this.checked;refreshImage();markDirty();});
elTol.addEventListener('input',function(){st.tol=+this.value;refreshImage();markDirty();});
elBgColor.addEventListener('input',function(){st.bgColor=this.value;refreshImage();markDirty();});
elTextOn.addEventListener('change',function(){st.textOn=this.checked;markDirty();});
elTextFooter.addEventListener('change',function(){st.textFooter=this.checked;markDirty();});
function bindColor(p,h,k){p.addEventListener('input',function(){st[k]=this.value;h.value=this.value;markDirty();});h.addEventListener('input',function(){var v=this.value.trim();if(/^#?[0-9a-fA-F]{6}$/.test(v)){if(v[0]!=='#')v='#'+v;st[k]=v;p.value=v;markDirty();}});}
bindColor(elC1,elC1hex,'c1');bindColor(elC2,elC2hex,'c2');
function buildRec(url){return{v:7,img:url||null,orig:sourceOrig()||null,name:(pending&&pending.name)||(saved&&saved.name)||'',h:st.h,circle:st.circle,fav:st.fav,rmBg:st.rmBg,tol:st.tol,bgColor:st.bgColor,textOn:st.textOn,c1:st.c1,c2:st.c2,textFooter:st.textFooter,ts:Date.now()};}
function doSave(mode){
  if(mode==='apply'&&elApply.disabled)return;
  if(mode==='save'&&elSave.disabled)return;
  refreshImage().then(function(url){
    var rec=buildRec(url);
    if(!rec.img&&!rec.textOn){if(saved){localStorage.removeItem(KEY);saved=null;pending=null;dirty=false;renderLogo();ping();schedulePublish();msg('Logo original restaurado.');}else msg('Sube un icono o activa el color del texto.','err');return;}
    try{writeLogo(rec);}catch(e){
      var src=sourceOrig();if(!src){msg('No se pudo guardar (almacenamiento lleno).','err');return;}
      loadImg(src).then(function(im){var sm=raster(im,256).url;rec.orig=sm;if(st.rmBg)return loadImg(sm).then(function(i2){rec.img=removeBG(i2,st.tol,st.bgColor);});rec.img=sm;}).then(function(){try{writeLogo(rec);fin();}catch(e2){msg('No se pudo guardar. Usa una imagen más ligera.','err');}}).catch(function(){msg('No se pudo guardar el icono.','err');});
      return;
    }
    fin();
    function fin(){saved=rec;pending=null;dirty=false;cache={};refreshImage();ping();schedulePublish();msg(mode==='save'?'Configuración guardada ✓ Publicando…':'Aplicado ✓ Publicando…','ok');}
  });
}
elApply.addEventListener('click',function(){doSave('apply');});
elSave.addEventListener('click',function(){doSave('save');});
elRestore.addEventListener('click',function(){
  var prev=null;try{prev=localStorage.getItem(KEY);}catch(e){}
  localStorage.removeItem(KEY);saved=null;pending=null;dirty=false;cache={};st=stFrom(null);syncInputs();refreshImage();ping();schedulePublish();
  msg('Logo original restaurado.','',prev?function(){try{localStorage.setItem(KEY,prev);}catch(e){}saved=readLogo();st=stFrom(saved);syncInputs();refreshImage();ping();schedulePublish();msg('Configuración recuperada ✓','ok');}:null);
});
elDownload.addEventListener('click',function(){if(viewImg){download(viewImg,'platre-logo.'+extOf(viewImg));msg('Icono descargado.','ok');}});
elExport.addEventListener('click',function(){var rec=saved||buildRec(viewImg);if(!rec||(!rec.img&&!rec.textOn)){msg('No hay configuración que exportar.','err');return;}var b=new Blob([JSON.stringify(rec,null,2)],{type:'application/json'});var u=URL.createObjectURL(b);download(u,'platre-logo-config.json');setTimeout(function(){URL.revokeObjectURL(u);},4000);msg('Configuración exportada ✓','ok');});
elImport.addEventListener('click',function(){elImportFile.click();});
elImportFile.addEventListener('change',function(){var f=this.files&&this.files[0];this.value='';if(!f)return;readFile(f).then(function(raw){var rec=JSON.parse(decodeURIComponent(raw.replace(/^data:[^,]*,/,'')));if(!rec||(!rec.img&&!rec.textOn))throw new Error('x');writeLogo(rec);saved=readLogo();st=stFrom(saved);pending=null;dirty=false;cache={};syncInputs();refreshImage();ping();schedulePublish();msg('Configuración importada ✓','ok');}).catch(function(){msg('Archivo de configuración no válido.','err');});});

function libById(id){for(var i=0;i<lib.length;i++)if(lib[i].id===id)return lib[i];return null;}
function usedSlots(id){var out=[];Object.keys(slots).forEach(function(s){if(slots[s]===id)out.push(s);});return out;}
function slotLabel(id){for(var i=0;i<SLOTS.length;i++)if(SLOTS[i].id===id)return SLOTS[i].label;return id;}
function slotHint(id){for(var i=0;i<SLOTS.length;i++)if(SLOTS[i].id===id)return SLOTS[i].hint||'';return '';}
function fillSlotSelect(s,current){
  var o0=document.createElement('option');o0.value='';o0.textContent='— Sin usar —';s.appendChild(o0);
  SLOTS.forEach(function(def){var o=document.createElement('option');o.value=def.id;o.textContent=def.label+' · '+def.hint;s.appendChild(o);});
  s.value=current||'';
}
function visibleLib(){
  var arr=lib.slice();
  if(query)arr=arr.filter(function(r){return norm(r.name).indexOf(norm(query))>-1;});
  if(filter==='used')arr=arr.filter(function(r){return usedSlots(r.id).length;});
  if(filter==='unused')arr=arr.filter(function(r){return !usedSlots(r.id).length;});
  if(filter==='rescued')arr=arr.filter(function(r){return r.rescued;});
  if(sort==='name')arr.sort(function(a,b){return a.name.localeCompare(b.name);});
  else if(sort==='size')arr.sort(function(a,b){return b.size-a.size;});
  else arr.sort(function(a,b){return b.ts-a.ts;});
  return arr;
}
function assignSlot(r,val){
  usedSlots(r.id).forEach(function(sl){delete slots[sl];});
  if(val)slots[val]=r.id;
  writeSlots(slots);renderLib();schedulePublish();
  toast(val?'Asignada a «'+slotLabel(val)+'» ('+slotHint(val)+'). Publicando…':'Imagen sin usar.','ok');
}
function renderLib(){
  elLibCount.textContent=lib.length;
  elSelCount.textContent=sel.size;
  elBulkDel.disabled=!sel.size;
  var arr=visibleLib();
  elEmpty.hidden=!!arr.length;
  elGrid.replaceChildren();
  arr.forEach(function(r){
    var card=document.createElement('div');card.className='al-card'+(sel.has(r.id)?' sel':'');
    var cb=document.createElement('input');cb.type='checkbox';cb.className='cb';cb.checked=sel.has(r.id);cb.setAttribute('aria-label','Seleccionar');
    cb.addEventListener('change',function(){if(this.checked)sel.add(r.id);else sel.delete(r.id);renderLib();});
    card.appendChild(cb);
    var us=usedSlots(r.id);
    if(us.length){var u=document.createElement('span');u.className='use';u.textContent=r.path?'☁ Publicada':'En uso · local';card.appendChild(u);}
    var th=document.createElement('img');th.className='th';th.src=r.url;th.alt=r.name;th.loading='lazy';th.title='Ver ficha';
    th.addEventListener('click',function(){openDrawer(r.id);});
    card.appendChild(th);
    var bd=document.createElement('div');bd.className='bd';
    var nm=document.createElement('div');nm.className='nm';nm.textContent=r.name;nm.title=r.name;bd.appendChild(nm);
    var mt=document.createElement('div');mt.className='mt';mt.textContent=(r.size/1024).toFixed(0)+' KB'+(r.w?' · '+r.w+'×'+r.h:'')+(r.rescued?' · rescatada':'');bd.appendChild(mt);
    var s=document.createElement('select');s.setAttribute('aria-label','Asignar a hueco');
    fillSlotSelect(s,us[0]);
    s.title=us[0]?('Medidas recomendadas: '+slotHint(us[0])):'Elige un hueco para ver sus medidas';
    s.addEventListener('change',function(){assignSlot(r,this.value);});
    bd.appendChild(s);
    var row=document.createElement('div');row.className='row';
    function mk(txt,cls,fn,label){var b=document.createElement('button');b.type='button';b.className='al-btn sm '+cls;b.textContent=txt;b.title=label;b.addEventListener('click',fn);return b;}
    row.appendChild(mk('⬇','',function(){download(r.url,'platre-'+r.name.replace(/\.[^.]+$/,'')+'.'+extOf(r.url));},'Descargar'));
    row.appendChild(mk('🗑','danger',function(){removeImages([r.id]);},'Eliminar'));
    bd.appendChild(row);card.appendChild(bd);elGrid.appendChild(card);
  });
  var total=lib.reduce(function(a,r){return a+r.size;},0);
  var pub=lib.filter(function(r){return r.path;}).length;
  elLibStat.textContent='Biblioteca: '+lib.length+' imágenes · '+(total/1048576).toFixed(1)+' MB · '+Object.keys(slots).length+' huecos asignados · '+pub+' publicadas en Supabase'+(rescued?' · '+rescued+' rescatadas':'');
  if(drawerId)renderDrawer();
}
function removeImages(ids){
  var recs=lib.filter(function(r){return ids.indexOf(r.id)>-1;});
  var prevSlots=JSON.stringify(slots);
  lib=lib.filter(function(r){return ids.indexOf(r.id)<0;});
  ids.forEach(function(id){sel.delete(id);usedSlots(id).forEach(function(sl){delete slots[sl];});});
  if(drawerId&&ids.indexOf(drawerId)>-1)closeDrawer();
  dbDel(ids).catch(function(){});writeSlots(slots);renderLib();schedulePublish();
  toast(recs.length+' imagen'+(recs.length>1?'es':'')+' eliminada'+(recs.length>1?'s':'')+'.','warn',function(){
    lib=lib.concat(recs);slots=JSON.parse(prevSlots);dbPut(recs).catch(function(){});writeSlots(slots);renderLib();schedulePublish();toast('Imágenes restauradas ✓','ok');
  });
}
elBulkDel.addEventListener('click',function(){if(sel.size)removeImages(Array.from(sel));});
elSearch.addEventListener('input',function(){query=this.value;renderLib();});
elFilter.addEventListener('change',function(){filter=this.value;renderLib();});
elSort.addEventListener('change',function(){sort=this.value;renderLib();});
function openDrawer(id){drawerId=id;elDrawer.hidden=false;renderDrawer();}
function closeDrawer(){drawerId=null;elDrawer.hidden=true;elDrawer.replaceChildren();}
function renderDrawer(){
  var r=libById(drawerId);
  if(!r){closeDrawer();return;}
  elDrawer.replaceChildren();
  var h=document.createElement('div');h.style.cssText='display:flex;align-items:center;gap:8px';
  var t=document.createElement('h4');t.textContent='Ficha de imagen';t.style.marginRight='auto';h.appendChild(t);
  var x=document.createElement('button');x.className='al-x';x.textContent='×';x.addEventListener('click',closeDrawer);h.appendChild(x);
  elDrawer.appendChild(h);
  var im=document.createElement('img');im.src=r.url;im.alt=r.name;elDrawer.appendChild(im);
  var nm=document.createElement('input');nm.className='al-in';nm.value=r.name;nm.style.width='100%';nm.setAttribute('aria-label','Nombre');
  nm.addEventListener('change',function(){r.name=this.value.trim()||r.name;dbPut(r).catch(function(){});renderLib();toast('Nombre guardado ✓','ok');});
  elDrawer.appendChild(nm);
  var kv=document.createElement('p');kv.className='al-kv';kv.textContent=(r.size/1024).toFixed(0)+' KB'+(r.w?' · '+r.w+'×'+r.h+' px':'')+' · '+new Date(r.ts).toLocaleString('es-ES')+(r.path?' · ☁ publicada':' · solo local');elDrawer.appendChild(kv);
  var us=usedSlots(r.id);
  var kv2=document.createElement('p');kv2.className='al-kv';kv2.textContent=us.length?'En uso: '+us.map(slotLabel).join(', '):'Sin usar en la web';elDrawer.appendChild(kv2);
  var s=document.createElement('select');s.className='al-in';s.style.width='100%';s.style.marginTop='8px';
  fillSlotSelect(s,us[0]);
  s.addEventListener('change',function(){assignSlot(r,this.value);});
  elDrawer.appendChild(s);
  var kh=document.createElement('p');kh.className='al-kv';
  kh.textContent='📐 Medidas recomendadas: '+(us[0]?slotHint(us[0]):'elige un hueco en el desplegable');
  elDrawer.appendChild(kh);
  var row=document.createElement('div');row.className='al-actions sub';
  var d=document.createElement('button');d.className='al-btn sm';d.textContent='⬇ Descargar';d.addEventListener('click',function(){download(r.url,'platre-'+r.name.replace(/\.[^.]+$/,'')+'.'+extOf(r.url));});row.appendChild(d);
  var del=document.createElement('button');del.className='al-btn sm danger';del.textContent='🗑 Eliminar';del.addEventListener('click',function(){removeImages([r.id]);});row.appendChild(del);
  elDrawer.appendChild(row);
}

/* ---------- EXTRAS ---------- */
function uploadForRow(it){pendingItem=it;elRowFile.click();}
elRowFile.addEventListener('change',function(){
  var f=this.files&&this.files[0];this.value='';
  if(!f||!pendingItem)return;
  var it=pendingItem;pendingItem=null;
  processPhoto(f).then(function(p){
    var rec={id:uid(),name:f.name,url:p.url,w:p.w,h:p.h,mime:p.mime,size:Math.round(p.url.length*0.75),ts:Date.now()};
    lib.push(rec);
    return dbPut(rec).then(function(){
      it.imgId=rec.id;
      renderLib();renderExtrasAdmin();ping();schedulePublish();
      toast('Imagen subida y asignada ✓ Publicando…','ok');
    });
  }).catch(function(e){toast(fileErr(e),'err');});
});
function renderExtrasAdmin(){
  elExCount.textContent=(extras.services.length+extras.gallery.length);
  elSvcList.replaceChildren();
  extras.services.forEach(function(it,idx){elSvcList.appendChild(extraRow('service',it,idx));});
  elGalList.replaceChildren();
  extras.gallery.forEach(function(it,idx){elGalList.appendChild(extraRow('gallery',it,idx));});
  fillSvcSelect();
}
function extraRow(kind,it,idx){
  var wrap=document.createElement('div');wrap.className='al-row';
  function field(label,val,cb){
    var l=document.createElement('label');l.textContent=label;
    var i=document.createElement('input');i.value=val||'';
    i.addEventListener('input',function(){cb(this.value);});
    l.appendChild(i);wrap.appendChild(l);
  }
  if(kind==='service'){
    field('Título del servicio',it.title,function(v){it.title=v;});
    field('Descripción corta (tarjeta)',it.desc,function(v){it.desc=v;});
    field('Icono (emoji, opcional)',it.icon,function(v){it.icon=v;});
  }else{
    field('Título del proyecto',it.title,function(v){it.title=v;});
    field('Etiqueta / categoría',it.tag,function(v){it.tag=v;});
  }
  var ls=document.createElement('label');ls.textContent='Imagen (de la Biblioteca)';
  var s=document.createElement('select');
  var o0=document.createElement('option');o0.value='';o0.textContent='— sin imagen —';s.appendChild(o0);
  lib.forEach(function(r){var o=document.createElement('option');o.value=r.id;o.textContent=r.name;s.appendChild(o);});
  s.value=it.imgId||'';
  s.addEventListener('change',function(){it.imgId=this.value||null;});
  ls.appendChild(s);wrap.appendChild(ls);
  var foot=document.createElement('div');foot.className='foot';
  var up=document.createElement('button');up.type='button';up.className='al-btn sm';up.textContent='⬆ Imagen';
  up.title='Subir y asignar una imagen nueva';
  up.addEventListener('click',function(){uploadForRow(it);});
  foot.appendChild(up);
  var del=document.createElement('button');del.type='button';del.className='al-btn sm danger';del.textContent='🗑 Eliminar';
  del.addEventListener('click',function(){
    if(kind==='service')extras.services.splice(idx,1);else extras.gallery.splice(idx,1);
    renderExtrasAdmin();
    toast('Eliminado. Pulsa «Guardar y publicar extras» para aplicarlo.','warn');
  });
  foot.appendChild(del);wrap.appendChild(foot);
  return wrap;
}
elAddSvc.addEventListener('click',function(){extras.services.push({id:uid(),title:'',desc:'',icon:'',imgId:null});renderExtrasAdmin();});
elAddGal.addEventListener('click',function(){extras.gallery.push({id:uid(),title:'',tag:'',imgId:null});renderExtrasAdmin();});
elSaveExtras.addEventListener('click',function(){
  writeExtras(extras);
  schedulePublish();
  elExtrasMsg.className='al-msg ok';
  elExtrasMsg.textContent='Extras guardados ✓ Publicando… recarga la web para verlos.';
  toast('Extras guardados y publicando…','ok');
});

/* ---------- POP-UPS ---------- */
function fillSvcSelect(){
  var cur=elSvcSel.value;
  elSvcSel.replaceChildren();
  SLOTS.forEach(function(def){
    if(!def.titles||GALLERY_IDS[def.id])return;
    var o=document.createElement('option');o.value=def.id;o.textContent=def.label;elSvcSel.appendChild(o);
  });
  extras.services.forEach(function(it){
    var o=document.createElement('option');o.value=it.id;o.textContent='(Extra) '+(it.title||'sin título');elSvcSel.appendChild(o);
  });
  if(cur)elSvcSel.value=cur;
}
function loadSvc(){
  var id=elSvcSel.value;
  var d=(id&&svcContent[id])||{};
  elSvcDesc.value=d.desc||'';
  elSvcBullets.value=(d.bullets||[]).join('\n');
}
elSvcSel.addEventListener('change',loadSvc);
elSvcDesc.addEventListener('input',function(){
  var id=elSvcSel.value;if(!id)return;
  if(!svcContent[id])svcContent[id]={};
  svcContent[id].desc=this.value;
});
elSvcBullets.addEventListener('input',function(){
  var id=elSvcSel.value;if(!id)return;
  if(!svcContent[id])svcContent[id]={};
  svcContent[id].bullets=this.value.split('\n').map(function(s){return s.trim();}).filter(Boolean);
});
elSaveSvc.addEventListener('click',function(){
  writeSvcContent(svcContent);
  schedulePublish();
  elSvcMsg.className='al-msg ok';
  elSvcMsg.textContent='Contenido del pop-up guardado ✓ Publicando…';
  toast('Contenido del pop-up guardado y publicando…','ok');
});

function addFiles(files){
  var arr=Array.prototype.slice.call(files||[]);if(!arr.length)return;
  elLibDz.classList.add('drag');
  var chain=Promise.resolve(),ok=0,fail=0,news=[];
  arr.forEach(function(f){
    chain=chain.then(function(){
      return processPhoto(f).then(function(p){news.push({id:uid(),name:f.name,url:p.url,w:p.w,h:p.h,mime:p.mime,size:Math.round(p.url.length*0.75),ts:Date.now()});ok++;}).catch(function(){fail++;});
    });
  });
  chain.then(function(){
    elLibDz.classList.remove('drag');
    if(!news.length){toast('No se pudo añadir ninguna imagen.','err');return;}
    lib=lib.concat(news);
    return dbPut(news).then(function(){renderLib();renderExtrasAdmin();ping();schedulePublish();toast(ok+' imagen'+(ok>1?'es':'')+' añadida'+(ok>1?'s':'')+' ✓'+(fail?' · '+fail+' no compatibles':''),'ok');}).catch(function(){toast('No se pudieron guardar las imágenes.','err');});
  });
}
elLibDz.addEventListener('click',function(){elLibFiles.click();});
elLibDz.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();elLibFiles.click();}});
['dragover','dragenter'].forEach(function(ev){elLibDz.addEventListener(ev,function(e){e.preventDefault();elLibDz.classList.add('drag');});});
['dragleave','drop'].forEach(function(ev){elLibDz.addEventListener(ev,function(e){e.preventDefault();elLibDz.classList.remove('drag');});});
elLibDz.addEventListener('drop',function(e){addFiles(e.dataTransfer.files);});
elLibFiles.addEventListener('change',function(){addFiles(this.files);this.value='';});

function rescue(silent){
  return gatherOld().then(function(old){
    var have={};lib.forEach(function(r){have[sig(r.url)]=1;});
    var news=[];
    old.forEach(function(o){
      var s=sig(o.url);if(have[s])return;have[s]=1;
      var rec={id:uid(),name:o.key,url:o.url,w:0,h:0,mime:'image/*',size:Math.round(o.url.length*0.75),ts:Date.now(),rescued:true};
      news.push(rec);
      var sl=slotFor(o.key);
      if(sl&&!slots[sl])slots[sl]=rec.id;
    });
    if(!news.length){if(!silent)toast('No hay imágenes nuevas que rescatar.','warn');return 0;}
    lib=lib.concat(news);rescued+=news.length;
    return dbPut(news).then(function(){writeSlots(slots);renderLib();renderExtrasAdmin();ping();schedulePublish();if(!silent)toast(news.length+' imágenes rescatadas y asignadas ✓','ok');return news.length;}).catch(function(){return 0;});
  }).catch(function(){return 0;});
}
R('rescue').addEventListener('click',function(){rescue(false);});

function cloudMsg(t,cls){elCloudStat.textContent=t;elCloudStat.className='al-hint'+(cls?' '+cls:'');}
function checkCloud(){
  getCreds().then(function(c){
    if(!c){cloudMsg('⚠ No se encontró la configuración de Supabase en admin.html.','warn');return;}
    return sbGetRows().then(function(m){
      if(m&&m.missing){cloudMsg('⚠ Falta el SQL en Supabase: crea la tabla site_media y el bucket site-images.','warn');return;}
      return freshToken(false).then(function(tok){
        if(!tok){cloudMsg('⚠ Sesión caducada o no iniciada: entra con tu email y contraseña y pulsa Publicar.','warn');return;}
        cloudMsg('☁ Supabase conectado · sesión válida · listo para publicar.','ok');
      });
    });
  });
}
function resolveLibUrl(imgId){
  if(!imgId)return null;
  var r=libById(imgId);
  if(r&&r.path)return publicUrl(r.path,r.v||r.ts);
  if(r)return r.url;
  return null;
}
function extrasForRemote(){
  return{
    services:extras.services.map(function(it){return{id:it.id,title:it.title,desc:it.desc,icon:it.icon,img:resolveLibUrl(it.imgId)};}),
    gallery:extras.gallery.map(function(it){return{id:it.id,title:it.title,tag:it.tag,img:resolveLibUrl(it.imgId)};})
  };
}
function runPublish(tok){
  var chain=Promise.resolve();
  lib.forEach(function(r){
    chain=chain.then(function(){
      if(r.path)return;
      var path=r.id+'.'+extOf(r.url);
      return sbUpload(path,dataURLtoBlob(r.url),tok).then(function(){r.path=path;r.v=Date.now();return dbPut(r);});
    });
  });
  return chain.then(function(){
    var slotsRemote={};
    Object.keys(slots).forEach(function(sl){var r=libById(slots[sl]);if(r&&r.path)slotsRemote[sl]={path:r.path,v:r.v||r.ts,name:r.name};});
    var libMeta=lib.map(function(r){return{id:r.id,name:r.name,path:r.path||null,w:r.w,h:r.h,size:r.size,ts:r.ts};});
    var ex=extrasForRemote();
    return sbUpsert('library',libMeta,tok)
    .then(function(){return sbUpsert('slots',slotsRemote,tok);})
    .then(function(){return sbUpsert('logo',saved||{},tok);})
    .then(function(){return sbUpsert('extra_services',ex.services,tok);})
    .then(function(){return sbUpsert('extra_gallery',ex.gallery,tok);})
    .then(function(){return sbUpsert('svc_content',svcContent,tok);});
  });
}
function publishAll(verbose){
  if(publishing)return Promise.resolve();
  publishing=true;
  if(verbose)cloudMsg('Publicando en Supabase…');
  return freshToken(false).then(function(tok){
    if(!tok){publishing=false;cloudMsg('⚠ Sesión no iniciada: entra con tu email y contraseña y pulsa Publicar.','warn');if(verbose)toast('Inicia sesión en el panel para publicar.','warn');return;}
    return runPublish(tok).catch(function(err){
      var m=String(err&&err.message||err);
      if(/401|403|JWT/.test(m)){
        return freshToken(true).then(function(tok2){
          if(!tok2)throw new Error('401:sesion');
          return runPublish(tok2);
        });
      }
      throw err;
    });
  }).then(function(){
    publishing=false;renderLib();
    cloudMsg('☁ Publicado ✓ Todos los visitantes verán imágenes, logo, extras y pop-ups (recarga la web).','ok');
    if(verbose)toast('Publicado en la web ✓','ok');
  }).catch(function(err){
    publishing=false;
    var m=String(err&&err.message||err);
    if(m.indexOf('404')>-1||m.indexOf('42P01')>-1)cloudMsg('⚠ Falta el SQL en Supabase (tabla site_media / bucket site-images).','warn');
    else if(/401|403|JWT/.test(m))cloudMsg('⚠ Sesión caducada o sin permisos: vuelve a entrar en el panel (email/contraseña) y pulsa Publicar.','warn');
    else if(/Failed to fetch|fetch/i.test(m))cloudMsg('⚠ Sin conexión con Supabase (Failed to fetch): comprueba que el proyecto no esté pausado, el CORS y tu red; luego reintenta Publicar.','warn');
    else if(m==='nocreds')cloudMsg('⚠ No se encontró la configuración de Supabase.','warn');
    else cloudMsg('⚠ No se pudo publicar: '+m,'warn');
    if(verbose)toast('No se pudo publicar en Supabase.','err');
  });
}
var pubT=null;
function schedulePublish(){clearTimeout(pubT);pubT=setTimeout(function(){publishAll(false);},1200);}
elPublish.addEventListener('click',function(){publishAll(true);});

window.addEventListener('storage',function(e){
  if(e.key===KEY){saved=readLogo();pending=null;dirty=false;cache={};st=stFrom(saved);syncInputs();refreshImage();}
  if(e.key===SLOTS_KEY){slots=readSlots();renderLib();}
  if(e.key===EXTRAS_KEY){extras=readExtras();renderExtrasAdmin();}
  if(e.key===SVC_KEY){svcContent=readSvcContent();loadSvc();}
  gateCheck();
});
if(bc)bc.onmessage=function(){dbAll().then(function(all){lib=all;slots=readSlots();renderLib();renderExtrasAdmin();}).catch(function(){});};

syncInputs();renderLogo();refreshImage();renderExtrasAdmin();fillSvcSelect();loadSvc();gateCheck();
dbAll().then(function(all){lib=all;renderLib();renderExtrasAdmin();return rescue(true);}).then(function(){renderLib();renderExtrasAdmin();checkCloud();}).catch(function(){renderLib();renderExtrasAdmin();checkCloud();});
})();
