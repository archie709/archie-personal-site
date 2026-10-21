# Archie 个人网站 V2 设计说明

## 目标与边界

在已有 Astro 7.4.1 项目内重构，用于求职展示和长期个人写作。中文默认，支持英文、日文；主要页面仅首页、思考。使用 Astro 原生静态路由、Content Collections 和 CSS，共享组件与布局，不增加业务框架或运行时服务。

用户已确认：共享组件与三语言字典、单一 thoughts 集合、旧示例全文归档、旧链接重定向、缺失简历显示不可用。

仅本地修改，不提交、不推送、不部署，不改变 origin，不改变 Node.js 版本要求、Cloudflare 部署方式或现有 Windows Vite 兼容处理。构建仍为 npm run build，输出 dist。

## 现状检查

- Git 工作区初始干净；当前提交为 05d93a2。已有 npm test 静态站点检查。
- Astro ^7.4.1，唯一业务依赖；Node >=22.22.0，本机 v24.15.0。
- 旧路由：/、/about/、/work/、/notes/、/journal/，三个集合各有三篇详情，另有 404。
- Layout 提供页面元信息；ArticleLayout 带目录；Header/Footer 与各页面混用中英文。WorkCard 依赖 ProjectVisual；NoteList、JournalCard 对应旧内容集合。PageIntro、SectionHeading 带英文装饰文案。
- 三个内容集合共九篇 Markdown 均为 sample: true，全部检查过正文。Notes、Journal 为示例；Work 为明确注明未完成的项目提纲，没有实测指标或真实资源链接。
- profile 中联系方式、教育背景、简历路径为空；用户本次提供的姓名、教育与研究兴趣作为真实资料来源。Git 远程地址不能自动视作用户希望公开的联系方式。
- public 只有 favicon 和示例插画、社交图片，没有简历或真实人像。
- 未实现国际化、sitemap 或 hreflang。正式 URL 读取 PUBLIC_SITE_URL，仓库内没有真实域名。
- 未发现 wrangler、Cloudflare 配置或 Node 版本专用文件；Cloudflare 控制台配置无法从仓库验证，保持现有部署约定。
- 修改前 npm run build 成功，生成 15 个静态页面。已有测试另行记录执行结果。

## 页面与路由

| 页面 | 中文 | 英文 | 日文 |
| --- | --- | --- | --- |
| 首页 | / | /en/ | /ja/ |
| 思考列表 | /thoughts/ | /en/thoughts/ | /ja/thoughts/ |
| 文章 | /thoughts/[slug]/ | /en/thoughts/[slug]/ | /ja/thoughts/[slug]/ |

Astro 配置 i18n.locales 为 zh、en、ja，默认 zh，不给默认语言加前缀。各路由只负责参数和静态路径，显示内容由共享首页、列表和详情布局负责。不创建三套独立网站。保留本地化友好的 404 页面，noindex。

首页顺序：个人介绍与简历、教育、技术与实践、生活与兴趣、最近思考、联系。姓名 Archie Xiao；身份清华大学深圳国际研究生院硕士研究生；关注推荐系统、信息检索、机器学习和计算生物学。介绍自然简短，结合音乐、阅读、语言学习、旅行与户外兴趣。人像区域仅为小尺寸有明确说明的占位框。

教育按时间倒序，保留用户提供的学校、专业和年月，硕士结束时间标注预计。英文与日文使用自然表述，不添加未经提供的学位缩写或研究成果。

项目使用 src/data/projects.ts 等独立数据模块，三项为 MiniTIGER、Agentic Search、CHO 细胞计算建模。仅展示确认的方向、说明与材料待补充状态。旧提纲里的建议方法不得改写成已完成工作；没有证据时不展示成绩、指标或资源链接。每个项目有稳定锚点供旧链接跳转。

列表无分类、筛选、搜索、分页。按真实发布日期降序，每篇日期、标题、摘要。首页取当前语言最新三篇；无文章显示本地化空状态。

## 内容与归档

