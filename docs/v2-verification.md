# V2 验证记录

## 基线与内容保全

- Astro 7.4.1，Node.js v24.15.0，原 Node 要求 >=22.22.0 保留。
- 修改前构建成功（15 个页面），原检查通过（321 个本地链接、资源和锚点）。
- 初始 Git 工作区干净。原九篇 Markdown 均为 sample 示例，逐篇检查后归档；九篇正文与五个图片资源经 SHA-256 及独立代码审查验证，和初始提交字节一致。
- 两篇新中文草稿仅有用户提供的主题说明，无发布日期。未生成虚构简历、人像、项目结果或联系方式。

## 自动验证

- 最终 `npm run build` 成功：7 个 HTML 页面，另有 sitemap、robots 和 Cloudflare 重定向文件。`npm test` 通过：2 项单元测试、67 个本地引用及语言/草稿/简历/SEO 检查；`npm run test:content` 通过并清理测试文件；`git diff --check` 通过。
- `npm test`：发布规则、翻译回退、六个首页/列表及 404、站内链接与资源、HTML lang、语言菜单目的地、简历可用状态、草稿隔离、旧重定向规则及目标、sitemap。
- `npm run test:content`：临时测试文章的 Markdown 详情，跨语言不同 slug、缺译与草稿翻译回退、没有中文版时无虚构 x-default、语言筛选、日期倒序、草稿与未来文章隔离、canonical / hreflang / sitemap、英文 PDF 存在分支。
- 无效元信息必须阻止构建：缺发布日期、语言和目录不符、重复 id、重复 translationKey、空日期、数字或布尔日期、无效日期字符串。
- 代码审查发现 YAML 空日期经 z.coerce.date() 变成 1970 年的问题，已以严格类型验证修复并增加回归测试。
- 临时构建以 `.test` 域名验证绝对 SEO 地址，包含 PUBLIC_SITE_URL 和 CF_PAGES_URL 后备配置。测试 finally 清除临时内容及自建 PDF，并按原环境重建。

## 实际浏览器检查

- 桌面中文首页：姓名、身份直接呈现，照片占位与简历不可用说明正常。
- 390px 手机中文首页切英文：页面路径及文案同步变化，无横向溢出。
- 英文思考列表切日文思考列表：目标路径正确，未回到首页。
- 320px 日文列表：导航按断点换行，无横向溢出，HTML lang 为 ja。
- 语言菜单可展开，Escape 可关闭并返回焦点。
- 日文首页入口正常，教育、项目与简历提示使用日文。
- 结束后恢复浏览器视口并关闭测试标签。

## 边界与后续配置

- 当前没有真实站点 URL，普通本地构建会提示，省略 canonical / hreflang，并生成空 sitemap，避免写入 localhost 或猜测域名。正式构建应提供 PUBLIC_SITE_URL（优先）或 Cloudflare 的 CF_PAGES_URL。
- 未部署，因此只验证 `_redirects` 的规则和目标，未声称验证线上 HTTP 301。格式已对照 [Cloudflare 官方文档](https://developers.cloudflare.com/pages/configuration/redirects/)。
- 原项目没有数学公式插件，本次没有额外引入。Markdown 代码块等基本格式已验证。
- 未安装额外类型检查器；站点测试不等同于完整 TypeScript 类型检查。
- 没有提交、推送、部署、更改仓库远程地址或修改 Cloudflare 控制台配置。

## 后续发布授权

上述记录对应最初的本地交付阶段。用户随后明确要求推送到 GitHub 并在 `archie-personal-site.pages.dev` 查看。已提交并推送 V2，浏览器确认正式域名返回新版首页。线上检查发现 CF_PAGES_URL 为临时部署域名，因此后续修正为用户确认的稳定正式域名；PUBLIC_SITE_URL 仍可覆盖。没有修改 Cloudflare 控制台配置或仓库远程地址。
