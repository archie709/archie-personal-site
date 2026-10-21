# Archie — Personal Website V1

一本安静的个人出版物：用于求职，也收录思考、阅读与生活记录。基于现有 **Astro 7.4.1**，默认全静态输出，无数据库、后端、React、Tailwind 或 UI 库。

## 本地开发

需要 Node.js >= 22.22.0。首次拉取后执行 `npm ci`。

```sh
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

使用启动输出的 Local URL（端口占用时会自动递增），不要假定一定是 4321。开发服务器必须用后台模式启动。

```sh
npm run build
npm test
```

构建产物在 `dist/`。`npm test` 检查构建后的 15 个页面、站内链接、锚点、图片、标题和描述；修改页面后先重新构建。测试中的 `required` 列表包含 V1 示例详情页，删除或重命名这些示例时需同步调整 `scripts/check-site.mjs`。这不是 TypeScript 类型检查器。

## 页面与文件

| 页面 | 路径 | 内容来源 |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro`，自动读取 featured 条目 |
| Work | `/work/`、`/work/{id}/` | `src/content/work/*.md` |
| Notes | `/notes/`、`/notes/{id}/` | `src/content/notes/*.md` |
| Journal | `/journal/`、`/journal/{id}/` | `src/content/journal/*.md` |
| About | `/about/` | `src/pages/about.astro` 与 `src/config.ts` |
| 404 | `/404.html` | `src/pages/404.astro` |

- `src/content.config.ts`：Content Collections 字段校验，使用 `glob()` loader。
- `src/lib/content.ts`：统一隐藏草稿、日期排序与格式化。
- `src/layouts/`：全站 SEO、阅读布局与文章目录。
- `src/components/`：导航、页脚、项目示意图与列表组件。
- `src/styles/global.css`：颜色、字体、排版、断点与减弱动效设置。
- `public/images/`：随站提供的本地 SVG 插画与社交分享 PNG。

## 首先更新个人信息

修改 `src/config.ts` 中的 `profile`：姓名、技术身份、简介、城市、邮箱、GitHub、教育经历、技能与兴趣。初版身份和简介是可编辑的方向性文案；请根据真实背景确认。

邮箱、GitHub、学校、技能和 CV 未知时保持空值；页面会显示「待补充」，不会生成假链接。

```ts
education: [
  { school: '真实学校名称', degree: '真实学位与专业', period: '真实起止时间', detail: '可选说明' },
],
skills: [
  { category: '语言与工具', items: ['实际使用过的工具'] },
],
```

将正式简历放入 `public/files/archie-cv.pdf`，然后将 `profile.cv` 设置为 `/files/archie-cv.pdf`。已有 CV 时 About 显示下载；未配置时首页、页脚的 CV 入口定位到 About 的说明区。

## 新增 Notes

新建 `src/content/notes/your-note.md`。文件名就是页面 ID，建议使用小写英文与连字符。

```md
---
title: 一篇真实笔记的标题
description: 一两句话介绍这篇文章。
date: 2026-10-21
tags: [技术, 阅读]
category: Technical Notes
featured: true
draft: false
sample: false
---

## 从这里开始

直接写 Markdown。二级标题会自动成为详情页目录。
```

`date` 使用 `YYYY-MM-DD`。列表按日期倒序；首页最多显示三篇 `featured: true` 的 Notes。

通用字段：`title`、`description`、`date` 必填；`tags` 默认空，`featured`、`draft`、`sample` 默认 false。`draft: true` 同时隐藏列表与详情页，不会被静态输出。`sample: true` 会显示示例提示。真实文章完成后改成 false。

## 编辑 Work

三个示例已建立独立 Markdown 文件：MiniTIGER、Agentic Search、Computational Biology。请替换为真实项目背景、时间、职责、方法、结果、反思与资源。

Work 额外字段：

```yaml
subtitle: 项目中文副标题
order: 1
area: Recommender Systems
status: 已完成 / 进行中 / 案例框架
# recommendation、search、biology 三选一
diagram: recommendation
```

