/* Ai先知局 · 网站数据
   维护方式：
   - 最快：直接改本文件，刷新页面即可看到更新
   - 推荐：打开 tools/works-admin.html（本地作品管理器）可视化编辑并导出本文件
   - Publii 维护方式：在 Publii 后台新建文章/页面后重新渲染，输出会覆盖本文件。 */
window.SITE_DATA = {
  contactEmail: "lymin_li@qq.com",
  /* 作品列表
     字段说明：
       tag   —— 分类标签，如「网站」「小程序」「工具」
       title —— 作品名称
       desc  —— 一句话简介
       link  —— 详情链接；没有就填 "#"
       cover —— 可选：主封面图路径，如 "assets/covers/xxx.png"（16:9 PNG，≤300KB）；
                不填则自动用程序化封面（按 tag 生成浏览器窗/应用窗/流程链）
       covers—— 可选：多张封面路径数组，第一张是主封面（最多 8 张）；卡片右下角会显示
                总张数，双击封面可逐张切换查看。也支持带说明的对象写法：
                { src: "assets/covers/x.png", alt: "图片说明" }
       coverAlt —— 可选：封面图替代文字，如 "作品名称 界面截图"；不填用 title + " 界面截图"

     兼容说明：旧数据只写 cover 单张也能正常显示；写 covers 数组时优先用 covers。

     模板（删掉前面的 // 即可用）：
     {
       tag: "网站",
       title: "作品名称",
       desc: "一句话介绍这个作品做了什么。",
       link: "#",
       cover: "assets/covers/xxx.png",  // 可选，不用就删掉本行
       covers: [                        // 可选，多张封面
         "assets/covers/xxx.png",
         "assets/covers/yyy.png"
       ],
       coverAlt: "作品名称 界面截图"      // 可选，不用就删掉本行
     }
  */
  works: [

    {
      tag: "Web应用",
      title: "水电费 + 租赁合同 · Web版",
      desc: "水电费 + 租赁合同管理系统两套独立Web版业务系统合并为一个程序、一个入口，两子系统业务互不调用、端口独立、数据库各自独立，属于并列服务。",
      link: "https://github.com/rjxerp/water-and-lease-web/tree/9be8bf237fc2f99b694b33c66e6f91b950906931/web%E7%A8%8B%E5%BA%8F%E5%90%88%E5%B9%B6%E7%89%88",
      cover: "assets/covers/water-lease.png",
      coverAlt: "水电费与租赁合同管理系统主界面"
    },
    {
      tag: "内容创作流水线",
      title: "虾写 · AI 技能包(SKILL)",
      desc: "公众号+头条号+小红书平台成稿流水线，从选题、初稿到去 AI 味的渐进式工作流。你只需要告诉它<帮我写一篇关于XX的文章>，它就会自动帮你完成从选题到审核的全部工作，最后给你一篇可以直接发布的好文章。",
      link: "https://github.com/rjxerp/qi-xia.git",
      cover: "assets/covers/xia-write.png",
      coverAlt: "AI 内容流水线四步成稿工作流"
    },
    {
      tag: "桌面应用",
      title: "账单管理系统",
      desc: "账单管理系统是一个基于Python开发的桌面应用，用于管理和提醒信用卡、贷款等账单的到期信息。系统从Excel文件读取账单数据，支持多种排序方式，并提供日期计算器、数据导出等实用工具。",
      link: "https://github.com/rjxerp/zhangdanguanli.git",
      cover: "assets/covers/bill-manager.png",
      coverAlt: "账单管理系统信用卡台账界面"
    },
    {
      tag: "桌面应用",
      title: "文档格式转换工具",
      desc: "一个功能强大的Windows图形用户界面文档格式转换工具，支持将.doc、.docx、.pdf、Excel和txt格式的文件转换为标准Markdown格式。",
      link: "https://github.com/rjxerp/files_To_MD.git",
      cover: "assets/covers/file-MD.png",
      coverAlt: "文档格式转换工具批量转换界面"
    },
    {
      tag: "桌面应用",
      title: "水电费抄收管理系统",
      desc: "随着物业管理行业的快速发展，传统的手工抄表、计费、收费方式已无法满足现代管理需求。人工操作存在效率低下、容易出错、数据统计困难等问题，给物业管理带来了诸多挑战。",
      link: "https://github.com/rjxerp/sdcbsf.git",
      cover: "assets/covers/meter-reading.png",
      coverAlt: "水电费抄收管理系统抄表录入界面"
    },
    {
      tag: "桌面应用",
      title: "合同提醒工具",
      desc: "专门用于门面租赁合同/租金到期提醒的工具，能够帮助用户及时掌握即将到期的合同和租金信息，避免因遗漏导致的经济损失。",
      link: "https://github.com/rjxerp/htdqtx.git",
      cover: "assets/covers/contract-reminder.png",
      coverAlt: "合同提醒工具到期提醒界面"
    },
    {
      tag: "桌面应用",
      title: "文件浏览器",
      desc: "文件浏览器是一款面向 Windows 桌面的本地文件管理工具，使用 Python 3 与 Tkinter 编写，全部操作集中在一个主窗口内。它以一棵可展开、可折叠的树列出目录内容，每个文件夹显示递归总大小，每个文件显示自身大小，用户在同一界面完成浏览、检索以及对文件的实际操作，不必在多个窗口之间来回切换。",
      link: "https://github.com/rjxerp/wenjian-liulanqi.git",
      cover: "assets/covers/wjllq.png",
      coverAlt: "文件浏览器主界面"
    }
  ]
};
