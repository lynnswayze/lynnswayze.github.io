<div align="center">

<h1>Chapter</h1>

<p>為技術長文與系列文設計的三欄式 Astro 主題，完整支援中日韓文字排版。</p>

<p>
  <img alt="Astro 7" src="https://img.shields.io/badge/Astro-7-ff5d01?style=flat-square&logo=astro&logoColor=white">
  <img alt="Node.js 22.23.4 以上" src="https://img.shields.io/badge/node-%E2%89%A522.23.4-5fa04e?style=flat-square&logo=nodedotjs&logoColor=white">
  <img alt="pnpm 12" src="https://img.shields.io/badge/pnpm-12-f69220?style=flat-square&logo=pnpm&logoColor=white">
  <a href="./LICENSE"><img alt="MIT 授權" src="https://img.shields.io/badge/license-MIT-0066cc?style=flat-square"></a>
</p>

<p>
  <a href="https://astro-theme-chapter.vercel.app"><strong>線上展示</strong></a> ·
  <a href="https://astro-theme-chapter.vercel.app/post/getting-started/"><strong>使用說明</strong></a> ·
  <a href="./README.md"><strong>English</strong></a>
</p>

</div>

![Chapter 的桌面版與手機版：文章標題帶章節編號，旁邊是章節目錄與閱讀進度，分別為亮色與 Tokyo Night 暗色](./.github/assets/preview.webp)

## 目錄

