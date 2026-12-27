---
title: '用中文寫部落格：介面翻譯與中文排版'
description: '把 Chapter 的介面改成中文、調整日期格式，以及寫中文技術文章時主題替你處理了哪些細節。這篇也是中文排版的示範頁。'
pubDate: 'August 22 2025'
tags: ['CJK', 'i18n']
category: 'Customization'
---

Chapter 的介面預設是英文，但文章可以用任何語言寫。這篇說明怎麼把介面換成中文，以及主題在中文排版上做了哪些事。這篇文章本身就是中文排版的示範：中英混排、全形標點、程式碼和表格都在裡面。

## 把介面改成中文

所有介面文字都在 `src/config/ui.ts`。先改 `LOCALE`，它決定 `<html lang>`、分享卡片的語系和日期格式：

```ts title="src/config/ui.ts"
export const LOCALE = {
  lang: 'zh-Hant',
  ogLocale: 'zh_TW',
  dates: 'zh-TW',
} as const;
```

接著把 `UI` 裡的字串換成中文。有數量的字串是函式，可以依中文習慣改寫：

```ts title="src/config/ui.ts" del={3-4} ins={5-6}
export const UI = {
  count: {
    posts: (n: number) => plural(n, 'post', 'posts'),
    minutes: (n: number) => `${n} min`,
    posts: (n: number) => `${n} 篇`,
    minutes: (n: number) => `${n} 分鐘`,
  },
  // ...
};
```

改完執行 `pnpm test`。元件裡如果寫死了任何中文字，測試會失敗並指出位置，確保文字都集中在 `ui.ts`。

### 日期格式

日期用瀏覽器內建的 `Intl.DateTimeFormat` 產生，`dates` 改成 `'zh-TW'` 之後，文章頁的日期會變成「2026年11月1日」，歸檔頁的月份會變成「11月」。列表裡的 `2026.11.01` 格式不受語系影響。

## 主題替中文做的事

| 項目 | 做法 |
| --- | --- |
| 字型 | macOS、iOS 用系統的蘋方；其他平台載入 Noto Sans TC，字型檔依 Unicode 範圍切分，只下載頁面用到的字 |
| 行高 | 內文行高 1.9，比一般英文主題寬鬆，方塊字排在一起才不擠 |
| 閱讀時間 | 中文以字計算，英文以單字計算，混排文章也估得準 |
| 網址 | 中文分類和標籤可以直接當網址，例如 `/archive/tag/心得/` |
| 引號 | 英文句子裡的彎引號用英文字型顯示，不會被中文字型畫成全形 |

## 中英混排的建議

主題處理字型和間距，用字還是要靠作者。幾個常見做法：

1. 中文和英文、數字之間加一個半形空格：「在 React 18 之後」，而不是「在React 18之後」。
2. 中文句子用全形標點：，。、；：「」。引號用「」比 “” 更不容易和英文混淆。
3. 指令、API、設定名稱保留原文並用行內程式碼，例如 `getStaticPaths`、`timeZone`。
4. 同一個概念在整個網站只用一種寫法。前面寫「快取」，後面就不要改成 cache。

> 規則沒有唯一正確的版本。挑一套寫進專案的寫作指南，比每篇文章各自判斷省事得多。

## 日文和簡體中文

想寫日文或簡體中文，把 `src/components/BaseHead.astro` 裡的 `@fontsource-variable/noto-sans-tc` 換成 `noto-sans-jp` 或 `noto-sans-sc`，再更新 `semantic.css` 裡 `--font-sans` 的字型名稱，字形才會正確。細節見 [Customizing Colours and Fonts](/post/customizing-the-design/)。