按 `order` 升序排列。首页展示最多三个精选项目。正文保留 `## Overview`、`## Approach`、`## Results`、`## Reflections`、`## Resources` 五个部分。用 Markdown 链接添加真实仓库、报告或论文；没有证据的成果与指标保持空缺。

项目图是主题概念示意，不代表已经实现的架构。确认实际实现后，可修改 `ProjectVisual.astro` 或在 Markdown 中加入真实架构图。

## 新增 Journal 与照片

普通日志使用 `kind: entry`；Photo Essay 使用 `kind: photo-essay`。两种形式都支持 Markdown 正文；Photo Essay 额外展示错落式 gallery。

```md
---
title: 一次行走
description: 这段记录的一句话简介。
date: 2026-10-21
tags: [旅行, 摄影]
kind: photo-essay
featured: true
sample: false
cover: /images/my-trip/cover.webp
coverAlt: 照片中实际可见的场景，供无法看到图片的人阅读
coverCaption: 真实地点与图注
location: 真实地点（可选）
gallery:
  - src: /images/my-trip/detail.webp
    alt: 对这张照片的具体描述
    caption: 独立图注
---

写下你的真实记录。
```

图片文件放在 `public/images/my-trip/`，引用时不带 `public`。`cover` 和 `gallery.src` 必须以 `/images/` 开头。建议上传已压缩的 WebP/JPEG，长边约 1600–2000px，保持合理体积。列表会裁切封面；详情图集也会裁切，可在 CSS 中调整 `aspect-ratio` 和 `object-position`。Markdown 正文中的图片保留原始比例。

普通日志省略 gallery 即可。首页显示最近两篇精选 Journal。当前山野、窗边、海岸插画和文章都是明确标注的占位示例，不是个人实拍或真实旅程。

## 视觉与可访问性

配色为纸白 `#F7F4EE`、炭黑 `#2E2A26`、灰绿 `#6F7F72`、木棕 `#9B806B`。正文和小字使用更深的辅助颜色保持可读性。英文标题使用本地系统衬线字体，中文正文使用系统无衬线字体，无远程字体请求。

支持键盘焦点、跳至正文、语义标题、图片替代文本；移动菜单用原生 details/summary，无脚本仍可展开与导航。JavaScript 增强 Escape 关闭、点击外部关闭与桌面断点复位。`prefers-reduced-motion` 会关闭淡入、平滑滚动与过渡。

## SEO 与将来发布前的配置

每页有独立标题、description、Open Graph、社交卡片、语言和 theme-color。404 不索引。实际域名尚未确定时不输出虚构 canonical。

将来准备发布时在本地 `.env` 或构建环境设置：

```dotenv
PUBLIC_SITE_URL=https://你的真实域名
```

设置后重新构建，canonical 和分享图片使用绝对地址。`public/images/social.png` 是 1200×630 的默认分享图，源文件为 `social.svg`。修改源图后可用已安装的 Sharp 重新导出：

```sh
node -e "import('sharp').then(async({default:s})=>{await s('public/images/social.svg').png().toFile('public/images/social.png')})"
```

Journal 如果使用 SVG 占位图，会自动回退到默认 PNG 分享图；换成真实 JPEG/WebP 后会用封面分享。当前阶段不含部署、账号注册或域名购买。

## Astro 7 / Windows 兼容说明

本机 Astro 7.4.1 / Vite 8 内容配置加载时，会将 YAML 与 picomatch 的 CommonJS 入口作为 ESM 执行，出现 `require is not defined`。`astro.config.mjs` 内的极小 Vite bridge 让 Node 读取这两个原始依赖，并向模块运行器暴露导出；未修改 node_modules，也未添加业务依赖。未来升级后如不再复现，可移除 bridge 并重新运行完整构建与站点检查。

参考：[Content Collections](https://docs.astro.build/en/guides/content-collections/)、[路由](https://docs.astro.build/en/guides/routing/)、[Astro 组件](https://docs.astro.build/en/basics/astro-components/)、[样式](https://docs.astro.build/en/guides/styling/)。
