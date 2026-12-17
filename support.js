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
