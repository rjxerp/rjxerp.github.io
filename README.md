# Ai先知局 · 作品展示站

纯静态作品展示站，无需框架、无需构建、无需后端。作品由 `assets/js/data.js` 驱动，可用本地作品管理器可视化编辑。站点通过 GitHub Pages 发布，仓库：`https://github.com/rjxerp/rjxerp.github.io.git`（发布分支 `main`）。

## 主要功能

| 功能 | 说明 |
|---|---|
| 作品展示 | 作品卡片由 `data.js` 的 `works` 数组自动生成，含分类标签、标题、简介、源码链接、封面 |
| 搜索与筛选 | 作品工具条支持按名称/简介/分类搜索，按 `tag` 分类筛选，实时显示结果数 |
| 多封面预览 | 每张作品最多 8 张封面；单击封面打开预览层，支持左右按钮、方向键、缩略图条、触屏滑动切换 |
| 联系入口 | 发邮件（`mailto:`）、复制微信号按钮，点击后弹出提示气泡 |
| 作品管理 | 双击打开 `tools/works-admin.html` 本地可视化编辑，不联网、无权限校验；编辑自动存本机草稿（刷新不丢），可「写回 data.js」直接覆盖本地文件或导出后覆盖；站点页面不设管理入口 |

当前 `works` 数组共 **9 个作品**（分类：Web应用、内容创作、桌面应用、VBA代码）。

## 安装与运行

**本地预览（最简路径）**
1. 确保已安装 Python 3（或用任意静态服务器）
2. 在本目录打开命令行，执行 `python -m http.server 8000`
3. 浏览器访问 `http://localhost:8000/`，即可看到完整站点

> 直接双击 `index.html` 也能打开页面，但部分浏览器会因本地文件协议限制导致 `data.js` 加载异常；推荐用上面的本地服务器方式。

**发布到 GitHub Pages**
1. 本目录文件同步到仓库 `rjxerp.github.io` 的 `main` 分支
2. GitHub Pages 从 `main` 分支根目录发布（仓库名即站点域名 `rjxerp.github.io`）
3. 推送后等待部署生效（通常数十分钟），访问 `https://rjxerp.github.io/`

## 使用示例

**改作品数据（最快）**
直接编辑 `assets/js/data.js`，修改 `works` 数组中的对象，保存后刷新页面生效：

```js
{
  tag: "桌面应用",
  title: "作品名称",
  desc: "介绍这个作品做了什么、解决什么问题（不限字数）。",
  link: "https://github.com/…",
  cover: "assets/covers/bill-manager.webp",
  covers: [
    { src: "assets/covers/bill-manager.webp", alt: "主界面" },
    "assets/covers/bill-manager-2.webp"
  ],
  coverAlt: "账单管理系统信用卡台账界面"
}
```

字段说明：

| 字段 | 必填 | 说明 |
|---|---|---|
| `tag` | 是 | 分类标签，同时决定程序化封面样式 |
| `title` | 是 | 作品名称 |
| `desc` | 是 | 作品简介，不限字数（卡片显示 3 行，超出部分点「详细介绍↗」弹窗看全文） |
| `link` | 否 | 详情/源码链接；留空则显示「作品链接 →」但不跳转 |
| `cover` | 否 | 兼容旧版的主封面，等同 `covers[0]` |
| `covers` | 否 | 多张封面路径数组，第一张为主封面，最多 8 张 |
| `coverAlt` | 否 | 封面替代文字（无障碍） |

**用作品管理器（推荐）**
1. 双击打开 `tools/works-admin.html`（纯本地、不联网；站点页面不设管理入口）
2. 左侧选作品，或点「＋ 新增」；右侧修改字段（作品简介不限字数，输入时自动存为本机浏览器草稿，刷新或关页面都不丢）
3. 「封面图片」区可添加/删除/排序多张封面，支持拖拽上传；新图片可点「下载新增的图片文件」取回
4. 点右上角「写回 data.js」，在浏览器保存框里选中 `assets/js/data.js` 直接覆盖即生效；也可「导出 data.js」下载文件后手动覆盖，或「复制 data.js」到剪贴板
5. 点「撤销全部修改」会重新读取 `assets/js/data.js` 并清除本机草稿

**换封面图片**
1. 将 WebP 图片（建议 16:9、单张 ≤150KB；也兼容 PNG/JPG）放入 `assets/covers/`
2. 文件名须与 `data.js` 中引用完全一致（大小写、连字符敏感）
3. 在作品管理器或 `data.js` 中填入路径 `assets/covers/文件名.webp`

## 目录结构

