/* Pinterest Affiliate Cash Machine — Title Studio upgrade */
(function(){
"use strict";
var seed=0;
var saved={};try{saved=JSON.parse(localStorage.getItem("pacm_studio")||"{}")}catch(e){}
var css=".ts-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:10px;margin:14px 0}"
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
var post="📌 PIN TITLE\n"+title+"\n\n📝 DESCRIPTION (copy into Pinterest)\n"+desc+"\n\n#ad · I may earn a commission from qualifying purchases made through my link, at no extra cost to you.\n\n📌 BOARD\n"+board+"\n\n🔗 DESTINATION LINK\n"+link+"\n\n🖼️ IMAGE\n1000 × 1500 px Pin image (download it with the button above). Pin title in white panel below clear photo: "+title.toUpperCase()+"\n\n♿ ALT TEXT\n"+title+". "+C(angle)+" ideas about "+kw+" featuring "+p+", created for "+c.who+".\n\n💬 FIRST COMMENT / CTA\nWant the full guide? Tap the Pin to see "+p+" and my complete "+kw+" checklist. Which tip will you try first? 👇\n\n🏷️ KEYWORDS\n"+kw+", "+kw2+", "+kw3+", "+p.toLowerCase()+"\n\n#️⃣ HASHTAGS\n"+hashtag(kw)+" "+hashtag(kw2)+" "+hashtag(p)+" #PinterestTips #AffiliateMarketing\n\n🎯 GOAL\n"+C(goal)+" · Category: "+c.label;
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
var g=ctx.createLinearGradient(0,0,1000,1000);g.addColorStop(0,th.a);g.addColorStop(1,th.b);ctx.fillStyle=g;ctx.fillRect(0,0,1000,1000);
ctx.globalAlpha=.16;ctx.fillStyle="#ffffff";
[[880,120,300],[60,1380,340],[920,760,150],[90,520,110]].forEach(function(o){ctx.beginPath();ctx.arc(o[0],o[1],o[2],0,7);ctx.fill()});
ctx.globalAlpha=1;ctx.fillStyle="#ffffff";ctx.fillRect(0,1000,1000,500);ctx.fillStyle="#e60023";ctx.fillRect(0,1000,1000,8);ctx.textAlign="center";
var label=c.label.replace(/^[^A-Za-z]+/,"").toUpperCase();
ctx.font="800 34px Arial, sans-serif";var lw=Math.min(860,ctx.measureText(label).width+90);
ctx.fillStyle="#e60023";rr(500-lw/2,1032,lw,58,29);ctx.fill();
ctx.fillStyle="#ffffff";ctx.fillText(label,500,1071);
var size=68,lines=[];
while(size>38){ctx.font="900 "+size+"px Arial, sans-serif";lines=wrap(ctx,title,860);if(lines.length*size*1.08<205)break;size-=4}
ctx.fillStyle="#111111";var y=1158;
lines.forEach(function(l){ctx.fillText(l,500,y);y+=size*1.08});
y=1348;
ctx.font="700 34px Arial, sans-serif";ctx.fillStyle="#555555";
wrap(ctx,"Featuring: "+C(p),860).slice(0,1).forEach(function(l){ctx.fillText(l,500,y)});
ctx.textAlign="center";
["✓ "+C(angle)+" approach","✓ Beginner friendly steps","✓ Save this Pin for later"].forEach(function(){});/* clear design: no bullet text */
ctx.textAlign="center";
ctx.fillStyle="#e60023";rr(240,1378,520,72,36);ctx.fill();
ctx.fillStyle="#ffffff";ctx.font="900 38px Arial, sans-serif";ctx.fillText("TAP TO LEARN MORE →",500,1426);
ctx.fillStyle="#666666";ctx.font="600 23px Arial, sans-serif";
ctx.fillText("Songlap Deals · #ad · Affiliate link — I may earn a commission",500,1482);
/* #ad is in the footer line above */
}
function download(){
if(!el("tsPost").value)generate();
var name=(el("tsTitle").value||"pinterest-pin").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"pinterest-pin";
el("tsCanvas").toBlob(function(blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name+"-1000x1500.png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
el("tsStatus").textContent="⬇ Pin image downloaded: "+name+"-1000x1500.png (1000 × 1500 PNG).";
if(typeof toast==="function")toast("Pin PNG downloaded ⬇")},"image/png");
}
el("tsProduct").value=saved.product||((typeof setup!=="undefined"&&(setup.offer||setup.topic))||"");
el("tsTitle").value=(saved.title||"").replace(/^Listicle\s*/i,"");
if(saved.theme)el("tsTheme").value=saved.theme;
el("tsSuggest").onclick=function(){suggest()};
el("tsShuffle").onclick=function(){seed++;suggest()};
el("tsGen").onclick=function(){generate();if(window.PACM_NEXT_IMAGE)window.PACM_NEXT_IMAGE("gen")};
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
   -> 3 curated fallback -> 4 gradient placeholder. Unlimited pool, persistent no-repeat tracking. */
(function(){
"use strict";
function el(id){return document.getElementById(id)}
if(!el("tsCanvas"))return;
var QUERIES={home:["cozy sunlit living room sofa cushions","beautiful organized pantry shelves jars","cozy bedroom warm light bedding"],food:["beautiful plated dinner table setting","cozy kitchen cooking steam pan","colorful nourishing bowl overhead"],fashion:["fashion outfit style","woman summer dress","capsule wardrobe clothes"],beauty:["skincare beauty portrait","makeup cosmetics flat lay","hair care beauty"],fitness:["home workout exercise","yoga fitness stretching","healthy lifestyle running"],diy:["diy craft workshop","handmade craft tools","woodworking project"],travel:["dreamy travel destination golden hour","beautiful old town street travel","mountain lake sunrise travel"],parenting:["happy family children playing","mother baby home","kids playing together"],finance:["saving money piggy bank","budget planning calculator","coins money saving"],blog:["laptop blogging workspace","writing desk coffee","online business laptop"],garden:["vegetable garden plants","herb garden growing","garden flowers sunlight"],wedding:["wedding decor flowers","wedding celebration couple","party table decoration"]};
/* Curated safe fallback photos per category (Unsplash License). These guarantee a relevant Pin photo and a full gallery even when the free-photo APIs return nothing, irrelevant or unsafe results. */ var CURATED={ home:["1493809842364-78817add7ffb","1522708323590-d24dbb6b0267","1567016432779-094069958ea5","1554995207-c18c203602cb","1484154218962-a197022b5858","1505691938895-1758d7feb511","1540518614846-7eded433c457","1616486338812-3dadae4b4ace","1586023492125-27b2c045efd7","1598928506311-c55ded91a20c","1560448204-e02f11c3d0e2","1493663284031-b7e3aefcae8e"], food:["1546069901-ba9599a7e63c","1565299624946-b28f40a0ae38","1567620905732-2d1ec7ab7445","1540189549336-e6e99c629fe0","1512621776951-a57141f2eefd","1455619452474-d2be8b1e70cd","1414235077428-338989a2e8c0","1504674900247-0877df9cc836","1473093295043-cdd812d0e601","1490645935967-10de6ba17061","1466637574441-749b8f19452f","1547592180-85f173990554"], fashion:["1445205170230-053b83016050","1441984904996-e0b6ba687e04","1483985988355-763728e1935b","1490481651871-ab68de25d43d","1509631179647-0177331693ae","1515886657613-9f3515b0c78f","1529139574466-a303027c1d8b","1496747611176-843222e1e57c","1495385794356-15371f348c31","1539109136881-3be0616acf4b","1558769132-cb1aea458c5e","1581044777550-4cfa60707c03"], beauty:["1596462502278-27bfdc403348","1487412947147-5cebf100ffc2","1512496015851-a90fb38ba796","1522335789203-aabd1fc54bc9","1571781926291-c477ebfd024b","1556228720-195a672e8a03","1620916566398-39f1143ab7be","1570172619644-dfd03ed5d881","1522337660859-02fbefca4702","1560066984-138dadb4c035","1596704017254-9b121068fb31","1556228578-8c89e6adf883"], fitness:["1517836357463-d25dfeac3438","1571019613454-1cb2f99b2d8b","1518611012118-696072aa579a","1534438327276-14e5300c3a48","1574680096145-d05b474e2155","1583454110551-21f2fa2afe61","1541534741688-6078c6bfb5c5","1476480862126-209bfaa8edc8","1594381898411-846e7d193883","1599058917212-d750089bc07e","1584735935682-2f2b69dff9d2","1544367567-0f2fcb009e0b"], diy:["1452860606245-08befc0ff44b","1459908676235-d5f02a50184b","1493106641515-6b5631de4bb9","1460661419201-fd4cecdf8a8b","1513364776144-60967b0f800f","1504148455328-c376907d081c","1572981779307-38b8cabb2407","1602738328654-51ab2ae6c4ff","1584992236310-6edddc08acff","1530124566582-a618bc2615dc","1605518216938-7c31b7b14ad0","1544816155-12df9643f363"], travel:["1488646953014-85cb44e25828","1503220317375-aaad61436b1b","1476514525535-07fb3b4ae5f1","1500835556837-99ac94a94552","1436491865332-7a61a109cc05","1507525428034-b723cf961d3e","1502602898657-3e91760c1513","1513635269975-59663e0ac1ad","1508672019048-805c876b67e2","1469854523086-cc02fe5d8800","1530521954074-e64f6810b32d","1501785888041-af3ef285b470"], parenting:["1519689680058-324335c77eba","1503454537195-1dcabb73ffb9","1515488042361-ee00e0ddd4e4","1541692641319-981cc79ee10a","1502086223501-7ea6ecd79368","1472162072942-cd5147eb3902","1511895426328-dc8714191300","1609220136736-443140cffec6","1587654780291-39c9404d746b","1516627145497-ae6968895b74","1544126592-807ade215a0b","1596464716127-f2a82984de30"], finance:["1554224155-6726b3ff858f","1553729459-efe14ef6055d","1611974789855-9c2a0a7236a3","1590283603385-17ffb3a7f29f","1559526324-4b87b5e36e44","1460925895917-afdab827c52f","1551288049-bebda4e38f71","1454165804606-c3d57bc86b40","1556742049-0cfed4f6a45d","1563013544-824ae1b704d3","1574607383476-f517f260d30a","1591696205602-2f950c417cb9"], blog:["1499750310107-5fef28a66643","1488190211105-8b0e65b80b4e","1455390582262-044cdead277a","1517842645767-c639042777db","1497032628192-86f99bcd76bc","1519389950473-47ba0277781c","1522202176988-66273c2fd55f","1499951360447-b19be8fe80f5","1486312338219-ce68d2c6f44d","1504384308090-c894fdcc538d","1498050108023-c5249f4df085","1522071820081-009f0129c71c"], garden:["1416879595882-3373a0480b5b","1466692476868-aef1dfb1e735","1464226184884-fa280b87c399","1523348837708-15d4a09cfac2","1592150621744-aca64f48394a","1591857177580-dc82b9ac4e1e","1485955900006-10f4d324d411","1592924357228-91a4daadcfea","1492496913980-501348b61469","1518843875459-f738682238a6","1542838132-92c53300491e"], wedding:["1519741497674-611481863552","1511285560929-80b456fea0bc","1465495976277-4387d4b0b4c6","1522673607200-164d1b6ce486","1520854221256-17451cc331bf","1591604466107-ec97de577aff","1519225421980-715cb0215aed","1464366400600-7168b8af9bc3","1529634806980-85c3dd6d34ac","1583939003579-730e3918a45a","1606800052052-a08af7148866","1469371670807-013ccf25f16a"]}; var BLOCK=/canton|\bfort\b|ancient|egyptian|wellcome|unidentified|fashion study|dp8|yale|oriental|armed|miners|nara|pills|handcuffs|discomfort|rijksmuseum|national gallery|museum|metropolitan|ceramics|porcelain|artifact|sculpture|painting|epstein|\bfbi\b|raid|police|crime|murder|terror|prison|jail|evidence|seized|arrest|drug|cannabis|marijuana|chart|graph|infographic|clipart|vector|coat of arms|nude|naked|breast|bikini|swimsuit|lingerie|underwear|sexy|erotic|porn|shirtless|bodybuilding|nazi|hitler|goering|g\u00f6ring|\bwar\b|military|soldier|weapon|\bgun\b|blood|corpse|funeral|protest|riot|alcohol|\bwine\b|\bbeer\b|whiskey|cigarette|smoking|bitcoin|crypto|casino|gambling|historic|historical|vintage|antique|museum|illustration|cartoon|diagram|logo|screenshot|document|newspaper|politician|president|christmas|halloween|\b1[89]\d\d\b/i; var KEYS={home:/living|sofa|couch|bedroom|kitchen|interior|apartment|\broom\b|decor|furniture|\bhome\b|house|chair|storage|organ/i,food:/food|recipe|meal|salad|pasta|pizza|cake|breakfast|dinner|cooking|dish|soup|dessert|fruit|vegetable|bread/i,fashion:/fashion|dress|outfit|clothing|clothes|style|wardrobe|shoes|handbag|jacket|skirt|shopping/i,beauty:/beauty|makeup|skincare|cosmetic|lipstick|serum|cream|facial|salon|hair|nails|perfume/i,fitness:/fitness|workout|gym|exercise|yoga|running|dumbbell|kettlebell|training|stretch|weights/i,diy:/craft|\bdiy\b|handmade|sewing|knitting|paint|art supplies|workshop|tools|woodwork|paper|yarn|making/i,travel:/travel|beach|mountain|paris|london|airplane|journey|vacation|landscape|lake|island|road trip/i,parenting:/child|children|\bkids?\b|family|mother|father|parent|toy|reading|school|playing|toddler/i,finance:/money|finance|budget|calculator|saving|coins|piggy|bank|invest|chart|planner|wallet|cash|payment|\btax\b/i,blog:/blog|laptop|writing|notebook|workspace|desk|computer|coffee|marketing|content|office|typing/i,garden:/garden|plant|flower|vegetable|seedling|watering|greenhouse|harvest|succulent|herb|soil/i,wedding:/wedding|bride|bridal|bouquet|rings|reception|ceremony|groom|venue|table setting/i}; function safeRelevant(k,text){text=String(text||"");if(!text||BLOCK.test(text))return false;return !KEYS[k]||KEYS[k].test(text)} function curatedList(k){return (CURATED[k]||CURATED.home).map(function(id){return{title:"Curated category photo",url:"https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w=1000&h=1500&q=80",thumb:"https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w=400&h=600&q=70",source:"Unsplash (curated)",credit:"Unsplash",license:"Unsplash License",page:""}})} window.PACM_CURATED=CURATED;window.PACM_CURATED_LIST=curatedList;window.PACM_SAFE=safeRelevant;window.PACM_QUERIES=QUERIES; var TAGS={home:"interior,home",food:"food,cooking",fashion:"fashion,outfit",beauty:"beauty,skincare",fitness:"fitness,workout",diy:"craft,diy",travel:"travel,landscape",parenting:"family,children",finance:"money,saving",blog:"laptop,workspace",garden:"garden,plants",wedding:"wedding,flowers"};
var ACCENT={red:"#e60023",cream:"#b7791f",dark:"#211922",green:"#0a7a42",purple:"#6d28d9"};
var used=[];try{used=JSON.parse(localStorage.getItem("pacm_used_images")||"[]")}catch(e){}
var counter=+(localStorage.getItem("pacm_img_counter")||0);
var loading=null,lastImg=null,lastCand=null,seq=0;
var status=document.createElement("p");status.className="sub";status.id="tsImgStatus";status.style.marginTop="-6px";
var mainStatus=el("tsStatus");if(mainStatus&&mainStatus.parentNode)mainStatus.parentNode.insertBefore(status,mainStatus.nextSibling);
var newBtn=document.createElement("button");newBtn.className="btn ghost";newBtn.type="button";newBtn.id="tsNewImg";newBtn.textContent="🔄 New image (no repeat)";
var genBtn=el("tsGen");if(genBtn&&genBtn.parentNode)genBtn.parentNode.insertBefore(newBtn,genBtn.nextSibling);
function saveUsed(){try{localStorage.setItem("pacm_used_images",JSON.stringify(used.slice(-4000)));localStorage.setItem("pacm_img_counter",String(counter))}catch(e){}}
function catKey(){return (typeof setup!=="undefined"&&setup.cat)||"home"}
function catLabel(){var c=(window.CATS&&CATS[catKey()])||{};return (c.label||"Pinterest").replace(/^[^A-Za-z]+/,"")}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function fetchJSON(url){return new Promise(function(res,rej){var done=false;var to=setTimeout(function(){if(!done){done=true;rej(new Error("timeout"))}},7000);fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){if(!done){done=true;clearTimeout(to);res(j)}}).catch(function(e){if(!done){done=true;clearTimeout(to);rej(e)}})})}
function loadImg(url){return new Promise(function(res,rej){var img=new Image();img.crossOrigin="anonymous";var done=false;var to=setTimeout(function(){if(!done){done=true;rej(new Error("img timeout"))}},9000);img.onload=function(){if(!done){done=true;clearTimeout(to);if(img.naturalWidth>=400)res(img);else rej(new Error("too small"))}};img.onerror=function(){if(!done){done=true;clearTimeout(to);rej(new Error("img error"))}};img.src=url})}
function imgKey(u){var s=String(u).split('?')[0].split('/').pop().replace(/^\d+px-/,'').replace(/^file:/i,'');try{s=decodeURIComponent(s)}catch(e){}return s.toLowerCase()}/* Unlimited photos: curated first, then no-key Openverse (CC0/PDM) and Wikimedia Commons pools with category queries, safety and relevance filters, persistent no-repeat tracking and never-adjacent repeats. Pexels is not used because its API needs a key. Curated is the final fallback only. */ var lastKey="";try{lastKey=localStorage.getItem("pacm_last_img_v1")||""}catch(e){} function keyOf(c){return imgKey(typeof c==="string"?c:((c&&(c.page||c.url))||""))} var pool={},reserved={},seenPool={},drawnCat=null,refreshQueue=Promise.resolve(),ovDownUntil=0,catRefreshAt=0,catRefreshCat=null; var EXTRA_Q={home:["modern kitchen interior","bedroom interior bed","small apartment living room"],food:["healthy salad bowl","homemade dinner plate","fresh vegetables cooking"],fashion:["fashion clothing rack","stylish outfit shoes handbag","dress fashion shopping"],beauty:["skincare cream jar","makeup brushes cosmetics","perfume bottle beauty"],fitness:["home workout dumbbells","woman yoga mat home","stretching exercise routine"],diy:["woodworking tools workshop","sewing craft fabric","knitting yarn handmade"],travel:["tropical beach island","mountain lake landscape","city street travel"],parenting:["family reading children","kids playing toys home","mother child kitchen"],finance:["piggy bank saving coins","budget planner calculator","wallet cash money"],blog:["laptop writing notebook desk","content creator workspace","coffee laptop office"],garden:["vegetable garden plants","watering flowers garden","greenhouse seedlings"],wedding:["wedding bouquet flowers","bride wedding dress","wedding reception table"]}; var WM_Q={home:["living room sofa interior","kitchen interior home","bedroom interior home","home office desk"],food:["salad food bowl","dinner food plate","cooking food kitchen","breakfast food plate"],fashion:["fashion dress woman","clothing rack fashion","shoes handbag fashion","summer dress fashion"],beauty:["makeup cosmetics beauty","skincare cream beauty","perfume bottle beauty","hair salon beauty"],fitness:["yoga exercise mat","gym workout dumbbells","running fitness exercise","stretching exercise fitness"],diy:["craft workshop tools","sewing fabric craft","woodworking tools craft","knitting yarn craft"],travel:["beach island travel","mountain lake landscape","old town street travel","airplane travel journey"],parenting:["children playing family","mother child reading","kids toys playing","family home children"],finance:["piggy bank coins money","saving money coins","calculator budget finance","wallet money cash"],blog:["laptop workspace desk","writing notebook coffee","computer office desk","blogging laptop workspace"],garden:["vegetable garden plants","garden flowers watering","greenhouse seedlings garden","herb garden plants"],wedding:["wedding bouquet flowers","bride wedding dress","wedding reception table","wedding ceremony couple"]}; function currentCat(){var sel=el("cat");return (sel&&CURATED[sel.value])?sel.value:catKey()} function queriesFor(k){return (QUERIES[k]||QUERIES.home||[]).concat(EXTRA_Q[k]||[])} function poolState(k){if(!pool[k])pool[k]={items:[],qi:0,ovPage:1,wmOff:0,ovEmpty:0,wmEmpty:0,src:0};return pool[k]} var usedObj={};used.forEach(function(u){usedObj[imgKey(u)]=1}); function markUsed(c){var key=keyOf(c);if(key&&!usedObj[key]){usedObj[key]=1;used.push(key);if(used.length>4000){used=used.slice(-4000);usedObj={};used.forEach(function(u){usedObj[u]=1})}}saveUsed()} function shuffleArr(a){a=(a||[]).slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a} function loadTimeout(url,ms){return Promise.race([loadImg(url),new Promise(function(res,rej){setTimeout(function(){rej(new Error("timeout"))},ms||8000)})])} function fetchJSON(url){var ctl=("AbortController" in window)?new AbortController():null;var timer=ctl?setTimeout(function(){ctl.abort()},9000):null;return fetch(url,ctl?{signal:ctl.signal}:undefined).then(function(r){if(timer)clearTimeout(timer);if(!r.ok)throw new Error("http "+r.status);return r.json()}).catch(function(e){if(timer)clearTimeout(timer);throw e})} function stripTags(s){return String(s||"").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim()} function addToPool(k,list){var st=poolState(k),added=0;(list||[]).forEach(function(c){var key=keyOf(c);if(!c.url||!key||seenPool[key]||usedObj[key]||key===lastKey)return;seenPool[key]=1;c.key=key;c.category=k;st.items.push(c);added++});return added} function fetchOpenverse(k){var st=poolState(k),qs=queriesFor(k);if(Date.now()<ovDownUntil||st.ovEmpty>=qs.length*2)return Promise.resolve(0);var q=qs[st.qi%qs.length];var url="https://api.openverse.org/v1/images/?q="+encodeURIComponent(q)+"&license=cc0,pdm&mature=false&filter_dead=false&page_size=20&page="+st.ovPage;return fetchJSON(url).then(function(d){var list=(d.results||[]).filter(function(x){if(!x.url||x.mature)return false;if(x.width&&x.width<640)return false;if(x.height&&x.height<420)return false;if(x.width&&x.height&&(x.width/x.height>2.6||x.width/x.height<0.4))return false;var text=(x.title||"")+" "+((x.tags||[]).map(function(t){return t.name||t}).join(" "))+" "+(x.creator||"");return safeRelevant(k,text)}).map(function(x){return{title:x.title||q,url:x.url,thumb:x.thumbnail||x.url,source:"Openverse",credit:(x.creator||"Openverse")+" ("+(x.license||"cc0").toUpperCase()+")",license:(x.license||"").toUpperCase(),page:x.foreign_landing_url||""}});var added=addToPool(k,list);if(!d.results||!d.results.length||st.ovPage>=(d.page_count||1)){st.qi++;st.ovPage=1}else{st.ovPage++}if(!added)st.ovEmpty++;else st.ovEmpty=0;return added}).catch(function(e){ovDownUntil=Date.now()+60000;st.ovEmpty++;return 0})}
function fetchWikimedia(k){var st=poolState(k),qs=queriesFor(k);if(st.wmEmpty>=qs.length*2)return Promise.resolve(0);var wqs=WM_Q[k]||qs;st.wmQi=st.wmQi||0;var q=wqs[st.wmQi%wqs.length];st.wmOff=Math.floor(st.wmQi/wqs.length)*20;st.wmQi++;var url="https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=20&gsroffset="+st.wmOff+"&gsrsearch="+encodeURIComponent(q+" filetype:bitmap")+"&prop=imageinfo&iiprop="+encodeURIComponent("url|size|mime|extmetadata")+"&iiurlwidth=1200";return fetchJSON(url).then(function(d){var pages=(d.query&&d.query.pages)?Object.keys(d.query.pages).map(function(id){return d.query.pages[id]}):[];var list=pages.filter(function(p){var ii=p.imageinfo&&p.imageinfo[0];if(!ii||!ii.thumburl)return false;if(ii.mime&&ii.mime!=="image/jpeg"&&ii.mime!=="image/png")return false;if(ii.width&&ii.width<700)return false;if(ii.height&&ii.height<450)return false;if(ii.width&&ii.height&&(ii.width/ii.height>2.6||ii.width/ii.height<0.4))return false;var meta=ii.extmetadata||{};var lic=((meta.LicenseShortName&&meta.LicenseShortName.value)||"").toLowerCase();if(lic.indexOf("public domain")<0&&lic.indexOf("cc0")<0&&lic.indexOf("cc by")<0)return false;var desc=stripTags(meta.ImageDescription&&meta.ImageDescription.value);return safeRelevant(k,p.title+" "+desc)}).map(function(p){var ii=p.imageinfo[0],meta=ii.extmetadata||{};var artist=stripTags(meta.Artist&&meta.Artist.value)||"Wikimedia Commons";var lic=(meta.LicenseShortName&&meta.LicenseShortName.value)||"";return{title:p.title.replace(/^File:/,""),url:ii.thumburl,thumb:ii.thumburl,source:"Wikimedia Commons",credit:artist+" ("+lic+")",license:lic,page:ii.descriptionurl||""}});var added=addToPool(k,list); if(!added)st.wmEmpty++;else st.wmEmpty=0;return added}).catch(function(e){st.wmEmpty++;return 0})} function poolUnused(k){return poolState(k).items.filter(function(c){var key=keyOf(c);return !usedObj[key]&&!reserved[key]&&key!==lastKey})} function ensurePool(k,min){var st=poolState(k),tries=0;function step(){if(poolUnused(k).length>=min||tries>=6)return Promise.resolve(poolUnused(k));tries++;var useOv=(st.src++%2===0);return (useOv?fetchOpenverse(k):fetchWikimedia(k)).then(step)}return step()} function tryCandidates(cands,k,allowUsed){var list=shuffleArr(cands).filter(function(c){var key=keyOf(c);return key&&key!==lastKey&&!reserved[key]&&(allowUsed||!usedObj[key])});var i=0;function next(){if(i>=list.length)return Promise.reject(new Error("none"));var c=list[i++],key=keyOf(c);if(currentCat()!==k)return Promise.reject(new Error("stale"));reserved[key]=1;return loadTimeout(c.url,8000).then(function(img){delete reserved[key];if(currentCat()!==k)throw new Error("stale");return{cand:c,img:img}}).catch(function(e){delete reserved[key];if(e&&e.message==="stale")throw e;if(!allowUsed)markUsed(c);return next()})}return next()}
function commitPhoto(k,res,note){var c=res.cand;markUsed(c);lastKey=keyOf(c);try{localStorage.setItem("pacm_last_img_v1",lastKey)}catch(e){}lastImg=res.img;lastCand=c;drawnCat=k;counter++;saveUsed();window.PACM_CURRENT_IMAGE=c.url;drawPhoto();try{updateCredit()}catch(e){}var cv=el("tsCanvas");if(cv&&cv.dataset){cv.dataset.photoKey=lastKey;cv.dataset.photoSource=c.source||"";cv.dataset.category=k}if(status)status.textContent="✅ New photo #"+String(lastKey).slice(-8)+" • "+k+" • "+(c.source||"Photo")+(note?" • "+note:"")+" • "+used.length+" unique photos used (no repeats, never twice in a row) • "+c.url;return c} function placeholder(k){drawnCat=null;lastImg=null;lastCand=null;drawPhoto();try{updateCredit()}catch(e){}if(status)status.textContent="⏳ Loading a fresh "+k+" photo…"} function fallbackCurated(k){if(currentCat()!==k)return Promise.resolve(null);return tryCandidates(curatedList(k),k,true).then(function(res){return commitPhoto(k,res,"curated fallback (free APIs unavailable)")}).catch(function(e){if(status&&currentCat()===k)status.textContent="⚠️ Photo could not load — check your connection and tap New image again.";return null})} function apiRefresh(k,round){if(currentCat()!==k)return Promise.resolve(null);if(round>=4)return fallbackCurated(k);return ensurePool(k,6).then(function(list){if(currentCat()!==k)return null;if(!list.length)return apiRefresh(k,round+1);return tryCandidates(list,k,false).then(function(res){return commitPhoto(k,res,"free API")}).catch(function(e){if(e&&e.message==="stale")return null;return apiRefresh(k,round+1)})})} function doRefresh(k){if(currentCat()!==k)return Promise.resolve(null);if(drawnCat!==k)placeholder(k);return tryCandidates(curatedList(k),k,false).then(function(res){return commitPhoto(k,res,"curated first")}).catch(function(e){if(e&&e.message==="stale")return null;return apiRefresh(k,0)}).catch(function(e){if(e&&e.message==="stale")return null;return fallbackCurated(k)})} var lastGenAt=0;function refresh(src){var k=currentCat();if(src==="gen"){if(Date.now()-lastGenAt<350)return refreshQueue;lastGenAt=Date.now();if(k===catRefreshCat&&Date.now()-catRefreshAt<1200)return refreshQueue}if(src==="cat"){catRefreshCat=k;catRefreshAt=Date.now()}if(status)status.textContent="⏳ Loading a fresh "+k+" photo…";if(drawnCat&&drawnCat!==k){setTimeout(function(){if(currentCat()===k&&drawnCat!==k)placeholder(k)},0)}refreshQueue=refreshQueue.then(function(){return doRefresh(k)}).catch(function(e){return null});loading=refreshQueue;return refreshQueue} function setPhoto(c,k){k=k||currentCat();if(!c||!c.url||k!==currentCat())return Promise.resolve(null);var key=keyOf(c);if(key===lastKey){if(status)status.textContent="ℹ️ That photo is already showing — pick another to avoid a repeat.";return Promise.resolve(null)}refreshQueue=refreshQueue.then(function(){if(k!==currentCat()||key===lastKey)return null;reserved[key]=1;return loadTimeout(c.url,8000).then(function(img){delete reserved[key];if(k!==currentCat())return null;return commitPhoto(k,{cand:c,img:img},"your pick")}).catch(function(e){delete reserved[key];if(status&&k===currentCat())status.textContent="⚠️ That photo could not load — pick another.";return null})});return refreshQueue} function fetchExtras(k,n){return ensurePool(k,n||12).then(function(list){return shuffleArr(list).slice(0,n||12)})}
/* LoremFlickr and Picsum removed: random photos cannot pass category safety and relevance filters. */
/* Curated fallback replaces random-photo fallbacks. */
function wrap(ctx,text,maxW){var words=String(text).split(" "),lines=[],line="";words.forEach(function(w){var t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t});if(line)lines.push(line);return lines}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawPhoto(){
var cv=el("tsCanvas"),ctx=cv.getContext("2d");if(!lastImg){var g=ctx.createLinearGradient(0,0,1000,1500);g.addColorStop(0,"#e60023");g.addColorStop(1,"#6d28d9");ctx.fillStyle=g;ctx.fillRect(0,0,1000,1500);ctx.fillStyle="#ffffff";ctx.textAlign="center";ctx.font="800 54px Arial, sans-serif";ctx.fillText("Loading a fresh photo…",500,750);return}
var title=el("tsTitle").value.trim()||"Pinterest Ideas",prod=el("tsProduct").value.trim();
var accent="#e60023";/* Clear layout is the default for every category and style: red chip, white panel. */
var scale=Math.max(1000/lastImg.naturalWidth,1000/lastImg.naturalHeight);
var w=lastImg.naturalWidth*scale,h=lastImg.naturalHeight*scale;
ctx.save();ctx.beginPath();ctx.rect(0,0,1000,1000);ctx.clip();ctx.drawImage(lastImg,(1000-w)/2,(1000-h)/2,w,h);ctx.restore();
/* Photo above stays completely clear: no gradient, chip or text over it. All text goes in the white panel below. */ctx.fillStyle="#ffffff";ctx.fillRect(0,1000,1000,500);ctx.fillStyle="#e60023";ctx.fillRect(0,1000,1000,8);
ctx.textAlign="center";ctx.shadowBlur=0;
var label=catLabel().toUpperCase();ctx.font="800 33px Arial, sans-serif";
var lw=Math.min(860,ctx.measureText(label).width+90);
ctx.fillStyle=accent;rr(ctx,500-lw/2,1032,lw,58,29);ctx.fill();
ctx.fillStyle="#ffffff";ctx.fillText(label,500,1071);
var size=68,lines=[];while(size>38){ctx.font="900 "+size+"px Arial, sans-serif";lines=wrap(ctx,title,860);if(lines.length*size*1.08<205)break;size-=4}
ctx.fillStyle="#111111";var y=1158;lines.forEach(function(l){ctx.fillText(l,500,y);y+=size*1.08});
y=1348;ctx.shadowBlur=0;
if(prod){ctx.font="700 34px Arial, sans-serif";ctx.fillStyle="#555555";wrap(ctx,"Featuring: "+prod,860).slice(0,1).forEach(function(l){ctx.fillText(l,500,y)})}
ctx.textAlign="center";
/* No bullet text over the photo or in the panel: clear design only. */
ctx.textAlign="center";ctx.shadowBlur=0;
ctx.fillStyle=accent;rr(ctx,240,1378,520,72,36);ctx.fill();
ctx.fillStyle="#ffffff";ctx.font="900 38px Arial, sans-serif";ctx.fillText("TAP TO LEARN MORE →",500,1426);
ctx.fillStyle="#666666";ctx.font="700 23px Arial, sans-serif";
/* brand, credit and #ad share the single footer line below */
ctx.font="600 23px Arial, sans-serif";ctx.fillStyle="#666666";
var credit="Songlap Deals · #ad"+(lastCand?(" · Photo: "+lastCand.credit+" · "+lastCand.license):"");
if(credit.length>86)credit=credit.slice(0,85)+"…";
ctx.fillText(credit,500,1482);
/* #ad is in the footer line above */
}
function updateCredit(){
var post=el("tsPost");if(!post||!lastCand)return;
var line="1000 × 1500 px Pin image with copyright-free photo (download it with the button above). Photo credit: "+lastCand.credit+" · License: "+lastCand.license+" · "+(lastCand.page||lastCand.url)+" · Pin title in white panel below clear photo: "+el("tsTitle").value.toUpperCase();
if(/🖼️ IMAGE\n[^\n]*/.test(post.value))post.value=post.value.replace(/🖼️ IMAGE\n[^\n]*/,"🖼️ IMAGE\n"+line);
else post.value+="\n\n🖼️ IMAGE CREDIT\n"+line;
}
function refreshOldDisabled(){return Promise.resolve(null);
var my=++seq;counter++;saveUsed();
var qs=QUERIES[catKey()]||QUERIES.home;var q=qs[counter%qs.length];
var prod=el("tsProduct").value.trim();
status.textContent="🖼️ Loading a copyright-free "+catLabel()+" image… (curated category photo first, filtered free-photo backup)";
var chain;
var cur=curatedList(catKey());var rot=cur.slice(counter%cur.length).concat(cur.slice(0,counter%cur.length));chain=tryList(rot).catch(function(){if(!cur.every(function(c){return used.indexOf(imgKey(c.page||c.url))>=0}))throw new Error('curated load failed');used=used.filter(function(k){return cur.every(function(c){return imgKey(c.page||c.url)!==k})});saveUsed();return tryList(cur)}).catch(function(){return openverse(q)}).catch(function(){return wikimedia(q)})
/* product text is never a photo query: it produced irrelevant/unsafe matches */
loading=chain.catch(function(){status.textContent="🖼️ Trying curated category photos…";return tryList(cur)})
.catch(function(){status.textContent="🖼️ Retrying curated category photos…";used=used.filter(function(k){return cur.every(function(c){return imgKey(c.page||c.url)!==k})});saveUsed();return tryList(cur)})
.then(function(r){if(my!==seq)return;lastImg=r.img;lastCand=r.cand;drawPhoto();updateCredit();
window.PACM_CURRENT_IMAGE=r.cand.url;try{localStorage.setItem("pacm_last_img_v1",imgKey(r.cand.page||r.cand.url))}catch(e){}status.textContent="✅ New photo (no repeat): "+r.cand.url+" · "+r.cand.source+" · "+r.cand.license+". "+used.length+" image(s) used so far.";})
.catch(function(){if(my!==seq)return;lastImg=null;lastCand=null;
status.textContent="🖼️ All image APIs failed right now — keeping the original gradient Pin design (still 1000 × 1500 and downloadable).";});
return loading;
}
newBtn.onclick=function(){refresh()};
if(genBtn)genBtn.addEventListener("click",function(){refresh("gen")});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".ts-title"))setTimeout(refresh,80)});
var theme=el("tsTheme");if(theme)theme.addEventListener("change",function(){setTimeout(function(){if(lastImg)drawPhoto()},60)});
var dl=el("tsDownload");
if(dl)dl.addEventListener("click",function(e){if(loading){e.preventDefault();e.stopPropagation();status.textContent="⏳ Finishing the image first, then downloading…";loading.then(function(){loading=null;status.textContent='Pin image ready - downloading';var name=(el("tsTitle").value||"pinterest-pin").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"pinterest-pin";el("tsCanvas").toBlob(function(blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name+"-1000x1500.png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)},"image/png")})}},true);
window.PACM_NEXT_IMAGE=refresh;window.PACM_SET_PHOTO=setPhoto;window.PACM_FETCH_EXTRAS=fetchExtras;window.PACM_PHOTO_STATE=function(){return{category:currentCat(),drawnCategory:drawnCat,lastKey:lastKey,usedCount:used.length,used:used.slice(),pool:Object.keys(pool).map(function(k){return k+":"+poolUnused(k).length})}};window.PACM_MARK_USED=function(url,credit,license,img){var k=imgKey(url);markUsed({url:url});lastKey=k;drawnCat=currentCat();if(img)lastImg=img;lastCand={url:url,page:"",source:"Curated category photo",credit:credit||"Unsplash License",license:license||"Unsplash License"};window.PACM_CURRENT_IMAGE=url;try{localStorage.setItem("pacm_last_img_v1",k)}catch(e){}updateCredit()};var catSel=el("cat");if(catSel)catSel.addEventListener("change",function(){refresh("cat")});setTimeout(refresh,350);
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
+".gd-tip{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:14px;margin-top:16px}"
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
