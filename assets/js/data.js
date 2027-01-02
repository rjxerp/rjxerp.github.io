/* Ai先知局 · 网站数据
   维护方式：只改本文件；刷新页面即可看到更新。
 */
window.SITE_DATA = {
  contactEmail: "lymin_li@qq.com",
  /* 作品列表
     字段说明：
       tag   —— 分类标签，如「网站」「小程序」「工具」
       title —— 作品名称
       desc  —— 作品简介（不限字数；卡片显示 3 行，超出部分点「详细介绍↗」看全文）
       link  —— 详情链接；没有就填 "#"
       cover —— 兼容旧版的主封面（等同 covers[0]，可继续保留）
       covers—— 多张封面路径数组，第一张是主封面
       coverAlt —— 封面图片的替代文字（无障碍）

     模板：
     {
       tag: "网站",
       title: "作品名称",
       desc: "介绍这个作品做了什么、解决什么问题（不限字数）。",
       link: "#",
       cover: "assets/covers/xxx.webp",
       covers: ["assets/covers/xxx.webp", "assets/covers/yyy.webp"],
       coverAlt: "作品名称 界面截图"
     }
  */
  works: [

    {
      tag: "Web应用",
      title: "水电费 + 租赁合同 · Web版",
      desc: "把「水电费抄收」和「门面租赁合同」两套原本各自独立的 Web 业务系统并到一个程序、一个入口里。合并只发生在部署与导航层：两套业务互不调用，端口各自独立，数据库也各管各的，属于并列运行的服务，一套出问题不会拖累另一套。日常要处理水电抄表计费、租金合同台账与到期提醒的人，只需记住一个地址，就能在首页按业务切换，不用再分别收藏两个站点、维护两份登录与两套部署。面向楼宇 / 园区 / 单位的轻量化水电费管理工具。",
      link: "https://github.com/rjxerp/water-and-lease-web/tree/9be8bf237fc2f99b694b33c66e6f91b950906931/web%E7%A8%8B%E5%BA%8F%E5%90%88%E5%B9%B6%E7%89%88",
      cover: "assets/covers/water-lease.webp",
      covers: [
        { src: "assets/covers/water-lease.webp", alt: "水电费与租赁合同管理系统主界面" },
        "assets/covers/sdf-web1.webp",
        "assets/covers/sdf-web2.webp",
        "assets/covers/sdf-web3.webp",
        "assets/covers/sdf-web4.webp",
        "assets/covers/sdf-web7.webp",
        "assets/covers/sf-web.webp",
        "assets/covers/sf-web6.webp"
      ],
      coverAlt: "水电费与租赁合同管理系统主界面"
    },

    {
      tag: "内容创作",
      title: "虾写 · AI 技能包(SKILL)",
      desc: "一套给 AI 写作用的技能包，把公众号、头条号、小红书的成稿流程做成可复用的流水线。从选题、资料梳理、初稿、改写润色到「去 AI 味」和终审，每一步都有明确的输入与产出，按渐进式工作流逐轮推进，而不是一次性让模型吐一篇成品。你只要说一句「帮我写一篇关于 XX 的文章」，它就顺着流水线跑完选题到审核的全部环节，最后交回一篇能直接发布的成稿；中途任何一轮觉得不对，都可以退回去只改那一步，不用整篇重来。",
      link: "https://github.com/rjxerp/qi-xia.git",
      cover: "assets/covers/xia-write.webp",
      covers: [
        { src: "assets/covers/xia-write.webp", alt: "AI 内容流水线四步成稿工作流" }
      ],
      coverAlt: "AI 内容流水线四步成稿工作流"
    },

    {
      tag: "桌面应用",
      title: "账单管理系统",
      desc: "基于 Python 做的桌面小工具，专门管信用卡、贷款这类有固定到期日的账单。数据直接从现成的 Excel 台账读取，不用重新录入，也不依赖数据库或联网；打开就能看到每张卡本期该还多少、哪天到期、还剩几天。列表支持按账单日、还款日、金额等多种方式排序，临近到期时一眼就能挑出要先处理的那几张。另外附带日期计算器和数据导出，算免息期、核对周期或者把整理好的结果另存一份，都在同一个窗口里完成。",
      link: "https://github.com/rjxerp/zhangdanguanli.git",
      cover: "assets/covers/bill-manager.webp",
      covers: [
        { src: "assets/covers/bill-manager.webp", alt: "账单管理系统信用卡台账界面" },
        "assets/covers/ZDTX-1.webp",
        "assets/covers/ZDTX-2.webp",
        "assets/covers/ZDTX-3.webp",
        "assets/covers/ZDTX-4.webp"
      ],
      coverAlt: "账单管理系统信用卡台账界面"
    },

    {
      tag: "桌面应用",
      title: "文档格式转换工具",
      desc: "一个带图形界面的 Windows 小工具，把 .doc、.docx、.pdf、Excel 和 txt 文件统一转成标准 Markdown。不必记命令行参数，选好文件、点一下就开始，支持一次拖入多个文件批量处理，转换结果保留标题层级、列表、表格这些基本结构，方便直接搬进笔记库、知识库或静态站点当内容源。适合手上攒了一批旧文档、想一次性整理成可版本管理的纯文本时用，也省掉逐个复制粘贴再手工排版的重复劳动。",
      link: "https://github.com/rjxerp/files_To_MD.git",
      cover: "assets/covers/file-MD.webp",
      covers: [
        { src: "assets/covers/file-MD.webp", alt: "文档格式转换工具批量转换界面" }
      ],
      coverAlt: "文档格式转换工具批量转换界面"
    },

    {
      tag: "桌面应用",
      title: "水电费抄收管理系统",
      desc: "针对门面与住户水电抄收做的管理系统，替代手工抄表、算费、开单那一套。过去靠纸笔和 Excel 登记，读数容易抄错、阶梯与单价靠人工套公式、月底汇总要翻好几个本子，出了差错还得回头逐户核对。这套系统把抄表录入、费用计算、收费登记和查询统计串成一条线：录入本期读数自动算费，历史数据可查可追溯，需要汇总时直接出表。适合管着几十间门面、每月固定跑一轮抄收的场景，先把最容易出错的环节管住。",
      link: "https://github.com/rjxerp/sdcbsf.git",
      cover: "assets/covers/meter-reading.webp",
      covers: [
        { src: "assets/covers/meter-reading.webp", alt: "水电费抄收管理系统抄表录入界面" },
        "assets/covers/sdf-web.webp",
        "assets/covers/sf-web.webp",
        "assets/covers/sf-web1.webp",
        "assets/covers/sf-web2.webp",
        "assets/covers/sf-web3.webp",
        "assets/covers/sf-web6.webp",
        "assets/covers/sdf-web5.webp"
      ],
      coverAlt: "水电费抄收管理系统抄表录入界面"
    },

    {
      tag: "桌面应用",
      title: "合同提醒工具",
      desc: "专门盯门面租赁合同和租金到期的小工具。合同一多，签约日、租期、缴租周期、押金退还节点各不一样，光靠日历备注或翻文件夹很容易漏，等想起来往往已经过了续签或催收的合适时间。把合同关键信息录进去后，打开就能看到哪些快到期、哪些已经逾期，按剩余天数排好序，提前留出续签沟通、涨租协商和收租准备的时间。定位很克制：不做复杂的项目管理，只把「别漏掉到期这件事」做扎实。",
      link: "https://github.com/rjxerp/htdqtx.git",
      cover: "assets/covers/contract-reminder.webp",
      covers: [
        { src: "assets/covers/contract-reminder.webp", alt: "合同提醒工具到期提醒界面" },
        "assets/covers/HTTX1.webp",
        "assets/covers/HTTX2.webp",
        "assets/covers/HTTX3.webp"
      ],
      coverAlt: "合同提醒工具到期提醒界面"
    },

    {
      tag: "桌面应用",
      title: "文件浏览器",
      desc: "面向 Windows 桌面的本地文件管理工具，用一棵可展开、可折叠的目录树把文件夹结构摊开来看。和资源管理器不同的是，它给每个文件夹标出递归计算后的总大小，每个文件标出自身大小，想找出「到底哪个目录占了大头」不用一层层点进去加总。浏览、按名字检索、对文件做实际操作都收在同一个界面里，不必在多个窗口之间来回切换。清理磁盘、归档旧项目、核对备份体积这类活儿，用它扫一遍目录就心里有数。",
      link: "https://github.com/rjxerp/wenjian-liulanqi.git",
      cover: "assets/covers/wjllq.webp",
      covers: [
        { src: "assets/covers/wjllq.webp", alt: "文件浏览器主界面" },
        "assets/covers/file_tree_generator1.webp",
        "assets/covers/file_tree_generator2.webp",
        "assets/covers/file_tree_generator3.webp",
        "assets/covers/file_tree_generator4.webp",
        "assets/covers/file_tree_generator5.webp"
      ],
      coverAlt: "文件浏览器主界面"
    },

    {
      tag: "VBA代码",
      title: "Excel超能小助手",
      desc: "一组用来简化和补强 Excel 的 VBA 宏代码集合。它把日常重复度最高的那几类动作——表格整理、账务登记、报表生成、工作簿维护——固化成可以直接点击的入口，原来要反复选区域、套格式、复制粘贴的活儿，现在点一下就跑完。代码放在 Excel 里随文件走，不装插件、不依赖外部运行环境，也不改变原有的操作习惯，该手动改的还能手动改。适合长期用固定模板记账、出报表，又不想为几步重复操作专门学一套新工具的人。",
      link: "https://github.com/rjxerp/Excel-zhushou.git",
      cover: "assets/covers/Excel-xzs.webp",
      covers: [
        { src: "assets/covers/Excel-xzs.webp", alt: "Excel超能小助手宏入口面板" },
        "assets/covers/Excel-xzs1.webp",
        "assets/covers/Excel-xzs2.webp",
        "assets/covers/Excel-xzs3.webp",
        "assets/covers/Excel-xzs4.webp",
        "assets/covers/Excel-xzs5.webp"
      ],
      coverAlt: "Excel超能小助手宏入口面板"
    },

    {
      tag: "Web应用",
      title: "Ai先知局-作品展示网站模板",
      desc: "一套纯静态的作品集展示模板，改一个配置文件就能换成自己的站点上线。作品卡片、分类筛选、搜索、封面预览这些交互都由原生 HTML/CSS/JS 生成，零依赖、无构建步骤，不用 npm install，也不绑任何前端框架；本地起个静态服务器就能看效果，扔到 GitHub Pages 之类的静态托管即可发布。维护时只动数据文件里的作品数组，标题、简介、标签、封面路径和源码链接都集中在一处，新增或下架作品不必碰页面结构。适合想有个干净作品页、又不想被工具链拖住的人。\n       最新模板样式网站请打开以下链接赏析:\n       https://rjxerp.github.io/",
      link: "https://github.com/rjxerp/web-template.git",
      cover: "assets/covers/1.webp",
      covers: [
        "assets/covers/1.webp",
        "assets/covers/2.webp",
        "assets/covers/3.webp",
        "assets/covers/4.webp"
      ],
    },

    {
      tag: "Web应用",
      title: "会计分录生成器 · Web 版",
      desc: "「会计分录生成器 · Web 版」纯浏览器离线实现：把文字业务描述、票据文本或票据图片，按「主体闸门 → 输入与金额校验 → 科目与政策闸门 → 输出契约自检」四道闸门，自动生成符合格式契约的会计分录。\n1. 【文字生成分录】：覆盖 23 类常见业务（备用金、现金存行、差旅报销、办公费、电信费、租金收取、预收、应收、押金收取、退还、修缮、水电、折旧、结转成本、工资、手续费、利息收支、税费、赊购、赊销、借款、设备专票拆分、宣传物料、车辆加油等）。\n2. 【票据识别录入】：粘贴票面文字后点击「识别并填入」，自动提取票据类型、发票号码、开票日期、购销方、不含税金额、税额、价税合计、项目明细、备注；本地图片可粘贴或选择文件，由内置离线 OCR（Tesseract.js + 中英字库）识别。默认开启「OCR 增强」：灰度去彩底、反相、缩放、去噪、光照归一、对比拉伸、锐化、纠偏（±8° 内），再按版面分块识别（双栏先左后右、表格按列对齐），按行重建标题、段落、列表、表格，并显示增强参数、置信度与排版预览；增强仅改像素、不改文字。可选外部 AI（OpenAI 兼容接口）只提字段、不生成分录。\n3. 【金额实时校验】：录入即校验「不含税金额 + 税额 = 价税合计」，格式非法、负数、口径冲突即时提示。\n4. 【票据队列批处理】：多张票据逐张独立生成分录或补充提示。\n5. 【快捷补全】：信息不足时按缺失项给出可点击选项（主体、收付方式、核算政策）。\n6. 【结果留存】：本地历史最近 20 条、复制、导出 TXT/CSV/ 原生 XLSX（每行一个借贷方向，带表头样式、冻结首行、金额两位小数，Excel/WPS 直接打开）。\n7. 【设置与政策】：多主体做账下拉、现金科目名称、默认银行明细、4 项核算政策、外部 AI 与 OCR 开关、OCR 语言包；设置支持 JSON 导出备份与导入。\n8. 【OCR 可控】：识别中可「取消识别」；语言包可选中英、仅中文、仅英文；增强开关默认开，关闭后直接识别原图作对照，状态随设置保存。\n\n体验地址：https://rjxerp.github.io/zd-kjfl/",
      link: "https://github.com/rjxerp/zd-kjfl.git",
      cover: "assets/covers/zd-kjfl1.webp",
      covers: [
        "assets/covers/zd-kjfl1.webp",
        "assets/covers/zd-kjfl2.webp",
        "assets/covers/zd-kjfl3.webp",
        "assets/covers/zd-kjfl4.webp"
      ],
    }

  ]
};