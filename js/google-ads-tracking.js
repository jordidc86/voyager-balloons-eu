
(function(){
  if(!/^(www\.)?voyagerballoons\.eu$|^tienda\.voyagerballoons\.eu$/.test(location.hostname) || window.voyagerMeasurement) return;
  var tagId='GT-55NTF5CN',analyticsId='G-4FT0KG5TKT',adsId='AW-11564692382',target='AW-11564692382/Dz2nCLDQgLwcEJ7nvIor';
  var cookieName='voyager_measurement_v1',loaded=false,pending=null,sent={},chosen=false;
  var consent={analytics:false,ads:false};
  var ids={},idsRequested=false,identityGeneration=0,identityWaiters=[];
  function identityState(){if(document.documentElement)document.documentElement.setAttribute('data-voyager-ga4-identity',!consent.analytics?'denied':ids.clientId&&ids.sessionId?'ready':'pending');}
  function finishIdentityWaiters(){
    if(!consent.analytics||(ids.clientId&&ids.sessionId))identityWaiters.splice(0).forEach(function(done){done();});
  }
  function refreshIds(force){
    if(!consent.analytics||(idsRequested&&!force))return;idsRequested=true;
    var generation=identityGeneration;identityState();
    window.gtag('get',analyticsId,'client_id',function(v){if(generation===identityGeneration&&consent.analytics&&/^[0-9]{1,20}\.[0-9]{1,20}$/.test(String(v)))ids.clientId=String(v);identityState();finishIdentityWaiters();});
    window.gtag('get',analyticsId,'session_id',function(v){if(generation===identityGeneration&&consent.analytics&&/^[0-9]{1,20}$/.test(String(v)))ids.sessionId=String(v);identityState();finishIdentityWaiters();});
  }
  function readyIdentifiers(timeoutMs){
    if(!consent.analytics)return Promise.resolve({});
    load();refreshIds(true);
    return new Promise(function(resolve){
      var finished=false;
      function done(){if(finished)return;finished=true;identityWaiters=identityWaiters.filter(function(f){return f!==done;});resolve(consent.analytics?Object.assign({},ids):{});}
      identityWaiters.push(done);finishIdentityWaiters();
      setTimeout(done,Math.min(2000,Math.max(0,Number(timeoutMs)||1500)));
      setTimeout(function(){if(!finished&&consent.analytics)refreshIds(true);},400);
    });
  }
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
  window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('set','ads_data_redaction',true);
  var raw=document.cookie.split(';').map(function(x){return x.trim();}).find(function(x){return x.indexOf(cookieName+'=')===0;});
  if(raw){var parts=raw.slice(cookieName.length+1).split('.');if(parts.length===3&&parts[0]==='2'&&/^[01]$/.test(parts[1])&&/^[01]$/.test(parts[2])){chosen=true;consent={analytics:parts[1]==='1',ads:parts[2]==='1'};}}
  function update(){window.gtag('consent','update',{analytics_storage:consent.analytics?'granted':'denied',ad_storage:consent.ads?'granted':'denied',ad_user_data:consent.ads?'granted':'denied',ad_personalization:consent.ads?'granted':'denied'});}
  function load(){
    if(loaded||!(consent.analytics||consent.ads))return;
    loaded=true;
    window.gtag('set','linker',{domains:['voyagerballoons.eu','www.voyagerballoons.eu','tienda.voyagerballoons.eu'],accept_incoming:true,decorate_forms:true});
    window.gtag('js',new Date());window.gtag('config',tagId);window.gtag('config',adsId,{allow_enhanced_conversions:false});refreshIds();
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(tagId);s.onload=function(){refreshIds(true);};document.head.appendChild(s);
  }
  function openaiClick(){
    var name='voyager_openai_click_v1',suffix='; Domain=voyagerballoons.eu; Path=/; SameSite=Lax; Secure';
    function clear(){document.cookie=name+'=; Max-Age=0'+suffix;}
    function valid(v){return typeof v==='string'&&v.length>0&&v.length<=2048&&!/[\u0000-\u0020\u007f]/.test(v)&&encodeURIComponent(v).length<=3800;}
    if(!consent.ads){clear();return '';}
    var incomingValues=new URL(location.href).searchParams.getAll('oppref');
    if(incomingValues.length>1||(incomingValues.length===1&&!valid(incomingValues[0])))return '';
    var incoming=incomingValues.length===1?incomingValues[0]:null;
    if(valid(incoming)){
      var current=document.cookie.split(';').map(function(v){return v.trim();}).find(function(v){return v.indexOf(name+'=')===0;});
      var encoded=encodeURIComponent(incoming);
      document.cookie=name+'='+encoded+'; Max-Age=2592000'+suffix;
      return incoming;
    }
    try{
      var stored=document.cookie.split(';').map(function(v){return v.trim();}).find(function(v){return v.indexOf(name+'=')===0;});
      var value=stored?decodeURIComponent(stored.slice(name.length+1)):'';
      if(valid(value))return value;
      var sdk=document.cookie.split(';').map(function(v){return v.trim();}).find(function(v){return v.indexOf('__oppref=')===0;});
      var sdkValue=sdk?decodeURIComponent(sdk.slice(9)):'';
      return valid(sdkValue)?sdkValue:'';
    }catch(e){clear();return '';}
  }
  function acquisition(){
    var data={},url=new URL(location.href),key='voyager_measurement_attribution_v1';
    var sunsetPath=/^\/(?:sunset|vuelo-en-globo-segovia-tarde|en\/sunset-balloon-flight-segovia)(?:\.html)?\/?$/.test(url.pathname);
    var shared='voyager_acquisition_v2',suffix='; Domain=voyagerballoons.eu; Path=/; SameSite=Lax; Secure',savedAt=0;
    function readCookie(name){try{var entry=document.cookie.split(';').map(function(x){return x.trim();}).find(function(x){return x.indexOf(name+'=')===0;});return entry?decodeURIComponent(entry.slice(name.length+1)):'';}catch(e){return '';}}
    try{data=JSON.parse(sessionStorage.getItem(key)||'{}');}catch(e){}
    if(!data||typeof data!=='object'||Array.isArray(data))data={};
    // The landing page and checkout have separate sessionStorage origins.
    // Only consented, bounded acquisition fields cross that boundary.
    try{var sharedValue=JSON.parse(readCookie(shared)||'{}');
      if(sharedValue.v===2&&Number.isFinite(sharedValue.savedAt)&&sharedValue.savedAt<=Date.now()&&Date.now()-sharedValue.savedAt<2592000000&&sharedValue.data&&typeof sharedValue.data==='object'&&!Array.isArray(sharedValue.data)){
        data=sharedValue.data;savedAt=sharedValue.savedAt;
      }
    }catch(e){}
    var before=JSON.stringify(data);
    // Preserve the entry context only for this known Sunset journey, using the existing consented acquisition envelope.
    var sunsetNewOrigin=sunsetPath&&((consent.analytics&&url.searchParams.get('utm_source')&&['utm_source','utm_medium','utm_campaign','utm_content'].some(function(k){return (url.searchParams.get(k)||'')!==(data[k]||'');}))||(consent.ads&&['gclid','gbraid','wbraid','fbclid'].some(function(k){var v=url.searchParams.get(k);return v&&v!==data[k];})));
    var fields=consent.analytics?['utm_source','utm_medium','utm_campaign','utm_content','utm_term']:[];
    if(consent.ads)fields=fields.concat(['gclid','gbraid','wbraid','fbclid']);
    if(consent.analytics&&url.searchParams.get('utm_source')&&['utm_source','utm_medium','utm_campaign','utm_content'].some(function(k){return (url.searchParams.get(k)||'')!==(data[k]||'');}))data={};
    var clickFields=['gclid','gbraid','wbraid','fbclid'];
    if(consent.ads&&clickFields.some(function(k){var v=url.searchParams.get(k);return v&&v!==data[k];}))clickFields.forEach(function(k){delete data[k];});
    if(sunsetPath&&consent.analytics){
      fields=fields.concat(['landing_path','referrer_host']);
      if(sunsetNewOrigin||!(/^\/(?:sunset|vuelo-en-globo-segovia-tarde|en\/sunset-balloon-flight-segovia)(?:\.html)?\/?$/.test(data.landing_path||''))){
        data.landing_path=url.pathname;delete data.referrer_host;
        try{var entryHost=new URL(document.referrer).hostname.toLowerCase();if(/^[a-z0-9](?:[a-z0-9.-]{0,253}[a-z0-9])?$/.test(entryHost)&&!/(^|\.)voyagerballoons\.eu$/.test(entryHost))data.referrer_host=entryHost;}catch(e){}
      }
      if(data.referrer_host&&(!/^[a-z0-9](?:[a-z0-9.-]{0,253}[a-z0-9])?$/.test(data.referrer_host)||/(^|\.)voyagerballoons\.eu$/.test(data.referrer_host)))delete data.referrer_host;
    }
    fields.forEach(function(k){var v=(k==='landing_path'||k==='referrer_host')?null:url.searchParams.get(k);if(v)data[k]=v.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,k.indexOf('utm_')===0?160:500);});
    Object.keys(data).forEach(function(k){if(fields.indexOf(k)<0||typeof data[k]!=='string'||!data[k]||data[k].length>500||/[\u0000-\u001f\u007f]/.test(data[k]))delete data[k];});
    try{if(fields.length)sessionStorage.setItem(key,JSON.stringify(data));else sessionStorage.removeItem(key);}catch(e){}
    if(Object.keys(data).length){
      if(!savedAt||JSON.stringify(data)!==before){savedAt=Date.now();var value=encodeURIComponent(JSON.stringify({v:2,savedAt:savedAt,data:data}));
        // Keep below the browser's per-cookie limit; never persist arbitrary URL data.
        if(value.length<=3600)document.cookie=shared+'='+value+'; Max-Age=2592000'+suffix;
      }
    }else if(readCookie(shared))document.cookie=shared+'=; Max-Age=0'+suffix;
    if(consent.ads){
      var incoming=url.searchParams.get('fbclid'),fbc=readCookie('_fbc');
      if(incoming&&/^[A-Za-z0-9_.~-]{1,500}$/.test(incoming)&&(!fbc||fbc.split('.').slice(3).join('.')!==incoming)){
        fbc='fb.1.'+Date.now()+'.'+incoming;document.cookie='_fbc='+encodeURIComponent(fbc)+'; Max-Age=7776000'+suffix;
      }
      ['fbc','fbp'].forEach(function(k){var value=k==='fbc'?fbc:readCookie('_fbp');if(/^fb\.[0-9]\.[0-9]{10,16}\.[A-Za-z0-9_.~-]{1,500}$/.test(value))data[k]=value;});
    }else{
      // Remove both shared and legacy host-only copies on withdrawal.
      ['_fbc','_fbp'].forEach(function(k){document.cookie=k+'=; Max-Age=0'+suffix;document.cookie=k+'=; Max-Age=0; Path=/; SameSite=Lax; Secure';document.cookie=k+'=; Max-Age=0; Domain='+location.hostname+'; Path=/; SameSite=Lax; Secure';});
    }
    var oppref=openaiClick();if(oppref)data.oppref=oppref;
    if(document.documentElement)document.documentElement.setAttribute('data-voyager-openai-identity',!consent.ads?'denied':oppref?'click':readCookie('__obref')?'browser':'none');
    return data;
  }
  function deliver(channel,name,params){
    var key='voyager_purchase_'+channel+'_'+params.transaction_id;
    try{if(sessionStorage.getItem(key)==='sent')return;}catch(e){}
    if(sent[key])return;sent[key]=true;load();
    window.gtag('event',name,Object.assign({},params,{event_callback:function(){try{sessionStorage.setItem(key,'sent');}catch(e){}}}));
  }

  var partnerLoaded=false,partnerReady={openai:false,meta:false};
  function metaDispatches(){
    var result={};try{var stored=JSON.parse(window.localStorage.getItem('voyager_meta_dispatched_v1')||'{}');
      Object.keys(stored).forEach(function(k){if(/^vbs-[A-Za-z0-9]{5,12}$/.test(k)&&Number.isFinite(stored[k])&&stored[k]<=Date.now()&&Date.now()-stored[k]<7776000000)result[k]=stored[k];});
    }catch(e){}return result;
  }
  function partnerConsent(){
    if(!consent.ads)try{window.localStorage.removeItem('voyager_meta_dispatched_v1');}catch(e){}
    try{if(window.oaiq)window.oaiq('consent',consent.ads);}catch(e){}
    try{if(window.fbq)window.fbq('consent',consent.ads?'grant':'revoke');}catch(e){}
    if(!consent.ads||partnerLoaded)return;
    partnerLoaded=true;
    if(!window.oaiq){var q=function(){q.q.push(arguments);};q.q=[];window.oaiq=q;
      var o=document.createElement('script');o.async=true;o.onload=function(){partnerReady.openai=true;acquisition();if(pending)partnerPurchase(pending);};o.src='https://bzrcdn.openai.com/sdk/oaiq.min.js';document.head.appendChild(o);}
    window.oaiq('consent',true);window.oaiq('init',{pixelId:'1Ctd288nhCPeqfiwRb9eXp'});
    window.oaiq('measure','page_viewed',{type:'contents'},{opt_out:true});
    if(!window.fbq){var f=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments);};
      f.queue=[];f.push=f;f.loaded=true;f.version='2.0';window.fbq=f;window._fbq=f;
      var m=document.createElement('script');m.async=true;m.onload=function(){partnerReady.meta=true;if(pending)partnerPurchase(pending);};m.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(m);}
    window.fbq('consent','grant');window.fbq('set','autoConfig',false,'231034488264198');
    window.fbq('init','231034488264198');window.fbq('trackSingle','231034488264198','PageView');
  }
  function partnerPurchase(p){
    if(!consent.ads)return;partnerConsent();
    // A queued SDK command is not delivery. Keep a failed/blocked load retryable
    // on receipt reload; each provider is independent. This records dispatch,
    // never an acknowledgement from Meta/OpenAI.
    ['openai','meta'].forEach(function(provider){
      if(!partnerReady[provider])return;
      var key='voyager_purchase_dispatched_'+provider+'_'+p.transaction_id;
      try{if(sessionStorage.getItem(key)==='dispatched')return;}catch(e){}
      if(provider==='meta'&&metaDispatches()[p.transaction_id])return;
      if(sent[key])return;
      try{
        if(provider==='openai')window.oaiq('measure','order_created',{type:'contents',amount:Math.round(p.value*100),currency:p.currency},{event_id:p.transaction_id,opt_out:true});
        else window.fbq('trackSingle','231034488264198','Purchase',{value:p.value,currency:p.currency,content_type:'product',num_items:p.items.reduce(function(n,item){return n+(Number(item.quantity)||0);},0),contents:p.items.map(function(item){return {id:item.item_id,quantity:item.quantity,item_price:item.price};})},{eventID:p.transaction_id});
        sent[key]=true;
        try{sessionStorage.setItem(key,'dispatched');}catch(e){}
        if(provider==='meta')try{var ledger=metaDispatches();ledger[p.transaction_id]=Date.now();var bounded={};Object.keys(ledger).sort(function(a,b){return ledger[b]-ledger[a];}).slice(0,200).forEach(function(k){bounded[k]=ledger[k];});window.localStorage.setItem('voyager_meta_dispatched_v1',JSON.stringify(bounded));}catch(e){}
      }catch(e){/* Leave this provider retryable; do not suppress the other. */}
    });
  }

  function purchase(p){
    if(!p||!/^vbs-[A-Za-z0-9]{5,12}$/.test(p.transaction_id)||!Number.isFinite(p.value)||p.value<=0||p.currency!=='EUR'||!Array.isArray(p.items))return;
    pending=p;partnerPurchase(p);
    if(consent.analytics&&p.server_ga4!==true){var gaPayload=Object.assign({},p,{send_to:analyticsId});delete gaPayload.server_ga4;deliver('ga4','purchase',gaPayload);}
    if(consent.ads)deliver('ads','conversion',{send_to:target,transaction_id:p.transaction_id,value:p.value,currency:p.currency});
  }
  function choose(analytics,ads){
    chosen=true;consent={analytics:!!analytics,ads:!!ads};
    document.cookie=cookieName+'=2.'+(analytics?'1':'0')+'.'+(ads?'1':'0')+'; Domain=voyagerballoons.eu; Path=/; Max-Age=15552000; SameSite=Lax; Secure';
    update();acquisition();if(!analytics){identityGeneration++;ids={};idsRequested=false;finishIdentityWaiters();try{sessionStorage.removeItem('voyager_attribution_v1');}catch(e){}}else if(loaded)refreshIds();
    var p=document.getElementById('voyager-consent-panel');if(p)p.hidden=true;
    partnerConsent();identityState();window.dispatchEvent(new CustomEvent('voyager:consent',{detail:consent}));load();if(pending)purchase(pending);
  }
  window.voyagerMeasurement={consent:function(){return Object.assign({},consent);},attribution:acquisition,identifiers:function(){return consent.analytics?Object.assign({},ids):{};},readyIdentifiers:readyIdentifiers,choose:choose};
  window.voyagerTrack=function(name,params){if(!consent.analytics)return false;load();window.gtag('event',name,params||{});return true;};
  window.addEventListener('voyager:purchase',function(e){purchase(e.detail);});
  update();acquisition();identityState();partnerConsent();
  function mount(){
    var en=location.pathname.indexOf('/en/')===0||new URL(location.href).searchParams.get('lang')==='en';
    var style=document.createElement('style');style.textContent='#voyager-consent-panel{position:fixed;inset:auto 16px calc(16px + env(safe-area-inset-bottom));z-index:10000;box-sizing:border-box;width:auto;max-width:600px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px - env(safe-area-inset-bottom));overflow-y:auto;margin:0 auto;padding:22px;background:#fff;color:#202020;box-shadow:0 8px 32px #0003;border:1px solid #e2e2e2;border-radius:16px;font:16px/1.5 Arial,sans-serif;text-align:left}#voyager-consent-panel[hidden]{display:none}#voyager-consent-panel h2{margin:0 0 12px;color:#202020;font:700 22px/1.3 Arial,sans-serif;letter-spacing:normal;text-transform:none}#voyager-consent-panel p{margin:0 0 20px;color:#202020;font:400 16px/1.5 Arial,sans-serif}#voyager-consent-panel .choices{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}#voyager-consent-panel button{box-sizing:border-box;min-width:0;min-height:52px;padding:12px 8px;background:#fff;color:#202020;border:1px solid #777;border-radius:10px;font:700 16px/1.3 Arial,sans-serif;cursor:pointer;text-align:center;letter-spacing:normal;text-transform:none}#voyager-consent-panel button[data-choice=accept]{background:#e8bc40;color:#171717;border-color:#e8bc40}#voyager-consent-panel button:hover{border-color:#202020}#voyager-consent-panel button[data-choice=accept]:hover{background:#dcad2a;border-color:#dcad2a}#voyager-consent-panel button:focus-visible,#voyager-consent-panel a:focus-visible{outline:3px solid #245b97;outline-offset:3px}#voyager-consent-panel .cookie-policy{display:block;width:fit-content;max-width:100%;min-height:44px;box-sizing:border-box;margin:10px auto -8px;padding:10px 0;color:#202020;font:400 14px/1.5 Arial,sans-serif;text-decoration:underline;text-underline-offset:3px}#voyager-consent-settings{display:block;margin:12px auto;padding:10px;min-height:44px;background:transparent;color:inherit;border:0;text-decoration:underline;font:14px Arial,sans-serif;cursor:pointer}@media(max-width:768px){body.with-mobile-cta #voyager-consent-panel,body:has(.mobile-order-bar) #voyager-consent-panel{bottom:calc(88px + env(safe-area-inset-bottom));max-height:calc(100vh - 104px);max-height:calc(100dvh - 104px - env(safe-area-inset-bottom))}}@media(max-width:360px){#voyager-consent-panel{inset-inline:12px;padding:18px}#voyager-consent-panel h2{font-size:20px}#voyager-consent-panel .choices{gap:10px}}';document.head.appendChild(style);
    var panel=document.createElement('section');panel.id='voyager-consent-panel';panel.setAttribute('aria-labelledby','voyager-consent-title');panel.hidden=chosen;
    panel.innerHTML='<h2 id="voyager-consent-title">'+(en?'Cookies… you decide':'Lo de las cookies… tú decides')+'</h2><p>'+(en?'We use cookies to keep the website working and improve your browsing experience.':'Usamos cookies para que la web funcione y tu experiencia de navegación sea mejor.')+'</p><div class="choices"><button type="button" data-choice="accept">'+(en?'Accept':'Aceptar')+'</button><button type="button" data-choice="reject">'+(en?'Reject':'Rechazar')+'</button></div>';
    var policy=document.createElement('a');policy.className='cookie-policy';policy.href='https://www.voyagerballoons.eu/legales#cookies';policy.textContent=en?'Cookie policy':'Política de cookies';panel.appendChild(policy);
    document.body.appendChild(panel);
    panel.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var accept=b.dataset.choice==='accept';choose(accept,accept);});});
    var settings=document.createElement('button');settings.id='voyager-consent-settings';settings.type='button';settings.textContent=en?'Cookie preferences':'Preferencias de cookies';settings.addEventListener('click',function(){panel.hidden=false;panel.querySelector('button').focus();});document.body.appendChild(settings);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else setTimeout(mount,0);
  ['pointerdown','keydown','touchstart'].forEach(function(n){window.addEventListener(n,load,{once:true,passive:true,capture:true});});
  function schedule(){setTimeout(function(){if('requestIdleCallback'in window)window.requestIdleCallback(load,{timeout:2000});else load();},12000);}
  if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
})();(function () {
  function storefrontUrl(link) {
    var source;
    try { source = new URL(link.href, window.location.href); } catch (_error) { return ''; }
    if (source.hostname !== 'shop.voyagerballoons.eu') return '';
    var legacyPath = source.pathname.toLowerCase();
    var legacyProduct = source.searchParams.get('add-to-cart');
    var label = (link.textContent || '').toLowerCase();
    if (legacyPath.indexOf('braganza') !== -1 || legacyPath.indexOf('braganca') !== -1) {
      return 'https://www.aosabordovento.net/voo-de-balao-braganca';
    }
    // Private flights are not yet available in the new Segovia checkout.
    if (legacyPath.indexOf('privado') !== -1 || legacyPath.indexOf('private') !== -1) return '';
    if (legacyPath.indexOf('segovia-comfort') !== -1 || legacyProduct === '4164') return 'https://tienda.voyagerballoons.eu/reservar?producto=comfort';
    if (label.indexOf('regal') !== -1 || window.location.pathname.indexOf('regalar') !== -1) return 'https://tienda.voyagerballoons.eu/regalar';
    return 'https://tienda.voyagerballoons.eu/reservar?producto=classic';
  }

  function updateLegacyStoreLinks() {
    document.querySelectorAll('a[href*="shop.voyagerballoons.eu"]').forEach(function (link) {
      var destination = storefrontUrl(link);
      if (destination) link.href = destination;
    });
  }

  function decorateStorefrontAttribution(link) {
    var destination;
    try { destination = new URL(link.href, window.location.href); } catch (_error) { return; }
    if (destination.hostname !== 'tienda.voyagerballoons.eu') return;

    var sunsetJourney=/^\/(?:sunset|vuelo-en-globo-segovia-tarde|en\/sunset-balloon-flight-segovia)(?:\.html)?\/?$/.test(window.location.pathname);
    var choice=window.voyagerMeasurement?window.voyagerMeasurement.consent():{analytics:false,ads:false};
    // Rebuild only this journey's optional fields, so a withdrawn or narrower choice cannot reuse a decorated link.
    if(sunsetJourney)['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid','fbclid','oppref','vb_landing_path','vb_referrer_host'].forEach(function(k){destination.searchParams.delete(k);});
    var acquisition = window.voyagerMeasurement ? window.voyagerMeasurement.attribution() : {};
    destination.searchParams.delete('oppref');
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid','fbclid','oppref'].forEach(function (field) {
      var value = acquisition[field];
      if (value && !destination.searchParams.has(field)) destination.searchParams.set(field, value);
    });

    var referrerHost = '';
    try { referrerHost = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; } catch (_error) {}
    if(sunsetJourney&&choice.analytics&&acquisition.landing_path)referrerHost=acquisition.referrer_host||'';
    if (window.voyagerMeasurement && window.voyagerMeasurement.consent().analytics && !destination.searchParams.has('gclid') && !destination.searchParams.has('gbraid') && !destination.searchParams.has('wbraid') && !destination.searchParams.has('utm_source') && referrerHost) {
      if (/(^|\.)google\./.test(referrerHost)) {
        destination.searchParams.set('utm_source', 'google');
        destination.searchParams.set('utm_medium', 'organic');
      } else if (/(^|\.)bing\.com$/.test(referrerHost)) {
        destination.searchParams.set('utm_source', 'bing');
        destination.searchParams.set('utm_medium', 'organic');
      }
    }
    if(!sunsetJourney||choice.analytics){
    destination.searchParams.set('vb_landing_path', sunsetJourney&&acquisition.landing_path?acquisition.landing_path:window.location.pathname || '/');
    if (referrerHost) destination.searchParams.set('vb_referrer_host', referrerHost);
    }
    link.href = destination.toString();
  }


  updateLegacyStoreLinks();
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href*="tienda.voyagerballoons.eu"], a[href*="shop.voyagerballoons.eu"]');
    if (!link) return;
    var legacy = storefrontUrl(link);
    if (legacy) link.href = legacy;
    decorateStorefrontAttribution(link);
    // Navigation never waits for an analytics request.
  }, true);
})();

