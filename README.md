# Ai先知局 · 作品展示站

## 两套文件

| 用途 | 路径 | 说明 |
|---|---|---|
| 静态站点（可直接部署） | `F:\AiXianZhiJu-Web` | `index.html` + `assets/`，纯 HTML/CSS/JS，无依赖 |
| Publii 后台源站 | `C:\Users\Administrator\Documents\Publii\sites\aixianzhiju` | 已建好站点，含 6 篇作品、Logo、Simple 主题 |

## 快速维护

**用作品管理器（推荐）**
1. 双击打开 `tools/works-admin.html`（纯本地，不联网）
2. 左侧选作品 → 右侧改字段 → 「封面图片」区可**添加/删除/排序**多张封面（支持拖拽上传）
3. 点右上角**导出 data.js**，下载后覆盖 `assets/js/data.js` 即可生效
4. 图片文件放进 `assets/covers/`，管理器可一键下载新上传的图片

**改静态页（最快）**
- 编辑 `assets/js/data.js`：改 `works` 数组即可增删作品，`contactEmail` 改邮箱
- 保存后刷新浏览器生效

**用 Publii 后台（图形界面）**
1. 打开 Publii → 站点列表选择「Ai先知局」
2. 左侧「文章」可增删改作品；「网站设置」可改站名、Logo、主题配色
3. 点右下角 **渲染网站**（Render）生成静态文件
4. 将 `output/` 内文件复制到 `F:\AiXianZhiJu-Web`

## 多张封面

作品数据支持一个或多个封面：

```js
{
  tag: "桌面应用",
  title: "账单管理系统",
  desc: "……",
  link: "https://github.com/…",
  cover: "assets/covers/bill-manager.png",        // 主封面（兼容旧写法）
  covers: [                                        // 多张封面，第一张为主封面
    "assets/covers/bill-manager.png",
    "assets/covers/bill-manager-2.png"
  ],
  coverAlt: "账单管理系统信用卡台账界面"
}
```

- `covers` 也支持带说明的对象：`{ src: "assets/covers/x.png", alt: "图片说明" }`
- **旧数据只写 `cover` 单张完全兼容**，展示时自动回退
- 卡片右下角显示总张数；双击封面进入预览层，可用左右按钮 / 方向键 / 缩略图条 / 触屏滑动逐张查看
- 图片规格：16:9 PNG，≤300KB，放 `assets/covers/`

## Logo

源文件：`F:\My-Web\民哥进化社\assets\logo.png`（1024×1024 PNG）
副本位置：
- `F:\AiXianZhiJu-Web\assets\logo.png`
- Publii 站点 `input\media\website\logo.png`

更换 Logo 时替换这两个副本即可。

## 技术说明

- 前端：纯静态 HTML/CSS/JS，无框架、无构建步骤
- 配色：手作风 + 极简主义 —— 纸白 `#FBFAF8` / 墨黑 `#141414` / 朱砂红 `#C8322A` / 靛青 `#2F4A6E`（匹配现有 Logo 的红黑白）
- 网格：12 栏，版心 1128px，断点 600 / 900 / 1200 / 1600，间距走 8pt 网格
- 数据：作品数据集中在 `assets/js/data.js`，不碰结构代码；「公开项目」数量由 `works` 数组长度自动带出
- 封面：支持多张（`covers` 数组），旧数据单张 `cover` 兼容；预览层可左右切换
- 作品管理：`tools/works-admin.html` 本地可视化编辑并导出 `data.js`（不联网、无依赖）
- 后台：Publii 0.48.3（GPL-3.0），flat-file，无需数据库服务
