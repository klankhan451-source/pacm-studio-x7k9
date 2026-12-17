/* Songlap Deals: real Telegram/Gmail Support logos, product logo, honest promise. */
(function(){
var TG='<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" style="display:block"><circle cx="12" cy="12" r="12" fill="#fff"/><path fill="#229ED9" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-.817 4.476-.722z"/></svg>';
var GM='<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" style="display:block"><rect x="1" y="4" width="22" height="16" rx="2.5" fill="#fff" stroke="#dadce0"/><path fill="#4285F4" d="M1 6.8 5.6 10.2V20H3.5A2.5 2.5 0 0 1 1 17.5z"/><path fill="#34A853" d="M23 6.8 18.4 10.2V20h2.1A2.5 2.5 0 0 0 23 17.5z"/><path fill="#FBBC04" d="M23 4h-4.6v6.2L23 6.8z"/><path fill="#EA4335" d="M5.6 4 12 8.9 18.4 4v6.2L12 15 5.6 10.2z"/><path fill="#C5221F" d="M1 4h4.6v6.2L1 6.8z"/></svg>';
var LOGO='<svg width="92" height="92" viewBox="0 0 96 96" role="img" aria-label="Pinterest Affiliate Cash Machine logo" style="display:block;filter:drop-shadow(0 10px 20px rgba(230,0,35,.35))"><defs><linearGradient id="pacmG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e60023"/><stop offset=".55" stop-color="#ff5a3c"/><stop offset="1" stop-color="#ffb703"/></linearGradient></defs><rect x="4" y="4" width="88" height="88" rx="24" fill="url(#pacmG)"/><circle cx="41" cy="41" r="25" fill="#fff"/><text x="41" y="54" font-family="Arial,sans-serif" font-size="38" font-weight="900" fill="#e60023" text-anchor="middle">P</text><circle cx="69" cy="67" r="17" fill="#ffd166" stroke="#fff" stroke-width="4"/><text x="69" y="74" font-family="Arial,sans-serif" font-size="19" font-weight="900" fill="#8a4b00" text-anchor="middle">$</text></svg>';
function small(s){return s.replace('width="30" height="30"','width="22" height="22"');}
function cleanup(){
 document.querySelectorAll('a[href*="t.me/"],a[href^="mailto:"]').forEach(function(a){
  if(a.closest('#songlapSupport'))return;
  var tg=a.href.indexOf('t.me')>-1;
  a.innerHTML=(tg?small(TG):small(GM))+'<span>'+(tg?'Telegram':'Gmail')+'</span>';
  a.style.cssText='display:inline-flex;align-items:center;gap:6px;vertical-align:middle;font-weight:800;text-decoration:none';
  a.setAttribute('aria-label',tg?'Telegram support':'Gmail support');
 });
 document.querySelectorAll('body > div,body > footer').forEach(function(el){
  if(el.id==='songlapSupport'||el.id==='lock')return;
  if(el.querySelector('input'))return;
  var s=getComputedStyle(el);
  if(s.position==='fixed'&&el.querySelector('a[href*="t.me/"]'))el.style.display='none';
 });
}
function run(){
 if(!document.getElementById('songlapSupport')){
  var d=document.createElement('div');d.id='songlapSupport';d.setAttribute('role','contentinfo');d.setAttribute('aria-label','Support');
  d.style.cssText='position:fixed;right:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:10px;background:#fff;color:#211922;border:1px solid rgba(0,0,0,.08);border-radius:999px;padding:8px 14px 8px 18px;box-shadow:0 12px 32px rgba(0,0,0,.25);font:800 15px system-ui,Arial,sans-serif';
  d.innerHTML='Support <a href="https://t.me/+ZN7rZTqNhyA0ODk1" target="_blank" rel="noopener" aria-label="Telegram support" title="Telegram support" style="display:inline-flex;line-height:0">'+TG+'</a><a href="mailto:mdovkhan01@gmail.com" aria-label="Gmail support" title="Email support" style="display:inline-flex;line-height:0">'+GM+'</a>';
  document.body.appendChild(d);
 }
 cleanup();
 var fav=document.querySelector('link[rel="icon"]');
 if(!fav){fav=document.createElement('link');fav.rel='icon';document.head.appendChild(fav);}
 fav.type='image/svg+xml';
 fav.href='data:image/svg+xml,'+encodeURIComponent(LOGO.replace('width="92" height="92"','width="96" height="96"'));
 var pin=document.querySelector('.hero .pin');
 if(pin&&!pin.dataset.logo){pin.dataset.logo='1';pin.innerHTML=LOGO;pin.style.cssText='display:flex;justify-content:center;margin:0 auto 10px;font-size:0';}
 var lockPin=document.querySelector('#lock .pin');
 if(lockPin&&!lockPin.dataset.logo){lockPin.dataset.logo='1';lockPin.innerHTML=LOGO;lockPin.style.cssText='display:flex;justify-content:center;margin:0 auto 8px;font-size:0';}
 document.querySelectorAll('p,h2').forEach(function(el){
  if(el.textContent.indexOf('Turn Pinterest searches into affiliate clicks')>-1)el.textContent='Plan Pins, Reels and Ideas designed to earn saves and outbound clicks \u2014 with a clear daily task, honest affiliate disclosure, and no income guarantee.';
  if(el.textContent.trim()==='1 \u00b7 Set up your cash machine')el.textContent='1 \u00b7 Set up your 90-day plan';
 });
 var hero=document.querySelector('.hero');
 if(hero&&!document.getElementById('honestPromise')){
  var box=document.createElement('section');box.id='honestPromise';
  box.style.cssText='background:#fff;border:2px solid #ffd166;border-radius:18px;padding:18px 20px;margin:16px 0;box-shadow:0 8px 24px rgba(0,0,0,.08);text-align:left';
  box.innerHTML='<h2 style="margin:0 0 8px;font-size:20px">\u2764\ufe0f Honest promise \u2014 what you get, and what you don\u2019t</h2>'
  +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;font-size:14px;line-height:1.55">'
  +'<div><b style="color:#137333">\u2713 You get:</b> a 90-day Pin, Reel and Idea plan; one clear daily task; copy-ready titles, captions and image prompts; the Title Studio with a downloadable 1000\u00d71500 Pin image; progress saved in your browser; and support by Telegram or Gmail.</div>'
  +'<div><b style="color:#b3261e">\u2717 You don\u2019t get:</b> guaranteed income, sales, traffic or viral Pins; a Pinterest or affiliate-program account or approval; done-for-you posting; products, ads or ad spend. Results depend on your niche, consistency, content quality and each program\u2019s rules. Always disclose affiliate links and follow Pinterest policies.</div></div>';
  hero.parentNode.insertBefore(box,hero.nextSibling);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setTimeout(run,700);setTimeout(run,1800);
})();

/* Included bonuses + Day1 buyer-test fixes. */
(function(){
(function(){function $(id){return document.getElementById(id);}
var EX={home:['Cozy Small-Space Storage Ideas','storage boxes','Small Apartment Storage Ideas | Cozy Home Organization'],food:['Easy Weeknight Dinners','air fryer','15-Minute Weeknight Dinners | Easy Family Meals'],fashion:['Affordable Summer Outfits','linen dress','Summer Outfit Ideas | Affordable Style Finds'],beauty:['Simple Morning Skincare','vitamin C serum','Morning Skincare Routine | Glowing Skin Tips'],fitness:['Beginner Home Workouts','resistance bands','Beginner Home Workout Plan | No Gym Needed'],diy:['Cozy Weekend Craft Projects','craft storage cart','Weekend DIY Projects | Cozy Craft Room Ideas'],travel:['Dreamy Weekend Getaways','packing cubes','Weekend Getaway Packing List | Travel Tips'],parenting:['Calm Family Routines','kids activity book','Family Routine Ideas | Calm Home Tips'],finance:['Simple Budget Habits','budget planner','Monthly Budget Checklist | Save Money Tips'],blog:['Cozy Creator Workspace','laptop stand','Creator Workspace Setup | Blogging Tips'],garden:['Sunlit Balcony Garden','herb garden kit','Balcony Garden Ideas | Grow Herbs at Home'],wedding:['Elegant Budget Wedding Details','wedding table decor','Budget Wedding Decor Ideas | Elegant Details']};
function catKey(){var c=$('cat');return c?c.value:'home';}
function catLabel(){var c=$('cat');return c&&c.options[c.selectedIndex]?c.options[c.selectedIndex].text:'your category';}
function product(){var p=$('tsProduct');return p&&p.value.trim()?p.value.trim():(EX[catKey()]?EX[catKey()][1]:'your product');}
function guideExample(){
 var gb=$('guideBody');if(!gb)return;
 var box=$('catExample');
 if(!box){box=document.createElement('div');box.id='catExample';box.style.cssText='background:#fff7e6;border:1px solid #ffd166;border-radius:12px;padding:12px 14px;margin-top:12px;font-size:14px;line-height:1.55';gb.parentNode.insertBefore(box,gb.nextSibling);}
 var e=EX[catKey()]||EX.home;
 box.innerHTML='<b>Example for your selected category ('+catLabel()+'):</b><br>Board: <b>'+e[0]+'</b><br>Product idea: <b>'+e[1]+'</b><br>Pin title: <b>'+e[2]+'</b><br><span style="color:#555">Use this pattern with your own product and affiliate link \u2014 always add an affiliate disclosure.</span>';
}
var regenTimer=null;
function clearStale(msg){
 var t=$('tsTitle'),p=$('tsPost'),s=$('tsStatus');
 if(t)t.value='';if(p)p.value='';
 if(s)s.textContent=msg;
 ['tsCopy','tsDl'].forEach(function(id){var b=$(id);if(b){b.disabled=true;b.style.opacity='.55';}});
}
function regen(){
 var sug=$('tsSuggest');if(sug)sug.click();
 setTimeout(function(){
  var first=document.querySelector('.ts-title, .title-chip, [data-title]');
  if(first)first.click();
  setTimeout(function(){
   var g=$('tsGen');if(g)g.click();
   ['tsCopy','tsDl'].forEach(function(id){var b=$(id);if(b){b.disabled=false;b.style.opacity='';}});
   var s=$('tsStatus');if(s&&$('tsPost')&&$('tsPost').value)s.textContent='\u2705 Fresh title and post generated for '+catLabel()+' \u2014 review, add your affiliate link, then copy.';
  },350);
 },350);
}
function scheduleRegen(msg){clearStale(msg);clearTimeout(regenTimer);regenTimer=setTimeout(regen,900);}
function packs(){
 var p=product(),c=catLabel();
 return {
 titles:['7 '+p+' Ideas That Make '+c+' Easier','Before You Buy '+p+', Read This Honest Guide','Small Changes, Big Difference: '+p+' Edition','5 Mistakes to Avoid With '+p,p+': Is It Worth It? Honest Review','My Simple '+p+' Routine (Beginner Friendly)','Save This: '+p+' Checklist for Busy People','Cozy '+c+' Finds: '+p+' and More','What I Wish I Knew Before Buying '+p,'Weekend Project: Refresh Your '+c+' With '+p].join('\n'),
 captions:('Save this for later \u{1F4CC} A simple, honest look at '+p+' for '+c.toLowerCase()+' lovers \u2014 what it helps with, who it suits, and what to check before you buy. Link in the Pin. Affiliate link: I may earn a commission at no extra cost to you.\n\n#'+c.replace(/[^A-Za-z]/g,'')+' #PinterestFinds #HonestReview #SaveForLater #AffiliateDisclosure'),
 boards:['Cozy '+c+' Ideas','Best '+c+' Finds','Beginner '+c+' Tips',c+' Checklist & Guides','Small Space '+c,c+' Favorites I Recommend','Weekend '+c+' Projects','Honest '+c+' Reviews'].join('\n'),
 prompts:['Vertical 2:3 Pinterest Pin, cozy aspirational photo of '+p+' in warm natural light, clean uncluttered background, bold readable headline space at top, no text, no watermark.','Lifestyle photo for '+c+': happy real-life scene using '+p+', soft golden light, aspirational but believable, vertical composition.','Flat-lay of '+p+' with complementary '+c.toLowerCase()+' items, bright airy styling, space for a headline, photorealistic.'].join('\n\n')
 };
}
function bonus(){
 if($('bonusPack'))return;
 var anchor=$('honestPromise')||document.querySelector('.hero');if(!anchor)return;
 var sec=document.createElement('section');sec.id='bonusPack';
 sec.style.cssText='background:linear-gradient(135deg,#fff7e6,#ffeef2);border:2px solid #ffb703;border-radius:18px;padding:18px 20px;margin:16px 0;box-shadow:0 8px 24px rgba(0,0,0,.08);text-align:left';
 var cal='';var themes=['Board setup','Product research','First Pin','Idea Pin','Reel','Caption refresh','Board cover','Second product','Comparison Pin','Checklist Pin','Seasonal angle','FAQ Pin','Mistakes Pin','Routine Pin','Review Pin','Save-worthy list','New board','Photo refresh','Title test','Caption test','Bundle idea','Gift angle','Beginner guide','Advanced tip','Story Pin','Reel remake','Top performer remake','Analytics review','Plan next month','Celebrate + plan'];
 themes.forEach(function(t,i){cal+='<li><b>Day '+(i+1)+':</b> '+t+' \u2014 publish or improve one Pin, add disclosure, log the result.</li>';});
 sec.innerHTML='<h2 style="margin:0 0 6px;font-size:22px">\u{1F381} Included bonuses \u2014 more than expected, at no extra cost</h2>'
 +'<p style="margin:0 0 12px;font-size:14px">All included in your tool: extra Pin title pack, caption & hashtag pack, board name bank, 30-day calendar, launch checklist, image prompts and troubleshooting. Tap <b>Use my category & product</b> to personalise the packs.</p>'
 +'<button type="button" id="bonusRefresh" style="background:#e60023;color:#fff;border:0;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer">Use my category & product</button>'
 +'<div id="bonusGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:14px"></div>'
 +'<details style="margin-top:14px;background:#fff;border-radius:12px;padding:12px 14px"><summary style="font-weight:800;cursor:pointer">\u{1F4C5} Bonus: 30-day calendar</summary><ol style="font-size:14px;line-height:1.6">'+cal+'</ol></details>'
 +'<details style="margin-top:10px;background:#fff;border-radius:12px;padding:12px 14px"><summary style="font-weight:800;cursor:pointer">\u2705 Bonus: launch checklist (saves in your browser)</summary><div id="bonusCheck" style="font-size:14px;line-height:2"></div></details>'
 +'<details style="margin-top:10px;background:#fff;border-radius:12px;padding:12px 14px"><summary style="font-weight:800;cursor:pointer">\u{1F6E0}\ufe0f Bonus: troubleshooting</summary><ul style="font-size:14px;line-height:1.65"><li><b>No clicks yet?</b> Give Pins time, improve the first image and headline, and keep a steady schedule \u2014 results are never guaranteed.</li><li><b>Link not working?</b> Test your affiliate link in a private window and check the program rules.</li><li><b>Pin looks blurry?</b> Download the 1000\u00d71500 image again and upload the original file.</li><li><b>Wrong old post?</b> Changing category/product now clears and regenerates the title and post automatically.</li><li><b>Need help?</b> Use the Support pill (Telegram/Gmail) at the bottom right.</li></ul></details>';
 anchor.parentNode.insertBefore(sec,anchor.nextSibling);
 var grid=$('bonusGrid');
 [['bonusTitles','\u{1F4CC} Extra Pin title pack'],['bonusCaptions','\u270d\ufe0f Caption & hashtag pack'],['bonusBoards','\u{1F4CB} Board name bank'],['bonusPrompts','\u{1F3A8} Image prompt pack']].forEach(function(pair){
  var card=document.createElement('div');card.style.cssText='background:#fff;border-radius:12px;padding:12px';
  card.innerHTML='<b>'+pair[1]+'</b><textarea id="'+pair[0]+'" readonly rows="7" style="width:100%;margin-top:8px;border:1px solid #ddd;border-radius:8px;padding:8px;font:13px system-ui"></textarea><button type="button" data-copy="'+pair[0]+'" style="margin-top:8px;background:#211922;color:#fff;border:0;border-radius:999px;padding:8px 14px;font-weight:800;cursor:pointer">Copy pack</button>';
  grid.appendChild(card);
 });
 function fill(){var k=packs();$('bonusTitles').value=k.titles;$('bonusCaptions').value=k.captions;$('bonusBoards').value=k.boards;$('bonusPrompts').value=k.prompts;}
 fill();
 $('bonusRefresh').addEventListener('click',function(){fill();this.textContent='\u2705 Personalised for '+catLabel();});
 sec.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var ta=$(b.getAttribute('data-copy'));ta.select();if(navigator.clipboard)navigator.clipboard.writeText(ta.value);b.textContent='\u2705 Copied';setTimeout(function(){b.textContent='Copy pack';},1600);});});
 var items=['Pinterest business account ready','Profile photo, cover and bio with niche keywords','5 boards created with keyword names','Affiliate program approved and link tested','Disclosure added to every affiliate Pin','First 5 Pins scheduled','Analytics checked weekly'];
 var saved=[];try{saved=JSON.parse(localStorage.getItem('pacmBonusCheck')||'[]');}catch(e){}
 var wrap=$('bonusCheck');
 items.forEach(function(it,i){var lab=document.createElement('label');lab.style.display='block';lab.innerHTML='<input type="checkbox" '+(saved[i]?'checked':'')+'> '+it;lab.querySelector('input').addEventListener('change',function(){saved[i]=this.checked;try{localStorage.setItem('pacmBonusCheck',JSON.stringify(saved));}catch(e){}});wrap.appendChild(lab);});
}
function init(){
 guideExample();bonus();
 var c=$('cat');
 if(c&&!c.dataset.fix){c.dataset.fix='1';c.addEventListener('change',function(){guideExample();scheduleRegen('\u23f3 Category changed \u2014 old title/post cleared, generating a fresh one\u2026');var r=$('bonusRefresh');if(r)r.click();});}
 var p=$('tsProduct');
 if(p&&!p.dataset.fix){p.dataset.fix='1';var last=p.value;p.addEventListener('input',function(){if(p.value!==last){last=p.value;scheduleRegen('\u23f3 Product changed \u2014 old title/post cleared, generating a fresh one\u2026');}});}
 var dl=$('tsDl');
 if(dl&&!dl.dataset.fix){dl.dataset.fix='1';dl.addEventListener('click',function(){setTimeout(function(){var s=$('tsStatus');if(s&&/finishing|preparing|downloading/i.test(s.textContent))s.textContent='\u2705 Download started \u2014 check your downloads folder for the 1000\u00d71500 Pin image.';},2200);});}
 var copy=$('tsCopy');
 if(copy&&!copy.dataset.fix){copy.dataset.fix='1';copy.addEventListener('click',function(e){if(!$('tsPost')||!$('tsPost').value.trim()){e.preventDefault();e.stopImmediatePropagation();var s=$('tsStatus');if(s)s.textContent='\u26a0\ufe0f Generate a fresh post first \u2014 the old post was cleared so you cannot copy the wrong one.';}},true);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,900);setTimeout(init,2200);
})();
