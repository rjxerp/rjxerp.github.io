/* ============================================================
   Ai先知局 · 渲染与交互（不依赖任何框架）
   说明：
   - 作品仍由 data.js 驱动，维护方式不变
   - 用 DOM API + textContent 渲染，避免尖括号文案被当成 HTML 标签吞掉
   ============================================================ */
(function () {
  'use strict';

  var data = window.SITE_DATA || { works: [] };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 小工具：创建元素并安全写入文本 */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  /* 封面母题：Web→M1，内容/流水线→M3，其余→M2 */
  function motifOf(tag) {
    var t = String(tag || '');
    if (/web|网站|网页|小程序/i.test(t)) return 'm1';
    if (/流水线|内容|创作|技能|ai/i.test(t)) return 'm3';
    return 'm2';
  }

  /* ============================================================
     封面多图解析（向后兼容旧的单张 cover）
     优先读 covers 数组；没有则回退到单张 cover。
     兼容三种写法：
       covers: ["a.png", "b.png"]            —— 纯路径数组
       covers: [{src:"a.png", alt:"…"}]       —— 带说明的对象数组
       cover: "a.png"                        —— 旧版单张
     ============================================================ */
  function coversOf(item) {
    var out = [];
    if (item && Array.isArray(item.covers)) {
      item.covers.forEach(function (c) {
        if (typeof c === 'string' && c) {
          out.push({ src: c, alt: '' });
        } else if (c && typeof c === 'object' && c.src) {
          out.push({ src: c.src, alt: c.alt || '' });
        }
      });
    }
    if (!out.length && item && item.cover) out.push({ src: item.cover, alt: '' });
    return out;
  }

  /* 封面 alt 文本：优先用每张自带的说明，其次 coverAlt，最后按标题+序号推导 */
  function coverAltOf(item, index, total) {
    var list = coversOf(item);
    var own = list[index] && list[index].alt;
    if (own) return own;
    var base = (item && item.coverAlt) || ((item && item.title ? item.title : '作品') + ' 界面截图');
    return total > 1 ? base + '（' + (index + 1) + '/' + total + '）' : base;
  }

  /* ============================================================
     0. 封面放大预览层（lightbox）
     — 桌面端双击封面打开，触屏单击打开（双击手势会与系统缩放冲突）
     — 键盘：Tab 到封面 → Enter / 空格 打开
     — 关闭：关闭按钮 / 点击遮罩 / Esc；关闭后焦点回到触发元素
     ============================================================ */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCap = document.getElementById('lightbox-caption');
  var lbErr = document.getElementById('lightbox-error');
  var lbClose = document.getElementById('lightbox-close');
  var lbPrev = document.getElementById('lightbox-prev');
  var lbNext = document.getElementById('lightbox-next');
  var lbThumbs = document.getElementById('lightbox-thumbs');
  var lbCount = document.getElementById('lightbox-count');
  var lbTrigger = null;
  var lbScrollY = 0;
  var lbOpenedAt = 0;
  var lbList = [];        /* 当前作品的封面列表 [{src, alt}] */
  var lbIndex = 0;
  var lbCaption = '';
  /* 桌面端（有精确指针）走双击，触屏走单击 */
  var hasFinePointer = !window.matchMedia || window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 渲染当前这一张：更新图片、说明、计数、缩略图高亮、左右按钮显隐 */
  function renderLb() {
    if (!lbImg) return;
    var cur = lbList[lbIndex];
    if (!cur) return;

    lbImg.classList.remove('is-error');
    lbImg.alt = cur.alt || '';
    lbImg.src = cur.src;
    if (lbErr) lbErr.hidden = true;
    if (lbCap) lbCap.textContent = lbCaption;
    if (lbCount) lbCount.textContent = (lbIndex + 1) + ' / ' + lbList.length;

    var multi = lbList.length > 1;
    if (lbPrev) lbPrev.hidden = !multi;
    if (lbNext) lbNext.hidden = !multi;
    if (lbThumbs) {
      lbThumbs.hidden = !multi;
      var items = lbThumbs.children;
      for (var i = 0; i < items.length; i++) {
        items[i].setAttribute('aria-selected', i === lbIndex ? 'true' : 'false');
        items[i].classList.toggle('is-current', i === lbIndex);
      }
    }
  }

  function gotoLb(step) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + step + lbList.length) % lbList.length;
    renderLb();
  }

  function openLightbox(list, caption, trigger) {
    if (!lightbox || !lbImg) return;
    lbTrigger = trigger || null;
    lbScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    lbOpenedAt = Date.now();
    lbCaption = caption || '';
    lbList = Array.isArray(list) ? list : [];
    lbIndex = 0;

    /* 缩略图条只建一次，之后仅切换高亮 */
    if (lbThumbs) {
      lbThumbs.textContent = '';
      lbList.forEach(function (it, i) {
        var b = el('button', 'lightbox-thumb');
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', 'false');
        b.title = it.alt || ('第 ' + (i + 1) + ' 张');
        var t = el('img', 'lightbox-thumb-img');
        t.src = it.src;
        t.alt = '';
        t.loading = 'lazy';
        b.appendChild(t);
        b.addEventListener('click', function () {
          lbIndex = i;
          renderLb();
        });
        lbThumbs.appendChild(b);
      });
    }

    renderLb();
    lightbox.hidden = false;
    document.documentElement.classList.add('is-locked');
    document.body.classList.add('is-locked');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.documentElement.classList.remove('is-locked');
    document.body.classList.remove('is-locked');
    lbImg.src = '';
    lbList = [];
    if (lbThumbs) lbThumbs.textContent = '';
    /* 锁定滚动会重置位置，这里还原到打开前的位置 */
    if (lbScrollY) {
      try { window.scrollTo({ top: lbScrollY, left: 0, behavior: 'instant' }); }
      catch (err) { window.scrollTo(0, lbScrollY); }
    }
    if (lbTrigger && typeof lbTrigger.focus === 'function') lbTrigger.focus();
    lbTrigger = null;
  }

  if (lightbox) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { gotoLb(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { gotoLb(1); });
    /* 点击遮罩关闭：点在图片/说明文字上不关闭；
       刚打开的 300ms 内忽略，避免双击/双触的第二次点击把窗口秒关 */
    lightbox.addEventListener('click', function (e) {
      if (e.target !== lightbox) return;
      if (Date.now() - lbOpenedAt < 300) return;
      closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        gotoLb(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        gotoLb(1);
      }
    });
    if (lbImg) {
      lbImg.addEventListener('load', function () {
        lbImg.classList.remove('is-error');
        if (lbErr) lbErr.hidden = true;
      });
      lbImg.addEventListener('error', function () {
        lbImg.classList.add('is-error');
        lbImg.alt = '封面图片加载失败';
        if (lbErr) lbErr.hidden = false;
      });
    }
    /* 触屏左右滑动切换图片 */
    var touchX = 0;
    var touchY = 0;
    lightbox.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      if (lbList.length < 2 || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchX;
      var dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) gotoLb(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* 打开某个作品的封面；无封面 / 封面已损坏时给出明确提示 */
  function previewCover(cover, item) {
    var list = coversOf(item);
    var img = cover.querySelector('img.cover-img');
    if (!img || !list.length) {
      showToast(item && item.cover ? '封面加载失败，暂时无法预览' : '该作品暂无封面图');
      return;
    }
    /* 补全每张图的 alt 文本 */
    list = list.map(function (c, i) {
      return { src: c.src, alt: coverAltOf(item, i, list.length) };
    });
    var caption = (item.title || '未命名项目') + (item.tag ? ' · ' + item.tag : '');
    openLightbox(list, caption, cover);
  }

  /* ---------- 1. 渲染作品列表 ---------- */
  var grid = document.getElementById('work-grid');
  if (grid) {
    var works = Array.isArray(data.works) ? data.works : [];

    if (works.length === 0) {
      grid.appendChild(el('p', 'empty-tip', '暂无作品，请在 assets/js/data.js 的 works 数组中填写。'));
    } else {
      var frag = document.createDocumentFragment();

      works.forEach(function (item, index) {
        var card = el('article', 'card reveal');
        // 交错入场延迟（每行 3 列，取模避免延迟累加过长）
        card.style.transitionDelay = (index % 3) * 80 + 'ms';

        var tag = item.tag || '项目';

        /* 封面：多图取第一张作主封面；没有则回退程序化母题 */
        var coverList = coversOf(item);
        var cover = el('div', 'card-cover card-cover--' + motifOf(tag));
        cover.appendChild(el('span', 'cover-num', ('0' + (index + 1)).slice(-2)));
        if (coverList.length) {
          // 有真实截图：保留 img 的 alt 供读屏，不做 aria-hidden
          var img = el('img', 'cover-img');
          img.src = coverList[0].src;
          img.alt = coverAltOf(item, 0, coverList.length);
          img.loading = 'lazy';

          /* 封面加载失败：撤掉破图、换成占位文案，同时取消可预览状态 */
          img.addEventListener('error', function () {
            cover.classList.add('is-broken');
            if (img.parentNode) img.parentNode.removeChild(img);
            cover.appendChild(el('span', 'cover-fallback', '封面加载失败'));
            cover.removeAttribute('role');
            cover.removeAttribute('tabindex');
            cover.removeAttribute('title');
          });
          cover.appendChild(img);

          /* 多图角标：右下角提示共几张 */
          if (coverList.length > 1) {
            cover.appendChild(el('span', 'cover-count', String(coverList.length)));
          }

          /* 可预览：键盘可达 + 桌面双击 / 触屏单击 */
          cover.setAttribute('role', 'button');
          cover.setAttribute('tabindex', '0');
          cover.setAttribute('aria-label', '放大预览：' + (item.title || '作品') + ' 封面' +
            (coverList.length > 1 ? '（共 ' + coverList.length + ' 张）' : ''));
          cover.title = coverList.length > 1 ? '双击放大预览（可左右切换）' : '双击放大预览';
          cover.addEventListener('dblclick', function (e) {
            e.preventDefault();
            previewCover(cover, item);
          });
          cover.addEventListener('click', function () {
            /* 触屏没有可靠的双击手势，用单击打开；桌面端单击保持无行为 */
            if (!hasFinePointer) previewCover(cover, item);
          });
          cover.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
              e.preventDefault();
              previewCover(cover, item);
            }
          });
        } else {
          // 纯装饰图形：不进辅助技术与 Tab 顺序
          cover.setAttribute('aria-hidden', 'true');
          cover.appendChild(el('span', 'cover-art'));
          /* 没有封面可放大，但也要给明确反馈，而不是毫无反应 */
          cover.addEventListener('dblclick', function (e) {
            e.preventDefault();
            showToast('该作品暂无封面图');
          });
          cover.addEventListener('click', function () {
            if (!hasFinePointer) showToast('该作品暂无封面图');
          });
        }
        card.appendChild(cover);

        var body = el('div', 'card-body');
        body.appendChild(el('span', 'card-tag', tag));
        body.appendChild(el('h3', '', item.title || '未命名项目'));
        body.appendChild(el('p', '', item.desc || ''));

        var link = el('a', 'card-link');
        link.href = item.link || '#';
        var isExternal = link.href !== '#' && /^https?:\/\//i.test(link.href);
        if (isExternal) {
          // 新标签打开：即使外链加载慢，当前页面也不会白屏
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.title = '将在新标签打开作品源码';
          link.setAttribute('aria-label', '查看详情：' + (item.title || '未命名项目') + '（在新标签打开）');
        }
        link.appendChild(document.createTextNode('查看详情 '));
        // ↗ 为通用的「新窗口/外链」符号，给用户视觉提示
        var arrow = el('span', 'arrow', isExternal ? '↗' : '→');
        arrow.setAttribute('aria-hidden', 'true');
        link.appendChild(arrow);
        link.addEventListener('click', function () {
          if (isExternal) showToast('已在新标签打开，若加载缓慢请稍候');
        });
        body.appendChild(link);

        card.appendChild(body);
        frag.appendChild(card);
      });

      grid.appendChild(frag);
    }
  }

  /* ---------- 1b. Hero 作品索引（与作品区同源，自动增减） ---------- */
  var idxList = document.getElementById('hero-index-list');
  var idxCount = document.getElementById('hero-index-count');
  if (idxList) {
    var idxWorks = Array.isArray(data.works) ? data.works : [];

    if (idxCount) idxCount.textContent = ('0' + idxWorks.length).slice(-2);

    idxWorks.forEach(function (item, index) {
      var li = el('li', 'hero-index-item');
      var link = el('a', 'hero-index-link');

      var target = item.link || '#';
      link.href = target;
      if (target !== '#' && /^https?:\/\//i.test(target)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }

      var no = el('span', 'hero-index-no', ('0' + (index + 1)).slice(-2));
      no.setAttribute('aria-hidden', 'true'); /* 编号对读屏是噪音，隐藏 */
      link.appendChild(no);
      link.appendChild(el('span', 'hero-index-name', item.title || '未命名项目'));
      link.appendChild(el('span', 'hero-index-tag', item.tag || ''));

      li.appendChild(link);
      idxList.appendChild(li);
    });
  }

  /* ---------- 1c. 作品搜索 + 分类筛选 ---------- */
  var toolbar = document.getElementById('work-toolbar');
  var searchInput = document.getElementById('work-search');
  var searchClear = document.getElementById('work-search-clear');
  var filterGroup = document.getElementById('work-filters');
  var countText = document.getElementById('work-count');
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.card')) : [];

  if (grid && cards.length) {
    var allWorks = Array.isArray(data.works) ? data.works : [];

    /* 分类清单：作品 tag 去重，按出现顺序 */
    var tagList = [];
    allWorks.forEach(function (item) {
      var t = item.tag || '项目';
      if (tagList.indexOf(t) === -1) tagList.push(t);
    });

    var filterState = { kw: '', tag: '全部' };

    /* 标题高亮：拆成文本节点 + <mark>，不用 innerHTML */
    function renderTitle(h3, title, kw) {
      if (!h3) return;
      h3.textContent = '';
      if (!kw) {
        h3.textContent = title;
        return;
      }
      var lower = title.toLowerCase();
      var pos = 0;
      var idx = lower.indexOf(kw, pos);
      while (idx !== -1) {
        if (idx > pos) h3.appendChild(document.createTextNode(title.slice(pos, idx)));
        var mark = document.createElement('mark');
        mark.textContent = title.slice(idx, idx + kw.length);
        h3.appendChild(mark);
        pos = idx + kw.length;
        idx = lower.indexOf(kw, pos);
      }
      if (pos < title.length) h3.appendChild(document.createTextNode(title.slice(pos)));
    }

    /* 空状态：筛选无结果时出现 */
    var emptyTip = el('p', 'empty-tip work-empty');
    emptyTip.hidden = true;
    var emptyText = el('span', '', '没有匹配的作品，试试换个关键词或清除筛选。');
    var emptyBtn = el('button', 'work-reset', '清除筛选');
    emptyBtn.type = 'button';
    emptyTip.appendChild(emptyText);
    emptyTip.appendChild(emptyBtn);
    grid.appendChild(emptyTip);

    function resetAll() {
      filterState.kw = '';
      filterState.tag = '全部';
      if (searchInput) searchInput.value = '';
      if (searchClear) searchClear.hidden = true;
      Array.prototype.forEach.call(filterGroup ? filterGroup.querySelectorAll('.work-filter') : [], function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-filter') === '全部' ? 'true' : 'false');
      });
      applyFilter();
      if (searchInput) searchInput.focus();
    }

    function applyFilter() {
      var kw = filterState.kw.trim().toLowerCase();
      var shown = 0;

      cards.forEach(function (card, i) {
        var item = allWorks[i] || {};
        var haystack = ((item.title || '') + ' ' + (item.desc || '') + ' ' + (item.tag || '')).toLowerCase();
        var okKeyword = !kw || haystack.indexOf(kw) !== -1;
        var okTag = filterState.tag === '全部' || (item.tag || '项目') === filterState.tag;
        var ok = okKeyword && okTag;

        card.hidden = !ok;
        if (ok) {
          shown++;
          /* 过滤后立即可见：卡片可能尚未滚动进入视口，
             不能等 IntersectionObserver，否则筛选出来的结果看起来是空白 */
          card.classList.add('is-visible');
          renderTitle(card.querySelector('h3'), item.title || '未命名项目', kw);
        }
      });

      emptyTip.hidden = shown !== 0;

      if (countText) {
        countText.textContent = '显示 ' + shown + ' / ' + cards.length + ' 个项目';
      }
      if (searchClear) searchClear.hidden = !filterState.kw;
    }

    /* 筛选按钮：全部 + 各分类 */
    if (filterGroup) {
      ['全部'].concat(tagList).forEach(function (label) {
        var btn = el('button', 'work-filter', label);
        btn.type = 'button';
        btn.setAttribute('data-filter', label);
        btn.setAttribute('aria-pressed', label === '全部' ? 'true' : 'false');
        btn.addEventListener('click', function () {
          filterState.tag = label;
          Array.prototype.forEach.call(filterGroup.querySelectorAll('.work-filter'), function (b) {
            b.setAttribute('aria-pressed', b.getAttribute('data-filter') === label ? 'true' : 'false');
          });
          applyFilter();
        });
        filterGroup.appendChild(btn);
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        filterState.kw = searchInput.value;
        applyFilter();
      });
      /* Esc 快速清空 */
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && searchInput.value) {
          e.preventDefault();
          searchInput.value = '';
          filterState.kw = '';
          applyFilter();
        }
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        filterState.kw = '';
        applyFilter();
        if (searchInput) searchInput.focus();
      });
    }

    emptyBtn.addEventListener('click', resetAll);

    if (toolbar) toolbar.hidden = false;
    applyFilter();
  }

  /* ---------- 2. 年份 & 联系邮箱 ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- 2a. 作品数同步到「关于」数据面板 ---------- */
  /* 数量由 data.js 的 works 数组自动带出，避免手写数字与实际条目脱节 */
  var statWorks = document.getElementById('stat-works');
  if (statWorks) {
    var worksCount = Array.isArray(data.works) ? data.works.length : 0;
    statWorks.textContent = String(worksCount);
  }

  var contact = document.getElementById('contact-link');
  if (contact && data.contactEmail) contact.href = 'mailto:' + data.contactEmail;

  /* ---------- 2b. 发微信：复制微信号 ---------- */
  var wechatBtn = document.getElementById('wechat-link');
  var toast = document.getElementById('copy-toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-show'); }, 3200);
  }

  // 降级方案：老浏览器用临时 textarea + execCommand 复制
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (wechatBtn) {
    wechatBtn.addEventListener('click', function () {
      var wechat = wechatBtn.getAttribute('data-wechat') || '';
      if (!wechat) return;

      function done(ok) {
        showToast(ok ? ('微信号已复制：' + wechat) : ('微信号：' + wechat));
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(wechat).then(function () {
          done(true);
        }, function () {
          done(legacyCopy(wechat));
        });
      } else {
        done(legacyCopy(wechat));
      }
    });
  }

  /* ---------- 3. 滚动入场动画 ---------- */
  var revealTargets = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    // 降级：不支持观察器或用户偏好减少动效时，直接显示
    Array.prototype.forEach.call(revealTargets, function (node) {
      node.classList.add('is-visible');
    });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // 只入场一次，避免反复闪烁
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    Array.prototype.forEach.call(revealTargets, function (node) {
      observer.observe(node);
    });
  }

  /* ---------- 4. 导航高亮 + 顶栏阴影 ---------- */
  var header = document.querySelector('.site-header');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks.map(function (a) {
    var href = a.getAttribute('href');
    return href && href.charAt(0) === '#' ? document.getElementById(href.slice(1)) : null;
  }).filter(Boolean);

  function onScroll() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;

    if (header) header.classList.toggle('is-scrolled', scrollY > 10);

    if (sections.length === 0) return;

    // 以视口上方 30% 处作为判定线，决定当前高亮区块
    var marker = scrollY + window.innerHeight * 0.3;
    var currentId = '';
    sections.forEach(function (section) {
      if (section.offsetTop <= marker) currentId = section.id;
    });

    navLinks.forEach(function (a) {
      var isActive = a.getAttribute('href') === '#' + currentId;
      a.classList.toggle('is-active', isActive);
      if (isActive) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  // requestAnimationFrame 节流，滚动更顺滑
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });

  onScroll();
})();
