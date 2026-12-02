/* 渲染逻辑：不依赖任何框架 */
(function () {
  const data = window.SITE_DATA || { works: [] };
  const grid = document.getElementById('work-grid');

  if (grid) {
    var works = data.works || [];
    if (works.length === 0) {
      grid.innerHTML = '<p class="empty-tip">暂无作品，请在 assets/js/data.js 的 works 数组中填写。</p>';
    } else {
      grid.innerHTML = works.map(function (item) {
        return [
          '<article class="card">',
            '<span class="card-tag">' + (item.tag || '项目') + '</span>',
            '<h3>' + (item.title || '未命名项目') + '</h3>',
            '<p>' + (item.desc || '') + '</p>',
            '<a class="card-link" href="' + (item.link || '#') + '">查看详情 →</a>',
          '</article>'
        ].join('');
      }).join('');
    }
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const contact = document.getElementById('contact-link');
  if (contact && data.contactEmail) contact.href = 'mailto:' + data.contactEmail;
})();