- [功能](#功能)
- [效能](#效能)
- [設計](#設計)
- [快速開始](#快速開始)
- [專案結構](#專案結構)
- [設定](#設定)
- [撰寫文章](#撰寫文章)
- [指令](#指令)
- [部署](#部署)
- [調整設計](#調整設計)
- [更新主題](#更新主題)
- [致謝](#致謝)
- [授權](#授權)

## 功能

**閱讀**

- [x] 編號章節與固定目錄：標示目前章節、顯示閱讀進度與 `3 / 6` 計數
- [x] 系列文：每篇文章與首頁最新文章皆列出同系列的所有文章
- [x] 三欄版面，依螢幕寬度收合為兩欄、一欄
- [x] 亮色與暗色（Tokyo Night）模式，程式碼區塊配色與頁面一致

**寫作**

- [x] 程式碼區塊採用 [Expressive Code](https://expressive-code.com/)：檔名標題、終端機外框、行號、標記行、diff、可折疊區段
- [x] 數學式於 build 時由 MathJax 轉為 SVG
- [x] 表格、註腳、待辦清單、圖片放大
- [x] 草稿僅在 `pnpm dev` 顯示

**中日韓文字**

- [x] 內建依 Unicode 範圍切分的 Noto Sans TC
- [x] 閱讀時間以字數計算中文
- [x] 中文分類與標籤可作為網址

**網站**

- [x] 歸檔頁提供年度主題圖表與時間軸
- [x] <kbd>⌘</kbd>／<kbd>Ctrl</kbd> + <kbd>K</kbd> 搜尋
- [x] [swup](https://swup.js.org/) 換頁動畫
- [x] RSS、sitemap，文章提供 Open Graph 與 JSON-LD
- [x] 介面文字集中於單一檔案，便於翻譯
- [x] 不載入任何第三方字型或分析服務

| 首頁 | 歸檔 | 暗色模式 |
| --- | --- | --- |
| ![首頁](./.github/assets/home.webp) | ![歸檔頁](./.github/assets/archive.webp) | ![暗色模式的文章頁](./.github/assets/post-dark.webp) |

## 效能

展示網站文章頁的 [Lighthouse](https://developer.chrome.com/docs/lighthouse) 分數：

| | 效能 | 無障礙 | 最佳做法 | SEO |
| --- | :---: | :---: | :---: | :---: |
| 桌面版 | 100 | 100 | 100 | 100 |
| 行動版 | 99 | 100 | 100 | 100 |

## 設計

Chapter 以 [andywangtw.dev](https://andywangtw.dev) 的設計為基礎。技術文章的閱讀方式接近書籍而非動態消息：讀者通常先瀏覽大綱，再跳至所需段落，之後回頭查閱特定細節。設計依此而來。

**版面**

- 寬度 1440px 以上為三欄：左欄為作者、分類與標籤（280px），中欄為內容，右欄在文章頁為章節目錄，在列表頁為隨機文章、歸檔與 RSS（320px）。
- 寬度小於 1440px 時，列表頁將右欄移至內容下方，文章頁則隱藏左欄，使章節目錄維持在內文旁。寬度小於 1024px 時，左欄收合為選單與可橫向捲動的分類列，章節目錄收合為 header 下方的一列。
- 左右欄貼齊螢幕邊緣，以細線與中欄分隔，不使用卡片。
- 內文寬度上限為 720px（螢幕寬度 1920px 以上為 880px），使中英文的每行長度皆適中。
- 文章列表依中欄寬度切換為一至三欄，使用 container query 而非螢幕寬度判斷。

**風格**

- **亮色**：Apple 風格的中性灰（白底與 `#f5f5f7`，文字 `#1d1d1f`），搭配單一藍色強調色（`#0066cc`）。
- **暗色**：Tokyo Night 色票（底色 `#1a1b26`、文字 `#c0caf5`、強調色 `#7aa2f7`），與程式碼區塊使用相同配色。
- **以文字為主**：標題字級大、字距緊，章節編號（`01`、`02`）為主要裝飾，以細線分隔區塊，不使用卡片與陰影。內文行高 1.9，適合中文閱讀。
- **毛玻璃僅用於導覽**：固定 header 與手機版導覽列為半透明，內容區塊皆為實色。

以上皆定義為 `src/styles/tokens/` 中的設計 token（參見[調整設計](#調整設計)）。

## 快速開始

需要 [Node.js](https://nodejs.org/) 22.23.4 以上版本。

```sh
# pnpm（建議）
pnpm create astro@latest --template AndyWang505/astro-theme-chapter

# npm
npm create astro@latest -- --template AndyWang505/astro-theme-chapter
```

亦可在 GitHub 選擇 **Use this template** 建立 repo。

啟動開發伺服器：

```sh
cd my-blog
pnpm install
pnpm dev
```

主題使用 pnpm 12（定義於 `packageManager`）。已安裝 Corepack 時，執行一次 `corepack enable` 即會自動使用該版本。

## 專案結構

```text
├── public/                 頭像、favicon、分享圖、文章封面
├── src/
│   ├── components/         版面、側欄、文章、列表與 UI 元件
│   ├── config/
│   │   ├── site.ts         網站、作者、footer、分類、標籤、系列
│   │   ├── banner.ts       首頁 banner
│   │   ├── ui.ts           介面文字、語言、日期格式
│   │   └── pagination.ts   每頁文章數
│   ├── content/
│   │   ├── blog/           文章（Markdown）
│   │   └── about.md        關於頁內文
│   ├── layouts/            頁面與文章版型
│   ├── lib/                文章資料處理與測試
│   ├── pages/              路由
│   ├── scripts/            前端互動（目錄、搜尋、選單）
│   └── styles/
│       └── tokens/         設計 token
├── astro.config.mjs
└── package.json
```

## 設定

網站設定與內容位於 `src/config/` 與 `src/content/`：

| 檔案 | 用途 |
| --- | --- |
| `src/config/site.ts` | 網站名稱、網址、時區、作者資訊與連結、footer、分類、標籤、系列 |
| `src/config/banner.ts` | 首頁 banner 圖片與來源標註（未設定時顯示格線圖案） |
| `src/config/ui.ts` | 所有介面文字、頁面語言、日期格式 |
| `src/config/pagination.ts` | 每頁文章數 |
| `src/content/blog/` | 文章 |
| `src/content/about.md` | 關於頁內文 |
| `public/` | 頭像、favicon、預設分享圖 |

部署前請將 `site.ts` 的 `url` 設為網站網域。sitemap、RSS、canonical 連結與 `robots.txt` 皆依此產生。部署到 Vercel 時，會自動改用 `VERCEL_PROJECT_PRODUCTION_URL` 的正式網域。

### 中文介面

介面預設為英文。若要使用中文介面，請將 `src/config/ui.ts` 中 `UI` 的字串翻譯為中文，並將 `LOCALE` 設為：

```ts
export const LOCALE = {
  lang: 'zh-Hant',
  ogLocale: 'zh_TW',
  dates: 'zh-TW',
} as const;
```

日期將顯示為「2026年11月1日」格式。

示範文章同時作為使用說明：[Configuring Chapter](./src/content/blog/configuring-chapter.md) 說明各項設定，[Writing Long-Form Posts with Chapters](./src/content/blog/writing-long-form-posts.md) 說明章節、系列與草稿，[用中文寫部落格](./src/content/blog/chinese-interface.md) 說明中文介面設定，並作為中文排版範例。不再需要時可直接刪除。

## 撰寫文章

文章為 `src/content/blog/` 下的 Markdown 檔，檔名即網址：`hello-world.md` 對應 `/post/hello-world/`。

```md
---
title: 'Hello, world'
description: '顯示於列表、搜尋與連結預覽。'
pubDate: 'December 1 2026'
heroImage: '/covers/hello.webp'
tags: ['Markdown']
category: 'Writing'
---

## 第一章
```

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `title` | 是 | |
| `description` | 是 | |
| `pubDate` | 是 | 任何 `Date` 可解析的格式 |
| `updatedDate` | 否 | 與 `pubDate` 不同時顯示於日期旁 |
| `heroImage` | 否 | `public/` 下的路徑 |
| `category` | 是 | `ARCHIVE_THEMES` 中的一個分類 |
| `tags` | 是 | `ALLOWED_TAGS` 中的 1～3 個標籤 |
| `isDraft` | 否 | 設為 `true` 時僅在 `pnpm dev` 顯示 |

- **章節**：`##` 為編號章節，`###` 列於所屬章節下。
- **系列**：於 `site.ts` 的 `SITE_SERIES` 新增 tag，並為同系列文章加上該 tag。
- **分類與標籤**須先列於 `site.ts`。使用未列出的分類或標籤時 `pnpm test` 會失敗，以避免拼字錯誤產生多餘標籤。

## 指令

| 指令 | 說明 |
| --- | --- |
| `pnpm dev` | 於 `localhost:4321` 啟動開發伺服器 |
| `pnpm build` | 執行型別檢查並將網站輸出至 `dist/` |
| `pnpm preview` | 於本機預覽 build 結果 |
| `pnpm test` | 執行測試（文章分類標籤、設計 token、樣式規則） |

## 部署

`pnpm build` 會在 `dist/` 產生靜態網站，可部署至任何靜態主機。使用 Vercel、Netlify 或 Cloudflare Pages 時，連結 repo 並設定：

| 設定 | 值 |
| --- | --- |
| Build command | `pnpm build` |
| Output directory | `dist` |
| Node.js 版本 | 22.23.4 以上 |

使用 Vercel 時，另需設定環境變數 `ENABLE_EXPERIMENTAL_COREPACK=1`，以使用 pnpm 12。

## 調整設計

顏色、間距、字級與圓角皆為 `src/styles/tokens/` 中的 CSS 變數，分為三層：原始色板、語意 token（亮色與暗色）、元件尺寸。修改 token（例如強調色或暗色模式的某個顏色），所有使用該 token 的元件即隨之更新。元件僅使用語意 token，測試會檢查三層之間的一致性。

## 更新主題

從範本建立的網站是主題的複本，主題更新不會自動套用。合併新版本的方式：

```sh
git remote add theme https://github.com/AndyWang505/astro-theme-chapter.git
git fetch theme
git merge theme/main --allow-unrelated-histories
```

衝突通常出現在 `src/config/` 與 `src/content/`，即網站自訂內容所在位置。各版本的變更內容請見 [releases 頁面](https://github.com/AndyWang505/astro-theme-chapter/releases)。

## 致謝

使用 [Astro](https://astro.build/)、[Tailwind CSS](https://tailwindcss.com/)、[Expressive Code](https://expressive-code.com/)、[swup](https://swup.js.org/)、[MathJax](https://www.mathjax.org/)、[PhotoSwipe](https://photoswipe.com/)。字型為 [Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC) 與 [JetBrains Mono](https://www.jetbrains.com/lp/mono/)，皆採 SIL Open Font License，經由 [Fontsource](https://fontsource.org/) 提供。

## 授權

[MIT](./LICENSE)
