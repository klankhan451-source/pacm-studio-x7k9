/* Category photo gallery + bonus packs. Curated safe photos first, filtered free-photo extras after. */
(function () {
  function $(id) { return document.getElementById(id); }
  var EX = {
    home: ['Home Decor & Organization', 'storage boxes', '7 Small Space Storage Ideas That Actually Work'],
    food: ['Recipes & Food', 'air fryer', '10 Easy Air Fryer Recipes for Busy Weeknights'],
    fashion: ['Fashion & Style', 'linen dress', '12 Capsule Wardrobe Outfits for Every Season'],
    beauty: ['Beauty & Skincare', 'vitamin C serum', '9 Morning Skincare Routine Steps for Glowing Skin'],
    fitness: ['Fitness & Weight Loss', 'resistance bands', '7 Home Workout for Beginners Ideas That Actually Work'],
    diy: ['DIY & Crafts', 'craft storage cart', '15 Easy DIY Projects Anyone Can Make'],
    travel: ['Travel', 'packing cubes', '11 Packing Tips for Stress-Free Trips'],
    parenting: ['Parenting & Kids', 'kids activity book', '13 Screen-Free Activities Kids Actually Love'],
    finance: ['Money & Finance', 'budget planner', '8 Budget Planner Ideas That Look Expensive'],
    blog: ['Blogging & Affiliate Marketing', 'laptop stand', 'How to Start a Blog and Make Your First Sale'],
    garden: ['Gardening', 'herb garden kit', '10 Beginner Garden Ideas for Small Spaces'],
    wedding: ['Weddings & Events', 'wedding table decor', '14 Budget Wedding Ideas That Look Expensive']
  };
  function catKey() { var c = $('cat'); return c && EX[c.value] ? c.value : 'home'; }
  function catLabel() { return EX[catKey()][0]; }
  function product() { var p = $('tsProduct'); var v = p && p.value.trim(); return v || EX[catKey()][1]; }
  function titleCase(s) {
    var minor = { a: 1, an: 1, the: 1, for: 1, of: 1, to: 1, in: 1, on: 1, with: 1, by: 1, from: 1, and: 1, or: 1 };
    var out = s.toLowerCase().split(/\s+/).map(function (w, i) {
      if (w === 'diy' || w === 'seo' || w === 'ai') return w.toUpperCase();
      if (i > 0 && minor[w]) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    }).join(' ');
    return out.replace(/\b(\w+)(\s+\1\b)+/gi, '$1');
  }
  var galleryItems = [];
  var chosenIndex = -1;
  function curatedItems() {
    if (!window.PACM_CURATED_LIST) return [];
    return window.PACM_CURATED_LIST(catKey()).map(function (c) {
      return { url: c.url, thumbnail: c.thumb, thumb: c.thumb, title: 'Curated ' + catLabel() + ' photo', license: c.license, credit: c.credit || c.license, source: 'Curated', page: c.page || '' };
    });
  }
  function renderGallery(items) {
    galleryItems = items;
    var box = $('photoGallery');
    var note = $('photoGalleryNote');
    if (!box) return;
    box.innerHTML = '';
    items.forEach(function (item, i) {
      var img = document.createElement('img');
      img.src = item.thumbnail || item.url;
      img.alt = item.title || 'Category photo';
      img.title = (item.title || 'Category photo') + (item.license ? ' - ' + item.license : '');
      img.loading = 'lazy';
      img.style.cssText = 'width:100%;height:110px;object-fit:cover;border-radius:10px;cursor:pointer;border:3px solid ' + (i === chosenIndex ? '#e60023' : 'transparent');
      img.onerror = function () { img.remove(); };
      img.onclick = function () { chosenIndex = i; renderGallery(galleryItems); drawChosen(item); };
      box.appendChild(img);
    });
    if (note) note.textContent = items.length + ' relevant safe photos for ' + catLabel() + ' - tap one to use it on the Pin.';
  }
  var gallerySeq = 0; function loadGallery() { var seq = ++gallerySeq; var k = catKey(); var curated = curatedItems(); setTimeout(function(){ loadExtras(seq, k, curated); }, 0);
    chosenIndex = -1;
    renderGallery(curated);
    return; var queries = (window.PACM_QUERIES && window.PACM_QUERIES[catKey()]) || [];
    if (!queries.length) return;
    var key = catKey();
    Promise.all(queries.map(function (q) {
      var url = 'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent('filetype:bitmap ' + q) + '&gsrnamespace=6&gsrlimit=30&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=500&format=json&origin=*';
      return fetch(url).then(function (r) { return r.json(); }).catch(function () { return {}; });
    })).then(function (results) {
      if (key !== catKey()) return;
      var pages = [];
      results.forEach(function (j) { if (j.query && j.query.pages) pages = pages.concat(Object.values(j.query.pages)); });
      var extras = pages.map(function (p) {
        var ii = p.imageinfo && p.imageinfo[0];
        var md = (ii && ii.extmetadata) || {};
        var lic = md.LicenseShortName ? md.LicenseShortName.value : '';
        return ii ? { url: ii.url, thumbnail: ii.thumburl, title: p.title, license: lic } : null;
      }).filter(function (x) {
        return x && x.url && /^(CC0|Public domain|CC BY(?!-SA))/i.test(x.license || '') && window.PACM_SAFE && window.PACM_SAFE(key, x.title) && !/swimwear|bikini|lingerie|underwear|nude|naked|sexy|modeling|model|showing off|two piece|topless|cleavage|sporting/i.test(x.title);
      });
      var seen = {};
      var merged = curatedItems().concat(extras).filter(function (x) {
        if (seen[x.url]) return false;
        seen[x.url] = 1;
        return true;
      }).slice(0, 24);
      renderGallery(merged);
    }).catch(function () { renderGallery(curated); });
  }
  function loadExtras(seq, k, curated) { var note = document.getElementById('photoGalleryNote'); if (note) note.textContent = 'Curated ' + catLabel() + ' photos first. Loading more free photos from Openverse / Wikimedia…'; if (!window.PACM_FETCH_EXTRAS) return; window.PACM_FETCH_EXTRAS(k, 12).then(function(list) { if (seq !== gallerySeq || catKey() !== k) return; var seen = {}; curated.forEach(function(c) { seen[c.url] = 1; }); var extras = (list || []).filter(function(c) { return c && c.url && !seen[c.url]; }).map(function(c) { return { url: c.url, thumbnail: c.thumb || c.url, thumb: c.thumb || c.url, title: c.title || 'Free photo', license: c.license || '', credit: c.credit || '', source: c.source || '', page: c.page || '' }; }); renderGallery(curated.concat(extras)); var n2 = document.getElementById('photoGalleryNote'); if (n2) n2.textContent = 'Showing ' + curated.length + ' curated + ' + extras.length + ' free ' + catLabel() + ' photos (Openverse / Wikimedia, safety and relevance filtered). Tap one to use it; New image never repeats until the free pool is exhausted.'; }).catch(function() { if (seq === gallerySeq && catKey() === k && note) note.textContent = 'Showing ' + curated.length + ' curated ' + catLabel() + ' photos. Free extras could not load right now.'; }); } function drawChosen(item) { var k = catKey(); if (window.PACM_SET_PHOTO) { window.PACM_SET_PHOTO({ url: item.url, thumb: item.thumbnail || item.url, title: item.title || 'Category photo', license: item.license || '', credit: item.credit || item.license || '', source: item.source || 'Curated', page: item.page || '' }, k); return; }
    var canvas = $('tsCanvas');
    var status = $('tsStatus');
    if (!canvas) return;
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      var ctx = canvas.getContext('2d');
      var W = canvas.width, H = canvas.height;
      var scale = Math.max(W / img.width, (H - 500) / img.height);
      var w = img.width * scale, h = img.height * scale;
      /* Clear layout (default for every category/style): photo stays clear on top, all text in the white panel below. */ ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H - 500); ctx.clip(); ctx.drawImage(img, (W - w) / 2, (H - 500 - h) / 2, w, h); ctx.restore();
      var titleEl = $('tsTitle');
      var title = titleEl && titleEl.value.trim() ? titleEl.value.trim() : EX[catKey()][2];
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, H - 500, W, 500);
      ctx.fillStyle = '#e60023';
      ctx.fillRect(0, H - 500, W, 8);
      ctx.textAlign = 'center'; var chip = catLabel().toUpperCase(); ctx.font = '800 33px Arial, sans-serif'; var cw = Math.min(860, ctx.measureText(chip).width + 90); ctx.fillStyle = '#e60023'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(W / 2 - cw / 2, H - 468, cw, 58, 29); else ctx.rect(W / 2 - cw / 2, H - 468, cw, 58); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(chip, W / 2, H - 429); ctx.fillStyle = '#111';
      ctx.textAlign = 'center';
      ctx.font = 'bold 64px Arial, sans-serif';
      var words = title.split(/\s+/), lines = [], line = '';
      words.forEach(function (word) {
        var test = line ? line + ' ' + word : word;
        if (ctx.measureText(test).width > W - 120 && line) { lines.push(line); line = word; } else line = test;
      });
      if (line) lines.push(line);
      lines.slice(0, 3).forEach(function (l, i) { ctx.fillText(l, W / 2, H - 342 + i * 74); });
      ctx.font = '700 34px Arial, sans-serif';
      ctx.fillStyle = '#555';
      var prod = product(); if (prod) ctx.fillText('Featuring: ' + prod, W / 2, H - 152); ctx.fillStyle = '#e60023'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(W / 2 - 260, H - 122, 520, 72, 36); else ctx.rect(W / 2 - 260, H - 122, 520, 72); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.font = '900 38px Arial, sans-serif'; ctx.fillText('TAP TO LEARN MORE →', W / 2, H - 74); ctx.fillStyle = '#666666'; ctx.font = '600 23px Arial, sans-serif'; ctx.fillText('Songlap Deals · #ad', W / 2, H - 18);
      if (window.PACM_MARK_USED) window.PACM_MARK_USED(item.url, item.title || 'Category photo', item.license || 'Free license', img); if (status) status.textContent = 'New photo (no repeat): ' + item.url + ' - ' + (item.license || 'Free license') + '. Tap Download Pin to save.';
    };
    img.onerror = function () { if (status) status.textContent = 'That photo could not load - tap another gallery photo.'; };
    img.src = item.url;
  }
  function packs() {
    var p = product(), P = titleCase(p), c = catLabel();
    return [
      ['Pin Titles', ['7 ' + P + ' Ideas That Actually Work', 'Budget ' + P + ' Ideas That Look Expensive', '10 ' + P + ' Tips for Beginners', 'How to Choose the Best ' + P + ' in 2026', P + ' Ideas for ' + c].map(titleCase)],
      ['Captions', ['Save this ' + p + ' idea for later.', 'Simple, useful and beginner-friendly: ' + p + '.', 'Tap through for the full ' + p + ' guide and checklist.']],
      ['Boards', [c, c + ' Ideas', 'Best ' + P + ' Finds', P + ' Tips and Ideas']],
      ['AI Image Prompts', ['Bright vertical Pinterest photo about ' + p + ', natural light, clean background, no text, no people close-up', 'Cozy flat lay related to ' + p + ' for ' + c + ', soft colors, vertical composition, no text']],
      ['Checklist', ['Pick one clear ' + p + ' angle', 'Use a relevant safe photo from the gallery', 'Add the affiliate link and disclosure', 'Pin to the ' + c + ' board first', 'Schedule 3 fresh Pins this week']]
    ];
  }
  function renderBonus() {
    var grid = $('bonusGrid');
    if (!grid) return;
    grid.innerHTML = '';
    packs().forEach(function (pack) {
      var card = document.createElement('div');
      card.style.cssText = 'background:#fff;border:1px solid #eee;border-radius:14px;padding:16px';
      var h = document.createElement('h3');
      h.textContent = pack[0];
      h.style.margin = '0 0 10px';
      card.appendChild(h);
      pack[1].forEach(function (line) {
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:8px;align-items:flex-start;margin:8px 0';
        var span = document.createElement('span');
        span.textContent = line;
        span.style.flex = '1';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Copy';
        btn.onclick = function () {
          if (navigator.clipboard) navigator.clipboard.writeText(line);
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = 'Copy'; }, 1200);
        };
        row.appendChild(span);
        row.appendChild(btn);
        card.appendChild(row);
      });
      grid.appendChild(card);
    });
    var sub = $('bonusSub');
    if (sub) sub.textContent = 'Copy-ready packs for ' + catLabel() + ' - ' + product() + '. They refresh instantly when the category or product changes.';
  }
  function guideExample() {
    var heads = document.querySelectorAll('h3');
    var target = null;
    heads.forEach(function (h) { if (!target && h.textContent.indexOf('Day 1') >= 0) target = h; });
    if (!target) return;
    var box = $('catExample');
    if (!box) {
      box = document.createElement('div');
      box.id = 'catExample';
      box.style.cssText = 'background:#fff5f6;border:1px solid #ffd7de;border-radius:12px;padding:14px;margin:12px 0';
      target.parentNode.insertBefore(box, target.nextSibling);
    }
    var e = EX[catKey()];
    box.innerHTML = '<b>Example for your selected category (' + e[0] + '):</b><br>Board: <b>' + e[0] + '</b><br>Pin title: <b>' + e[2] + '</b><br>Product idea: <b>' + e[1] + '</b>';
  }
  function build() {
    if (!$('bonusPack')) {
      var hero = document.querySelector('.hero');
      if (hero) {
        var sec = document.createElement('section');
        sec.id = 'bonusPack';
        sec.style.cssText = 'max-width:1100px;margin:24px auto;padding:0 20px';
        sec.innerHTML = '<h2>Bonus Packs</h2><p id="bonusSub"></p><p><button type="button" id="bonusRefresh">Refresh bonus packs</button></p><div id="bonusGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px"></div>';
        hero.parentNode.insertBefore(sec, hero.nextSibling);
        $('bonusRefresh').onclick = renderBonus;
      }
    }
    if (!$('photoGalleryWrap')) {
      var canvas = $('tsCanvas');
      if (canvas) {
        var wrap = document.createElement('div');
        wrap.id = 'photoGalleryWrap';
        wrap.style.cssText = 'margin-top:18px;text-align:left';
        wrap.innerHTML = '<h3>Choose a category photo</h3><div id="photoGallery" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px"></div><p id="photoGalleryNote" style="color:#555"></p>';
        canvas.parentNode.appendChild(wrap);
      }
    }
    renderBonus();
    guideExample();
    loadGallery();
  }
  function onCategory() {
    var p = $('tsProduct');
    if (p) { p.value = EX[catKey()][1]; p.dispatchEvent(new Event('input', {bubbles:true})); }
    renderBonus();
    guideExample();
    loadGallery();
    renderBonus();
    var s=document.getElementById('tsSuggest');if(s)s.click();var first=null;document.querySelectorAll('button').forEach(function(b){if(!first&&b.textContent.toUpperCase().indexOf('LISTICLE')>=0)first=b});var t=document.getElementById('tsTitle');if(first&&t){t.value=first.textContent.replace(/^Listicle\s*/i,'').trim();t.dispatchEvent(new Event('input',{bubbles:true}));t.dispatchEvent(new Event('change',{bubbles:true}))}var g=document.getElementById('tsGen');if(g)g.click();
  }
  function init() { var pp = $('tsProduct'); if (pp) { var known = Object.keys(EX).map(function (k) { return EX[k][1]; }).concat(['wedding planner']); if (known.indexOf(pp.value.trim()) >= 0 && pp.value.trim() !== EX[catKey()][1]) pp.value = EX[catKey()][1]; }
    build(); if (!document.body.dataset.galleryInit) { document.body.dataset.galleryInit = '1'; setTimeout(function () { var s = $('tsSuggest'); if (s) s.click(); }, 600); setTimeout(function () { var first = null; document.querySelectorAll('button').forEach(function (b) { if (!first && b.textContent.toUpperCase().indexOf('LISTICLE') >= 0) first = b; }); if (first) { var t = $('tsTitle'); if (t) { t.value = first.textContent.replace(/^Listicle\s*/i, '').trim(); t.dispatchEvent(new Event('input', { bubbles: true })); t.dispatchEvent(new Event('change', { bubbles: true })); } document.querySelectorAll('button').forEach(function (b) { if (b.textContent.indexOf('Generate full post') >= 0) b.click(); }); } }, 1600); }
    var c = $('cat');
    if (c && !c.dataset.galleryBound) { c.dataset.galleryBound = '1'; c.addEventListener('change', onCategory); }
    var p = $('tsProduct');
    if (p && !p.dataset.galleryBound) {
      p.dataset.galleryBound = '1';
      var timer = null;
      p.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(renderBonus, 700); });
    }
    document.querySelectorAll('button').forEach(function (btn) {
      if (btn.textContent.trim() === 'New image (gallery cycle disabled; studio no-repeat handles it)' && !btn.dataset.galleryBound) {
        btn.dataset.galleryBound = '1';
        btn.addEventListener('click', function (ev) {
          if (!galleryItems.length) return;
          ev.preventDefault();
          ev.stopImmediatePropagation();
          chosenIndex = (chosenIndex + 1) % galleryItems.length;
          renderGallery(galleryItems);
          drawChosen(galleryItems[chosenIndex]);
        }, true);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 800);
  setTimeout(init, 2000);
})();