唯一公开内容集合 thoughts，路径 src/content/thoughts/{zh,en,ja}/*.md。不创建空白翻译文件。

元信息包括稳定 id、title、description、language、可选 date、可选 updated、draft（默认 true）、tags、translationKey。独立 id 用于当前语言 slug，translationKey 用于跨语言关联。验证 language 与所在目录一致；禁止路径穿越或保留路径式 slug；同语言 id 和 translationKey 不得重复。已发布文章必须有有效 date，updated 不早于 date。草稿无需日期。

单一 publishedThoughts 查询过滤 draft、缺失日期和未来日期，并供列表、首页、详情路径、SEO 与 sitemap 共用。详情仅生成已发布内容，草稿不只是从列表隐藏。

创建两篇中文草稿：为什么我想拥有一个个人网站；办一场校园歌赛，到底意味着什么。正文仅记录用户给定主题说明，draft: true，不填虚构日期，不代写个人经历。

九篇旧文件保持字节一致归档至 archive/v1/content/{work,notes,journal}/，置于公开加载目录外。旧占位插画若无引用，同样移到 archive/v1/assets/；无用旧组件与路由在替换后移除。迁移前后核验归档内容一致。

## 国际化与链接

语言字典集中维护导航、首页、项目、按钮、空状态、日期说明、页脚和元信息。语言名称固定为简体中文、English、日本語；当前语言摘要显示中文、English、日本語。

原生 details/summary 语言菜单在桌面、移动端均可用，键盘可操作，Escape 可关闭。首页切换首页，列表切换列表。文章按 translationKey 查询公开翻译；不存在则回退目标语言列表，不将草稿视作可用翻译。

HTML lang 分别 zh-CN、en、ja，日期使用对应 Intl 语言。中文标题和栏目不加入英文装饰文字，正式技术名称保留原名。

简历配置独立映射：zh /cv/archie-cv-zh.pdf、en /cv/archie-cv-en.pdf、ja /cv/archie-cv-ja.pdf。构建时检查 public 内对应 PDF 存在与否；不存在时使用本地化不可用按钮及说明，不输出下载 href。不生成或复制假简历。邮箱与 GitHub 仍为显式空配置，显示本地化待补充状态。

## SEO 与部署

title、description、canonical、hreflang 使用同一来源。首页和列表提供三个实际语言版本；文章只给实际公开翻译输出 alternate 链接，x-default 仅在对应中文版本存在时指向中文。草稿、归档、重定向、404 不进 sitemap。

保持 PUBLIC_SITE_URL 为正式地址配置；若 Cloudflare 构建提供 CF_PAGES_URL 可作为可用站点 origin 的后备，明确推荐正式域名。没有任何真实 origin 时不得输出 localhost 或虚构域名；构建给出明确提示，README 说明配置要求。本地测试可用测试专用环境 URL 验证绝对 SEO 地址，不将测试 URL 写入源码。

用静态 XML endpoint 生成 sitemap，内容仅六个首页/列表及公开文章，不新增 sitemap 依赖。旧链接通过 Cloudflare Pages 静态 _redirects 输出永久重定向：/about/ 到 /，/work/ 到 /#projects，已知项目详情到对应项目锚点，/notes/、/journal/ 及已知示例详情到 /thoughts/；兼顾无尾斜线形式。保留已有部署配置，不添加服务端功能。

## 视觉与可访问性

背景 #F7F4EE、正文 #2E2A26、分隔线 #DED9D0、强调色 #6F7F72。辅助文字在可读性需要时适当加深。主内容以单栏、纵向项目列表、细线和留白组织；个人信息首屏直接可见，无风景主视觉或抽象宣言。

页面宽度约 960px，文章正文约 680px。中文标题使用系统宋体回退，正文使用系统黑体；英文、日文分别使用合适的系统字体回退，不下载商业字体。正文舒适行距、段距；代码块横向滚动，图片自适应，长链接换行。支持 Markdown 标题、引用、图片、列表、链接和代码块。原项目未配置数学插件，本次不额外引入公式依赖。

移动端保留两个导航入口和语言选择器，极窄屏允许合理换行；有跳至正文、焦点样式、语义标题和菜单标签。移除目录、浮动栏及旧动画，无复杂卡片。

## 验证与交付

执行 npm run build、npm test。扩展已有检查，覆盖六个主页面、lang、独立元信息、语言链接、草稿不可访问、缺失简历无 href、重定向和 sitemap。以临时测试内容覆盖中文已发布文章、有英文翻译、缺日文翻译、草稿翻译与未来文章；测试后移除临时内容，重建最终无虚构文章的输出。以临时简历文件验证存在路径分支，测试后移除并恢复最终构建。

如可用，按项目要求使用 astro dev --background 启动本地浏览器预览，检查桌面、移动端导航及阅读布局；记录无法执行的验证，不将未测项目写成通过。

README 更新目录结构、个人信息修改、中文文章与翻译添加、三语言 PDF 上传、后台预览、GitHub 手动推送和 Cloudflare 自动构建流程。最后报告实际文件列表、最终路由、内容目录、文章示例、三语言实现、简历路径、测试结果和待补真实资料。保留全部本地修改供用户审阅。

## 方案取舍

采用共享 Astro 页面与字典，维护成本低，翻译缺失可明确处理。三套独立页面会造成重复和语言漂移；引入 CMS 或客户端国际化框架增加依赖与部署复杂度，均不适合本次简化目标。
