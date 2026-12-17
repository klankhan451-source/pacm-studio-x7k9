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
var wrap=document.querySelector(".wrap");
var firstCard=wrap?wrap.querySelector(".card"):null;
if(firstCard&&firstCard.nextSibling){wrap.insertBefore(sec,firstCard.nextSibling)}else if(wrap){wrap.appendChild(sec)}
function el(id){return document.getElementById(id)}
function cat(){return (window.CATS&&setup&&CATS[setup.cat])||{label:"Pinterest",kw:["pinterest ideas"],boards:["My Board"],angles:["beginner friendly"],who:"Pinterest users"}}
function product(){var v=el("tsProduct").value.trim();if(v)return v;if(typeof setup!=="undefined"){if(setup.offer&&setup.offer.trim())return setup.offer.trim();if(setup.topic&&setup.topic.trim())return setup.topic.trim()}return cat().kw[0]}
function C(s){return typeof cap==="function"?cap(s):s.replace(/\b\w/g,function(c){return c.toUpperCase()})}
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
["Worth it?","Is "+p+" Worth It? Honest Review"],
["Budget","Budget "+p+" Ideas That Look Expensive"],
["Secrets","What Nobody Tells You About "+p],
["Step by step","Step-by-Step "+p+" Plan ("+C(a)+")"],
["Challenge","7-Day "+p+" Challenge: Day 1 Inside"],
["Busy people",p+" Ideas for Busy People"],
["Stop doing this","Stop Doing This With "+p],
["Best finds","Best "+p+" Finds for "+C(kw2)],
["Routine","The 10-Minute "+p+" Routine"],
["Save-worthy","Save This: "+p+" Tips Pros Swear By"]];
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
var desc=title+" — made for "+c.who+". If you are searching for "+kw+", "+kw2+" or "+kw3+", this "+angle+" guide shows you exactly where to start, what to avoid, and why "+p+" is my recommended pick. Tap through for the full breakdown, honest pros and cons, and the link to check the latest price. Save this Pin so you can find it later!";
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
