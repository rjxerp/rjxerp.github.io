# Ai先知局 · 作品展示站

纯静态作品展示站，无需框架、无需构建、无需后端。作品由 `assets/js/data.js` 驱动，可用本地作品管理器可视化编辑。站点通过 GitHub Pages 发布，仓库：`https://github.com/rjxerp/rjxerp.github.io.git`（发布分支 `main`）。

## 主要功能

| 功能 | 说明 |
|---|---|
| 作品展示 | 作品卡片由 `data.js` 的 `works` 数组自动生成，含分类标签、标题、简介、源码链接、封面 |
| 搜索与筛选 | 作品工具条支持按名称/简介/分类搜索，按 `tag` 分类筛选，实时显示结果数 |
| 多封面预览 | 每张作品最多 8 张封面；双击封面（移动端单击）打开预览层，支持左右按钮、方向键、缩略图条、触屏滑动切换 |
| 联系入口 | 发邮件（`mailto:`）、复制微信号按钮，点击后弹出提示气泡 |
| 作品管理 | `tools/works-admin.html` 本地可视化编辑，不联网，导出 `data.js` 后覆盖即生效 |
| 管理入口 | 页脚「网站管理」链接，点击后需通过密码校验层才跳转到作品管理器（前端校验，仅防误点，非真实权限控制） |

当前 `works` 数组共 **8 个作品**（分类：Web应用、内容创作、桌面应用、VBA代码）。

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
  desc: "一句话介绍这个作品做了什么。",
  link: "https://github.com/…",
  cover: "assets/covers/bill-manager.png",
  covers: [
    { src: "assets/covers/bill-manager.png", alt: "主界面" },
    "assets/covers/bill-manager-2.png"
  ],
  coverAlt: "账单管理系统信用卡台账界面"
}
```

字段说明：

| 字段 | 必填 | 说明 |
|---|---|---|
| `tag` | 是 | 分类标签，同时决定程序化封面样式 |
| `title` | 是 | 作品名称 |
| `desc` | 是 | 一句话简介（卡片显示 3 行，超出省略） |
| `link` | 否 | 详情/源码链接；留空则显示「查看详情 →」但不跳转 |
| `cover` | 否 | 兼容旧版的主封面，等同 `covers[0]` |
| `covers` | 否 | 多张封面路径数组，第一张为主封面，最多 8 张 |
| `coverAlt` | 否 | 封面替代文字（无障碍） |

**用作品管理器（推荐）**
1. 从首页页脚「网站管理」进入（需输入管理密码），或直接双击打开 `tools/works-admin.html`（纯本地、不联网）
2. 左侧选作品，或点「＋ 新增」；右侧修改字段
3. 「封面图片」区可添加/删除/排序多张封面，支持拖拽上传；新图片可点「下载新增的图片文件」取回
4. 点右上角「导出 data.js」下载文件，覆盖 `assets/js/data.js` 即生效；也可「复制 data.js」到剪贴板

**换封面图片**
1. 将 PNG 图片（建议 16:9、≤300KB）放入 `assets/covers/`
2. 文件名须与 `data.js` 中引用完全一致（大小写、连字符敏感）
3. 在作品管理器或 `data.js` 中填入路径 `assets/covers/文件名.png`

## 目录结构

```
rjxerp.github.io-main-20261216/
├── index.html                 主页：作品展示、搜索筛选、联系、管理入口
├── README.md                  本说明文档
├── assets/
│   ├── css/style.css          全站样式（手作风 + 极简，CSS 变量集中定义）
│   ├── js/data.js             作品数据与联系邮箱（日常维护只需改这里）
│   ├── js/main.js             交互逻辑：渲染、搜索、筛选、预览、复制微信号
│   ├── logo.png               站点 Logo（1024×1024 PNG）
│   └── covers/                作品封面图目录（43 个 PNG 文件）
└── tools/
    └── works-admin.html       本地作品管理器（可视化编辑并导出 data.js）
```

## 配置说明

| 配置项 | 位置 | 说明 |
|---|---|---|
| 联系邮箱 | `assets/js/data.js` → `contactEmail` | 发邮件按钮的 `mailto:` 地址 |
| 微信号 | `index.html` → `#wechat-link` 的 `data-wechat` | 复制微信号按钮的目标值 |
| 管理密码 | `index.html` → 内联脚本 `ADMIN_PASSWORD` | 明文前端校验，改动后同步到线上即可生效；仅防误点，非真实访问控制 |
| 作品数据 | `assets/js/data.js` → `works` | 增删作品、改标题简介分类链接 |
| 配色与网格 | `assets/css/style.css` → `:root` | 纸白 `#FBFAF8` / 墨黑 `#141414` / 朱砂红 `#C8322A` / 靛青 `#2F4A6E`；12 栏，版心 1128px，断点 600/900/1200/1600，8pt 间距 |
| 资源版本号 | `index.html` → CSS/JS 引用后的 `?v=` | 更新静态文件后若无变化，改版本号强制刷新缓存 |

## 站点目录

| 用途               | 路径                                                          | 说明                                                    |
| ---------------- | ----------------------------------------------------------- | ----------------------------------------------------- |
| 静态站点（当前目录，可直接部署） | `F:\AiXianZhiJu-Web\rjxerp.github.io-main-20261216`         | `index.html` + `assets/` + `tools/`，纯 HTML/CSS/JS，无依赖 |

## Logo

- 源文件：`F:\My-Web\民哥进化社\assets\logo.png`（1024×1024 PNG）
- 当前使用：`assets/logo.png`（当前目录，用作页面品牌图与浏览器图标）
- 更换 Logo 时替换当前目录副本即可；页面引用位于 `index.html` 的 `<link rel="icon">` 与 `<img class="brand-logo">`。

## 技术说明

- 前端：纯静态 HTML/CSS/JS，无框架、无构建步骤，无后端服务
- 设计：手作风 + 极简主义，配色见上表，圆角 0～2px
- 数据：作品集中在 `assets/js/data.js`，「公开项目」数量由 `works` 数组长度自动带出
- 封面：`covers` 数组多张兼容旧版单张 `cover`；预览层支持左右切换
- 作品管理：`tools/works-admin.html` 本地可视化编辑并导出 `data.js`（不联网、无依赖）
- 管理入口：前端密码校验，非真实权限控制（见配置说明）
- 发布：GitHub Pages，从 `main` 分支根目录发布
