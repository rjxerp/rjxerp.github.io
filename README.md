# Ai先知局 · 作品展示站

## 两套文件

| 用途 | 路径 | 说明 |
|---|---|---|
| 静态站点（可直接部署） | `F:\AiXianZhiJu-Web` | `index.html` + `assets/`，纯 HTML/CSS/JS，无依赖 |
| Publii 后台源站 | `C:\Users\Administrator\Documents\Publii\sites\aixianzhiju` | 已建好站点，含 6 篇作品、Logo、Simple 主题 |

## 快速维护

**改静态页（最快）**
- 编辑 `assets/js/data.js`：改 `works` 数组即可增删作品，`contactEmail` 改邮箱
- 保存后刷新浏览器生效

**用 Publii 后台（图形界面）**
1. 打开 Publii → 站点列表选择「Ai先知局」
2. 左侧「文章」可增删改作品；「网站设置」可改站名、Logo、主题配色
3. 点右下角 **渲染网站**（Render）生成静态文件
4. 将 `output/` 内文件复制到 `F:\AiXianZhiJu-Web`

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
- 后台：Publii 0.48.3（GPL-3.0），flat-file，无需数据库服务
