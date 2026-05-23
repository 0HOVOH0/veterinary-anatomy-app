# Veterinary Anatomy Review App

以 `Next.js + React + TypeScript + Tailwind CSS` 建立的前端 MVP，主題聚焦於獸醫脈管學與周邊神經系統複習，資料先全部放在本地 TypeScript 檔案，無需外部資料庫。

## 啟動方式

```bash
npm install
npm run dev
```

預設首頁是 Dashboard，主要頁面包含：

- Dashboard：今日複習數量、章節正確率、弱點排名、最近錯題、快速入口
- Lessons：章節筆記、搜尋、重點整理、常考點、加入複習卡
- Atlas：圖片圖譜與 annotation 點位
- Mind Map：可展開收合的樹狀心智圖
- Flashcards：翻卡、熟悉度、本地收藏卡片
- Quiz：單選、多選、排序題，立即解析與記錄
- Diagnosis：依答題紀錄計算章節正確率與弱點
- Notes：localStorage 筆記與基本 Markdown 顯示

## 專案結構

```text
.
├─ public/
│  └─ atlas/
│     ├─ aortic-branches.svg
│     ├─ heart-overview.svg
│     ├─ lymph-flow.svg
│     ├─ peripheral-nerves.svg
│     └─ venous-return.svg
├─ src/
│  ├─ app/
│  │  ├─ atlas/page.tsx
│  │  ├─ diagnosis/page.tsx
│  │  ├─ flashcards/page.tsx
│  │  ├─ lessons/page.tsx
│  │  ├─ mind-map/page.tsx
│  │  ├─ notes/page.tsx
│  │  ├─ quiz/page.tsx
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  ├─ components/
│  │  ├─ atlas/atlas-page.tsx
│  │  ├─ dashboard/dashboard-page.tsx
│  │  ├─ diagnosis/diagnosis-page.tsx
│  │  ├─ flashcards/flashcards-page.tsx
│  │  ├─ layout/app-shell.tsx
│  │  ├─ lessons/lessons-page.tsx
│  │  ├─ mind-map/mind-map-page.tsx
│  │  ├─ notes/markdown-preview.tsx
│  │  ├─ notes/notes-page.tsx
│  │  ├─ quiz/quiz-page.tsx
│  │  └─ ui/
│  ├─ data/
│  │  ├─ atlas.ts
│  │  ├─ chapters.ts
│  │  ├─ flashcards.ts
│  │  ├─ mind-map.ts
│  │  └─ quiz.ts
│  ├─ hooks/
│  │  ├─ use-flashcard-store.ts
│  │  ├─ use-local-storage.ts
│  │  ├─ use-notes.ts
│  │  └─ use-quiz-results.ts
│  ├─ lib/
│  │  ├─ constants.ts
│  │  ├─ content.ts
│  │  ├─ diagnosis.ts
│  │  ├─ storage.ts
│  │  └─ utils.ts
│  └─ types/index.ts
├─ next.config.mjs
├─ package.json
├─ postcss.config.js
├─ tailwind.config.ts
└─ tsconfig.json
```

## 資料如何擴充

### 1. 新增章節

編輯 [src/data/chapters.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/data/chapters.ts)。

每個 `Chapter` 至少包含：

```ts
{
  id: "new-chapter",
  titleZh: "中文章節名",
  titleEn: "English Title",
  category: "heart" | "artery" | "vein" | "lymph" | "nerve",
  summary: "章節摘要",
  keyTerms: ["term A", "term B"],
  importantPoints: ["重點 1", "重點 2"],
  relatedImages: ["atlas-image-id"],
  topics: [
    {
      id: "topic-id",
      titleZh: "子主題中文",
      titleEn: "Subtopic English",
      explanation: "中文解釋",
      keyTerms: ["keyword"],
      takeaways: ["重點整理"],
      examFocus: ["常考點"]
    }
  ]
}
```

### 2. 新增圖片與標註

1. 將圖片放入 `public/atlas/`
2. 編輯 [src/data/atlas.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/data/atlas.ts)

範例結構：

```ts
{
  id: "atlas-new",
  title: "New Atlas Image",
  chapterId: "heart",
  imageUrl: "/atlas/new-image.svg",
  annotations: [
    {
      id: "ann-1",
      labelZh: "中文標註",
      labelEn: "English Label",
      abbreviation: "Abbr",
      x: 52,
      y: 33,
      description: "說明文字",
      relatedChapterId: "heart"
    }
  ]
}
```

`x`、`y` 使用圖片百分比座標，方便之後直接套用 PPT 匯出的圖片。

### 3. 新增題目

編輯 [src/data/quiz.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/data/quiz.ts)。

目前 UI 已實作：

- `single-choice`
- `multiple-choice`
- `ordering`

資料結構預留：

- `matching`
- `image-labeling`

範例：

```ts
{
  id: "q-new",
  chapterId: "artery",
  topic: "Aortic arch",
  type: "single-choice",
  question: "題目文字",
  options: [
    { id: "a", label: "選項 A" },
    { id: "b", label: "選項 B" }
  ],
  correctAnswer: ["a"],
  explanation: "解析",
  difficulty: "medium",
  tags: ["artery", "branch"]
}
```

排序題請把 `correctAnswer` 寫成正確順序的 `option.id` 陣列。

### 4. 新增複習卡

編輯 [src/data/flashcards.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/data/flashcards.ts)。

範例：

```ts
{
  id: "fc-new",
  chapterId: "lymph",
  front: "正面問題",
  back: "背面答案",
  tags: ["thoracic duct"],
  difficulty: "easy",
  mastery: 1
}
```

`mastery` 是預設熟悉度，實際使用後會由 `localStorage` 覆寫。

## localStorage 設計

所有本地儲存都集中在 hooks 與 storage helper：

- [src/hooks/use-local-storage.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/hooks/use-local-storage.ts)
- [src/hooks/use-flashcard-store.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/hooks/use-flashcard-store.ts)
- [src/hooks/use-quiz-results.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/hooks/use-quiz-results.ts)
- [src/hooks/use-notes.ts](/C:/Users/hankh/Documents/Codex/2026-05-23/web-app-veterinary-anatomy-ppt-pdf/src/hooks/use-notes.ts)

已儲存內容包括：

- Quiz 作答結果
- Flashcard 熟悉度
- 收藏卡片清單
- 使用者筆記

## 後續可擴充方向

- 匯入實際 PPT/PDF 圖片並校正 annotation 座標
- 補上 matching / image-labeling 題型互動
- 增加 spaced repetition 排程
- 新增學習歷程時間軸與每日任務
- 串接後端做帳號同步
