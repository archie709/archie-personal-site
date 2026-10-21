# V2 修改文件清单

M：修改；D：旧路径移除；A：新增。原九篇 Markdown 与五个图片资源均已移入 archive/v1，保留原始字节，D 不代表归档内容被丢弃。

## 已跟踪文件

```text
M	README.md
M	astro.config.mjs
M	package.json
D	public/images/coast.svg
D	public/images/mountains.svg
D	public/images/social.png
D	public/images/social.svg
D	public/images/window.svg
M	scripts/check-site.mjs
M	src/components/Footer.astro
M	src/components/Header.astro
D	src/components/JournalCard.astro
D	src/components/NoteList.astro
D	src/components/PageIntro.astro
D	src/components/ProjectVisual.astro
D	src/components/SectionHeading.astro
D	src/components/WorkCard.astro
M	src/config.ts
M	src/content.config.ts
D	src/content/journal/a-line-between-land-and-sea.md
D	src/content/journal/an-ordinary-afternoon.md
D	src/content/journal/where-the-mountains-begin.md
D	src/content/notes/building-a-baseline.md
D	src/content/notes/reading-as-a-conversation.md
D	src/content/notes/room-for-uncertainty.md
D	src/content/work/agentic-search.md
D	src/content/work/computational-biology.md
D	src/content/work/minitiger.md
M	src/layouts/ArticleLayout.astro
M	src/layouts/Layout.astro
M	src/lib/content.ts
M	src/pages/404.astro
D	src/pages/about.astro
M	src/pages/index.astro
D	src/pages/journal/[...id].astro
D	src/pages/journal/index.astro
D	src/pages/notes/[...id].astro
D	src/pages/notes/index.astro
D	src/pages/work/[...id].astro
D	src/pages/work/index.astro
M	src/styles/global.css
```

## 新增文件

```text
A	archive/v1/README.md
A	archive/v1/assets/images/coast.svg
A	archive/v1/assets/images/mountains.svg
A	archive/v1/assets/images/social.png
A	archive/v1/assets/images/social.svg
A	archive/v1/assets/images/window.svg
A	archive/v1/content/journal/a-line-between-land-and-sea.md
A	archive/v1/content/journal/an-ordinary-afternoon.md
A	archive/v1/content/journal/where-the-mountains-begin.md
A	archive/v1/content/notes/building-a-baseline.md
A	archive/v1/content/notes/reading-as-a-conversation.md
A	archive/v1/content/notes/room-for-uncertainty.md
A	archive/v1/content/work/agentic-search.md
A	archive/v1/content/work/computational-biology.md
A	archive/v1/content/work/minitiger.md
A	docs/superpowers/plans/2026-10-21-personal-site-v2.md
A	docs/superpowers/specs/2026-10-21-personal-site-v2-design.md
A	docs/v2-verification.md
A	public/_redirects
A	public/cv/.gitkeep
A	scripts/check-content.mjs
A	scripts/publication.test.mjs
A	src/components/HomePage.astro
A	src/components/ThoughtList.astro
A	src/components/ThoughtsPage.astro
A	src/content/thoughts/en/.gitkeep
A	src/content/thoughts/ja/.gitkeep
A	src/content/thoughts/zh/organizing-a-campus-singing-contest.md
A	src/content/thoughts/zh/why-a-personal-website.md
A	src/data/projects.ts
A	src/i18n.ts
A	src/lib/publication.mjs
A	src/pages/[lang]/index.astro
A	src/pages/[lang]/thoughts/[slug].astro
A	src/pages/[lang]/thoughts/index.astro
A	src/pages/robots.txt.ts
A	src/pages/sitemap.xml.ts
A	src/pages/thoughts/[slug].astro
A	src/pages/thoughts/index.astro
A	docs/v2-changes.md
```

完整使用说明见 README.md，测试范围及限制见 docs/v2-verification.md。
