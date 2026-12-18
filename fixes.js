/* PACM buyer-audit fixes (P0/P1). Loaded last; overrides unsafe defaults in index/studio/gallery. */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* ---------- CSS: mobile overflow, calendar filter, tap targets ---------- */
var css=document.createElement('style');
css.textContent='html,body{overflow-x:hidden!important;max-width:100%}*{box-sizing:border-box}img,canvas,video{max-width:100%!important;height:auto}p,li,td,div,span,a,textarea{overflow-wrap:anywhere;word-break:break-word}#cal .dim{display:none!important}[data-chip]{display:inline-flex;align-items:center;min-height:40px;padding:8px 12px!important;margin:3px;cursor:pointer}button,select,input{min-height:40px}@media(max-width:640px){h1{font-size:28px!important}.grid,[class*=grid]{grid-template-columns:1fr!important}section{padding-left:14px!important;padding-right:14px!important}}';
document.head.appendChild(css);
/* ---------- Licence: allowlist only (hashed real codes + test). Plug private Sheet via Apps Script URL in LICENCE_API. ---------- */
var LICENCE_API=''; /* e.g. https://script.google.com/macros/s/XXXX/exec - must return {ok:true} for ?code=&name= */
var LICENCE_HASHES=[]; /* SHA-256 hex of real buyer codes, e.g. sha256('PACM-ABC123') */
function sha(s){if(!(window.crypto&&crypto.subtle))return Promise.resolve('');return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join(String.fromCharCode(10))}).catch(function(){return ''})}
function validCode(code,name){
  code=(code||'').trim().toUpperCase();
  var test=String.fromCharCode(80,65,67,77,45,84,69,83,84,48,49); /* PACM-TEST01 */
  if(code===test)return Promise.resolve(true);
  if(!/^PACM-[A-Z0-9]{6}$/.test(code))return Promise.resolve(false);
  if(LICENCE_API){return fetch(LICENCE_API+'?code='+encodeURIComponent(code)+'&name='+encodeURIComponent(name||'')).then(function(r){return r.json()}).then(function(j){return !!(j&&j.ok)}).catch(function(){return false})}
  return sha(code).then(function(h){return LICENCE_HASHES.indexOf(h)>-1});
}
function showLock(){
  var l=$('lock');if(l)l.style.display='flex';
  var b=$('licbar');if(b)b.style.display='none';
}
function showUnlocked(name,code){
  var l=$('lock');if(l)l.style.display='none';
  var b=$('licbar');if(b)b.style.display='flex';
  var t=$('licText');if(t)t.textContent='\uD83D\uDD13 Licensed to '+name+' \u00B7 '+code;
}
if($('unlockBtn')){
  $('unlockBtn').onclick=function(){
    var name=($('licName').value||'').trim(),code=($('licCode').value||'').trim().toUpperCase(),err=$('licErr');
    if(!name){if(err)err.textContent='Please enter your name.';return}
    validCode(code,name).then(function(ok){
      if(!ok){if(err)err.textContent='That licence code is not valid. Check your purchase email or contact support.';return}
      try{localStorage.setItem('pacm_lic',JSON.stringify({name:name,code:code}))}catch(e){}
      if(err)err.textContent='';showUnlocked(name,code);
    });
  };
}
/* Re-validate any stored licence on load (kills old any-code unlocks). */
try{
  var stored=JSON.parse(localStorage.getItem('pacm_lic')||'null');
  if(stored&&stored.code){validCode(stored.code,stored.name).then(function(ok){if(!ok){localStorage.removeItem('pacm_lic');showLock()}else showUnlocked(stored.name,stored.code)})}
}catch(e){}
/* ---------- Photo fetch: CC0/PDM only + person filter (Openverse) ---------- */
var PERSON=/\b(woman|women|man|men|girl|boy|people|person|portrait|face|child|children|kid|baby|bride|groom|couple|family|model|selfie|human|lady|guy|actor|actress|singer|player|worker|student|teacher|mother|father|daughter|son|sister|brother)\b/i;
var origFetch=window.fetch;
if(origFetch){
  window.fetch=function(input,init){
    var url=typeof input==='string'?input:(input&&input.url)||'';
    if(url.indexOf('api.openverse.org')>-1){
      try{var u=new URL(url);u.searchParams.set('license','cc0,pdm');u.searchParams.set('license_type','all');u.searchParams.set('filter_dead','true');input=u.toString()}catch(e){}
      return origFetch.call(this,input,init).then(function(r){
        return r.clone().json().then(function(j){
          if(j&&Array.isArray(j.results)){
            j.results=j.results.filter(function(x){
              var lic=(x.license||'').toLowerCase();
              if(lic!=='cc0'&&lic!=='pdm')return false;
              var hay=((x.title||'')+' '+((x.tags||[]).map(function(t){return t.name||t}).join(String.fromCharCode(10))));
              return !PERSON.test(hay);
            });
          }
          return new Response(JSON.stringify(j),{status:r.status,headers:{'Content-Type':'application/json'}});
        }).catch(function(){return r});
      });
    }
    return origFetch.apply(this,arguments);
  };
}
/* ---------- Category state sync ---------- */
var DEFAULTS=[
 [/home|decor/i,'small apartment decor','storage boxes','https://example.com/storage-boxes'],
 [/recipe|food/i,'easy weeknight dinners','air fryer','https://example.com/air-fryer'],
 [/fashion|style/i,'capsule wardrobe outfits','linen blazer','https://example.com/linen-blazer'],
 [/beauty|skincare/i,'simple skincare routine','vitamin C serum','https://example.com/vitamin-c-serum'],
 [/fitness|weight/i,'home workout routine','resistance bands','https://example.com/resistance-bands'],
 [/diy|craft/i,'easy DIY home projects','cordless drill','https://example.com/cordless-drill'],
 [/travel/i,'budget travel tips','packing cubes','https://example.com/packing-cubes'],
 [/parent|kids/i,'toddler activities at home','activity book','https://example.com/activity-book'],
 [/money|finance/i,'saving money on a budget','budget planner','https://example.com/budget-planner'],
 [/blog|affiliate|marketing/i,'Pinterest affiliate marketing','keyword tool','https://example.com/keyword-tool'],
 [/garden/i,'small-space gardening','raised garden bed','https://example.com/raised-garden-bed'],
 [/wedding|event/i,'budget wedding planning','wedding planner book','https://example.com/wedding-planner']
];
function catText(){var c=$('cat');return c?c.options[c.selectedIndex].text:''}
function defaultsFor(){var t=catText();for(var i=0;i<DEFAULTS.length;i++)if(DEFAULTS[i][0].test(t))return DEFAULTS[i];return DEFAULTS[0]}
function setVal(id,v){var e=$(id);if(e){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}}
function syncCategory(regen){
  var d=defaultsFor();
  setVal('topic',d[1]);setVal('offer',d[2]);setVal('link',d[3]);setVal('tsProduct',d[2]);
  var t=$('topic');if(t)t.dispatchEvent(new Event('change',{bubbles:true}));
  if(regen){setTimeout(function(){if($('tsSuggest'))$('tsSuggest').click();if($('tsGen'))$('tsGen').click()},350)}
}
if($('cat'))$('cat').addEventListener('change',function(){setTimeout(function(){syncCategory(true)},50)});
/* Fix incoherent stored defaults on load. */
setTimeout(function(){
  var topic=($('topic')||{}).value||'',offer=($('offer')||{}).value||'',d=defaultsFor(),bad=false;
  DEFAULTS.forEach(function(x){if(x!==d&&(topic===x[1]||offer===x[2]))bad=true});
  if(bad)syncCategory(true);
},600);
/* Generate plan must also regenerate the full post (no stale link/goal). */
if($('genBtn'))$('genBtn').addEventListener('click',function(){setTimeout(function(){if($('tsGen'))$('tsGen').click()},300)});
/* ---------- Styles: recolor red accents to chosen theme ---------- */
var THEMES={red:[225,29,72],cream:[180,83,9],dark:[17,24,39],green:[21,128,61],purple:[124,58,237]};
function applyTheme(){
  var sel=$('tsTheme'),cv=$('tsCanvas');if(!sel||!cv)return;
  var rgb=THEMES[sel.value];if(!rgb)return;
  try{
    var ctx=cv.getContext('2d'),img=ctx.getImageData(0,0,cv.width,cv.height),p=img.data;
    for(var i=0;i<p.length;i+=4){if(p[i]>170&&p[i+1]<110&&p[i+2]<110&&p[i]>p[i+1]+70){p[i]=rgb[0];p[i+1]=rgb[1];p[i+2]=rgb[2]}}
    ctx.putImageData(img,0,0);
  }catch(e){}
}
function themeSoon(){[400,1200,2500].forEach(function(ms){setTimeout(applyTheme,ms)})}
if($('tsTheme'))$('tsTheme').addEventListener('change',themeSoon);
['tsGen','tsNewImage'].forEach(function(id){if($(id))$(id).addEventListener('click',themeSoon)});
themeSoon();
/* ---------- Sizes export: Reel / Idea / Square in addition to 1000x1500 Pin ---------- */
function exportSize(w,h,label){
  var cv=$('tsCanvas');if(!cv)return;
  applyTheme();
  var out=document.createElement('canvas');out.width=w;out.height=h;
  var ctx=out.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,w,h);
  var scale=Math.max(w/cv.width,h/cv.height),dw=cv.width*scale,dh=cv.height*scale;
  ctx.drawImage(cv,(w-dw)/2,(h-dh)/2,dw,dh);
  var a=document.createElement('a');a.download='pacm-'+label+'-'+w+'x'+h+'.png';a.href=out.toDataURL('image/png');a.click();
}
setTimeout(function(){
  var dl=$('tsDownload');if(!dl||$('tsSizeReel'))return;
  [[1080,1920,'Reel 1080 \u00D7 1920','reel'],[1080,1350,'Idea Pin 1080 \u00D7 1350','idea'],[1080,1080,'Square 1080 \u00D7 1080','square']].forEach(function(s){
    var b=document.createElement('button');b.type='button';b.className=dl.className;b.id='tsSize'+s[3];
    b.textContent='\u2B07 Download '+s[2];b.style.margin='4px';
    b.onclick=function(){exportSize(s[0],s[1],s[3])};
    dl.parentNode.insertBefore(b,dl.nextSibling);
  });
},800);
/* ---------- Analytics defaults zero ---------- */
setTimeout(function(){
  var saved=null;try{saved=localStorage.getItem('pacm_metrics')}catch(e){}
  if(!saved){['mImp','mSave','mClick','mEarn'].forEach(function(id){if($(id))$(id).value=0})}
},500);
/* ---------- Progress calc ---------- */
function fixProgress(){
  var doneEl=$('stDone');if(!doneEl)return;
  var done=parseInt(doneEl.textContent,10)||0;
  if($('stPct'))$('stPct').textContent=(done/450*100).toFixed(1)+'%';
  var start=($('start')||{}).value;
  if(start&&$('stLeft')){
    var elapsed=Math.floor((new Date(new Date().toISOString().slice(0,10)+'T12:00:00')-new Date(start+'T12:00:00'))/86400000);
    $('stLeft').textContent=Math.max(0,Math.min(90,90-elapsed));
  }
}
setInterval(fixProgress,1000);fixProgress();
/* ---------- Flow order: Bonus to end, Guide after Mission ---------- */
function sectionOf(headingText){
  var hs=$$('h1,h2,h3');
  for(var i=0;i<hs.length;i++)if(hs[i].textContent.indexOf(headingText)>-1)return hs[i].closest('section')||hs[i].parentElement;
  return null;
}
setTimeout(function(){
  var bonus=sectionOf('Bonus Packs'),guide=sectionOf('Beginner Guide'),mission=sectionOf("Today's mission")||sectionOf('Today\u2019s mission');
  var main=document.querySelector('main')||document.body;
  if(bonus&&main&&bonus.parentNode)main.appendChild(bonus);
  if(guide&&mission&&mission.parentNode)mission.parentNode.insertBefore(guide,mission.nextSibling);
  /* Support / licence terms note */
  if(!$('pacmTerms')){
    var note=document.createElement('section');note.id='pacmTerms';
    note.innerHTML='<h2>Licence, support &amp; privacy</h2><p>Your licence is for your own use; do not share or resell your code. Need help? Contact support via the Telegram / email links on this page - replies within 2 business days. Your plan, tasks and licence are stored only in this browser (localStorage); clearing browser data removes them, so keep your licence code from your purchase email. Photos are sourced as CC0/public-domain where verified; always keep any photo credit shown in your post and follow Pinterest and affiliate-program disclosure rules (#ad).</p>';
    main.appendChild(note);
  }
},900);
/* ---------- Claims / guide examples / credit cleanup ---------- */
function cleanText(s){
  if(!s)return s;
  var topic=(($('topic')||{}).value||'your niche');
  var title=topic.replace(/\b\w/g,function(c){return c.toUpperCase()});
  s=s.replace(/copyright-free/gi,'CC0/public-domain (where verified; keep any credit shown)');
  s=s.replace(/Unlimited copyright-free/gi,'Large CC0/public-domain');
  s=s.replace(/Unlimited photos/gi,'Large photo pool');
  s=s.replace(/never a person, never repeated/gi,'person-filtered, repeats avoided where possible');
  s=s.replace(/https:\/\/commons\.wikimedia\.org\/\S+/g,'(photo source on Wikimedia Commons - keep credit above)');
  if(!/travel/i.test(catText())){
    s=s.replace(/Travel Tips for Busy Moms/g,title+' Tips for Beginners');
    s=s.replace(/Budget Travel Hacks/g,title+' Ideas');
    s=s.replace(/Family Travel Deals/g,title+' Finds');
    s=s.replace(/budget travel tips/gi,topic);
    s=s.replace(/travel tips/gi,topic+' tips');s=s.replace(/Packing Hacks/g,title+' Hacks');s=s.replace(/packing hacks/gi,topic+' hacks');s=s.replace(/Travel Essentials/g,title+' Essentials');s=s.replace(/travel essentials/gi,topic+' essentials');s=s.replace(/Dream Destinations/g,title+' Ideas');s=s.replace(/Packing Cubes Checklist/g,title+' Checklist');s=s.replace(/packing cubes/gi,topic);s=s.replace(/small apartment decor/gi,topic);
  }
  var pins=parseInt((($('pins')||{}).value||'5'),10)||5;
  s=s.replace(/Make 5 supporting Pin\(s\)/g,'Make '+Math.max(0,pins-1)+' supporting Pin(s)');
  s=s.replace(/Make 5 supporting Pins/g,'Make '+Math.max(0,pins-1)+' supporting Pins');
  return s;
}
var cleaning=false;
function cleanAll(){
  if(cleaning)return;cleaning=true;
  try{
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(function(n){var v=cleanText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
    $$('textarea').forEach(function(t){var v=cleanText(t.value);if(v!==t.value)t.value=v});
    /* Hide non-CC0 / person gallery items. */$$('img').forEach(function(im){var d=((im.alt||'')+' '+(im.title||''));if(/CC BY/.test(d)||PERSON.test(d)||/Prince Charles|Lady Diana|Royal Wedding/i.test(d)){var w=im.closest('button')||im;w.style.display='none'}});
    $$('button').forEach(function(b){
      var t=b.textContent||'';
      if(/CC BY(?!-SA 4\.0 \u00B7 keep)/.test(t)&&/Photo by|CC BY/.test(t)&&b.querySelector('img'))b.style.display='none';
    });
  }catch(e){}
  cleaning=false;
}
/* ---------- Jone request: varied titles on Suggest, custom title, per-field copy boxes ---------- */ var css2=document.createElement('style'); css2.textContent='#tsContext{margin:10px 0;padding:10px 12px;background:#fff8e6;border:1px solid #f0d3ac;border-radius:12px;line-height:1.5}#pacmCopyBoxes{margin:18px 0}#pacmCopyBoxes .pcb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:12px}.pcb-box{border:1.5px solid #f0d9de;border-radius:16px;padding:14px;background:#fffdfb}.pcb-box label{font-weight:800;display:block;margin-bottom:6px}.pcb-box textarea{width:100%;min-height:64px}.pcb-box button{width:100%;min-height:48px;margin-top:8px;border:0;border-radius:999px;background:#211922;color:#fff;font-weight:800;cursor:pointer}#tsCustomGen{min-height:48px;margin:8px 0;border:0;border-radius:999px;background:#e60023;color:#fff;font-weight:800;padding:12px 20px;cursor:pointer;width:100%}@media(max-width:640px){#pacmCopyBoxes .pcb-grid{grid-template-columns:1fr}.pcb-box button,#tsCustomGen{width:100%}}'; document.head.appendChild(css2); function titleButtons(){   return $$('button').filter(function(b){return /^(LISTICLE|BEGINNER GUIDE|MISTAKES|CHECKLIST|BEFORE|WORTH IT|BUDGET|SECRETS|STEP BY STEP|CHALLENGE|BUSY PEOPLE|STOP DOING|BEST FINDS|ROUTINE|SAVE-WORTHY)/i.test((b.textContent||'').trim())}); } function tsContext(){   var c=$('tsContext');   if(!c&&$('tsShuffle')){c=document.createElement('div');c.id='tsContext';$('tsShuffle').parentNode.insertBefore(c,$('tsShuffle').nextSibling)}   if(c)c.innerHTML='<b>Category:</b> '+catText()+' &nbsp;\u00B7&nbsp; <b>Product / topic:</b> '+((($('tsProduct')||{}).value)||(($('topic')||{}).value)||'')+'<br>Click <b>Suggest titles</b> to see varied title ideas (not a serial list), or write your own title below.';   return c; } function hideTitles(){titleButtons().forEach(function(b){b.style.setProperty('display','none','important');if(b.parentNode)b.parentNode.style.setProperty('display','none','important')});tsContext()} function showVariedTitles(){   var btns=titleButtons();   for(var i=btns.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=btns[i];btns[i]=btns[j];btns[j]=t}   btns.forEach(function(b,idx){if(b.parentNode){b.parentNode.style.removeProperty('display');b.parentNode.appendChild(b)}if(idx<9){b.style.removeProperty('display')}else{b.style.setProperty('display','none','important')}});   tsContext(); } var titlesShown=false,tsLoad=Date.now();[800,1600,2800,4500].forEach(function(ms){setTimeout(function(){if(!titlesShown)hideTitles()},ms)});setInterval(function(){if(!titlesShown){hideTitles()}else{var vis=titleButtons().filter(function(b){return b.offsetParent!==null});if(vis.length>9)showVariedTitles()}},1200); if($('tsSuggest'))$('tsSuggest').addEventListener('pointerdown',function(e){titlesShown=true;[150,700,1400].forEach(function(ms){setTimeout(showVariedTitles,ms)})}); if($('tsShuffle'))$('tsShuffle').addEventListener('pointerdown',function(e){titlesShown=true;[150,700,1400].forEach(function(ms){setTimeout(showVariedTitles,ms)})}); if($('cat'))$('cat').addEventListener('change',function(){setTimeout(hideTitles,900)}); if($('tsProduct'))$('tsProduct').addEventListener('input',tsContext); /* Custom title */ setTimeout(function(){   var t=$('tsTitle');if(!t||$('tsCustomGen'))return;   t.placeholder='Write your own Pin title here\u2026';   var b=document.createElement('button');b.type='button';b.id='tsCustomGen';   b.textContent='\u270D\uFE0F Generate image with my title';   b.onclick=function(){     if(!t.value.trim()){t.focus();t.placeholder='Please write your title first';return}     if($('tsGen'))$('tsGen').click();     setTimeout(function(){var cv=$('tsCanvas');if(cv)cv.scrollIntoView({behavior:'smooth',block:'center'})},600);   };   t.parentNode.insertBefore(b,t.nextSibling);   t.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();b.click()}}); },900); /* Per-field copy boxes below the generated Pin image / post */ var PCB_FIELDS=[['Pin Title','PIN TITLE'],['Description','DESCRIPTION'],['Keywords','KEYWORDS'],['Hashtags','HASHTAGS'],['Board','BOARD'],['Link','DESTINATION LINK'],['Alt text','ALT TEXT'],['First comment','FIRST COMMENT']]; function parsePost(){   var text=(($('tsPost')||{}).value)||'',lines=text.split(String.fromCharCode(10)),out={},cur=null;   var heads=PCB_FIELDS.map(function(f){return f[1]}).concat(['IMAGE','GOAL']);   lines.forEach(function(line){     var clean=line.replace(/[^A-Za-z ]/g,'').trim().toUpperCase();     var hit=null;     heads.forEach(function(h){if(clean===h||clean.indexOf(h)===0)hit=h});     if(hit&&line.length<60){cur=hit;if(!out[cur])out[cur]=[];return}     if(cur)out[cur].push(line);   });   var res={};   PCB_FIELDS.forEach(function(f){res[f[0]]=((out[f[1]]||[]).join(String.fromCharCode(10))).trim()});   if(!res['Pin Title'])res['Pin Title']=(($('tsTitle')||{}).value)||'';   if(!res['Link'])res['Link']=(($('link')||{}).value)||'';   return res; } function buildCopyBoxes(){   if($('pacmCopyBoxes')||!$('tsPost'))return;   var wrap=document.createElement('div');wrap.id='pacmCopyBoxes';   wrap.innerHTML='<h3>\uD83D\uDCCB Copy each field into Pinterest</h3><p>Generate your Pin above, then copy each box into the matching Pinterest field.</p><div class="pcb-grid"></div>';   var grid=wrap.querySelector('.pcb-grid');   PCB_FIELDS.forEach(function(f){     var box=document.createElement('div');box.className='pcb-box';     var id='pcb-'+f[0].replace(/[^A-Za-z]/g,'');     box.innerHTML='<label for="'+id+'">'+f[0]+'</label><textarea id="'+id+'" readonly rows="3"></textarea>';     var btn=document.createElement('button');btn.type='button';btn.textContent='\uD83D\uDCCB Copy '+f[0];     btn.onclick=function(){       var ta=$(id),val=ta.value;       function done(){btn.textContent='\u2713 Copied '+f[0];setTimeout(function(){btn.textContent='\uD83D\uDCCB Copy '+f[0]},1800)}       if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(val).then(done).catch(function(){ta.select();document.execCommand('copy');done()})}       else{ta.select();document.execCommand('copy');done()}     };     box.appendChild(btn);grid.appendChild(box);   });   var anchor=$('tsPost'),col=anchor.parentNode,parent=col.parentNode;   if(parent&&parent.parentNode)parent.parentNode.insertBefore(wrap,parent.nextSibling);   else if(col)col.appendChild(wrap);   updateCopyBoxes(); } function updateCopyBoxes(){   if(!$('pacmCopyBoxes')){buildCopyBoxes();return}   var vals=parsePost();   PCB_FIELDS.forEach(function(f){var ta=$('pcb-'+f[0].replace(/[^A-Za-z]/g,''));if(ta&&ta.value!==vals[f[0]])ta.value=vals[f[0]]}); } setTimeout(buildCopyBoxes,1200); setInterval(updateCopyBoxes,2000); if($('tsGen'))$('tsGen').addEventListener('click',function(){setTimeout(updateCopyBoxes,700)}); setTimeout(cleanAll,1000);setInterval(cleanAll,3000);
})();
