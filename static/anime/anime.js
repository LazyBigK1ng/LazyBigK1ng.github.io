/* ============================================================================
 *  ✿  二次元主题 · 交互脚本
 *  ---------------------------------------------------------------------------
 *  所有可调参数都在 config.js 里，这里只负责「把它变活」。
 *  不依赖任何第三方库，不发起外部请求。
 * ========================================================================== */
(function () {
  'use strict';

  var CFG = window.ANIME_CONFIG || {};
  var doc = document;
  var html = doc.documentElement;
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  html.classList.add('anime');

  /* ------------------------------------------------------------------ 工具 */
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function siteRoot() {
    var p = location.pathname || '/';
    if (/\/post\/[^/]*$/.test(p)) p = p.replace(/post\/[^/]*$/, '');
    else p = p.replace(/[^/]*$/, '');
    return p || '/';
  }

  var ROOT = siteRoot();

  function asset(p) {
    return ROOT + String(p || '').replace(/^\.?\//, '');
  }

  function resolveHref(h) {
    if (!h) return ROOT;
    if (/^(https?:)?\/\//i.test(h) || /^(mailto:|tel:|#)/i.test(h)) return h;
    return ROOT + h.replace(/^\.?\//, '');
  }

  function hash(str) {
    var h = 0, i;
    for (i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }

  var ICONS = {
    home: '<path d="M4 11.2 12 4l8 7.2V19a1 1 0 0 1-1 1h-4.6v-5.4H9.6V20H5a1 1 0 0 1-1-1z"/>',
    tag: '<path d="M4 4h6.8L20 13.2 13.2 20 4 10.8z"/><circle cx="8.4" cy="8.4" r="1.4"/>',
    random: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="8.6" cy="8.6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.3" fill="currentColor" stroke="none"/>',
    quote: '<path d="M9.4 7H6.9A2.9 2.9 0 0 0 4 9.9v2.2A2.9 2.9 0 0 0 6.9 15H8v2"/><path d="M19 7h-2.5A2.9 2.9 0 0 0 13.6 9.9v2.2A2.9 2.9 0 0 0 16.5 15H17v2"/>',
    palette: '<path d="M12 20.5a8.5 8.5 0 1 1 8.5-8.5c0 2.2-1.6 3.3-3.3 3.3h-1.4c-1.2 0-2.2 1-2.2 2.2 0 .6.2 1.1.5 1.5.3.4.4.9.4 1.5z"/><circle cx="8.6" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="13" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="16.4" cy="11" r="1.2" fill="currentColor" stroke="none"/>',
    top: '<path d="M12 19.5V5.5"/><path d="m6.5 11 5.5-5.5L17.5 11"/>',
    moon: '<path d="M20.4 14.7A8.6 8.6 0 0 1 9.3 3.6 8.6 8.6 0 1 0 20.4 14.7z"/>',
    github: '<path d="M9 19.5c-4.8 1.4-4.8-2.4-6.7-2.9M16.3 22v-3.8a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.3-1.5 6.3-6.8a5.3 5.3 0 0 0-1.5-3.7 5 5 0 0 0-.1-3.7s-1.2-.3-3.8 1.4a13.1 13.1 0 0 0-7 0C6.7.9 5.5 1.2 5.5 1.2a5 5 0 0 0-.1 3.7A5.3 5.3 0 0 0 3.9 8.6c0 5.3 3.2 6.5 6.3 6.8a3.4 3.4 0 0 0-.9 2.6V22"/>',
    rss: '<circle cx="5" cy="19" r="1"/><path d="M5 12a7 7 0 0 1 7 7"/><path d="M5 5a14 14 0 0 1 14 14"/>',
    link: '<path d="M10.5 13.5a4 4 0 0 0 5.7 0l2.3-2.3a4 4 0 0 0-5.7-5.7L11.5 6.8"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-2.3 2.3a4 4 0 0 0 5.7 5.7l1.3-1.3"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.1A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 7 3.7C19 15.6 12 20 12 20z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10.2h17"/>',
    star: '<path d="m12 3 2.8 5.9 6.2.8-4.6 4.3 1.2 6.3L12 17.4 6.4 20.3l1.2-6.3L3 9.7l6.2-.8z"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'
  };

  function icon(name) {
    var p = ICONS[name] || ICONS.star;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  /* ------------------------------------------------------------- 提示 / 引用 */
  var toastEl = null, toastTimer = null;

  function showToast(content, ms) {
    if (!toastEl) {
      toastEl = el('div', 'anime-toast');
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      doc.body.appendChild(toastEl);
    }
    toastEl.innerHTML = '';
    if (typeof content === 'string') {
      toastEl.appendChild(el('b', null, content));
    } else if (content) {
      toastEl.appendChild(content);
    }
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, ms || 3400);
  }

  function showQuote() {
    var list = (CFG.quotes || []).filter(function (q) { return q && q.text; });
    if (!list.length) return;
    var q = list[Math.floor(Math.random() * list.length)];
    var box = doc.createDocumentFragment();
    box.appendChild(el('b', null, '\u300c' + q.text + '\u300d'));
    if (q.from) box.appendChild(el('small', null, '\u2014 ' + q.from));
    showToast(box, 5600);
  }

  /* ------------------------------------------------------------ 主题 / 背景 */
  var BG_KEY = 'anime_bg';

  function bgList() {
    return (CFG.backgrounds && CFG.backgrounds.length) ? CFG.backgrounds : [
      { id: 'sakura', label: '樱花', url: 'anime/bg-sakura.svg', theme: 'light' },
      { id: 'night', label: '星夜', url: 'anime/bg-night.svg', theme: 'dark' }
    ];
  }

  function themeMode() {
    return html.getAttribute('data-color-mode') || 'light';
  }

  function isDark() {
    var m = themeMode();
    if (m === 'dark') return true;
    if (m === 'auto') return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    return false;
  }

  function findBg(id) {
    var list = bgList();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function autoBg() {
    var list = bgList(), want = isDark() ? 'dark' : 'light', i;
    for (i = 0; i < list.length; i++) if ((list[i].theme || 'any') === want) return list[i];
    return list[0];
  }

  function paintBg(bg) {
    if (!bg) return;
    html.style.setProperty('--anime-bg-image', 'url("' + asset(bg.url) + '")');
    html.setAttribute('data-anime-bg', bg.id || '');
  }

  function applyBg(id) {
    var bg = (id && id !== 'auto') ? (findBg(id) || autoBg()) : autoBg();
    paintBg(bg);
    return bg;
  }

  function initBg() {
    var saved = null;
    try { saved = localStorage.getItem(BG_KEY); } catch (e) {}
    applyBg(saved || CFG.defaultBackground || 'auto');
  }

  function cycleBg() {
    var list = bgList(), cur = html.getAttribute('data-anime-bg'), idx = 0, i;
    for (i = 0; i < list.length; i++) if (list[i].id === cur) idx = i;
    var next = list[(idx + 1) % list.length];
    paintBg(next);
    try { localStorage.setItem(BG_KEY, next.id); } catch (e) {}
    showToast('\u5df2\u5207\u6362\u80cc\u666f\uff1a' + (next.label || next.id));
  }

  function updateThemeMeta() {
    var m = $('meta[name="theme-color"]');
    if (!m) {
      m = doc.createElement('meta');
      m.setAttribute('name', 'theme-color');
      doc.head.appendChild(m);
    }
    m.setAttribute('content', isDark() ? '#0b0a16' : '#fff6fb');
  }

  function watchTheme() {
    if (!window.MutationObserver) return;
    new MutationObserver(function () {
      updateThemeMeta();
      var saved = null;
      try { saved = localStorage.getItem(BG_KEY); } catch (e) {}
      if (!saved || saved === 'auto') applyBg('auto');
    }).observe(html, { attributes: true, attributeFilter: ['data-color-mode'] });

    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () {
        var saved = null;
        try { saved = localStorage.getItem(BG_KEY); } catch (e) {}
        if ((!saved || saved === 'auto') && themeMode() === 'auto') applyBg('auto');
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ---------------------------------------------------------------- 页头装饰 */
  function enhanceHeader() {
    var title = $('.blogTitle');
    if (title) {
      title.setAttribute('href', ROOT);
      title.setAttribute('title', '\u56de\u5230\u9996\u9875');
    }

    var img = doc.getElementById('avatarImg');
    if (img) {
      var fallback = img.getAttribute('src');
      var avatarSrc = (CFG.site && CFG.site.avatar) || 'anime/avatar-kurisu.png';
      img.setAttribute('src', asset(avatarSrc));
      img.setAttribute('alt', (CFG.site && CFG.site.name) || 'avatar');
      var onErr = function () {
        img.removeEventListener('error', onErr);
        img.setAttribute('src', asset('anime/avatar.png'));
      };
      img.addEventListener('error', onErr);
      if ((!CFG.effects || CFG.effects.avatarRing !== false) && !img.parentNode.classList.contains('anime-avatar')) {
        var wrap = el('span', 'anime-avatar');
        img.parentNode.insertBefore(wrap, img);
        wrap.appendChild(img);
      }
    }

    // 樱花 favicon（局部换页时会重复调用，避免重复插入）
    if (!doc.querySelector('link[data-anime-favicon]')) {
      var fav = doc.createElement('link');
      fav.setAttribute('rel', 'icon');
      fav.setAttribute('type', 'image/svg+xml');
      fav.setAttribute('href', asset('anime/favicon.svg'));
      fav.setAttribute('data-anime-favicon', '1');
      doc.head.appendChild(fav);
    }
    if (!doc.querySelector('link[data-anime-apple]')) {
      var apple = doc.createElement('link');
      apple.setAttribute('rel', 'apple-touch-icon');
      apple.setAttribute('href', asset(((CFG.site && CFG.site.avatar) || 'anime/avatar-kurisu.png')));
      apple.setAttribute('data-anime-apple', '1');
      doc.head.appendChild(apple);
    }

    // 给纯图标按钮补上无障碍标签（Gmeek 已带 title）
    [].forEach.call(doc.querySelectorAll('.title-right .btn[title]'), function (b) {
      b.setAttribute('aria-label', b.getAttribute('title'));
    });
  }

  /* ------------------------------------------------------------------ 首页 */
  function buildHero(content) {
    if (!CFG.hero || CFG.hero.enabled === false) return;
    var site = CFG.site || {};
    var hero = el('section', 'anime-hero');

    var body = el('div', 'anime-hero-body');
    body.appendChild(el('p', 'anime-hero-eyebrow', site.eyebrow || '\u2726 WELCOME \u2726'));

    var title = el('h2', 'anime-hero-title', site.name || (doc.title || ''));
    body.appendChild(title);

    var desc = el('p', 'anime-hero-desc');
    var typed = el('span', 'anime-typed');
    var caret = el('span', 'anime-caret');
    desc.appendChild(typed);
    desc.appendChild(caret);
    body.appendChild(desc);

    if (CFG.hero.chips !== false) {
      var chips = el('div', 'anime-chips');
      var items = content.querySelectorAll('.SideNav-item');
      var labelNames = content.querySelectorAll('.LabelName');
      var tags = {};
      [].forEach.call(labelNames, function (n) { tags[(n.textContent || '').trim()] = 1; });
      var days = 0;
      if (site.startDate) {
        var start = new Date(site.startDate.replace(/-/g, '/'));
        if (!isNaN(start.getTime())) days = Math.max(1, Math.floor((Date.now() - start.getTime()) / 86400000) + 1);
      }
      addChip(chips, '\uD83C\uDF38', '\u6587\u7ae0', items.length);
      addChip(chips, '\uD83C\uDFF7\uFE0F', '\u6807\u7B7E', Object.keys(tags).length);
      if (days) addChip(chips, '\u23F3', '\u5DF2\u8FD0\u884C', days + ' \u5929');
      body.appendChild(chips);
    }

    var actions = (CFG.hero.actions || []).slice(0, 4);
    if (actions.length) {
      var box = el('div', 'anime-hero-actions');
      actions.forEach(function (a) {
        var node;
        if (a.href !== undefined) {
          node = doc.createElement('a');
          node.href = resolveHref(a.href);
          if (a.blank) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
        } else {
          node = doc.createElement('button');
          node.type = 'button';
        }
        node.className = 'anime-btn' + (a.primary ? ' anime-btn-primary' : '');
        if (a.icon) node.innerHTML = icon(a.icon);
        node.appendChild(el('span', null, a.label || ''));
        if (a.action) {
          node.addEventListener('click', function (ev) {
            ev.preventDefault();
            doAction(a.action);
          });
        }
        box.appendChild(node);
      });
      body.appendChild(box);
    }

    hero.appendChild(body);

    if (CFG.hero.showMascot !== false) {
      var art = el('div', 'anime-hero-art');
      var mascotImg = doc.createElement('img');
      var heroFallback = false;
      mascotImg.src = asset((CFG.mascot && CFG.mascot.image) || 'anime/mascot.png');
      mascotImg.addEventListener('error', function () {
        if (heroFallback) return;
        heroFallback = true;
        mascotImg.src = asset('anime/mascot.svg');
      });
      mascotImg.alt = (CFG.mascot && CFG.mascot.name) || '\u770B\u677F\u5A18';
      mascotImg.loading = 'lazy';
      art.appendChild(mascotImg);
      hero.appendChild(art);
    }

    content.insertBefore(hero, content.firstElementChild);

    var lines = (site.typed || []).filter(Boolean);
    if (lines.length) typewriter(typed, lines);
  }

  function addChip(parent, emoji, label, value) {
    var chip = el('span', 'anime-chip');
    chip.appendChild(el('i', null, emoji + ' ' + label + ' '));
    chip.appendChild(el('b', null, String(value)));
    parent.appendChild(chip);
  }

  function typewriter(node, lines) {
    if (REDUCED) { node.textContent = lines[0]; return; }
    var li = 0, ci = 0, deleting = false;
    node.textContent = '';
    function step() {
      var line = lines[li % lines.length];
      if (!deleting) {
        ci++;
        node.textContent = line.slice(0, ci);
        if (ci >= line.length) { deleting = true; return setTimeout(step, 2200); }
      } else {
        ci--;
        node.textContent = line.slice(0, Math.max(0, ci));
        if (ci <= 0) { deleting = false; li++; return setTimeout(step, 400); }
      }
      setTimeout(step, deleting ? 28 : 68);
    }
    setTimeout(step, 350);
  }

  function enhanceIndex() {
    var content = doc.getElementById('content');
    if (!content) return;
    if (doc.getElementById('postBody') || doc.getElementById('taglabel')) return;
    var nav = content.querySelector('.SideNav');
    if (!nav) return;

    var sub = content.firstElementChild;
    if (sub && sub !== nav && sub.tagName === 'DIV') sub.classList.add('anime-subtitle');

    buildHero(content);

    var items = nav.querySelectorAll('.SideNav-item');
    var head = el('div', 'anime-list-head');
    head.appendChild(el('span', 'anime-list-title', '\u6700\u65B0\u6587\u7AE0'));
    head.appendChild(el('span', 'anime-list-sub', '\u5171 ' + items.length + ' \u7BC7 \u00B7 \u6162\u6162\u770B'));
    nav.parentNode.insertBefore(head, nav);

    decorateDescriptions(items);

    var emojis = (CFG.thumbEmojis && CFG.thumbEmojis.length) ? CFG.thumbEmojis :
      ['\uD83C\uDF38', '\u2B50', '\uD83C\uDF19', '\uD83C\uDF80'];
    [].forEach.call(items, function (item) {
      if (item.querySelector('.anime-thumb')) return;
      var t = item.querySelector('.listTitle');
      var text = t ? t.textContent : '';
      var emoji = emojis[hash(text) % emojis.length];
      var thumb = el('span', 'anime-thumb', emoji);
      thumb.setAttribute('aria-hidden', 'true');
      item.insertBefore(thumb, item.firstChild);
    });
  }

  function decorateDescriptions(items) {
    if (!window.fetch) return;
    var rss = fetch(asset('rss.xml'), { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .catch(function () { return ''; });
    Promise.all([loadPosts().catch(function () { return []; }), rss]).then(function (res) {
      var posts = res[0] || [], xml = res[1], descByPath = {}, byPath = {};
      if (xml && window.DOMParser) {
        var feed = new DOMParser().parseFromString(xml, 'text/xml');
        [].forEach.call(feed.querySelectorAll('item'), function (it) {
          var linkEl = it.querySelector('link'), descEl = it.querySelector('description');
          if (!linkEl || !descEl) return;
          var path;
          try { path = new URL(linkEl.textContent, location.href).pathname; }
          catch (e) { path = linkEl.textContent; }
          descByPath[path] = descEl.textContent;
        });
      }
      posts.forEach(function (p) {
        try { byPath[new URL(p.postUrl, location.href).pathname] = p; } catch (e) {}
      });
      [].forEach.call(items, function (item) {
        var href = item.getAttribute('href') || '', path;
        try { path = new URL(href, location.href).pathname; }
        catch (e) { path = href; }
        var info = byPath[path];
        var text = descByPath[path];
        var title = item.querySelector('.listTitle');
        if (!title || title.closest('.anime-title-wrap')) return;
        if (!text && !(info && info.wordCount)) return;

        var wrap = el('div', 'anime-title-wrap');
        title.parentNode.insertBefore(wrap, title);
        wrap.appendChild(title);

        var desc = el('span', 'anime-item-desc');
        desc.appendChild(doc.createTextNode(text || ''));
        if (info && info.wordCount) desc.appendChild(el('b', null, (text ? ' · ' : '') + info.wordCount + ' 字'));
        wrap.appendChild(desc);
      });
    }).catch(function () {});
  }

  /* ------------------------------------------------------------ 文章页增强 */
  function postKey() {
    var p = location.pathname || '';
    if (ROOT !== '/' && p.indexOf(ROOT) === 0) p = p.slice(ROOT.length);
    else p = p.replace(/^\//, '');
    return p;
  }

  function enhancePost() {
    var body = doc.getElementById('postBody');
    if (!body) return;
    var conf = CFG.post || {};

    var pageTitle = doc.querySelector('#header .postTitle');
    if (pageTitle && !doc.querySelector('.anime-post-mark')) {
      var mark = el('span', 'anime-post-mark', '✿');
      mark.setAttribute('aria-hidden', 'true');
      pageTitle.parentNode.insertBefore(mark, pageTitle);
    }

    if (conf.progress !== false) initProgress();

    if (conf.meta !== false) {
      var meta = buildPostMeta(body, conf);
      loadPostInfo(function (info) { fillPostInfo(meta, info); });
    }

    if (conf.toc !== false) buildToc(body, conf);
    if (conf.lightbox !== false) initLightbox(body);
  }

  var animeProgress = null;

  function initProgress() {
    if (!animeProgress) {
      var bar = el('div', 'anime-progress');
      var fill = el('i');
      bar.appendChild(fill);
      doc.body.appendChild(bar);

      var ticking = false;
      var update = function () {
        ticking = false;
        var st = window.pageYOffset || doc.documentElement.scrollTop || 0;
        var max = (doc.documentElement.scrollHeight - window.innerHeight) || 1;
        var pct = Math.min(100, Math.max(0, (st / max) * 100));
        fill.style.width = pct + '%';
      };
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame ? window.requestAnimationFrame(update) : setTimeout(update, 60);
      }, { passive: true });
      window.addEventListener('resize', update);
      animeProgress = { bar: bar, fill: fill, update: update };
    }
    animeProgress.bar.style.display = '';
    animeProgress.update();
  }

  function hideProgress() {
    if (animeProgress) {
      animeProgress.bar.style.display = 'none';
      animeProgress.fill.style.width = '0%';
    }
  }

  function buildPostMeta(body, conf) {
    var text = body.textContent || '';
    var cjk = (text.match(/[\u3400-\u9fff]/g) || []).length;
    var latin = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length;
    var words = cjk + latin;
    var minutes = Math.max(1, Math.round(words / (conf.wordsPerMinute || 380)));

    var meta = el('div', 'anime-meta');
    meta.appendChild(el('span', 'anime-chip', '\uD83D\uDCD6 \u7EA6 ' + words + ' \u5B57'));
    meta.appendChild(el('span', 'anime-chip', '\u23F1 \u9605\u8BFB\u7EA6 ' + minutes + ' \u5206\u949F'));

    if (conf.copyLink !== false) {
      var copy = doc.createElement('button');
      copy.type = 'button';
      copy.className = 'anime-chip';
      copy.appendChild(el('span', null, '\uD83D\uDD17 \u590D\u5236\u94FE\u63A5'));
      copy.addEventListener('click', copyCurrentLink);
      meta.appendChild(copy);
    }

    body.parentNode.insertBefore(meta, body);
    return meta;
  }

  function metaChip(iconName, text) {
    var chip = el('span', 'anime-chip');
    chip.innerHTML = icon(iconName);
    chip.appendChild(el('span', null, text));
    return chip;
  }

  function loadPostInfo(cb) {
    if (!window.fetch) return;
    fetch(asset('postList.json'), { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        var key = postKey(), info = null, k;
        for (k in data) {
          if (!Object.prototype.hasOwnProperty.call(data, k)) continue;
          var p = data[k];
          if (p && typeof p === 'object' && p.postUrl === key) { info = p; break; }
        }
        if (info) cb(info);
      })
      .catch(function () {});
  }

  function fillPostInfo(meta, info) {
    if (!meta || !info) return;
    var copyBtn = meta.querySelector('button.anime-chip');
    if (info.createdDate) {
      var date = el('span', 'anime-chip', '\uD83D\uDD4A ' + info.createdDate);
      meta.insertBefore(date, copyBtn || null);
    }
    (info.labels || []).forEach(function (label) {
      var tag = el('a', 'anime-chip');
      tag.href = ROOT + 'tag.html#' + encodeURIComponent(label);
      tag.textContent = '\uD83C\uDFF7\uFE0F ' + label;
      meta.insertBefore(tag, copyBtn || null);
    });
  }

  function buildToc(body, conf) {
    var heads = [].slice.call(body.querySelectorAll('h2, h3'));
    if (heads.length < (conf.tocMinHeadings || 2)) return;

    var toc = el('nav', 'anime-toc');
    toc.setAttribute('aria-label', '\u76EE\u5F55');
    var head = el('div', 'anime-toc-head');
    head.appendChild(el('span', null, '\u672C\u6587\u76EE\u5F55'));
    var toggle = doc.createElement('button');
    toggle.type = 'button';
    toggle.className = 'anime-toc-toggle';
    toggle.textContent = '\u6536\u8D77';
    head.appendChild(toggle);
    toc.appendChild(head);

    var ol = doc.createElement('ol');
    var links = [];
    heads.forEach(function (h, i) {
      if (!h.id) h.id = 'anime-sec-' + (i + 1);
      var li = el('li', h.tagName === 'H3' ? 'lv3' : 'lv2');
      var a = doc.createElement('a');
      a.href = '#' + h.id;
      a.textContent = (h.textContent || '').trim();
      li.appendChild(a);
      ol.appendChild(li);
      links.push({ id: h.id, a: a });
    });
    toc.appendChild(ol);
    body.parentNode.insertBefore(toc, body);

    toggle.addEventListener('click', function () {
      var collapsed = toc.classList.toggle('collapsed');
      toggle.textContent = collapsed ? '\u5C55\u5F00' : '\u6536\u8D77';
    });

    if (!('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (l) { map[l.id] = l.a; });
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          if (current) current.classList.remove('active');
          current = map[en.target.id];
          current.classList.add('active');
        }
      });
    }, { rootMargin: '-10% 0px -75% 0px', threshold: 0 });
    heads.forEach(function (h) { io.observe(h); });
  }

  function initLightbox(body) {
    body.addEventListener('click', function (ev) {
      var img = ev.target;
      if (!img || img.tagName !== 'IMG') return;
      if (img.closest('a')) return;
      if (img.classList.contains('g-emoji') || (img.getAttribute('src') || '').indexOf('emoji') > -1) return;
      ev.preventDefault();
      openLightbox(img.getAttribute('src'), img.getAttribute('alt') || '');
    });
  }

  function openLightbox(src, alt) {
    if (!src) return;
    var box = el('div', 'anime-lightbox');
    var img = doc.createElement('img');
    img.src = src;
    img.alt = alt;
    box.appendChild(img);
    doc.body.appendChild(box);
    doc.body.style.overflow = 'hidden';
    function close() {
      box.remove();
      doc.body.style.overflow = '';
      doc.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    box.addEventListener('click', close);
    doc.addEventListener('keydown', onKey);
  }

  function copyCurrentLink() {
    var url = location.href;
    function done() { showToast('\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53BB\u5206\u4EAB\u7ED9\u670B\u53CB\u5427\uFF5E'); }
    function fallback() {
      var ta = doc.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
      doc.body.appendChild(ta);
      ta.select();
      try { doc.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, fallback);
    } else {
      fallback();
    }
  }

  /* ------------------------------------------------------------------ 标签页 */
  function enhanceTag() {
    var taglabel = doc.getElementById('taglabel');
    if (!taglabel) return;

    var input = doc.querySelector('.subnav-search-input');
    if (input) {
      input.setAttribute('placeholder', '搜索文章标题…');
      input.setAttribute('aria-label', '搜索文章标题');
    }

    // Gmeek 会把标题写成 "Tag #xxx" / "Search #xxx"，这里换成中文
    var title = doc.querySelector('.tagTitle');
    if (title) {
      var applyTitle = function () {
        var raw = (title.textContent || '').replace(/\s+/g, ' ').trim();
        var m = /^(Tag|Search)\s*#\s*(.*)$/.exec(raw);
        if (!m) return;
        var label = m[2];
        var text = m[1] === 'Tag'
          ? (label === 'All' ? '标签云 · 全部' : '标签 · ' + label)
          : (label ? '搜索 · ' + label : '搜索');
        title.textContent = text;
      };
      applyTitle();
      if (window.MutationObserver) {
        new MutationObserver(applyTitle).observe(title, { childList: true, subtree: true, characterData: true });
      }
    }
    var nav = doc.querySelector('#content .SideNav');
    if (nav && !$('.anime-list-head')) {
      var head = el('div', 'anime-list-head');
      head.appendChild(el('span', 'anime-list-title', '\u6587\u7AE0\u5217\u8868'));
      head.appendChild(el('span', 'anime-list-sub', '\u70B9\u51FB\u4E0A\u65B9\u6807\u7B7E\u7B5B\u9009'));
      nav.parentNode.insertBefore(head, nav);
    }
  }

  /* ------------------------------------------------------------------ 按钮坞 */
  function buildDock() {
    var btns = (CFG.buttons || []).slice();
    if (!btns.length) return;
    var dock = el('div', 'anime-dock');
    dock.setAttribute('role', 'toolbar');
    dock.setAttribute('aria-label', '\u5FEB\u6377\u6309\u94AE');

    btns.forEach(function (b, i) {
      var node;
      if (b.href !== undefined) {
        node = doc.createElement('a');
        node.href = resolveHref(b.href);
        if (b.blank) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
      } else {
        node = doc.createElement('button');
        node.type = 'button';
      }
      node.className = 'anime-dock-btn';
      node.setAttribute('aria-label', b.label || '\u6309\u94AE');
      node.innerHTML = icon(b.icon || 'star');
      node.appendChild(el('span', 'anime-dock-tip', b.label || ''));
      node.style.animationDelay = (i * 40) + 'ms';
      if (b.action) {
        node.addEventListener('click', function (ev) {
          ev.preventDefault();
          doAction(b.action);
        });
      }
      dock.appendChild(node);
    });

    doc.body.appendChild(dock);
  }

  function doAction(action) {
    switch (action) {
      case 'random': randomPost(); break;
      case 'quote': showQuote(); break;
      case 'background': cycleBg(); break;
      case 'top':
        window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
        break;
      case 'theme':
        if (typeof window.modeSwitch === 'function') window.modeSwitch();
        else {
          var next = themeMode() === 'dark' ? 'light' : 'dark';
          html.setAttribute('data-color-mode', next);
          try { localStorage.setItem('meek_theme', next); } catch (e) {}
        }
        break;
      case 'mascot': mascotSay(); break;
      case 'music': if (musicApi) musicApi.toggle(); break;
      case 'share': copyCurrentLink(); break;
    }
  }

  /* ---------------------------------------------------------------- 音乐盒 */
  var musicApi = null;

  function initMusic() {
    var conf = CFG.music || {};
    if (conf.enabled === false || doc.querySelector('.anime-music')) return;

    var VOL_KEY = 'anime_music_volume';
    var CUSTOM_KEY = 'anime_music_custom_v1';
    var LAST_KEY = 'anime_music_last_v2';
    var POS_KEY = 'anime_music_pos_v2';

    function sGet(k, fb) {
      try { var v = localStorage.getItem(k); return v == null ? fb : v; } catch (e) { return fb; }
    }
    function sSet(k, v) {
      try { localStorage.setItem(k, v); } catch (e) {}
    }

    var MUSIC_ICONS = {
      music: ICONS.music,
      play: '<path d="M8 5.2v13.6L19.5 12z" fill="currentColor" stroke="none"/>',
      pause: '<rect x="6.8" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
      prev: '<path d="M19.2 5.2v13.6L8.4 12z" fill="currentColor" stroke="none"/><rect x="4" y="5" width="2.6" height="14" rx="1.1" fill="currentColor" stroke="none"/>',
      next: '<path d="M4.8 5.2v13.6L15.6 12z" fill="currentColor" stroke="none"/><rect x="17.4" y="5" width="2.6" height="14" rx="1.1" fill="currentColor" stroke="none"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      minus: '<path d="M5 12h14"/>',
      expand: '<path d="M6 14.5l6-6 6 6"/>',
      list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.1" fill="currentColor" stroke="none"/>',
      volume: '<path d="M4 9.3h3.2L11.5 6v12l-4.3-3.3H4z"/><path d="M14.6 9.2a4 4 0 0 1 0 5.6"/><path d="M17.2 6.6a7.6 7.6 0 0 1 0 10.8"/>',
      mute: '<path d="M4 9.3h3.2L11.5 6v12l-4.3-3.3H4z"/><path d="M15 9.5l4.5 5M19.5 9.5l-4.5 5"/>',
      bili: '<rect x="3.5" y="7" width="17" height="13" rx="4"/><path d="M8 3l3 4M16 3l-3 4"/><path d="M9.4 12.2v3.2M14.6 12.2v3.2"/>'
    };

    function musicSvg(name) {
      var p = MUSIC_ICONS[name] || ICONS.music;
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
    }

    function fmtTime(s) {
      if (!isFinite(s) || s < 0) return '0:00';
      s = Math.floor(s);
      var m = Math.floor(s / 60), ss = s % 60;
      return m + ':' + (ss < 10 ? '0' : '') + ss;
    }

    function isBiliLike(s) {
      if (!s) return false;
      return /bilibili\.com/i.test(s) || /b23\.tv/i.test(s) || /BV[0-9A-Za-z]{10}/.test(s) ||
        /(^|[^0-9a-z])av\d+/i.test(s) || /[?&](?:bvid|aid)=/i.test(s);
    }

    function parseBili(input) {
      var s = String(input || '').trim();
      var page = 1;
      var pm = s.match(/[?&]p=(\d+)/i);
      if (pm) page = Math.max(1, parseInt(pm[1], 10));
      if (/b23\.tv/i.test(s)) return { error: 'b23.tv 短链请先展开为完整视频链接' };
      var bv = s.match(/BV[0-9A-Za-z]{10}/);
      if (bv) return { bvid: bv[0], page: page };
      var av = s.match(/(?:^|[^0-9a-z])av(\d+)/i) || s.match(/[?&]aid=(\d+)/i);
      if (av) return { aid: av[1], page: page };
      return { error: '未识别到 B 站视频编号' };
    }

    function normalizeTrack(t, key, customIndex) {
      if (!t || typeof t !== 'object') return null;
      var title = String(t.title || t.name || '未命名音乐');
      var artist = String(t.artist || t.from || '');
      var src = String(t.src || '');
      var url = String(t.url || '');
      var biliRaw = String(t.bilibili || t.bvid || t.bv || '');
      if (!biliRaw) {
        if (src && isBiliLike(src)) { biliRaw = src; src = ''; }
        if (url && isBiliLike(url)) { biliRaw = url; url = ''; }
      }
      var audioSrc = src || url;
      var track = { key: key, title: title, artist: artist, type: 'audio', customIndex: customIndex };
      if (biliRaw) {
        track.type = 'bili';
        var b = parseBili(biliRaw);
        if (b.error) { track.error = b.error; }
        else { track.bvid = b.bvid; track.aid = b.aid; track.page = b.page; }
      } else if (audioSrc) {
        track.src = /^(https?:)?\/\//i.test(audioSrc) || /^(blob:|data:)/i.test(audioSrc)
          ? audioSrc
          : asset(audioSrc.replace(/^\.?\//, ''));
      } else {
        track.error = '缺少播放地址';
      }
      return track;
    }

    function guessAudioTitle(u) {
      try {
        var x = new URL(u, location.href);
        var n = decodeURIComponent(x.pathname.split('/').pop() || '');
        n = n.replace(/\.[a-z0-9]+$/i, '');
        return n || '网络音乐';
      } catch (e) { return '网络音乐'; }
    }

    function buildEmbedUrl(t) {
      var s = '?page=' + (t.page || 1) + '&high_quality=1&danmaku=0&autoplay=1&as_wide=1';
      if (t.bvid) s += '&bvid=' + encodeURIComponent(t.bvid);
      else if (t.aid) s += '&aid=' + encodeURIComponent(t.aid);
      return 'https://player.bilibili.com/player.html' + s;
    }

    var confTracks = Array.isArray(conf.tracks) ? conf.tracks.slice() : [];
    var customRaw = [];
    try {
      var customSaved = JSON.parse(sGet(CUSTOM_KEY, '[]'));
      if (Array.isArray(customSaved)) {
        customRaw = customSaved.filter(function (x) {
          return x && (x.src || x.url || x.bilibili || x.bvid);
        }).slice(0, 50);
      }
    } catch (e) { customRaw = []; }

    var positions = {};
    try {
      var posSaved = JSON.parse(sGet(POS_KEY, '{}'));
      if (posSaved && typeof posSaved === 'object') positions = posSaved;
    } catch (e) { positions = {}; }

    var tracks = [];
    var current = -1;
    var open = false;
    var biliLoadedKey = null;
    var seeking = false, seekTimer = null;
    var lastPosSave = 0;
    var lastVol = 0.8;
    var autoMuted = false;
    var autoUnlockBound = false;

    function unlockAutoPlay() {
      doc.removeEventListener('pointerdown', unlockAutoPlay, true);
      doc.removeEventListener('keydown', unlockAutoPlay, true);
      doc.removeEventListener('touchstart', unlockAutoPlay, true);
      doc.removeEventListener('click', unlockAutoPlay, true);
      autoUnlockBound = false;
      if (autoMuted) {
        audio.muted = false;
        autoMuted = false;
        var tEl = doc.querySelector('.anime-toast');
        if (tEl && /\u81EA\u52A8\u64AD\u653E/.test(tEl.textContent || '')) tEl.classList.remove('show');
      }
      if (audio.paused) {
        try {
          var up = audio.play();
          if (up && up.catch) up.catch(function () {});
        } catch (e) {}
      }
    }

    function armAutoPlayUnlock() {
      if (autoUnlockBound) return;
      autoUnlockBound = true;
      doc.addEventListener('pointerdown', unlockAutoPlay, true);
      doc.addEventListener('keydown', unlockAutoPlay, true);
      doc.addEventListener('touchstart', unlockAutoPlay, true);
      doc.addEventListener('click', unlockAutoPlay, true);
    }

    function onAutoPlayBlocked() {
      if (autoMuted) return;
      audio.muted = true;
      autoMuted = true;
      armAutoPlayUnlock();
      try {
        var mp = audio.play();
        if (mp && mp.catch) mp.catch(function () {});
      } catch (e) {}
      setTimeout(function () {
        if (autoMuted && audio.paused) {
          try {
            var retry = audio.play();
            if (retry && retry.catch) retry.catch(function () {});
          } catch (e) {}
        }
      }, 900);
      showToast('\uD83C\uDFB5 \u6D4F\u89C8\u5668\u9650\u5236\u4E86\u81EA\u52A8\u64AD\u653E\uFF0C\u70B9\u4E00\u4E0B\u9875\u9762\u4EFB\u610F\u5904\u5373\u53EF\u51FA\u58F0\uFF5E', 5200);
    }

    function attemptAutoplay() {
      if (conf.autoplay === false) return;
      var t = current >= 0 ? tracks[current] : null;
      if (!t || t.error) return;
      if (t.type === 'bili') {
        loadBili(t);
        return;
      }
      if (!audio.getAttribute('src')) {
        audio.src = t.src;
        audio.load();
      }
      if (!audio.paused) return;
      try {
        var p = audio.play();
        if (p && p.catch) p.catch(onAutoPlayBlocked);
      } catch (e) {
        onAutoPlayBlocked();
      }
    }

    function persistPos() { sSet(POS_KEY, JSON.stringify(positions)); }
    function savePos(track, time) {
      if (!track || !track.key || !isFinite(time)) return;
      if (time > 0.5) positions[track.key] = time;
    }

    /* ---------------- DOM ---------------- */
    var root = el('div', 'anime-music is-collapsed');
    root.id = 'animeMusic';

    var audio = doc.createElement('audio');
    audio.className = 'anime-music-audio';
    audio.preload = 'metadata';
    audio.setAttribute('playsinline', '');

    var fab = doc.createElement('button');
    fab.type = 'button';
    fab.className = 'anime-music-fab';
    fab.setAttribute('aria-label', '\u6253\u5F00\u97F3\u4E50\u76D2');
    fab.title = '\u97F3\u4E50\u76D2';
    fab.innerHTML = '<span class="anime-music-fab-disc">' + musicSvg('music') +
      '</span><span class="anime-music-fab-eq" aria-hidden="true"><i></i><i></i><i></i></span>';

    function mkBtn(iconName, label, cls) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'anime-music-icon-btn' + (cls ? ' ' + cls : '');
      b.setAttribute('aria-label', label);
      b.title = label;
      b.innerHTML = musicSvg(iconName);
      return b;
    }

    var panel = el('div', 'anime-music-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', conf.title || '\u97F3\u4E50\u76D2');

    var titleBtn = doc.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'anime-music-title';
    titleBtn.appendChild(el('span', 'anime-music-title-icon', '\u273F'));
    titleBtn.appendChild(doc.createTextNode(' ' + (conf.title || '\u97F3\u4E50\u76D2')));

    var addBtn = mkBtn('plus', '\u6DFB\u52A0\u97F3\u4E50\u94FE\u63A5', 'anime-music-add-btn');
    var minBtn = mkBtn('minus', '\u6536\u8D77\u64AD\u653E\u5668', 'anime-music-min');
    var headActs = el('div', 'anime-music-head-actions');
    headActs.appendChild(addBtn);
    headActs.appendChild(minBtn);
    var head = el('div', 'anime-music-head');
    head.appendChild(titleBtn);
    head.appendChild(headActs);

    var biliBox = el('div', 'anime-bili-box');
    var biliPlaceholder = doc.createElement('button');
    biliPlaceholder.type = 'button';
    biliPlaceholder.className = 'anime-bili-placeholder';
    biliPlaceholder.appendChild(el('span', 'anime-bili-badge', 'Bilibili'));
    biliPlaceholder.appendChild(el('span', 'anime-bili-ph-text', '\u70B9\u51FB\u52A0\u8F7D\u5B98\u65B9\u64AD\u653E\u5668'));
    var iframe = doc.createElement('iframe');
    iframe.className = 'anime-bili-frame';
    iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('scrolling', 'no');
    iframe.title = 'Bilibili 视频播放器';
    iframe.hidden = true;
    biliBox.appendChild(iframe);
    biliBox.appendChild(biliPlaceholder);

    var now = el('div', 'anime-music-now');
    var disc = el('div', 'anime-music-disc');
    disc.innerHTML = musicSvg('music');
    var nowInfo = el('div', 'anime-music-info');
    var nowTitle = el('div', 'anime-music-track-title', '\u8FD8\u6CA1\u6709\u97F3\u4E50');
    var nowArtist = el('div', 'anime-music-track-artist', '\u70B9\u53F3\u4E0A\u89D2 \uFF0B \u6DFB\u52A0\u94FE\u63A5\uFF0C\u6216\u5728 config.js \u91CC\u914D\u7F6E tracks');
    nowInfo.appendChild(nowTitle);
    nowInfo.appendChild(nowArtist);
    now.appendChild(disc);
    now.appendChild(nowInfo);

    var progress = el('div', 'anime-music-progress');
    var curEl = el('span', 'anime-music-time', '0:00');
    var seek = doc.createElement('input');
    seek.type = 'range'; seek.min = '0'; seek.max = '1000'; seek.step = '1'; seek.value = '0';
    seek.className = 'anime-music-seek';
    seek.setAttribute('aria-label', '\u64AD\u653E\u8FDB\u5EA6');
    var durEl = el('span', 'anime-music-time', '0:00');
    progress.appendChild(curEl);
    progress.appendChild(seek);
    progress.appendChild(durEl);

    var controls = el('div', 'anime-music-controls');
    var prevBtn = mkBtn('prev', '\u4E0A\u4E00\u9996', 'anime-music-prev');
    var playBtn = mkBtn('play', '\u64AD\u653E / \u6682\u505C', 'anime-music-play');
    var nextBtn = mkBtn('next', '\u4E0B\u4E00\u9996', 'anime-music-next');
    var listBtn = mkBtn('list', '\u663E\u793A / \u9690\u85CF\u64AD\u653E\u5217\u8868', 'anime-music-list-toggle');
    controls.appendChild(prevBtn);
    controls.appendChild(playBtn);
    controls.appendChild(nextBtn);
    controls.appendChild(listBtn);

    var volWrap = null, volRange = null, volIcon = null;
    if (conf.showVolume !== false) {
      volWrap = el('div', 'anime-music-volume');
      volIcon = mkBtn('volume', '\u9759\u97F3 / \u53D6\u6D88\u9759\u97F3', 'anime-music-vol-icon');
      volRange = doc.createElement('input');
      volRange.type = 'range'; volRange.min = '0'; volRange.max = '1'; volRange.step = '0.01'; volRange.value = '0.8';
      volRange.className = 'anime-music-vol';
      volRange.setAttribute('aria-label', '\u97F3\u91CF');
      volWrap.appendChild(volIcon);
      volWrap.appendChild(volRange);
      controls.appendChild(volWrap);
    }

    var playlist = el('div', 'anime-music-playlist');
    var listHead = el('div', 'anime-music-list-head');
    listHead.appendChild(el('span', null, '\u64AD\u653E\u5217\u8868'));
    var listCount = el('span', 'anime-music-list-count', '');
    listHead.appendChild(listCount);
    var listEl = doc.createElement('ul');
    listEl.className = 'anime-music-list';

    var addForm = el('form', 'anime-music-add-form');
    addForm.hidden = true;
    var titleInput = doc.createElement('input');
    titleInput.type = 'text'; titleInput.className = 'anime-music-input';
    titleInput.placeholder = '\u6B4C\u540D\uFF08\u53EF\u7559\u7A7A\uFF09'; titleInput.name = 'title';
    var urlInput = doc.createElement('input');
    urlInput.type = 'text'; urlInput.className = 'anime-music-input';
    urlInput.placeholder = '\u97F3\u9891\u76F4\u94FE / B \u7AD9\u89C6\u9891\u94FE\u63A5 / BV \u53F7';
    urlInput.required = true; urlInput.name = 'url';
    var formTip = el('p', 'anime-music-form-tip', '\u652F\u6301 http(s) \u97F3\u9891\u76F4\u94FE\uFF08mp3/m4a/ogg/wav \u7B49\uFF09\uFF0C\u6216 B \u7AD9\u89C6\u9891\u94FE\u63A5\u3001BV \u53F7');
    var formActs = el('div', 'anime-music-form-actions');
    var submitBtn = doc.createElement('button');
    submitBtn.type = 'submit'; submitBtn.className = 'anime-music-submit';
    submitBtn.textContent = '\u6DFB\u52A0\u5230\u64AD\u653E\u5217\u8868';
    var cancelBtn = doc.createElement('button');
    cancelBtn.type = 'button'; cancelBtn.className = 'anime-music-cancel';
    cancelBtn.textContent = '\u53D6\u6D88';
    formActs.appendChild(submitBtn);
    formActs.appendChild(cancelBtn);
    addForm.appendChild(titleInput);
    addForm.appendChild(urlInput);
    addForm.appendChild(formTip);
    addForm.appendChild(formActs);

    playlist.appendChild(listHead);
    playlist.appendChild(listEl);
    playlist.appendChild(addForm);

    panel.appendChild(head);
    panel.appendChild(biliBox);
    panel.appendChild(now);
    panel.appendChild(progress);
    panel.appendChild(controls);
    panel.appendChild(playlist);

    root.appendChild(audio);
    root.appendChild(panel);
    root.appendChild(fab);
    doc.body.appendChild(root);

    /* ---------------- 状态与界面 ---------------- */
    function paintRange(input, pct) {
      if (!input) return;
      pct = Math.max(0, Math.min(100, pct));
      input.style.background = 'linear-gradient(90deg, var(--a-accent) 0%, var(--a-accent-2) ' +
        pct + '%, rgba(150,110,220,.22) ' + pct + '%, rgba(150,110,220,.22) 100%)';
    }

    function updateTimes(cur, dur) {
      curEl.textContent = fmtTime(cur);
      durEl.textContent = fmtTime(dur);
      var pct = (isFinite(dur) && dur > 0) ? Math.min(100, Math.max(0, cur / dur * 100)) : 0;
      if (!seeking) seek.value = String(Math.round(pct * 10));
      paintRange(seek, pct);
    }

    function updateMinIcon() {
      minBtn.innerHTML = musicSvg(open ? 'minus' : 'expand');
      minBtn.title = open ? '\u6536\u8D77\u64AD\u653E\u5668' : '\u5C55\u5F00\u64AD\u653E\u5668';
      minBtn.setAttribute('aria-label', minBtn.title);
    }

    function setOpen(v) {
      open = !!v;
      root.classList.toggle('is-open', open);
      root.classList.toggle('is-collapsed', !open);
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      updateMinIcon();
    }

    function updateFabTitle() {
      var t = current >= 0 ? tracks[current] : null;
      fab.title = t ? ('\u97F3\u4E50\u76D2 \u00B7 ' + t.title) : '\u97F3\u4E50\u76D2';
      fab.setAttribute('aria-label', fab.title);
    }

    function updatePlayBtn() {
      var t = current >= 0 ? tracks[current] : null;
      if (!t || t.type === 'bili') {
        playBtn.innerHTML = musicSvg('play');
        playBtn.title = t && t.type === 'bili' ? '\u52A0\u8F7D / \u64AD\u653E B \u7AD9\u89C6\u9891' : '\u64AD\u653E';
        playBtn.setAttribute('aria-label', playBtn.title);
        return;
      }
      var playing = !audio.paused && !audio.ended;
      playBtn.innerHTML = musicSvg(playing ? 'pause' : 'play');
      playBtn.title = playing ? '\u6682\u505C' : '\u64AD\u653E';
      playBtn.setAttribute('aria-label', playBtn.title);
    }

    function updateBiliPlaceholder(t) {
      biliPlaceholder.innerHTML = '';
      biliPlaceholder.appendChild(el('span', 'anime-bili-badge', 'Bilibili'));
      if (t.error) {
        biliPlaceholder.appendChild(el('span', 'anime-bili-ph-text', t.error));
        biliPlaceholder.disabled = true;
      } else {
        biliPlaceholder.disabled = false;
        biliPlaceholder.appendChild(el('span', 'anime-bili-ph-text', '\u70B9\u51FB\u52A0\u8F7D\u5B98\u65B9\u64AD\u653E\u5668'));
      }
    }

    function updateNow() {
      var t = current >= 0 ? tracks[current] : null;
      root.classList.toggle('is-bili', !!(t && t.type === 'bili'));
      if (!t) {
        nowTitle.textContent = '\u8FD8\u6CA1\u6709\u97F3\u4E50';
        nowArtist.textContent = '\u70B9\u53F3\u4E0A\u89D2 \uFF0B \u6DFB\u52A0\u94FE\u63A5\uFF0C\u6216\u5728 config.js \u91CC\u914D\u7F6E tracks';
        disc.innerHTML = musicSvg('music');
        updateFabTitle();
        return;
      }
      nowTitle.textContent = t.title;
      if (t.error) {
        nowArtist.textContent = t.error;
      } else if (t.type === 'bili') {
        nowArtist.textContent = (t.artist ? t.artist + ' \u00B7 ' : '') + 'Bilibili \u5B98\u65B9\u64AD\u653E\u5668';
        updateBiliPlaceholder(t);
      } else {
        nowArtist.textContent = t.artist || '\u672C\u5730 / \u7F51\u7EDC\u97F3\u9891';
      }
      disc.innerHTML = musicSvg(t.type === 'bili' ? 'bili' : 'music');
      updateFabTitle();
    }

    function rebuildTracks() {
      tracks = [];
      confTracks.forEach(function (t, i) {
        if (!t || typeof t !== 'object') return;
        var n = normalizeTrack(t, 'cfg-' + i + '-' + hash(JSON.stringify(t)), -1);
        if (n) tracks.push(n);
      });
      customRaw.forEach(function (t, i) {
        if (!t || typeof t !== 'object') return;
        var n = normalizeTrack(t, 'cus-' + hash(JSON.stringify(t)), i);
        if (n) tracks.push(n);
      });
    }

    function renderList() {
      listEl.innerHTML = '';
      listCount.textContent = tracks.length ? '(' + tracks.length + ')' : '';
      if (!tracks.length) {
        listEl.appendChild(el('li', 'anime-music-empty',
          '\u64AD\u653E\u5217\u8868\u7A7A\u7A7A\u7684\uFF5E \u70B9\u53F3\u4E0A\u89D2 \uFF0B \u6DFB\u52A0\u97F3\u9891\u76F4\u94FE\u6216 B \u7AD9\u89C6\u9891'));
        return;
      }
      tracks.forEach(function (t, i) {
        var li = el('li', 'anime-music-item' + (i === current ? ' is-active' : '') + (t.error ? ' is-error' : ''));
        var main = doc.createElement('button');
        main.type = 'button';
        main.className = 'anime-music-item-main';
        main.setAttribute('aria-label', '\u64AD\u653E ' + t.title);
        main.appendChild(el('span', 'anime-music-badge', t.type === 'bili' ? 'B' : '\u266A'));
        var txt = el('span', 'anime-music-item-text');
        txt.appendChild(el('span', 'anime-music-item-title', t.title));
        if (t.error) txt.appendChild(el('span', 'anime-music-item-artist', t.error));
        else if (t.artist) txt.appendChild(el('span', 'anime-music-item-artist', t.artist));
        main.appendChild(txt);
        main.addEventListener('click', function () { selectTrack(i, true); });
        li.appendChild(main);
        if (t.customIndex >= 0) {
          var del = doc.createElement('button');
          del.type = 'button';
          del.className = 'anime-music-item-del';
          del.title = '\u5220\u9664\u8FD9\u6761';
          del.setAttribute('aria-label', '\u5220\u9664 ' + t.title);
          del.innerHTML = '&times;';
          del.addEventListener('click', function (ev) {
            ev.stopPropagation();
            removeCustom(t.customIndex);
          });
          li.appendChild(del);
        }
        listEl.appendChild(li);
      });
    }

    function removeCustom(ci) {
      var curTrack = current >= 0 ? tracks[current] : null;
      var curKey = curTrack ? curTrack.key : null;
      customRaw.splice(ci, 1);
      sSet(CUSTOM_KEY, JSON.stringify(customRaw));
      rebuildTracks();
      var sameIdx = -1;
      if (curKey) {
        tracks.forEach(function (t, i) { if (t.key === curKey) sameIdx = i; });
      }
      if (sameIdx >= 0) {
        current = sameIdx;
        renderList();
        updateNow();
        updatePlayBtn();
        return;
      }
      stopBili();
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      root.classList.remove('is-playing');
      current = tracks.length ? Math.min(ci, tracks.length - 1) : -1;
      if (current >= 0) {
        selectTrack(current, false);
      } else {
        updateNow();
        renderList();
        updatePlayBtn();
        updateTimes(0, 0);
      }
    }

    /* ---------------- 播放逻辑 ---------------- */
    function stopBili() {
      if (biliLoadedKey) {
        try { iframe.src = 'about:blank'; } catch (e) {}
        biliLoadedKey = null;
      }
      iframe.hidden = true;
      biliPlaceholder.hidden = false;
      root.classList.remove('is-bili-loaded');
    }

    function loadBili(t) {
      if (!t || t.type !== 'bili' || t.error) {
        if (t && t.error) showToast('\uD83C\uDFB5 ' + t.error);
        return;
      }
      if (biliLoadedKey === t.key) {
        showToast('\uD83C\uDFB5 \u8BF7\u5728 B \u7AD9\u5C0F\u7A97\u91CC\u70B9\u4E00\u4E0B \u25B6 \u64AD\u653E');
        return;
      }
      biliLoadedKey = t.key;
      iframe.src = buildEmbedUrl(t);
      iframe.hidden = false;
      biliPlaceholder.hidden = true;
      root.classList.add('is-bili-loaded');
      showToast('\uD83C\uDFAC B\u7AD9\u5C0F\u7A97\u5DF2\u52A0\u8F7D\uFF0C\u5982\u672A\u81EA\u52A8\u64AD\u653E\u8BF7\u70B9\u89C6\u9891\u91CC\u7684 \u25B6', 3200);
    }

    function loadCurrentBili() {
      var t = current >= 0 ? tracks[current] : null;
      if (!t) return;
      if (t.type !== 'bili') { togglePlay(); return; }
      if (t.error) { showToast('\uD83C\uDFB5 ' + t.error); return; }
      loadBili(t);
    }

    function playAudio() {
      var t = current >= 0 ? tracks[current] : null;
      if (!t || t.type !== 'audio' || t.error) return;
      if (!audio.getAttribute('src')) { audio.src = t.src; audio.load(); }
      try {
        var p = audio.play();
        if (p && p.catch) p.catch(function () {
          root.classList.remove('is-playing');
          updatePlayBtn();
        });
      } catch (e) {
        root.classList.remove('is-playing');
        updatePlayBtn();
      }
    }

    function togglePlay() {
      var t = current >= 0 ? tracks[current] : null;
      if (!t) {
        showToast('\u64AD\u653E\u5217\u8868\u662F\u7A7A\u7684\uFF0C\u5148\u70B9 \uFF0B \u6DFB\u52A0\u4E00\u9996\u97F3\u4E50\u5427\uFF5E');
        return;
      }
      if (t.error) { showToast('\uD83C\uDFB5 ' + t.error); return; }
      if (t.type === 'bili') { loadCurrentBili(); return; }
      if (audio.paused) playAudio();
      else audio.pause();
    }

    function stepTrack(dir) {
      if (!tracks.length) {
        showToast('\u64AD\u653E\u5217\u8868\u662F\u7A7A\u7684\uFF5E');
        return;
      }
      var idx = (current + dir + tracks.length) % tracks.length;
      if (!tracks.length) return;
      if (current < 0) idx = 0;
      selectTrack(idx, true);
    }

    function selectTrack(index, autoplay) {
      if (index < 0 || index >= tracks.length) return;
      var changed = index !== current;
      if (changed) {
        if (current >= 0 && tracks[current] && tracks[current].type === 'audio' && !audio.paused) {
          savePos(tracks[current], audio.currentTime);
          persistPos();
        }
        stopBili();
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        root.classList.remove('is-playing');
        current = index;
        sSet(LAST_KEY, tracks[current].key);
      }
      var t = tracks[current];
      if (!t) return;
      if (!changed && autoplay && t.type === 'audio' && !audio.paused) {
        // clicking the currently playing item again — keep playing
      }
      updateNow();
      renderList();
      updatePlayBtn();
      if (t.error) {
        showToast('\uD83C\uDFB5 ' + t.error);
        return;
      }
      if (t.type === 'bili') {
        root.classList.remove('is-playing');
        updateTimes(0, 0);
        if (autoplay) loadBili(t);
        return;
      }
      if (changed || audio.getAttribute('src') !== t.src) {
        audio.src = t.src;
        audio.load();
      }
      if (autoplay) playAudio();
    }

    /* ---------------- 事件绑定 ---------------- */
    fab.addEventListener('click', function () { setOpen(true); });
    minBtn.addEventListener('click', function () { setOpen(!open); });
    titleBtn.addEventListener('click', function () { if (!open) setOpen(true); });
    addBtn.addEventListener('click', function () {
      setOpen(true);
      addForm.hidden = !addForm.hidden;
      if (!addForm.hidden) setTimeout(function () { urlInput.focus(); }, 60);
    });
    cancelBtn.addEventListener('click', function () { addForm.hidden = true; });
    listBtn.addEventListener('click', function () { root.classList.toggle('hide-list'); });
    prevBtn.addEventListener('click', function () { stepTrack(-1); });
    nextBtn.addEventListener('click', function () { stepTrack(1); });
    playBtn.addEventListener('click', function () { togglePlay(); });
    biliPlaceholder.addEventListener('click', loadCurrentBili);

    addForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var title = (titleInput.value || '').trim();
      var url = (urlInput.value || '').trim();
      if (!url) { showToast('\u8BF7\u586B\u5199\u97F3\u9891\u94FE\u63A5\u6216 B \u7AD9\u89C6\u9891\u94FE\u63A5'); return; }
      var raw;
      if (isBiliLike(url)) {
        var b = parseBili(url);
        if (b.error) { showToast(b.error); return; }
        raw = { title: title || ('B\u7AD9\u89C6\u9891 ' + (b.bvid || ('av' + b.aid))), artist: 'Bilibili', bilibili: url };
      } else {
        if (!/^https?:\/\//i.test(url)) {
          showToast('\u8BF7\u586B\u5199 http(s) \u5F00\u5934\u7684\u97F3\u9891\u76F4\u94FE\uFF0C\u6216 B \u7AD9\u89C6\u9891\u94FE\u63A5 / BV \u53F7');
          return;
        }
        raw = { title: title || guessAudioTitle(url), artist: '\u7F51\u7EDC\u97F3\u4E50', src: url };
      }
      customRaw.push(raw);
      sSet(CUSTOM_KEY, JSON.stringify(customRaw));
      addForm.hidden = true;
      titleInput.value = '';
      urlInput.value = '';
      rebuildTracks();
      renderList();
      setOpen(true);
      var idx = tracks.length - 1;
      selectTrack(idx, true);
      showToast(raw.bilibili ? '\u5DF2\u6DFB\u52A0 B \u7AD9\u89C6\u9891\uFF0C\u70B9\u89C6\u9891\u91CC \u25B6 \u64AD\u653E\uFF08\u53EF\u6536\u8D77\u4E3A\u5C0F\u7A97\uFF09' : '\u5DF2\u6DFB\u52A0\u5230\u64AD\u653E\u5217\u8868\uFF0C\u5F00\u59CB\u64AD\u653E\uFF5E', 2400);
    });

    /* ---------------- 音频事件 ---------------- */
    audio.addEventListener('loadedmetadata', function () {
      var t = current >= 0 ? tracks[current] : null;
      if (!t || t.type !== 'audio') return;
      if (isFinite(audio.duration)) durEl.textContent = fmtTime(audio.duration);
      var saved = positions[t.key];
      if (saved && isFinite(audio.duration) && saved > 1 && saved < audio.duration - 3) {
        try { audio.currentTime = saved; } catch (e) {}
      }
      updatePlayBtn();
    });

    audio.addEventListener('timeupdate', function () {
      var t = current >= 0 ? tracks[current] : null;
      if (!t || t.type !== 'audio') return;
      var cur = audio.currentTime || 0, dur = audio.duration;
      curEl.textContent = fmtTime(cur);
      if (isFinite(dur) && dur > 0) {
        durEl.textContent = fmtTime(dur);
        var pct = Math.min(100, Math.max(0, cur / dur * 100));
        if (!seeking) seek.value = String(Math.round(pct * 10));
        paintRange(seek, pct);
      }
      if (!lastPosSave || Date.now() - lastPosSave > 1500) {
        lastPosSave = Date.now();
        savePos(t, cur);
        persistPos();
      }
    });

    audio.addEventListener('play', function () {
      root.classList.add('is-playing');
      updatePlayBtn();
      if ('mediaSession' in navigator && window.MediaMetadata) {
        var t = current >= 0 ? tracks[current] : null;
        if (t) {
          try {
            navigator.mediaSession.metadata = new MediaMetadata({
              title: t.title,
              artist: t.artist || '\u535A\u5BA2\u97F3\u4E50\u76D2',
              album: '\u97F3\u4E50\u76D2'
            });
          } catch (e) {}
        }
      }
    });

    audio.addEventListener('pause', function () {
      root.classList.remove('is-playing');
      updatePlayBtn();
      var t = current >= 0 ? tracks[current] : null;
      if (t && t.type === 'audio' && audio.currentTime > 0 && !audio.ended) {
        savePos(t, audio.currentTime);
        persistPos();
      }
    });

    audio.addEventListener('ended', function () {
      root.classList.remove('is-playing');
      updatePlayBtn();
      var t = current >= 0 ? tracks[current] : null;
      if (t) { delete positions[t.key]; persistPos(); }
      if (tracks.length > 1 && conf.autoplayNext !== false) {
        selectTrack((current + 1) % tracks.length, true);
      } else {
        updateTimes(0, 0);
        seek.value = '0';
        paintRange(seek, 0);
      }
    });

    audio.addEventListener('error', function () {
      if (!audio.getAttribute('src')) return;
      var t = current >= 0 ? tracks[current] : null;
      if (!t || t.type !== 'audio') return;
      root.classList.remove('is-playing');
      updatePlayBtn();
      showToast('\uD83C\uDFB5 \u64AD\u653E\u5931\u8D25\uFF1A' + t.title + '\uFF08\u68C0\u67E5\u94FE\u63A5\u6216\u97F3\u9891\u683C\u5F0F\uFF09');
    });

    audio.addEventListener('canplay', function () {
      if (autoMuted && audio.paused) {
        try {
          var cp = audio.play();
          if (cp && cp.catch) cp.catch(function () {});
        } catch (e) {}
      }
    });

    seek.addEventListener('input', function () {
      var t = current >= 0 ? tracks[current] : null;
      if (!t || t.type !== 'audio' || !isFinite(audio.duration)) return;
      seeking = true;
      clearTimeout(seekTimer);
      seekTimer = setTimeout(function () { seeking = false; }, 700);
      var ratio = parseFloat(seek.value) / 1000;
      var time = ratio * audio.duration;
      try { audio.currentTime = time; } catch (e) {}
      curEl.textContent = fmtTime(time);
      paintRange(seek, ratio * 100);
    });

    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.setActionHandler('play', function () { togglePlay(); });
        navigator.mediaSession.setActionHandler('pause', function () { audio.pause(); });
        navigator.mediaSession.setActionHandler('previoustrack', function () { stepTrack(-1); });
        navigator.mediaSession.setActionHandler('nexttrack', function () { stepTrack(1); });
      } catch (e) {}
    }

    /* 音量 */
    var savedVol = parseFloat(sGet(VOL_KEY, ''));
    if (!isFinite(savedVol)) savedVol = conf.defaultVolume != null ? Number(conf.defaultVolume) : 0.8;
    if (!isFinite(savedVol)) savedVol = 0.8;
    savedVol = Math.max(0, Math.min(1, savedVol));
    audio.volume = savedVol;
    lastVol = savedVol > 0 ? savedVol : 0.8;
    if (volRange) {
      volRange.value = String(savedVol);
      paintRange(volRange, savedVol * 100);
      volIcon.innerHTML = musicSvg(savedVol > 0 ? 'volume' : 'mute');
      volRange.addEventListener('input', function () {
        var v = Math.max(0, Math.min(1, parseFloat(volRange.value) || 0));
        audio.volume = v;
        audio.muted = false;
        if (v > 0) lastVol = v;
        sSet(VOL_KEY, String(v));
        paintRange(volRange, v * 100);
        volIcon.innerHTML = musicSvg(v > 0 ? 'volume' : 'mute');
      });
      volIcon.addEventListener('click', function () {
        if (audio.volume > 0) {
          lastVol = audio.volume;
          audio.volume = 0;
          volRange.value = '0';
          paintRange(volRange, 0);
          volIcon.innerHTML = musicSvg('mute');
          sSet(VOL_KEY, '0');
        } else {
          var v = lastVol || 0.8;
          audio.volume = v;
          volRange.value = String(v);
          paintRange(volRange, v * 100);
          volIcon.innerHTML = musicSvg('volume');
          sSet(VOL_KEY, String(v));
        }
      });
    }

    /* ---------------- 初始化 ---------------- */
    rebuildTracks();
    var lastKey = sGet(LAST_KEY, '');
    var lastIdx = -1;
    tracks.forEach(function (t, i) { if (t.key === lastKey) lastIdx = i; });
    if (lastIdx < 0 && tracks.length) lastIdx = 0;
    current = -1;
    setOpen(false);
    if (lastIdx >= 0) {
      current = lastIdx;
      sSet(LAST_KEY, tracks[current].key);
      selectTrack(lastIdx, false);
    } else {
      updateNow();
      renderList();
      updatePlayBtn();
      updateTimes(0, 0);
    }
    if (lastIdx >= 0 && conf.autoplay !== false) {
      setTimeout(attemptAutoplay, 0);
    }

    musicApi = {
      toggle: function () { setOpen(!open); },
      open: function () { setOpen(true); },
      close: function () { setOpen(false); },
      play: togglePlay,
      next: function () { stepTrack(1); },
      prev: function () { stepTrack(-1); }
    };
    if (window.ANIME) window.ANIME.music = musicApi;
  }

  /* ------------------------------------------------------------- 随机文章 */
  var postsCache = null;

  function loadPosts() {
    if (postsCache) return Promise.resolve(postsCache);
    if (!window.fetch) return Promise.reject();
    return fetch(asset('postList.json'), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (data) {
        var arr = [], k;
        for (k in data) {
          if (!Object.prototype.hasOwnProperty.call(data, k)) continue;
          var p = data[k];
          if (p && typeof p === 'object' && p.postUrl) arr.push(p);
        }
        postsCache = arr;
        return arr;
      });
  }

  function randomPost() {
    loadPosts().then(function (arr) {
      if (!arr.length) throw 0;
      var pick = arr[Math.floor(Math.random() * arr.length)];
      showToast('\uD83C\uDF38 \u5E26\u4F60\u53BB\u770B\u770B\u300A' + (pick.postTitle || '\u4E00\u7BC7\u968F\u7B14') + '\u300B', 1400);
      setTimeout(function () {
        var go = window.__animeNavigate || function (u) { location.href = u; };
        go(ROOT + pick.postUrl);
      }, 520);
    }).catch(function () {
      var go = window.__animeNavigate || function (u) { location.href = u; };
      var links = [].map.call(doc.querySelectorAll('#content .SideNav-item'), function (a) { return a.href; });
      if (links.length) go(links[Math.floor(Math.random() * links.length)]);
      else go(ROOT);
    });
  }

  /* --------------------------------------------------------------- 看板娘 */
  var mascotApi = null;

  function buildMascot() {
    if (!CFG.mascot || CFG.mascot.enabled === false) return;
    var m = CFG.mascot;

    var wrap = el('div', 'anime-mascot');
    var img = doc.createElement('img');
    img.src = asset(m.image || 'anime/mascot.svg');
    img.alt = m.name || '\u770B\u677F\u5A18';
    img.title = '\u70B9\u6211\u4E00\u4E0B\uFF5E';
    img.loading = 'lazy';

    var bubble = el('div', 'anime-bubble');
    bubble.setAttribute('role', 'status');
    var nameEl = el('span', 'anime-bubble-name', m.name || '\u770B\u677F\u5A18');
    var textEl = el('span', 'anime-bubble-text');
    var close = doc.createElement('button');
    close.type = 'button';
    close.className = 'anime-bubble-close';
    close.setAttribute('aria-label', '\u5173\u95ED\u5BF9\u8BDD');
    close.textContent = '\u00D7';
    bubble.appendChild(nameEl);
    bubble.appendChild(textEl);
    bubble.appendChild(close);

    wrap.appendChild(bubble);
    wrap.appendChild(img);
    doc.body.appendChild(wrap);

    var hideTimer = null, lines = (m.greetings || []).slice(), idx = 0;

    function say(text) {
      if (!text) return;
      textEl.textContent = text;
      bubble.classList.add('show');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () { bubble.classList.remove('show'); }, 8200);
    }

    function wave() {
      img.classList.remove('wave');
      void img.offsetWidth;
      img.classList.add('wave');
    }

    function nextLine() {
      if (!lines.length) return '\u4F60\u597D\u5440\uFF5E';
      idx = (idx + (Math.random() > .5 ? 1 : 0)) % lines.length;
      var line = lines[idx];
      idx = (idx + 1) % lines.length;
      return line;
    }

    img.addEventListener('click', function () {
      wave();
      say(nextLine());
      if (CFG.effects && CFG.effects.clickBurst !== false) {
        var r = img.getBoundingClientRect();
        burst(r.left + r.width * 0.55, r.top + r.height * 0.3, 8);
      }
    });

    close.addEventListener('click', function (ev) {
      ev.stopPropagation();
      bubble.classList.remove('show');
      clearTimeout(hideTimer);
    });

    mascotApi = {
      say: function () { wave(); say(nextLine()); },
      show: function () { say(lines[0] || '\u4F60\u597D\u5440\uFF5E'); }
    };

    // 只在首页自动打招呼，避免挡住正文；其他页面点击看板娘才会说话
    var isHome = !doc.getElementById('postBody') && !doc.getElementById('taglabel');
    if (isHome) setTimeout(function () { say(lines[0] || '你好呀～'); }, 1800);
  }

  function mascotSay() {
    if (mascotApi) mascotApi.say();
    else showQuote();
  }

  /* -------------------------------------------------------------- 樱花飘落 */
  function initPetals() {
    var fx = CFG.effects || {};
    if (fx.petals === false || REDUCED) return;
    if ($('.anime-petals')) return;

    var canvas = el('canvas', 'anime-petals');
    canvas.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(canvas);

    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    var colors = ['#ffb3d9', '#ffd1e6', '#f7a8cd', '#ffe0ef', '#ffc2da', '#f2b8ff'];
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0;
    var petals = [];
    var last = 0, raf = 0, running = false;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function make(seed) {
      return {
        x: rand(-20, w + 20),
        y: seed ? rand(-h, h) : rand(-80, -10),
        s: rand(4, 9),
        vy: rand(12, 32),
        sway: rand(10, 34),
        phase: rand(0, Math.PI * 2),
        spin: rand(-1.4, 1.4),
        angle: rand(0, Math.PI * 2),
        alpha: rand(.3, .7),
        color: colors[(Math.random() * colors.length) | 0]
      };
    }

    function targetCount() {
      var base = fx.petalCount || 26;
      return w < 720 ? Math.max(8, Math.round(base * 0.42)) : base;
    }

    function setup() {
      petals = [];
      for (var i = 0; i < targetCount(); i++) petals.push(make(true));
    }

    function draw(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-p.s * .95, -p.s * .65, -p.s * .8, p.s * .75, 0, p.s);
      ctx.bezierCurveTo(p.s * .8, p.s * .75, p.s * .95, -p.s * .65, 0, 0);
      ctx.fill();
      ctx.globalAlpha = p.alpha * .55;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = .7;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, p.s * .72);
      ctx.stroke();
      ctx.restore();
    }

    function frame(now) {
      if (!running) return;
      var dt = Math.min((now - last) / 1000 || .016, .05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        p.y += p.vy * dt;
        p.x += Math.sin(p.phase + p.y * .012) * p.sway * dt;
        p.angle += p.spin * dt;
        if (p.y > h + 24 || p.x < -40 || p.x > w + 40) petals[i] = make(false);
        draw(petals[i]);
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    resize();
    setup();
    start();

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        resize();
        setup();
      }, 240);
    });

    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) stop();
      else start();
    });
  }

  /* ------------------------------------------------------------- 点击花瓣 */
  function burst(x, y, n) {
    if (REDUCED) return;
    for (var i = 0; i < (n || 7); i++) {
      var p = el('span', 'anime-petal-burst');
      var size = rand(7, 13);
      p.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + (size * .7) + 'px;' +
        'background:' + ['#ffb3d9', '#ffd1e6', '#f2b8ff', '#ffc2da'][i % 4] + ';' +
        'border-radius:60% 60% 50% 50% / 70% 70% 40% 40%;';
      doc.body.appendChild(p);
      var dx = rand(-70, 70), dy = rand(-90, -30), rot = rand(-220, 220);
      if (p.animate) {
        var anim = p.animate([
          { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
          { transform: 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy + 'px)) rotate(' + rot + 'deg)', opacity: 0 }
        ], { duration: rand(600, 1100), easing: 'cubic-bezier(.2,.7,.3,1)' });
        anim.onfinish = (function (node) { return function () { node.remove(); }; })(p);
      } else {
        setTimeout((function (node) { return function () { node.remove(); }; })(p), 900);
      }
    }
  }

  function initClickBurst() {
    var fx = CFG.effects || {};
    if (fx.clickBurst === false || REDUCED) return;
    doc.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t && t.closest && t.closest('a,button,input,textarea,select,label,[role="button"]')) return;
      burst(ev.clientX, ev.clientY, 6);
    });
  }

  /* -------------------------------------------------------------- 鼠标星光 */
  function initCursor() {
    var fx = CFG.effects || {};
    if (fx.cursor === false || REDUCED) return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    var last = 0;
    doc.addEventListener('pointermove', function (ev) {
      var now = performance.now();
      if (now - last < 70) return;
      last = now;
      var s = el('span', 'anime-spark');
      s.style.left = ev.clientX + 'px';
      s.style.top = ev.clientY + 'px';
      doc.body.appendChild(s);
      setTimeout(function () { s.remove(); }, 780);
    }, { passive: true });
  }

  /* -------------------------------------------------------------- 小彩蛋 */
  function initEasterEgg() {
    var seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    var pos = 0;
    doc.addEventListener('keydown', function (ev) {
      var key = ev.key;
      if (key === seq[pos] || key.toLowerCase() === seq[pos]) {
        pos++;
        if (pos === seq.length) {
          pos = 0;
          var cx = window.innerWidth / 2, cy = window.innerHeight * 0.4;
          burst(cx, cy, 34);
          showToast('\uD83C\uDF38 \u6A31\u82B1\u66B4\u51FB\uFF01\u613F\u4F60\u4ECA\u5929\u4E5F\u6709\u597D\u5FC3\u60C5\uFF5E', 3200);
        }
      } else {
        pos = key === seq[0] ? 1 : 0;
      }
    });
  }

  /* ------------------------------------------------------------ 局部换页（音乐不中断） */
  var pjaxCurrentKey = location.pathname + location.search;
  var pjaxSeq = 0;

  function parseIconListFromHtml(html) {
    var m = html.match(/var IconList=(\{[\s\S]*?\});/);
    if (!m) return null;
    try { return (new Function('return (' + m[1] + ');'))(); } catch (e) { return null; }
  }

  function detectStartSite() {
    var scripts = doc.querySelectorAll('script');
    for (var i = 0; i < scripts.length; i++) {
      var m = (scripts[i].textContent || '').match(/var startSite=new Date\("([^"]*)"\)/);
      if (m) { window.__animePjaxStartSite = m[1]; break; }
    }
  }

  function detectCommentRepo() {
    var scripts = doc.querySelectorAll('script');
    for (var i = 0; i < scripts.length; i++) {
      var m = (scripts[i].textContent || '').match(/script\.setAttribute\("repo","([^"]+)"\)/);
      if (m) { window.__animeCommentRepo = m[1]; break; }
    }
  }

  function applyGmeekIcons() {
    var list = window.IconList || {};
    var map = { pathSearch: 'search', searchSVG: 'search', pathRSS: 'rss', pathHome: 'home', pathIssue: 'github' };
    for (var id in map) {
      if (!Object.prototype.hasOwnProperty.call(map, id)) continue;
      var node = doc.getElementById(id);
      if (node && list[map[id]]) node.setAttribute('d', list[map[id]]);
    }
    [].forEach.call(doc.querySelectorAll('path.svgTop0'), function (p) {
      if (list.post) p.setAttribute('d', list.post);
    });
    [].forEach.call(doc.querySelectorAll('path.svgTop1'), function (p) {
      if (list.upload) p.setAttribute('d', list.upload);
      if (p.parentNode) p.parentNode.style.color = 'red';
    });
    var ts = doc.getElementById('themeSwitch');
    if (ts && ts.parentNode) {
      var mode = themeMode();
      var key = mode === 'dark' ? 'moon' : mode === 'auto' ? 'sync' : 'sun';
      if (list[key]) ts.setAttribute('d', list[key]);
      ts.parentNode.style.color = mode === 'dark' ? '#00f0ff' : mode === 'light' ? '#ff5000' : '';
    }
  }

  function initFooter() {
    var cy = doc.getElementById('copyrightYear');
    if (cy) cy.textContent = String(new Date().getFullYear());
    var rd = doc.getElementById('runday');
    if (rd && window.__animePjaxStartSite) {
      var start = new Date(window.__animePjaxStartSite);
      if (!isNaN(start.getTime())) {
        var diffDay = Math.floor((Date.now() - start.getTime()) / 86400000);
        rd.textContent = '网站运行 ' + diffDay + ' 天 • ';
      }
    }
  }

  function openCommentsPjax() {
    var cm = doc.getElementById('comments');
    var btn = doc.getElementById('cmButton');
    if (!cm || !btn) return;
    if (cm.getAttribute('data-anime-loading') === '1') return;
    cm.setAttribute('data-anime-loading', '1');
    btn.disabled = true;
    btn.innerHTML = 'loading<span class="AnimatedEllipsis"></span>';

    var repo = window.__animeCommentRepo || '';
    if (!repo) {
      detectCommentRepo();
      repo = window.__animeCommentRepo || '';
    }
    var script = doc.createElement('script');
    script.setAttribute('src', 'https://utteranc.es/client.js');
    script.setAttribute('repo', repo || 'LazyBigK1ng/LazyBigK1ng.github.io');
    script.setAttribute('issue-term', 'title');
    var theme = localStorage.getItem('meek_theme');
    if (theme == 'dark') script.setAttribute('theme', 'dark-blue');
    else if (theme == 'light') script.setAttribute('theme', 'github-light');
    else script.setAttribute('theme', 'preferred-color-scheme');
    script.setAttribute('crossorigin', 'anonymous');
    script.async = true;
    cm.appendChild(script);

    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var ut = doc.getElementsByClassName('utterances');
      if (ut.length == 1 && ut[0].style.height != '') {
        window.utterancesLoad = 1;
        clearInterval(timer);
        var b = doc.getElementById('cmButton');
        if (b) b.style.display = 'none';
        console.log('utterances Load OK');
      } else if (tries > 100) {
        clearInterval(timer);
      }
    }, 200);
  }

  function initTagRuntime() {
    var taglabel = doc.getElementById('taglabel');
    if (!taglabel) return;
    if (taglabel.children.length > 0) return;
    if (taglabel.getAttribute('data-anime-tag-init') === '1') return;
    taglabel.setAttribute('data-anime-tag-init', '1');

    var sideNav = doc.querySelector('#content .SideNav');
    var notFind = doc.querySelector('.notFind');
    var titleEl = doc.querySelector('.tagTitle');
    var searchInput = doc.querySelector('.subnav-search-input');
    if (!sideNav) return;

    var baseTitle = (doc.title || '').replace(/\s+-\s+Tag\s*$/i, '').trim();
    var tagList = [], labelsCount = {}, jsonData = null;

    function setClassDisplay(label) {
      if (!doc.getElementById('taglabel')) return;
      var lists = doc.getElementsByClassName('lists');
      if (titleEl) titleEl.innerHTML = 'Tag #' + label;
      doc.title = label + ' - ' + baseTitle;
      if (searchInput) searchInput.value = '';
      if (label == 'All') {
        for (var i = 0; i < lists.length; i++) lists[i].style.display = 'block';
        if (notFind) notFind.style.display = 'none';
      } else if (tagList.indexOf(label) != -1) {
        for (var j = 0; j < lists.length; j++) lists[j].style.display = 'none';
        var found = doc.getElementsByClassName(label);
        for (var k = 0; k < found.length; k++) found[k].style.display = 'block';
        if (notFind) notFind.style.display = 'none';
      } else {
        if (searchInput) searchInput.value = label;
        searchShow();
      }
    }

    function searchShow() {
      if (!doc.getElementById('taglabel')) return;
      var lists = doc.getElementsByClassName('lists');
      var searchInput = doc.querySelector('.subnav-search-input');
      var q = searchInput ? searchInput.value : '';
      if (titleEl) titleEl.innerHTML = 'Search #' + q;
      doc.title = q == '' ? ('Search - ' + baseTitle) : (q + ' - ' + baseTitle);
      var count = 0;
      for (var i = 0; i < lists.length; i++) {
        var t = lists[i].querySelector('.listTitle');
        var title = t ? t.textContent : '';
        if (title.toUpperCase().indexOf(q.toUpperCase()) == -1) {
          lists[i].style.display = 'none';
        } else {
          lists[i].style.display = 'block';
          count++;
        }
      }
      if (count == 0) {
        if (notFind) {
          notFind.style.display = 'block';
          notFind.textContent = 'Not Find "' + q + '"';
        }
      } else if (notFind) {
        notFind.style.display = 'none';
      }
      try {
        if (q) history.replaceState(null, '', '#' + encodeURIComponent(q));
        else history.replaceState(null, '', location.pathname + location.search);
      } catch (e) {}
    }

    function updateShowTag(label) {
      if (decodeURIComponent((location.hash || '').slice(1)) !== label) {
        try {
          history.pushState({ animeTag: label }, '', '#' + encodeURIComponent(label));
        } catch (e) {
          location.hash = '#' + label;
        }
      }
      setClassDisplay(label);
    }

    function applyFromHash() {
      if (!doc.getElementById('taglabel')) return;
      var h = '';
      try { h = decodeURIComponent((location.hash || '').slice(1)); } catch (e) { h = ''; }
      setClassDisplay(h);
    }

    window.searchShow = searchShow;
    window.updateShowTag = updateShowTag;
    window.setClassDisplay = setClassDisplay;
    window.__animeTagApplyHash = applyFromHash;

    var searchBtn = doc.querySelector('.subnav-search button');
    if (searchBtn) {
      searchBtn.onclick = function (ev) { ev.preventDefault(); searchShow(); };
    }
    if (searchInput) {
      searchInput.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.keyCode === 13) {
          ev.preventDefault();
          searchShow();
        }
      });
    }

    var req = new XMLHttpRequest();
    req.open('GET', asset('postList.json') + '?t=' + Date.now());
    req.responseType = 'text';
    req.onload = function () {
      if (req.status && req.status >= 400) return;
      try { jsonData = JSON.parse(req.responseText); } catch (e) { return; }
      if (!doc.getElementById('taglabel') || doc.getElementById('taglabel') !== taglabel) return;

      var colorDict = jsonData.labelColorDict || {};
      colorDict['All'] = '#000';
      labelsCount['All'] = 0;
      for (var key in jsonData) {
        if (!Object.prototype.hasOwnProperty.call(jsonData, key) || key === 'labelColorDict') continue;
        var item = jsonData[key];
        if (!item || !Array.isArray(item.labels)) continue;
        labelsCount['All']++;
        for (var li = 0; li < item.labels.length; li++) {
          var label = item.labels[li];
          labelsCount[label] = (labelsCount[label] || 0) + 1;
        }
      }
      var labels = Object.keys(labelsCount).sort(function (a, b) { return labelsCount[b] - labelsCount[a]; });
      labels.forEach(function (label) {
        tagList.push(label);
        var btn = doc.createElement('button');
        btn.setAttribute('class', 'Label');
        btn.setAttribute('style', 'background-color:' + colorDict[label] + ';padding:4px;');
        btn.innerHTML = '&nbsp;&nbsp;' + label + ' ';
        var num = doc.createElement('span');
        num.setAttribute('class', 'Counter');
        num.innerHTML = labelsCount[label];
        btn.appendChild(num);
        btn.setAttribute('onclick', 'javascript:updateShowTag(' + JSON.stringify(label) + ');');
        taglabel.appendChild(btn);
      });
      sideNav.classList.add('border');
      for (var k in jsonData) {
        if (!Object.prototype.hasOwnProperty.call(jsonData, k) || k === 'labelColorDict') continue;
        var post = jsonData[k];
        if (!post || !Array.isArray(post.labels)) continue;
        var wrap = doc.createElement('div');
        wrap.setAttribute('class', 'lists ' + post.labels.join(' '));
        var item = doc.createElement('a');
        item.setAttribute('class', 'SideNav-item d-flex flex-items-center flex-justify-between');
        item.setAttribute('href', post.postUrl);
        var center = doc.createElement('div');
        center.setAttribute('class', 'd-flex flex-items-center');
        var svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'SideNav-icon octicon');
        svg.setAttribute('style', 'width:16px;height:16px');
        var path = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', (window.IconList && window.IconList.post) || '');
        svg.appendChild(path);
        center.appendChild(svg);
        var title = doc.createElement('span');
        title.setAttribute('class', 'listTitle');
        title.textContent = post.postTitle;
        center.appendChild(title);
        var listLabels = doc.createElement('div');
        listLabels.setAttribute('class', 'listLabels');
        for (var lj = 0; lj < post.labels.length; lj++) {
          var lab = post.labels[lj];
          var ln = doc.createElement('span');
          ln.setAttribute('class', 'Label LabelName');
          ln.setAttribute('style', 'background-color:' + (colorDict[lab] || '#666'));
          ln.textContent = lab;
          listLabels.appendChild(ln);
        }
        var lt = doc.createElement('span');
        lt.setAttribute('class', 'Label LabelTime');
        lt.setAttribute('style', 'background-color:' + (post.dateLabelColor || '#666'));
        lt.textContent = post.createdDate || '';
        listLabels.appendChild(lt);
        item.appendChild(center);
        item.appendChild(listLabels);
        wrap.appendChild(item);
        sideNav.appendChild(wrap);
      }
      applyFromHash();
    };
    req.onerror = function () {};
    req.send();
  }

  function navigateViaPjax(html, url, push) {
    var newDoc = new DOMParser().parseFromString(html, 'text/html');
    var nh = newDoc.getElementById('header');
    var nc = newDoc.getElementById('content');
    var nf = newDoc.getElementById('footer');
    var ch = doc.getElementById('header');
    var cc = doc.getElementById('content');
    var cf = doc.getElementById('footer');
    if (!nh || !nc || !ch || !cc) { location.href = url; return; }

    if (push) {
      try { history.pushState({ animePjax: true }, '', url); } catch (e) {}
    }
    pjaxCurrentKey = location.pathname + location.search;

    var icons = parseIconListFromHtml(html);
    if (icons) window.IconList = icons;
    var rm = html.match(/script\.setAttribute\("repo","([^"]+)"\)/);
    if (rm) window.__animeCommentRepo = rm[1];
    var sm = html.match(/var startSite=new Date\("([^"]*)"\)/);
    if (sm) window.__animePjaxStartSite = sm[1];

    // 同步页面级 <style>（Gmeek 的文章/标签/首页样式不同）
    [].forEach.call(doc.head.querySelectorAll('style'), function (s) { if (s.parentNode) s.parentNode.removeChild(s); });
    [].forEach.call(newDoc.head.querySelectorAll('style'), function (s) { doc.head.appendChild(doc.importNode(s, true)); });
    [].forEach.call(newDoc.head.querySelectorAll('link[rel="stylesheet"]'), function (l) {
      var href = l.getAttribute('href');
      if (!href) return;
      var exists = false;
      [].forEach.call(doc.head.querySelectorAll('link[rel="stylesheet"]'), function (cl) {
        if (cl.getAttribute('href') === href) exists = true;
      });
      if (!exists) doc.head.appendChild(doc.importNode(l, true));
    });
    var nd = newDoc.querySelector('meta[name="description"]');
    var cd = doc.querySelector('meta[name="description"]');
    if (nd && cd) cd.setAttribute('content', nd.getAttribute('content') || '');
    if (newDoc.title) doc.title = newDoc.title;

    var lb = doc.querySelector('.anime-lightbox');
    if (lb) lb.remove();
    doc.body.style.overflow = '';
    hideProgress();
    window.__animeTagApplyHash = null;

    function prep(node) {
      var n = doc.importNode(node, true);
      [].forEach.call(n.querySelectorAll('script'), function (s) {
        if (s.parentNode) s.parentNode.removeChild(s);
      });
      return n;
    }
    ch.parentNode.replaceChild(prep(nh), ch);
    cc.parentNode.replaceChild(prep(nc), cc);
    if (nf && cf) cf.parentNode.replaceChild(prep(nf), cf);
    if (window.utterancesLoad !== undefined) window.utterancesLoad = 0;

    // 关掉平滑滚动后再瞬间回到顶部
    var prevSB = doc.documentElement.style.scrollBehavior;
    doc.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    doc.documentElement.style.scrollBehavior = prevSB;

    enhanceHeader();
    enhanceIndex();
    enhanceTag();
    enhancePost();
    initTagRuntime();
    initFooter();
    applyGmeekIcons();

    var targetHash = '';
    try { targetHash = new URL(url, location.href).hash; } catch (e) {}
    if (targetHash && !doc.getElementById('taglabel')) {
      try {
        var target = doc.getElementById(decodeURIComponent(targetHash.slice(1)));
        if (target && target.scrollIntoView) target.scrollIntoView();
      } catch (e) {}
    }
  }

  function pjaxLoad(url, push) {
    var target;
    try { target = new URL(url, location.href); } catch (e) { location.href = url; return; }
    var seq = ++pjaxSeq;
    fetch(target.href, { credentials: 'same-origin', cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (html) {
        if (seq !== pjaxSeq) return;
        navigateViaPjax(html, target.href, push);
      })
      .catch(function () {
        if (seq === pjaxSeq) location.href = target.href;
      });
  }

  function preparePjax() {
    detectStartSite();
    detectCommentRepo();
    if (!window.openComments) window.openComments = openCommentsPjax;
    window.__animeNavigate = function (url) { pjaxLoad(url, true); };

    doc.addEventListener('click', function (ev) {
      if (ev.defaultPrevented) return;
      if (ev.button != null && ev.button !== 0) return;
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a) return;
      if (a.hasAttribute('download') || a.hasAttribute('data-no-pjax')) return;
      var tgt = a.getAttribute('target');
      if (tgt && tgt !== '_self') return;
      var raw = a.getAttribute('href');
      if (!raw || /^#/.test(raw) || /^(javascript|mailto|tel):/i.test(raw)) return;
      var u;
      try { u = new URL(a.href, location.href); } catch (e) { return; }
      if (u.origin !== location.origin) return;
      var p = u.pathname;
      var rootNoSlash = ROOT.replace(/\/$/, '');
      var isHtml = /\.html?$/i.test(p) || p === '/' || p === rootNoSlash || p === rootNoSlash + '/' || /\/$/.test(p);
      if (!isHtml) return;
      var same = (u.pathname + u.search === location.pathname + location.search);
      if (same && u.hash) return;
      ev.preventDefault();
      pjaxLoad(u.href, !same);
    });

    window.addEventListener('popstate', function () {
      var u;
      try { u = new URL(location.href); } catch (e) { return; }
      if (u.pathname + u.search === pjaxCurrentKey) {
        if (window.__animeTagApplyHash) window.__animeTagApplyHash();
        return;
      }
      pjaxLoad(location.href, false);
    });

    window.addEventListener('hashchange', function () {
      if (window.__animeTagApplyHash) window.__animeTagApplyHash();
    });
  }

  /* ------------------------------------------------------------------ 启动 */
  var booted = false;

  function boot() {
    if (booted) return;
    booted = true;

    initBg();
    updateThemeMeta();
    watchTheme();

    enhanceHeader();
    enhanceIndex();
    enhanceTag();
    enhancePost();

    buildDock();
    buildMascot();
    initMusic();
    initPetals();
    initCursor();
    initClickBurst();
    initEasterEgg();
    preparePjax();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // 暴露少量接口，方便在控制台调试
  window.ANIME = {
    config: CFG,
    toast: showToast,
    quote: showQuote,
    background: cycleBg,
    random: randomPost,
    burst: burst,
    music: musicApi
  };
})();
