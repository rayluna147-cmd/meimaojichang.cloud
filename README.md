# 没毛机场（meimaojichang.cloud）

基于 **Astro 5 静态站点生成（SSG）** 构建的中文机场推荐、排行榜、品牌数据库与全平台客户端百科网站。

## 核心技术栈

- **框架**：Astro 5（纯静态生成，无 SSR 运行时，零多余前端框架依赖）
- **内容管理**：Astro Content Collections（Markdown 文章 + JSON 数据驱动品牌库）
- **站内搜索**：Pagefind（构建期自动索引，浏览器本地检索）
- **SEO / 订阅**：`@astrojs/sitemap`、`@astrojs/rss`、原生 JSON-LD、`public/robots.txt`
- **视觉体系**：MEIMAO BLUE / DIGITAL EDITORIAL（克莱因蓝 `#002FA7` + 磨砂黑 `#080B12` + 冷调白 `#F4F6FA`）

## 本地开发与构建

```bash
npm install
npm run dev      # 本地开发预览
npm run check    # Astro + TypeScript 类型检查
npm run build    # 构建 dist/ 并生成 Pagefind 静态搜索索引
npm run preview  # 本地预览构建后的 dist/
```

---

## 日常运营指南

### 1. 如何新增机场品牌（无需修改页面模板）

1. 复制 `src/content/brands/_template-draft.json` 并重命名为 `<品牌slug>.json`（例如 `my-airport.json`）。
2. 填入核验后的品牌名称、简介、价格区间、套餐数组 `plans`、实测记录 `testRecords` 与 `lastVerifiedAt`。
3. 将 `"status": "draft"` 修改为 `"status": "published"`。
4. 重新执行 `npm run build`（或推送到 GitHub 触发 Cloudflare Pages 自动构建），系统会自动生成：
   - `/brands/<slug>/` 独立品牌详情页
   - 首页与 `/rankings/` 排行榜条目
   - `/brands/` 与 `/comparisons/` 展示卡片
   - Sitemap 与 Pagefind 搜索索引

> `status: "draft"` 的品牌不会生成公开页面，也不会进入 Sitemap 或排行榜。

### 2. 如何修改套餐价格

直接编辑对应品牌文件 `src/content/brands/<slug>.json` 中的 `priceRange` 与 `plans` 数组，并同步更新 `lastVerifiedAt` 核验日期即可。

### 3. 如何调整排行榜顺序

编辑品牌 JSON 中的 `rankOrder` 字段（数字越小排名越靠前，例如 `1`、`2`、`3`）。榜单支持任意数量的品牌扩展，无数量上限。

### 4. 如何新增文章

在 `src/content/articles/` 目录下新建 `.md` 文件，按现有文章的 frontmatter 格式填写 `title`、`description`、`category`、`publishedAt`、`updatedAt`、`status: "published"` 等字段即可自动生成 `/articles/<文件名>/` 页面并更新 RSS、Sitemap 与站内搜索。

---

## GitHub + Cloudflare Pages 部署步骤

1. **创建 GitHub 仓库并推送代码**：
   ```bash
   git init
   git add .
   git commit -m "feat: initial meimaojichang.cloud site"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/meimaojichang.cloud.git
   git push -u origin main
   ```
2. **连接 Cloudflare Pages**：
   - 登录 Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
   - 选择你的 `meimaojichang.cloud` 仓库。
   - 填写构建配置：
     - **Framework preset**：`Astro`
     - **Production branch**：`main`
     - **Build command**：`npm run build`
     - **Build output directory**：`dist`
     - **Root directory**：留空（项目根目录）
3. **绑定正式域名与 HTTPS**：
   - 部署成功后进入项目 **Custom domains** -> 添加 `meimaojichang.cloud`（及可选 `www.meimaojichang.cloud` 重定向至主域名）。
   - Cloudflare 会自动配置 DNS 解析并签发免费 HTTPS 证书。
4. **提交搜索引擎收录**：
   - 在 **Bing Webmaster Tools** 与 **Google Search Console** 验证 `https://meimaojichang.cloud`。
   - 提交 XML Sitemap：`https://meimaojichang.cloud/sitemap-index.xml`。
   - 如需使用 IndexNow，请参考 `scripts/indexnow/README.md`。
