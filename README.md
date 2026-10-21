# Archie Xiao · 个人网站 V2

基于现有 Astro 7.4.1 项目重构。以中文为默认语言，支持 English 和日本語；主要页面只有首页、思考。全站静态构建，无 React、UI 库、数据库或服务端功能。

## 目录与路由

```text
src/
  config.ts                 姓名、公开联系方式、简历路径、站点地址
  i18n.ts                   三语言界面文案、教育经历、简介与路由函数
  data/projects.ts          三语言项目简介、方法、成果与真实链接
  content.config.ts         thoughts 字段验证
  content/thoughts/
    zh/                     中文文章；目前只有两篇草稿
    en/                     仅放实际完成的英文文章
    ja/                     仅放实际完成的日文文章
  lib/
    content.ts              查询、日期格式化、翻译关联与重复字段检查
    publication.mjs         统一公开规则及文章语言切换
  components/               Header、Footer、HomePage、ThoughtsPage、ThoughtList
  layouts/                  全站元信息与 680px 文章阅读布局
  pages/                    静态路由、404、sitemap.xml、robots.txt
  styles/global.css         响应式排版与三语言系统字体
public/
  cv/                       正式简历 PDF
  favicon.svg
  _redirects                Cloudflare Pages 旧链接永久重定向
archive/v1/
  content/                  原九篇 Markdown，保留原始内容及元信息
  assets/images/            旧示例插画及社交图片，不公开输出
scripts/
  check-site.mjs            构建后的页面、链接、语言、SEO 和草稿检查
  publication.test.mjs      发布规则与翻译回退单元测试
  check-content.mjs         临时内容及简历文件的完整构建测试
```

| 页面 | 中文 | English | 日本語 |
| --- | --- | --- | --- |
| 首页 | / | /en/ | /ja/ |
| 思考列表 | /thoughts/ | /en/thoughts/ | /ja/thoughts/ |
| 文章 | /thoughts/[id]/ | /en/thoughts/[id]/ | /ja/thoughts/[id]/ |

文章 URL 使用元信息中的 `id`，不依赖文件名。`404.html`、`sitemap.xml`、`robots.txt` 是辅助输出。

## 修改个人信息

- `src/config.ts`：姓名、邮箱、GitHub。未知联系方式保留空字符串，不会生成虚假链接。配置公开地址时请使用你确认愿意公开的联系方式。
- `src/i18n.ts`：简介、教育、兴趣与所有界面文案。三个语言对象字段对应，修改事实时同步更新各语言；英文、日文不必逐句直译。
- `src/data/projects.ts`：三个项目的说明、方法、成果和链接。当前没有已确认的实测指标，页面明确显示材料待补充；请仅填真实完成的工作和可核验的结果。
- 项目的 `links` 可添加 `{ label: '代码仓库', href: 'https://实际项目地址' }`，并为各语言填写自然的链接名称。
- 暂无真实照片，首页仅显示有说明的占位框。提供照片后可修改 HomePage 中的该区域，用真实图片和准确的替代文本替换。

## 添加中文文章

在 `src/content/thoughts/zh/` 新建 Markdown 文件，例如 `my-new-thought.md`：

```yaml
---
id: my-new-thought
title: 你的真实标题
description: 用一句话概括文章内容。
language: zh
draft: true
tags: []
translationKey: my-new-thought
---
```

然后在元信息下写正文。草稿不需要日期。准备发表时，将 `draft` 改为 `false`，并添加真实的 `date: "YYYY-MM-DD"`。可选 `updated` 为实际更新日期，不能早于发布日期。建议日期字符串加引号，避免 YAML 时间戳自动转换；日期按 UTC 解释，显示按对应语言格式化。

- `id` 必须是小写字母、数字与连字符组成的单层 slug，在同语言内唯一。
- `translationKey` 是一篇文章的稳定跨语言标识；同语言内不能重复。
- 语言必须与目录一致；缺少真实发布日期的非草稿会阻止构建。
- 默认 `draft: true`。草稿、无日期文章、未来日期文章不会生成公开详情页，也不进入首页、列表、hreflang 或 sitemap。
- 到了未来发布日期仍需重新构建才会公开；这是静态网站，不会自动定时发布。
- 支持 Markdown 标题、引用、图片、列表、链接、代码块和表格。建议文章正文从二级标题开始。图片放在 public 的独立目录，并写准确替代文本。
- 原站未配置数学公式插件，本次未额外加入依赖；原始 LaTeX 语法不会自动转为排版公式。

目前两篇计划文章仅有用户提供的主题说明，均为草稿，未填写发布日期。

## 添加英文与日文翻译

文章翻译完成后，在 `en/` 或 `ja/` 添加独立 Markdown：

```yaml
---
id: a-natural-english-slug
title: Your finished English title
description: A concise description of the finished article.
language: en
draft: true
tags: []
translationKey: my-new-thought
---
```

