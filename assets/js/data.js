/* Ai先知局 · 网站数据
   维护方式：只改本文件；刷新页面即可看到更新。
 */
window.SITE_DATA = {
  contactEmail: "lymin_li@qq.com",
  /* 作品列表
     字段说明：
       tag   —— 分类标签，如「网站」「小程序」「工具」
       title —— 作品名称
       desc  —— 一句话简介
       link  —— 详情链接；没有就填 "#"
       cover —— 兼容旧版的主封面（等同 covers[0]，可继续保留）
       covers—— 多张封面路径数组，第一张是主封面
       coverAlt —— 封面图片的替代文字（无障碍）

     模板：
     {
       tag: "网站",
       title: "作品名称",
       desc: "一句话介绍这个作品做了什么。",
       link: "#",
       cover: "assets/covers/xxx.png",
       covers: ["assets/covers/xxx.png", "assets/covers/yyy.png"],
       coverAlt: "作品名称 界面截图"
     }
  */
  works: [

    {
      tag: "Web应用",
      title: "水电费 + 租赁合同 · Web版",
      desc: "水电费 + 租赁合同管理系统两套独立Web版业务系统合并为一个程序、一个入口，两子系统业务互不调用、端口独立、数据库各自独立，属于并列服务。",
      link: "https://github.com/rjxerp/water-and-lease-web/tree/9be8bf237fc2f99b694b33c66e6f91b950906931/web%E7%A8%8B%E5%BA%8F%E5%90%88%E5%B9%B6%E7%89%88",
      cover: "assets/covers/water-lease.png",
      covers: [
        { src: "assets/covers/water-lease.png", alt: "水电费与租赁合同管理系统主界面" },
        "assets/covers/sdf-web1.png",
        "assets/covers/sdf-web2.png",
        "assets/covers/sdf-web3.png",
        "assets/covers/sdf-web4.png",
        "assets/covers/sdf-web7.png",
        "assets/covers/sf-web.png",
        "assets/covers/sf-web6.png"
      ],
      coverAlt: "水电费与租赁合同管理系统主界面"
    },

    {
      tag: "内容创作",
      title: "虾写 · AI 技能包(SKILL)",
      desc: "公众号+头条号+小红书平台成稿流水线，从选题、初稿到去 AI 味的渐进式工作流。你只需要告诉它<帮我写一篇关于XX的文章>，它就会自动帮你完成从选题到审核的全部工作，最后给你一篇可以直接发布的好文章。",
      link: "https://github.com/rjxerp/qi-xia.git",
      cover: "assets/covers/xia-write.png",
      covers: [
        { src: "assets/covers/xia-write.png", alt: "AI 内容流水线四步成稿工作流" }
      ],
      coverAlt: "AI 内容流水线四步成稿工作流"
    },

    {
      tag: "桌面应用",
      title: "账单管理系统",
      desc: "账单管理系统是一个基于Python开发的桌面应用，用于管理和提醒信用卡、贷款等账单的到期信息。系统从Excel文件读取账单数据，支持多种排序方式，并提供日期计算器、数据导出等实用工具。",
      link: "https://github.com/rjxerp/zhangdanguanli.git",
      cover: "assets/covers/bill-manager.png",
      covers: [
        { src: "assets/covers/bill-manager.png", alt: "账单管理系统信用卡台账界面" },
        "assets/covers/ZDTX-1.png",
        "assets/covers/ZDTX-2.png",
        "assets/covers/ZDTX-3.png",
        "assets/covers/ZDTX-4.png"
      ],
      coverAlt: "账单管理系统信用卡台账界面"
    },

    {
      tag: "桌面应用",
      title: "文档格式转换工具",
      desc: "一个功能强大的Windows图形用户界面文档格式转换工具，支持将.doc、.docx、.pdf、Excel和txt格式的文件转换为标准Markdown格式。",
      link: "https://github.com/rjxerp/files_To_MD.git",
      cover: "assets/covers/file-MD.png",
      covers: [
        { src: "assets/covers/file-MD.png", alt: "文档格式转换工具批量转换界面" },
        "assets/covers/sample-3.png"
      ],
      coverAlt: "文档格式转换工具批量转换界面"
    },

    {
      tag: "桌面应用",
      title: "水电费抄收管理系统",
      desc: "随着物业管理行业的快速发展，传统的手工抄表、计费、收费方式已无法满足现代管理需求。人工操作存在效率低下、容易出错、数据统计困难等问题，给物业管理带来了诸多挑战。",
      link: "https://github.com/rjxerp/sdcbsf.git",
      cover: "assets/covers/meter-reading.png",
      covers: [
        { src: "assets/covers/meter-reading.png", alt: "水电费抄收管理系统抄表录入界面" },
        "assets/covers/sdf-web.png",
        "assets/covers/sf-web.png",
        "assets/covers/sf-web1.png",
        "assets/covers/sf-web2.png",
        "assets/covers/sf-web3.png",
        "assets/covers/sf-web6.png",
        "assets/covers/sdf-web5.png"
      ],
      coverAlt: "水电费抄收管理系统抄表录入界面"
    },

    {
      tag: "桌面应用",
      title: "合同提醒工具",
      desc: "专门用于门面租赁合同/租金到期提醒的工具，能够帮助用户及时掌握即将到期的合同和租金信息，避免因遗漏导致的经济损失。",
      link: "https://github.com/rjxerp/htdqtx.git",
      cover: "assets/covers/contract-reminder.png",
      covers: [
        { src: "assets/covers/contract-reminder.png", alt: "合同提醒工具到期提醒界面" },
        "assets/covers/HTTX1.png",
        "assets/covers/HTTX2.png",
        "assets/covers/HTTX3.png"
      ],
      coverAlt: "合同提醒工具到期提醒界面"
    },

    {
      tag: "桌面应用",
      title: "文件浏览器",
      desc: "文件浏览器是一款面向 Windows 桌面的本地文件管理工具。它以一棵可展开、可折叠的树列出目录内容，每个文件夹显示递归总大小，每个文件显示自身大小，用户在同一界面完成浏览、检索以及对文件的实际操作，不必在多个窗口之间来回切换。",
      link: "https://github.com/rjxerp/wenjian-liulanqi.git",
      cover: "assets/covers/wjllq.png",
      covers: [
        { src: "assets/covers/wjllq.png", alt: "文件浏览器主界面" },
        "assets/covers/file_tree_generator1.png",
        "assets/covers/file_tree_generator2.png",
        "assets/covers/file_tree_generator3.png",
        "assets/covers/file_tree_generator4.png",
        "assets/covers/file_tree_generator5.png"
      ],
      coverAlt: "文件浏览器主界面"
    },

    {
      tag: "VBA代码",
      title: "Excel超能小助手",
      desc: "『Excel超能小助手』是一组用于简化和增强 Excel 功能的 VBA 宏代码集合。它把日常重复的表格整理、账务登记、报表生成与工作簿维护动作，固化为一组可以直接点击的入口，让使用者在不改变 Excel 原有操作习惯的前提下完成这些任务。",
      link: "https://github.com/rjxerp/Excel-zhushou.git",
      cover: "assets/covers/Excel-xzs.png",
      covers: [
        "assets/covers/Excel-xzs.png",
        "assets/covers/Excel-xzs1.png",
        "assets/covers/Excel-xzs2.png",
        "assets/covers/Excel-xzs3.png",
        "assets/covers/Excel-xzs4.png",
        "assets/covers/Excel-xzs5.png"
      ],
    },

    {
      tag: "Web应用",
      title: "纯静态的作品集展示网站模板",
      desc: "一个纯静态的作品集展示模板，使用者改一个配置文件即可上线自己的站点。零依赖、无构建步骤，不需要 npm install，不依赖任何前端框架，本地起一个静态服务器即可运行。",
      link: "https://github.com/rjxerp/web-template.git",
      cover: "assets/covers/web-template.png",
      covers: [
        "assets/covers/web-template.png",
        "assets/covers/web-template1.png",
        "assets/covers/web-template2.png",
        "assets/covers/web-template4.png"
      ],
    }

  ]
};