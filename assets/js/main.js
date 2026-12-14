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

        /* 封面：程序化为默认；有 item.cover 时用真实截图覆盖 */
        var cover = el('div', 'card-cover card-cover--' + motifOf(tag));
        cover.appendChild(el('span', 'cover-num', ('0' + (index + 1)).slice(-2)));
        if (item.cover) {
          // 有真实截图：保留 img 的 alt 供读屏，不做 aria-hidden
          var img = el('img', 'cover-img');
          img.src = item.cover;
          img.alt = item.coverAlt || ((item.title || '作品') + ' 界面截图');
          img.loading = 'lazy';
          cover.appendChild(img);
        } else {
          // 纯装饰图形：不进辅助技术与 Tab 顺序
          cover.setAttribute('aria-hidden', 'true');
          cover.appendChild(el('span', 'cover-art'));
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

  /* ---------- 2. 年份 & 联系邮箱 ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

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
    toastTimer = setTimeout(function () { toast.classList.remove('is-show'); }, 2200);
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