与中文原文共享 `translationKey`，各语言 `id` 可以不同。翻译有独立的真实发布日期和草稿状态。不要创建空白翻译副本或用中文原文充当英文、日文内容。

原生语言菜单用于手机和电脑，也支持键盘和 Escape 关闭。首页切到对应首页，列表切到对应列表；文章切到实际公开的对应翻译，缺译、草稿或尚未到发布日期时回到目标语言的思考列表。SEO alternate 只包含实际公开的文章版本。

## 上传三种语言简历

文件名与默认映射如下：

| 语言 | 放置路径 | 下载 URL |
| --- | --- | --- |
| 中文 | public/cv/archie-cv-zh.pdf | /cv/archie-cv-zh.pdf |
| 英文 | public/cv/archie-cv-en.pdf | /cv/archie-cv-en.pdf |
| 日文 | public/cv/archie-cv-ja.pdf | /cv/archie-cv-ja.pdf |

映射位于 `src/config.ts` 的 `cvPaths`。每种语言独立检查文件是否存在，缺失时显示禁用按钮与本地化说明，不生成 404 下载链接，也不以其他语言 PDF 替代。上传后重新构建；开发服务器运行时若未即时更新，可刷新或重启后台服务器。

## 本地预览

保留原 Node.js 要求：>=22.22.0。首次拉取运行 `npm ci`。

```sh
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

使用启动输出的 Local URL，端口占用时可能变化。不要在前台启动 dev。开发服务器不模拟 Cloudflare 的 `_redirects` 规则。

```sh
npm run build
npm test
npm run test:content
npm run preview
```

`npm test` 检查已构建的 dist，请先构建。检查脚本不等同于 TypeScript 类型检查器。

`npm run test:content` 会创建明确标注为测试用途的临时文章及必要时的英文 PDF 占位文件，构建并验证不同 slug 的翻译、缺译回退、草稿与未来文章隔离、排序、Markdown 详情、SEO、简历可用分支和非法元信息。测试通过或失败都会在 finally 中清除自己创建的文件，并按原环境重建真实站点；不要与其他构建或手动编辑测试文件同时运行。测试文件使用独占创建，不会覆盖已有正式简历。若进程被强制结束，检查名称含 `test-fixture-` 的文章，并确认 PDF 是否为正式文件后再手动清理和重建。

## SEO 与正式域名

默认正式域名为用户确认的 `https://archie-personal-site.pages.dev`，可以用 `PUBLIC_SITE_URL` 覆盖。Cloudflare 临时部署域名不会替代正式 canonical；将来绑定自定义域名后，在构建环境设置 `PUBLIC_SITE_URL` 并重新构建。

本地可创建被 Git 忽略的 `.env`，填写：

```dotenv
PUBLIC_SITE_URL=https://你的真实正式域名
```

不要复制占位域名直接发布。默认构建使用已确认的 Pages 正式域名输出 canonical、hreflang 和 sitemap。首页与列表具备三语言 alternate，文章只关联真实公开翻译。404、草稿、归档和旧链接不进 sitemap；robots.txt 在有站点地址时声明 sitemap。

## 旧内容与链接

原有九篇文件均带有 `sample: true`，已检查并完整归档，不作为正式发表内容迁入思考集合。原占位插画也已保留在非公开归档内。工作提纲中未证实的建议方法没有转成已完成项目声明。

`public/_redirects` 保留旧链接兼容：

- About 到首页。
- Work 列表到首页项目区，三个项目详情到对应项目锚点。
- Notes、Journal 列表与旧详情到思考列表。

这些是 Cloudflare Pages 的永久重定向规则；本地测试检查规则和目标存在，真正的 HTTP 301 行为由 Cloudflare Pages 提供。

## GitHub 与 Cloudflare Pages

继续使用现有 GitHub 仓库与 Cloudflare Pages 项目：

- Build command：`npm run build`
- Output directory：`dist`
- 静态输出，不添加服务器适配器。
- Node 版本要求及 Windows 内容加载兼容处理保持原样。

V2 本地改造完成后，已按用户后续授权推送到现有 main 分支，通过原 Cloudflare Pages 集成部署。以后更新内容时，可以手动执行：

```sh
git diff
git status
git add .
git commit -m "Refactor personal site to V2"
git push
```

推送前检查暂存区，避免提交不打算公开的文件。推送到现有 Cloudflare Pages 监听的分支后，由原 GitHub 集成自动构建与部署；不需要改变远程地址或重新创建 Pages 项目。

官方参考：[路由](https://docs.astro.build/en/guides/routing/)、[国际化](https://docs.astro.build/en/guides/internationalization/)、[内容集合](https://docs.astro.build/en/guides/content-collections/)、[组件](https://docs.astro.build/en/basics/astro-components/)、[样式](https://docs.astro.build/en/guides/styling/)。
