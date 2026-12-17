/* Pinterest Affiliate Cash Machine — Title Studio upgrade */
(function(){
"use strict";
var seed=0;
var saved={};try{saved=JSON.parse(localStorage.getItem("pacm_studio")||"{}")}catch(e){}
var css=".ts-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin:14px 0}"
+".ts-title{text-align:left;background:#fffdfb;border:1.5px solid #f0d9de;border-radius:14px;padding:13px 15px;cursor:pointer;font-weight:700;line-height:1.45;color:#211922}"
+".ts-title:hover{border-color:#e60023;background:#ffe9ee}"
+".ts-title.sel{border-color:#e60023;background:#ffe9ee;box-shadow:0 0 0 2px #ffb3c1}"
+".ts-title small{display:block;color:#a3001a;font-weight:800;text-transform:uppercase;letter-spacing:.4px;font-size:11px;margin-bottom:4px}"
+".ts-out{display:grid;grid-template-columns:minmax(240px,360px) 1fr;gap:18px;align-items:start;margin-top:16px}"
+"#tsCanvas{width:100%;height:auto;border-radius:18px;border:1px solid #f0d9de;box-shadow:0 14px 36px rgba(143,0,22,.16);background:#ffe9ee}"
+"#tsPost{min-height:520px;line-height:1.6;white-space:pre-wrap}"
+"@media(max-width:760px){.ts-out{grid-template-columns:1fr}#tsPost{min-height:380px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var sec=document.createElement("section");sec.className="card";sec.id="titleStudio";
sec.innerHTML="<h2>✨ Title Studio — suggest, pick, post</h2>"
+"<p class='sub'>Type a product or topic and get title ideas built from your selected category. <b>Click any title to fill the title box</b>, then generate the full Pinterest post plus a ready-to-download <b>1000 × 1500</b> Pin image.</p>"
+"<div class='grid'>"
+"<div><label for='tsProduct'>Product / topic</label><input id='tsProduct' placeholder='e.g. air fryer cookbook, storage boxes, skincare serum'></div>"
+"<div><label for='tsTheme'>Pin image style</label><select id='tsTheme'><option value='red'>📌 Pinterest Red</option><option value='cream'>🤍 Cream &amp; Gold</option><option value='dark'>🖤 Dark Bold</option><option value='green'>🌿 Fresh Green</option><option value='purple'>💜 Purple Pop</option></select></div>"
+"</div>"
+"<div class='row'><button class='btn' id='tsSuggest' type='button'>💡 Suggest titles</button><button class='btn ghost' id='tsShuffle' type='button'>🔀 More ideas</button></div>"
+"<div class='ts-list' id='tsList'></div>"
+"<label for='tsTitle'>Your Pin title — click a suggestion above to fill this box</label>"
+"<input id='tsTitle' placeholder='Your chosen Pin title will appear here…' style='font-size:18px;font-weight:800;padding:15px'>"
+"<div class='row'><button class='btn' id='tsGen' type='button'>🚀 Generate full post + Pin image</button>"
+"<button class='btn dark' id='tsDownload' type='button'>⬇ Download Pin PNG (1000 × 1500)</button>"
+"<button class='btn ghost' id='tsCopy' type='button'>📋 Copy full post</button></div>"
+"<p class='sub' id='tsStatus' style='margin-top:12px'></p>"
+"<div class='ts-out'><div><label>Pin image preview · 1000 × 1500</label><canvas id='tsCanvas' width='1000' height='1500'></canvas></div>"
+"<div><label for='tsPost'>Full Pinterest post — ready to copy &amp; publish</label><textarea id='tsPost'></textarea></div></div>";
var wrapEl=document.querySelector(".wrap");
var firstCard=wrapEl?wrapEl.querySelector('.card'):null;
   if(firstCard&&firstCard.nextSibling){wrapEl.insertBefore(sec,firstCard.nextSibling)}else if(wrapEl){wrapEl.appendChild(sec)}
function el(id){return document.getElementById(id)}
function cat(){return (window.CATS&&setup&&CATS[setup.cat])||{label:"Pinterest",kw:["pinterest ideas"],boards:["My Board"],angles:["beginner friendly"],who:"Pinterest users"}}
function product(){var v=el("tsProduct").value.trim();if(v)return v;if(typeof setup!=="undefined"){if(setup.offer&&setup.offer.trim())return setup.offer.trim();if(setup.topic&&setup.topic.trim())return setup.topic.trim()}return cat().kw[0]}
function C(s){var minor={a:1,an:1,the:1,and:1,or:1,but:1,for:1,of:1,to:1,in:1,on:1,with:1,at:1,by:1,from:1,into:1,over:1,per:1,via:1};var acro={diy:"DIY",seo:"SEO",ai:"AI"};return String(s||"").toLowerCase().split(/\s+/).map(function(w,i){var m=w.match(/^([^a-z0-9]*)([a-z0-9][a-z0-9'\u2019-]*)([^a-z0-9]*)$/);if(!m)return w;var core=m[2];if(acro[core])core=acro[core];else if(i>0&&minor[core])core=core;else core=core.charAt(0).toUpperCase()+core.slice(1);return m[1]+core+m[3]}).join(" ")} function cleanTitle(t){return String(t).replace(/\b(\w+)(\s+\1\b)+/gi,"$1").replace(/\bDiy\b/g,"DIY").replace(/\bStart A Blog\b/g,"Start a Blog")}
function E(s){return typeof esc==="function"?esc(s):String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function persist(){try{localStorage.setItem("pacm_studio",JSON.stringify({product:el("tsProduct").value,title:el("tsTitle").value,theme:el("tsTheme").value}))}catch(e){}}
function titles(){
var c=cat(),p=C(product()),kw=c.kw[seed%c.kw.length],kw2=c.kw[(seed+2)%c.kw.length],a=c.angles[seed%c.angles.length];
var n=[7,5,9,10,3,12][seed%6];
return [
["Listicle",n+" "+p+" Ideas for "+C(kw)],
["Beginner guide","How to Use "+p+": Beginner Guide to "+C(kw)],
["Mistakes","5 Mistakes to Avoid With "+p],
["Checklist","The "+p+" Checklist: Save This Pin"],
["Before & after","Before & After: "+p+" Transformation"],
["Worth it?",p+": Is It Worth It? Honest Review"],
["Budget","Budget "+p+" Ideas That Look Expensive"],
["Secrets","What Nobody Tells You About "+p],
["Step by step","Step-by-Step "+p+" Plan ("+C(a)+")"],
["Challenge","7-Day "+p+" Challenge: Day 1 Inside"],
["Busy people",p+" Ideas for Busy People"],
["Stop doing this","Stop Doing This With "+p],
["Best finds","Best "+p+" Finds for "+C(kw2)],
["Routine","The 10-Minute "+p+" Routine"],
["Save-worthy","Save This: "+p+" Tips Pros Swear By"]].map(function(x){return[x[0],cleanTitle(x[1])]});
}
function suggest(){
var list=titles();
el("tsList").innerHTML=list.map(function(t,i){return "<button type='button' class='ts-title"+(el("tsTitle").value===t[1]?" sel":"")+"' data-ts='"+i+"'><small>"+E(t[0])+"</small>"+E(t[1])+"</button>"}).join("");
el("tsList").querySelectorAll("[data-ts]").forEach(function(b){b.onclick=function(){pick(list[+b.dataset.ts][1])}});
el("tsStatus").textContent="💡 "+list.length+" title ideas for \""+product()+"\" in "+cat().label+". Click one to fill the title box.";
}
function pick(title){
el("tsTitle").value=title;
el("tsList").querySelectorAll(".ts-title").forEach(function(b){b.classList.toggle("sel",b.textContent.indexOf(title)>-1)});
persist();generate();
if(typeof toast==="function")toast("Title filled ✓ Post + Pin generated");
}
function hashtag(s){return "#"+s.replace(/[^a-zA-Z0-9 ]/g,"").split(" ").filter(Boolean).map(function(w){return C(w)}).join("")}
function generate(){
var c=cat(),p=product(),title=el("tsTitle").value.trim();
if(!title){title=titles()[0][1];el("tsTitle").value=title}
var kw=c.kw[seed%c.kw.length],kw2=c.kw[(seed+2)%c.kw.length],kw3=c.kw[(seed+4)%c.kw.length];
var board=c.boards[seed%c.boards.length],angle=c.angles[seed%c.angles.length];
var link=(typeof setup!=="undefined"&&setup.link&&setup.link.trim())?setup.link.trim():"(add your affiliate link in setup above)";
var goal=(typeof setup!=="undefined"&&setup.goal)?setup.goal:"affiliate sales";
var desc=title+" — made for "+c.who+". If you are searching for "+kw+", "+kw2+" or "+kw3+", this "+angle+" guide shows you exactly where to start, what to avoid, and why I recommend "+p+" for this. Tap through for the full breakdown, honest pros and cons, and the link to check the latest price. Save this Pin so you can find it later!";
var post="📌 PIN TITLE\n"+title+"\n\n📝 DESCRIPTION (copy into Pinterest)\n"+desc+"\n\n#ad · I may earn a commission from qualifying purchases made through my link, at no extra cost to you.\n\n📌 BOARD\n"+board+"\n\n🔗 DESTINATION LINK\n"+link+"\n\n🖼️ IMAGE\n1000 × 1500 px Pin image (download it with the button above). Text overlay: "+title.toUpperCase()+"\n\n♿ ALT TEXT\n"+title+". "+C(angle)+" ideas about "+kw+" featuring "+p+", created for "+c.who+".\n\n💬 FIRST COMMENT / CTA\nWant the full guide? Tap the Pin to see "+p+" and my complete "+kw+" checklist. Which tip will you try first? 👇\n\n🏷️ KEYWORDS\n"+kw+", "+kw2+", "+kw3+", "+p.toLowerCase()+"\n\n#️⃣ HASHTAGS\n"+hashtag(kw)+" "+hashtag(kw2)+" "+hashtag(p)+" #PinterestTips #AffiliateMarketing\n\n🎯 GOAL\n"+C(goal)+" · Category: "+c.label;
el("tsPost").value=post;
drawPin(title,p,c,angle);
el("tsStatus").textContent="✅ Full post + 1000 × 1500 Pin image generated for \""+title+"\". Copy the post, download the PNG, and publish.";
persist();
}
var THEMES={red:{a:"#e60023",b:"#8f0016",ink:"#ffffff",sub:"#ffd9e0",pill:"#ffffff",pillInk:"#a3001a",cta:"#ffffff",ctaInk:"#a3001a"},
cream:{a:"#fff6ea",b:"#ffe3c2",ink:"#3a2415",sub:"#7a5a3a",pill:"#b7791f",pillInk:"#ffffff",cta:"#e60023",ctaInk:"#ffffff"},
dark:{a:"#211922",b:"#000000",ink:"#ffffff",sub:"#ffb3c1",pill:"#e60023",pillInk:"#ffffff",cta:"#e60023",ctaInk:"#ffffff"},
green:{a:"#0a7a42",b:"#054d29",ink:"#ffffff",sub:"#c9f2da",pill:"#ffffff",pillInk:"#054d29",cta:"#ffffff",ctaInk:"#054d29"},
purple:{a:"#6d28d9",b:"#3b1478",ink:"#ffffff",sub:"#e2d4ff",pill:"#ffffff",pillInk:"#4b2ea6",cta:"#ffffff",ctaInk:"#4b2ea6"}};
function rr(x,y,w,h,r){var ctx=el("tsCanvas").getContext("2d");ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function wrap(ctx,text,maxW){var words=text.split(" "),lines=[],line="";words.forEach(function(w){var t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t});if(line)lines.push(line);return lines}
function drawPin(title,p,c,angle){
var cv=el("tsCanvas"),ctx=cv.getContext("2d"),th=THEMES[el("tsTheme").value]||THEMES.red;
var g=ctx.createLinearGradient(0,0,1000,1500);g.addColorStop(0,th.a);g.addColorStop(1,th.b);ctx.fillStyle=g;ctx.fillRect(0,0,1000,1500);
ctx.globalAlpha=.16;ctx.fillStyle="#ffffff";
[[880,120,300],[60,1380,340],[920,760,150],[90,520,110]].forEach(function(o){ctx.beginPath();ctx.arc(o[0],o[1],o[2],0,7);ctx.fill()});
ctx.globalAlpha=1;ctx.textAlign="center";
var label=c.label.replace(/^[^A-Za-z]+/,"").toUpperCase();
ctx.font="800 34px Arial, sans-serif";var lw=Math.min(860,ctx.measureText(label).width+90);
ctx.fillStyle=th.pill;rr(500-lw/2,84,lw,74,37);ctx.fill();
ctx.fillStyle=th.pillInk;ctx.fillText(label,500,133);
var size=96,lines=[];
while(size>44){ctx.font="900 "+size+"px Arial, sans-serif";lines=wrap(ctx,title,830);if(lines.length<=6&&lines.length*size*1.12<640)break;size-=6}
ctx.fillStyle=th.ink;var y=300;
lines.forEach(function(l){ctx.fillText(l,500,y);y+=size*1.12});
y+=26;ctx.fillStyle=th.sub;ctx.fillRect(430,y,140,8);y+=78;
ctx.font="700 42px Arial, sans-serif";ctx.fillStyle=th.sub;
wrap(ctx,"Featuring: "+C(p),820).slice(0,2).forEach(function(l){ctx.fillText(l,500,y);y+=52});
y+=34;ctx.font="700 40px Arial, sans-serif";ctx.fillStyle=th.ink;ctx.textAlign="left";
["✓ "+C(angle)+" approach","✓ Beginner friendly steps","✓ Save this Pin for later"].forEach(function(b){ctx.fillText(b,190,y);y+=62});
ctx.textAlign="center";
ctx.fillStyle=th.cta;rr(190,1246,620,104,52);ctx.fill();
ctx.fillStyle=th.ctaInk;ctx.font="900 44px Arial, sans-serif";ctx.fillText("TAP TO LEARN MORE →",500,1314);
ctx.fillStyle=th.sub;ctx.font="700 30px Arial, sans-serif";
ctx.fillText("Pinterest Affiliate Cash Machine · Songlap Deals",500,1416);
ctx.font="600 26px Arial, sans-serif";ctx.fillText("#ad · Affiliate link — I may earn a commission",500,1458);
}
function download(){
if(!el("tsPost").value)generate();
var name=(el("tsTitle").value||"pinterest-pin").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"pinterest-pin";
el("tsCanvas").toBlob(function(blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name+"-1000x1500.png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
el("tsStatus").textContent="⬇ Pin image downloaded: "+name+"-1000x1500.png (1000 × 1500 PNG).";
if(typeof toast==="function")toast("Pin PNG downloaded ⬇")},"image/png");
}
el("tsProduct").value=saved.product||((typeof setup!=="undefined"&&(setup.offer||setup.topic))||"");
el("tsTitle").value=saved.title||"";
if(saved.theme)el("tsTheme").value=saved.theme;
el("tsSuggest").onclick=function(){suggest()};
el("tsShuffle").onclick=function(){seed++;suggest()};
el("tsGen").onclick=function(){generate()};
el("tsDownload").onclick=download;
el("tsCopy").onclick=function(){if(!el("tsPost").value)generate();if(typeof copyText==="function")copyText(el("tsPost").value)};
el("tsTheme").onchange=function(){generate()};
el("tsProduct").addEventListener("input",function(){persist()});
el("tsTitle").addEventListener("input",function(){persist()});
var catSel=el("cat");if(catSel)catSel.addEventListener("change",function(){seed=0;suggest()});
["offer","topic"].forEach(function(id){var n=el(id);if(n)n.addEventListener("change",function(){if(n.value.trim()){el("tsProduct").value=n.value.trim();suggest()}})});
suggest();
if(!el("tsTitle").value)el("tsTitle").value=titles()[0][1];
generate();
})();

/* Small top-corner Support pill */
(function(){
var css=".support{top:10px!important;right:12px!important;bottom:auto!important;left:auto!important;padding:6px 10px!important;border-radius:999px!important;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;line-height:1;opacity:.94;box-shadow:0 6px 18px rgba(0,0,0,.22)}"
+".support a{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:#fff;transition:transform .15s}"
+".support a:hover{transform:scale(1.12)}"
+".support svg{width:19px;height:19px;display:block}"
+".licbar{padding-right:178px!important}"
+"@media(max-width:640px){.support{top:8px!important;right:8px!important;left:auto!important}.licbar{padding-right:12px!important;padding-top:48px!important}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var box=document.querySelector(".support");
if(box){
var tg="<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='11' fill='#229ED9'/><path fill='#fff' d='M17.9 6.4 5.6 11.1c-.8.3-.8 1.4.1 1.7l3 1 1.2 3.7c.2.7 1.1.9 1.7.4l1.7-1.6 3 2.2c.7.5 1.7.1 1.9-.7l1.6-10c.2-1-.8-1.8-1.9-1.4ZM9.6 13.5l7-5.2c.2-.1.4.2.2.3l-5.9 5.5-.3 2.6-1-3.2Z'/></svg>";
var gm="<svg viewBox='0 0 24 24' aria-hidden='true'><path fill='#EA4335' d='M3 5.5A1.5 1.5 0 0 1 4.5 4H6v13H4.5A1.5 1.5 0 0 1 3 15.5Z'/><path fill='#FBBC04' d='M21 5.5A1.5 1.5 0 0 0 19.5 4H18v13h1.5A1.5 1.5 0 0 0 21 15.5Z'/><path fill='#34A853' d='M6 17.5V20h12v-2.5l-6-4.2Z'/><path fill='#4285F4' d='M18 4v13.5l-6-4.2L6 17.5V4l6 4.5Z'/><path fill='#C5221F' d='M6 4l6 4.5L18 4H6Z'/></svg>";
box.innerHTML="<span>Support</span>"
+"<a href='https://t.me/+ZN7rZTqNhyA0ODk1' target='_blank' rel='noopener' title='Telegram support' aria-label='Telegram support'>"+tg+"</a>"
+"<a href='mailto:mdovkhan01@gmail.com' title='Email support: mdovkhan01@gmail.com' aria-label='Email support'>"+gm+"</a>";
}
})();

/* Copyright-free category images: no-repeat + automatic free API fallback chain
   1 Openverse (CC0 / public domain) -> 2 Wikimedia Commons (CC0 / PD / CC BY)
   -> 3 LoremFlickr (category tags) -> 4 Lorem Picsum (unique seed) -> 5 gradient design */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
if(!el("tsCanvas"))return;
var QUERIES={home:["cozy sunlit living room sofa cushions","beautiful organized pantry shelves jars","cozy bedroom warm light bedding"],food:["beautiful plated dinner table setting","cozy kitchen cooking steam pan","colorful nourishing bowl overhead"],fashion:["fashion outfit style","woman summer dress","capsule wardrobe clothes"],beauty:["skincare beauty portrait","makeup cosmetics flat lay","hair care beauty"],fitness:["home workout exercise","yoga fitness stretching","healthy lifestyle running"],diy:["diy craft workshop","handmade craft tools","woodworking project"],travel:["dreamy travel destination golden hour","beautiful old town street travel","mountain lake sunrise travel"],parenting:["happy family children playing","mother baby home","kids playing together"],finance:["saving money piggy bank","budget planning calculator","coins money saving"],blog:["laptop blogging workspace","writing desk coffee","online business laptop"],garden:["vegetable garden plants","herb garden growing","garden flowers sunlight"],wedding:["wedding decor flowers","wedding celebration couple","party table decoration"]};
var TAGS={home:"interior,home",food:"food,cooking",fashion:"fashion,outfit",beauty:"beauty,skincare",fitness:"fitness,workout",diy:"craft,diy",travel:"travel,landscape",parenting:"family,children",finance:"money,saving",blog:"laptop,workspace",garden:"garden,plants",wedding:"wedding,flowers"};
var ACCENT={red:"#e60023",cream:"#b7791f",dark:"#211922",green:"#0a7a42",purple:"#6d28d9"};
var used=[];try{used=JSON.parse(localStorage.getItem("pacm_used_images")||"[]")}catch(e){}
var counter=+(localStorage.getItem("pacm_img_counter")||0);
var loading=null,lastImg=null,lastCand=null,seq=0;
var status=document.createElement("p");status.className="sub";status.id="tsImgStatus";status.style.marginTop="-6px";
var mainStatus=el("tsStatus");if(mainStatus&&mainStatus.parentNode)mainStatus.parentNode.insertBefore(status,mainStatus.nextSibling);
var newBtn=document.createElement("button");newBtn.className="btn ghost";newBtn.type="button";newBtn.id="tsNewImg";newBtn.textContent="🔄 New image (no repeat)";
var genBtn=el("tsGen");if(genBtn&&genBtn.parentNode)genBtn.parentNode.insertBefore(newBtn,genBtn.nextSibling);
function saveUsed(){try{localStorage.setItem("pacm_used_images",JSON.stringify(used.slice(-500)));localStorage.setItem("pacm_img_counter",String(counter))}catch(e){}}
function catKey(){return (typeof setup!=="undefined"&&setup.cat)||"home"}
function catLabel(){var c=(window.CATS&&CATS[catKey()])||{};return (c.label||"Pinterest").replace(/^[^A-Za-z]+/,"")}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function fetchJSON(url){return new Promise(function(res,rej){var done=false;var to=setTimeout(function(){if(!done){done=true;rej(new Error("timeout"))}},7000);fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){if(!done){done=true;clearTimeout(to);res(j)}}).catch(function(e){if(!done){done=true;clearTimeout(to);rej(e)}})})}
function loadImg(url){return new Promise(function(res,rej){var img=new Image();img.crossOrigin="anonymous";var done=false;var to=setTimeout(function(){if(!done){done=true;rej(new Error("img timeout"))}},9000);img.onload=function(){if(!done){done=true;clearTimeout(to);if(img.naturalWidth>=400)res(img);else rej(new Error("too small"))}};img.onerror=function(){if(!done){done=true;clearTimeout(to);rej(new Error("img error"))}};img.src=url})}
function imgKey(u){var s=String(u).split('?')[0].split('/').pop().replace(/^\d+px-/,'').replace(/^file:/i,'');try{s=decodeURIComponent(s)}catch(e){}return s.toLowerCase()}function tryList(list){list=shuffle(list.filter(function(c){return c.url&&used.map(imgKey).indexOf(imgKey(c.page||c.url))===-1}));var i=0;function next(){if(i>=list.length)return Promise.reject(new Error("none"));var c=list[i++];return loadImg(c.url).then(function(img){used.push(imgKey(c.page||c.url));saveUsed();return{img:img,cand:c}}).catch(next)}return next()}
function openverse(q){return fetchJSON("https://api.openverse.org/v1/images/?q="+encodeURIComponent(q)+"&license=cc0,pdm&mature=false&page_size=30&filter_dead=false").then(function(j){return tryList((j.results||[]).map(function(r){return{url:r.url,source:"Openverse",license:(r.license||"cc0").toUpperCase(),credit:(r.creator||"Unknown creator")+" via Openverse",page:r.foreign_landing_url||""}}))})}
function wikimedia(q){var u="https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=20&gsrsearch="+encodeURIComponent(q+" filetype:bitmap")+"&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1000";return fetchJSON(u).then(function(j){var pages=(j.query&&j.query.pages)||{};var list=Object.keys(pages).map(function(k){var p=pages[k],ii=(p.imageinfo||[])[0]||{},md=ii.extmetadata||{};var lic=(md.LicenseShortName&&md.LicenseShortName.value)||"";var artist=((md.Artist&&md.Artist.value)||"").replace(/<[^>]*>/g,"").trim();return{title:p.title||"",url:ii.thumburl||ii.url,thumb:ii.thumburl||ii.url,source:"Wikimedia Commons",license:lic,credit:(artist||"Wikimedia Commons")+" via Wikimedia Commons",page:ii.descriptionurl||""}}).filter(function(c){return /^(CC0|Public domain|CC BY(?!-SA))/i.test(c.license)&&safeRelevant(catKey(),c.title)});return tryList(list)})}
function loremflickr(){var tags=TAGS[catKey()]||"pinterest";var url="https://loremflickr.com/1000/1500/"+tags+"?random="+(Date.now()+counter);return tryList([{url:url,source:"LoremFlickr",license:"CC Flickr",credit:"LoremFlickr (Creative Commons Flickr photo)",page:"https://loremflickr.com"}])}
function picsum(){var url="https://picsum.photos/seed/pacm-"+catKey()+"-"+counter+"-"+Date.now()+"/1000/1500";return tryList([{url:url,source:"Lorem Picsum",license:"Unsplash License",credit:"Lorem Picsum / Unsplash",page:"https://picsum.photos"}])}
function wrap(ctx,text,maxW){var words=String(text).split(" "),lines=[],line="";words.forEach(function(w){var t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t});if(line)lines.push(line);return lines}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawPhoto(){
if(!lastImg)return;var cv=el("tsCanvas"),ctx=cv.getContext("2d");
var title=el("tsTitle").value.trim()||"Pinterest Ideas",prod=el("tsProduct").value.trim();
var accent=ACCENT[el("tsTheme").value]||ACCENT.red;
var scale=Math.max(1000/lastImg.naturalWidth,1500/lastImg.naturalHeight);
var w=lastImg.naturalWidth*scale,h=lastImg.naturalHeight*scale;
ctx.drawImage(lastImg,(1000-w)/2,(1500-h)/2,w,h);
var g=ctx.createLinearGradient(0,0,0,1500);g.addColorStop(0,"rgba(0,0,0,.62)");g.addColorStop(.45,"rgba(0,0,0,.28)");g.addColorStop(1,"rgba(0,0,0,.78)");ctx.fillStyle=g;ctx.fillRect(0,0,1000,1500);
ctx.textAlign="center";ctx.shadowColor="rgba(0,0,0,.55)";ctx.shadowBlur=14;
var label=catLabel().toUpperCase();ctx.font="800 33px Arial, sans-serif";
var lw=Math.min(860,ctx.measureText(label).width+90);
ctx.fillStyle=accent;rr(ctx,500-lw/2,78,lw,72,36);ctx.fill();
ctx.fillStyle="#ffffff";ctx.fillText(label,500,126);
var size=94,lines=[];while(size>44){ctx.font="900 "+size+"px Arial, sans-serif";lines=wrap(ctx,title,830);if(lines.length<=6&&lines.length*size*1.12<620)break;size-=6}
ctx.fillStyle="#ffffff";var y=292;lines.forEach(function(l){ctx.fillText(l,500,y);y+=size*1.12});
y+=22;ctx.shadowBlur=0;ctx.fillStyle="#ffffff";ctx.fillRect(430,y,140,8);y+=72;ctx.shadowBlur=12;
if(prod){ctx.font="700 41px Arial, sans-serif";ctx.fillStyle="#ffe9ee";wrap(ctx,"Featuring: "+prod,820).slice(0,2).forEach(function(l){ctx.fillText(l,500,y);y+=52});y+=26}
ctx.font="700 39px Arial, sans-serif";ctx.fillStyle="#ffffff";ctx.textAlign="left";
["✓ Beginner friendly steps","✓ Honest, save-worthy tips","✓ Save this Pin for later"].forEach(function(b){ctx.fillText(b,190,y);y+=60});
ctx.textAlign="center";ctx.shadowBlur=0;
ctx.fillStyle="#ffffff";rr(ctx,190,1236,620,104,52);ctx.fill();
ctx.fillStyle=accent;ctx.font="900 44px Arial, sans-serif";ctx.fillText("TAP TO LEARN MORE →",500,1304);
ctx.fillStyle="#ffffff";ctx.font="700 29px Arial, sans-serif";
ctx.fillText("Pinterest Affiliate Cash Machine · Songlap Deals",500,1402);
ctx.font="600 24px Arial, sans-serif";ctx.fillStyle="#ffd9e0";
var credit=lastCand?("Photo: "+lastCand.credit+" · "+lastCand.license):"";
if(credit.length>78)credit=credit.slice(0,77)+"…";
ctx.fillText(credit,500,1442);
ctx.fillText("#ad · Affiliate link — I may earn a commission",500,1476);
}
function updateCredit(){
var post=el("tsPost");if(!post||!lastCand)return;
var line="1000 × 1500 px Pin image with copyright-free photo (download it with the button above). Photo credit: "+lastCand.credit+" · License: "+lastCand.license+(lastCand.page?" · "+lastCand.page:"")+" · Text overlay: "+el("tsTitle").value.toUpperCase();
if(/🖼️ IMAGE\n[^\n]*/.test(post.value))post.value=post.value.replace(/🖼️ IMAGE\n[^\n]*/,"🖼️ IMAGE\n"+line);
else post.value+="\n\n🖼️ IMAGE CREDIT\n"+line;
}
function refresh(){
var my=++seq;counter++;saveUsed();
var qs=QUERIES[catKey()]||QUERIES.home;var q=qs[counter%qs.length];
var prod=el("tsProduct").value.trim();
status.textContent="🖼️ Loading a copyright-free "+catLabel()+" image… (Openverse CC0 first, automatic fallback if it fails)";
var chain;
if(prod&&prod.length>2){chain=openverse(prod).catch(function(){return openverse(q)}).catch(function(){return wikimedia(prod)}).catch(function(){return wikimedia(q)})}
else{chain=openverse(q).catch(function(){return wikimedia(q)})}
loading=chain.catch(function(){status.textContent="🖼️ Openverse/Wikimedia unavailable — trying LoremFlickr…";return tryList(cur)})
.catch(function(){status.textContent="🖼️ Trying Lorem Picsum…";used=used.filter(function(k){return cur.every(function(c){return imgKey(c)!==k})});saveUsed();return tryList(cur)})
.then(function(r){if(my!==seq)return;lastImg=r.img;lastCand=r.cand;drawPhoto();updateCredit();
status.textContent="✅ Copyright-free image: "+r.cand.source+" · "+r.cand.license+" · "+r.cand.credit+". No-repeat on — "+used.length+" image(s) used so far, this one will not repeat.";})
.catch(function(){if(my!==seq)return;lastImg=null;lastCand=null;
status.textContent="🖼️ All image APIs failed right now — keeping the original gradient Pin design (still 1000 × 1500 and downloadable).";});
return loading;
}
newBtn.onclick=function(){refresh()};
if(genBtn)genBtn.addEventListener("click",function(){setTimeout(refresh,60)});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".ts-title"))setTimeout(refresh,80)});
var theme=el("tsTheme");if(theme)theme.addEventListener("change",function(){setTimeout(function(){if(lastImg)drawPhoto()},60)});
var dl=el("tsDownload");
if(dl)dl.addEventListener("click",function(e){if(loading){e.preventDefault();e.stopPropagation();status.textContent="⏳ Finishing the image first, then downloading…";loading.then(function(){loading=null;var name=(el("tsTitle").value||"pinterest-pin").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"pinterest-pin";el("tsCanvas").toBlob(function(blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name+"-1000x1500.png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)},"image/png")})}},true);
setTimeout(refresh,350);
})();

/* Support sits in the hero corner and scrolls away — never blocks the tool */
(function(){var s=document.createElement("style");s.textContent=".support{position:absolute!important;top:56px!important;right:14px!important;bottom:auto!important;left:auto!important;z-index:30!important}.licbar{padding-right:18px!important}@media(max-width:640px){.support{top:52px!important;right:10px!important}.licbar{padding-top:9px!important}}";document.head.appendChild(s)})();

/* Step-by-step guide — simple English */
(function(){
"use strict";
var css=".gd-head{background:linear-gradient(135deg,#e60023,#8f0016 55%,#6d28d9);color:#fff;border-radius:18px;padding:24px;text-align:center;margin-bottom:18px}"
+".gd-head h2{margin:0 0 8px;font-size:28px}.gd-head p{margin:0;opacity:.95;line-height:1.6}"
+".gd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:16px}"
+".gd-part{border:1.5px solid #f0d9de;border-radius:18px;padding:20px;background:linear-gradient(180deg,#fff,#fff8f3)}"
+".gd-part h3{margin:0 0 4px;font-size:21px}.gd-part .gd-sub{color:#6b5a61;margin:0 0 14px;line-height:1.5;font-size:14px}"
+".gd-steps{list-style:none;margin:0;padding:0;counter-reset:gd}"
+".gd-steps li{counter-increment:gd;position:relative;padding:10px 0 10px 52px;line-height:1.55;border-bottom:1px dashed #f0d9de}"
+".gd-steps li:last-child{border-bottom:0}"
+".gd-steps li:before{content:counter(gd);position:absolute;left:0;top:8px;width:36px;height:36px;border-radius:50%;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:16px}"
+".gd-red li:before{background:#e60023}.gd-purple li:before{background:#6d28d9}.gd-green li:before{background:#0a7a42}"
+".gd-steps b{display:block}.gd-steps span{color:#46363d;font-size:14px}"
+".gd-tip{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:16px}"
+".gd-do{background:#e7f6ee;border:1px solid #9fd8b8;border-radius:16px;padding:16px;line-height:1.7}"
+".gd-dont{background:#ffe9ee;border:1px solid #ffb3c1;border-radius:16px;padding:16px;line-height:1.7}"
+".gd-day{background:#fff3e6;border:1px solid #f0d3ac;border-radius:16px;padding:16px;line-height:1.7}"
+".gd-tip h4{margin:0 0 8px}.gd-btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:18px}"
+".gd-btns a{text-decoration:none}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function steps(list){return "<ol class='gd-steps'>"+list.map(function(s){return "<li><b>"+s[0]+"</b><span>"+s[1]+"</span></li>"}).join("")+"</ol>"}
var sec=document.createElement("section");sec.className="card";sec.id="guide";
sec.innerHTML="<div class='gd-head'><div style='font-size:42px'>📖</div><h2>Step-by-Step Guide</h2>"
+"<p>Make an image. Make a post. Publish on Pinterest.<br>Easy steps. Simple English. You can do it in 10 minutes. 💪</p></div>"
+"<div class='gd-grid'>"
+"<div class='gd-part'><h3>🖼️ Part 1 · Make Your Pin Image</h3><p class='gd-sub'>Use the Title Studio above this guide.</p>"
+steps([
["Choose your category","At the top of this tool, pick one category. Example: Travel, Food, or Home Decor."],
["Type your product","In Title Studio, type your product name. Example: packing cubes."],
["Click Suggest titles","You will see 15 title ideas. Pick the title you like most."],
["Click one title","The title will go into the title box. Your image and post will start."],
["Wait for the photo","Wait a few seconds. A free photo will come. No photo? The tool will try again by itself."],
["Change the photo if you want","Click New image for a new photo. Photos do not repeat."],
["Pick a style","Choose a color style you like. Red is good for most Pins."],
["Download the image","Click Download Pin PNG. The size is 1000 x 1500. This is the best size for Pinterest."]]).replace("gd-steps","gd-steps gd-red")
+"</div>"
+"<div class='gd-part'><h3>✍️ Part 2 · Make Your Post</h3><p class='gd-sub'>The tool writes the post for you.</p>"
+steps([
["Click Generate","Click Generate full post + Pin image. Read your post."],
["Check your link","Your affiliate link must be in the post. Add your link at the top of this tool first."],
["Keep the #ad line","Always keep #ad. It tells people: this is an affiliate link. This is honest and safe."],
["Change words if you want","You can change any word. Use your own voice. Short and clear is best."],
["Copy the post","Click Copy full post. Now your post is ready to paste."],
["Save the photo credit","The post has the photo credit and license. Keep it. It shows the photo is free to use."]]).replace("gd-steps","gd-steps gd-purple")
+"</div>"
+"<div class='gd-part'><h3>📌 Part 3 · Publish on Pinterest</h3><p class='gd-sub'>Now put your Pin on Pinterest.</p>"
+steps([
["Open Pinterest","Go to pinterest.com and log in to your account."],
["Click Create","Click Create, then click Create Pin."],
["Upload your image","Upload the PNG image you downloaded from this tool."],
["Paste the title","Copy the title from your post. Paste it in the title box."],
["Paste the description","Copy the description from your post. Paste it in the description box."],
["Add your link","Paste your affiliate link in the link box. Test the link. It must open the right page."],
["Choose a board","Pick a board with a clear name. Example: Budget Travel Tips."],
["Click Publish","Check everything one time. Then click Publish. 🎉"],
["Help your Pin","Save your own Pin. Reply to comments. Be kind and helpful."]]).replace("gd-steps","gd-steps gd-green")
+"</div></div>"
+"<div class='gd-tip'>"
+"<div class='gd-do'><h4>✅ Do this</h4>• Post 1 to 3 Pins every day.<br>• Use a new, fresh image every time.<br>• Write clear titles with keywords.<br>• Check your clicks every week.<br>• Make more Pins like your best Pin.</div>"
+"<div class='gd-dont'><h4>🚫 Do not do this</h4>• Do not post the same image again and again.<br>• Do not promise money or fast results.<br>• Do not hide your affiliate link.<br>• Do not copy other people and their photos.<br>• Do not spam many links in one day.</div>"
+"<div class='gd-day'><h4>⏰ Easy daily plan · 15 minutes</h4>1. Make 1 image and 1 post here. (5 min)<br>2. Publish it on Pinterest. (3 min)<br>3. Save 5 good Pins from other people. (4 min)<br>4. Reply to comments. (3 min)<br><b>Small steps every day = big results.</b> 🌱</div>"
+"</div>"
+"<div class='gd-btns'><a class='btn' href='https://www.pinterest.com/pin-creation-tool/' target='_blank' rel='noopener'>📌 Open Pinterest Create Pin</a>"
+"<a class='btn ghost' href='#titleStudio'>✨ Back to Title Studio</a></div>";
var studio=document.getElementById("titleStudio");
if(studio&&studio.parentNode){studio.parentNode.insertBefore(sec,studio.nextSibling)}
else{var w=document.querySelector(".wrap");if(w)w.appendChild(sec)}
var sub=studio?studio.querySelector(".sub"):null;
if(sub){var a=document.createElement("a");a.href="#guide";a.textContent=" 📖 New here? Read the step-by-step guide below.";a.style.fontWeight="800";sub.appendChild(a)}
})();

/* Guide expansion — Day 1 start here */
(function(){
"use strict";
var guide=document.getElementById("guide");if(!guide)return;
var css=".gd-day1{border:2px solid #ffb3c1;border-radius:18px;padding:20px;background:linear-gradient(180deg,#fff,#fff3e6);margin-bottom:16px}"
+".gd-day1 h3{margin:0 0 4px;font-size:23px}.gd-orange li:before{background:#ff7a59}"
+".gd-cols{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}@media(max-width:820px){.gd-cols{grid-template-columns:1fr}}"
+".gd-ex{background:#fff;border:1px dashed #e8bcc4;border-radius:14px;padding:14px 16px;line-height:1.7;margin-top:14px;font-size:14px}"
+".gd-check{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}"
+".gd-check span{background:#211922;color:#fff;border-radius:999px;padding:6px 13px;font-size:13px;font-weight:700}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function steps(list){return "<ol class='gd-steps gd-orange'>"+list.map(function(s){return "<li><b>"+s[0]+"</b><span>"+s[1]+"</span></li>"}).join("")+"</ol>"}
var day1=document.createElement("div");day1.className="gd-day1";day1.id="guideDay1";
day1.innerHTML="<h3>🌱 Day 1 · Start Here — Account, Logo, Boards and Your First Pin</h3>"
+"<p class='gd-sub'>Do this one time on Day 1. It takes about 30 to 45 minutes. Then every day is easy.</p>"
+"<div class='gd-cols'><div>"
+steps([
["Open your Pinterest account","Go to pinterest.com. Click Sign up. Use your email or Google. Choose a <b>business account</b> if Pinterest asks. It is free and it shows your clicks."],
["Pick your topic","Choose one category only. Example: Travel, Food, or Home Decor. One topic = clear account = more trust."],
["Write your profile name with a keyword","Use words people search for. Example: <b>Home Decor Ideas | Small Space Tips</b>. Not only your name."],
["Write a short bio","2 short lines. Example: <i>Easy home ideas every day. Save my Pins for small space tips and budget finds.</i>"],
["Make your logo","Make a free logo in Canva. Use 1 big letter or 1 simple icon. Use 2 colors only. Make it square. Download PNG."],
["Add your logo to Pinterest","On Pinterest: Settings → Edit profile → upload your logo as profile photo. People must see it clearly, even small."]])
+"</div><div>"
+steps([
["Create your first boards","Go to your profile. Click Create board. Make 3 to 5 boards. Use keyword names from the board bank in this tool."],
["Write board descriptions","1 or 2 lines with keywords. Example: <i>Budget travel tips, packing hacks and travel essentials for easy trips.</i> Keep boards public."],
["Make your first Pin here","In Title Studio: choose category, type product, click Suggest titles, click one title. The title goes into the title box and your image is made."],
["Use SEO keywords in your post","SEO = words people search. Put the main keyword in the title, in the first line of the description, and in the board name. The tool does this for you. Do not stuff many keywords. Write like a human."],
["Upload your Pin","Download the PNG. On Pinterest: Create → Create Pin → upload the image. Paste title and description from your post."],
["Add your link and publish","Paste your affiliate link in the link box. Keep #ad in the description. Choose your board. Click Publish. Then click your Pin and test: does the link open the right page?"]])
+"</div></div>"
+"<div class='gd-ex'><b>✍️ Copy these examples and change the words:</b><br>"
+"Profile name: <b>Budget Travel Tips | Packing Hacks</b> · Bio: <i>Easy travel tips and packing ideas. Save my Pins before your next trip.</i><br>"
+"Board names: <b>Budget Travel Tips</b> · <b>Packing Hacks</b> · <b>Travel Essentials</b> · <b>Dream Destinations</b><br>"
+"Pin title with keyword first: <b>Packing Cubes Checklist: Save This Pin</b> · Link box: your affiliate link · Description starts with keywords + #ad.</div>"
+"<div class='gd-check'><span>✅ Account open</span><span>✅ Logo added</span><span>✅ 3–5 boards</span><span>✅ First Pin made</span><span>✅ SEO post copied</span><span>✅ Image uploaded</span><span>✅ Link tested</span><span>🎉 Day 1 done!</span></div>";
var grid=guide.querySelector(".gd-grid");
if(grid){guide.insertBefore(day1,grid)}else{guide.appendChild(day1)}
})();

(function(){var s=document.createElement("style");s.textContent=".gd-cols>div:last-child .gd-steps{counter-reset:gd 6}";document.head.appendChild(s)})();