```
rjxerp.github.io-main/
├── index.html                 主页：作品展示、搜索筛选、联系
├── README.md                  本说明文档
├── assets/
│   ├── css/style.css          全站样式（手作风 + 极简，CSS 变量集中定义）
│   ├── js/data.js             作品数据与联系邮箱（日常维护只需改这里）
│   ├── js/main.js             交互逻辑：渲染、搜索、筛选、预览、复制微信号
│   ├── logo.png               站点 Logo 源图（1024×1024 PNG）
│   ├── logo-small.png         页眉品牌位用图（84×84，2× 适配 42px 显示）
│   ├── favicon.png            浏览器图标（64×64，由 logo 缩放）
│   └── covers/                作品封面图目录（45 个 WebP 文件）
└── tools/
    └── works-admin.html       本地作品管理器（可视化编辑并导出 data.js）
```

## 配置说明

| 配置项 | 位置 | 说明 |
|---|---|---|
| 联系邮箱 | `assets/js/data.js` → `contactEmail` | 发邮件按钮的 `mailto:` 地址 |
| 微信号 | `index.html` → `#wechat-link` 的 `data-wechat` | 复制微信号按钮的目标值 |
| 作品管理器入口 | 双击打开 `tools/works-admin.html` | 站点页面不设入口；纯本地、无权限校验，改动自动存本机草稿，需写回或导出覆盖 `data.js` 才生效 |
| 作品数据 | `assets/js/data.js` → `works` | 增删作品、改标题简介分类链接 |
| 配色与网格 | `assets/css/style.css` → `:root` | 纸白 `#FBFAF8` / 墨黑 `#141414` / 朱砂红 `#C8322A` / 靛青 `#2F4A6E`；12 栏，版心 1128px，断点 600/900/1200/1600，8pt 间距 |
| 资源版本号 | `index.html` → CSS/JS 引用后的 `?v=` | 更新静态文件后若无变化，改版本号强制刷新缓存 |

## 站点目录

| 用途               | 路径                                                          | 说明                                                    |
| ---------------- | ----------------------------------------------------------- | ----------------------------------------------------- |
| 静态站点（当前目录，可直接部署） | `F:\AiXianZhiJu-Web\rjxerp.github.io-main`         | `index.html` + `assets/` + `tools/`，纯 HTML/CSS/JS，无依赖 |

## Logo

- 当前使用：`assets/logo.png`（本目录内，用作页面品牌图；浏览器图标用 `assets/favicon.png`）
- 更换 Logo 时替换本目录副本即可；页面引用位于 `index.html` 的 `<link rel="icon">` 与 `<img class="brand-logo">`。
- 若替换 Logo，建议同步重新导出一版 64×64 的 `favicon.png`。

## 视觉规范（Ardot 对齐）

| 维度 | 对齐内容 |
|---|---|
| 设计体系 | 腾讯设计 Ardot · Editorial Paper（纸白 `#FBFAF7` / 墨黑 `#1A1A1A` / 印红 `#C0392B` / 细线 `#E8E5DE`、`#D6D2C8`） |
| 字体角色 | 标题衬线（DM Serif Display / Source Serif 4 → Georgia 回退）、正文无衬线（Inter Tight → 系统字体回退）、技术标记等宽（JetBrains Mono → 系统等宽回退）；不加载外部字体，保持零依赖 |
| 构图与层级 | 非对称 Hero（左 7 栏正文 + 右 5 栏作品索引）、12 栏网格、8pt 间距、圆角 0～2px、单一强调色、阴影带纸面色相；标题克制在 56–68px，靠字重与对比建立层级 |
| 响应式与交互 | 600–899px 保留双列紧凑作品索引；筛选按钮触控热区移动端 ≥40px；提示气泡与右下角皮肤入口避让；保留 4 套皮肤与全部原有功能 |

## 技术说明

- 前端：纯静态 HTML/CSS/JS，无框架、无构建步骤，无后端服务
- 设计：手作风 + 极简主义，对齐 Ardot Editorial Paper 规范，配色见上表，圆角 0～2px
- 数据：作品集中在 `assets/js/data.js`，「公开项目」数量由 `works` 数组长度自动带出
- 封面：`covers` 数组多张兼容旧版单张 `cover`；预览层支持左右切换；图片统一 WebP 以控制体积
- 作品管理：`tools/works-admin.html` 本地可视化编辑并导出 `data.js`（不联网、无依赖、无鉴权）；编辑内容自动存 localStorage 草稿，支持直接写回本地文件
- 管理入口：站点页面不设入口，管理器需双击 `tools/works-admin.html` 本地打开；非权限控制，请勿在公开设备修改数据
- 简介展示：`desc` 不限字数，卡片固定 3 行截断，真截断时才显示「详细介绍↗」按钮，点击由弹窗展示全文（× / Esc / 点遮罩关闭，卡片状态不变）
- 无障碍：三个弹层均有焦点陷阱与背景 `aria-hidden`，支持 Esc 与键盘操作
- 发布：GitHub Pages，从 `main` 分支根目录发布
