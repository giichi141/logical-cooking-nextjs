# DESIGN.md — 塩分計算機（ロジカルクッキング）

料理研究家・水島弘史さんのロジカルクッキング理論に基づく、モバイルファーストの塩分・調味料計算ツール。
和の素材感を意識した「和菓子パレット」で統一されたデザインシステムを使用する。

---

## Color Palette

### Brand Colors (wagashi palette)

| Token | Hex | 用途 |
|---|---|---|
| `wagashi-bg` | `#f4f1e8` | ページ背景・セクション背景 |
| `wagashi-header` | `#4a5d23` | 見出し・ラベル・強調テキスト |
| `wagashi-button` | `#6e7b55` | プライマリボタン背景・accent |
| `wagashi-hover` | `#556040` | ボタンホバー状態 |
| `wagashi-border` | `#cfc9b8` | 入力枠・セパレーター |
| `wagashi-card` | `#e8e4d9` | カード・テーブルヘッダー背景 |
| `wagashi-text` | `#2b2b2b` | 本文テキスト |
| `wagashi-muted` | `#aeb79e` | 補足テキスト・非アクティブ要素 |

### Semantic Colors (Tailwind defaults)

- **Error / Warning**: `orange-50` 背景, `orange-300` ボーダー, `orange-800` テキスト
- **Destructive**: `red-400` (削除ボタン通常), `red-600` (ホバー)
- **Disabled**: `gray-300` 背景, `gray-400` テキスト

### Design Principle

> 深緑系（抹茶色）をプライマリに、ベージュ系を背景に使うことで「和の落ち着き」を演出する。
> 蛍光色・高彩度色は使わない。

---

## Typography

- **Font**: システムフォント（`font-sans` / OS デフォルト）
- **Base font size**: `16px`（iOS オートズーム防止のため input/select/textarea は必ず `16px !important`）

| 要素 | クラス | サイズ | Weight |
|---|---|---|---|
| ページタイトル `h1` | `text-2xl font-bold` | 24px | 700 |
| セクション見出し `h2` | `text-base font-bold` | 16px | 700 |
| ラベル | `text-sm font-bold` | 14px | 700 |
| 本文 | `text-sm` | 14px | 400 |
| 補足・注釈 | `text-xs` | 12px | 400 |

---

## Spacing & Layout

- **最大幅**: `max-w-lg`（512px）、`mx-auto` でセンタリング
- **横パディング**: `px-4`（16px）
- **スタックギャップ**: セクション間 `mb-4`（16px）、タイト要素 `mb-2`（8px）
- **セパレーター**: `border-t border-wagashi-border my-4`

---

## Component Styles

### Input / Select

```
border border-wagashi-border rounded px-3 py-2
bg-white text-wagashi-text text-base
focus:outline-none focus:ring-2 focus:ring-wagashi-button
```

- 角丸: `rounded`（4px）
- フォーカス: `ring-2 ring-wagashi-button`

### Primary Button

```
bg-wagashi-button text-white rounded py-2 px-4 font-semibold
hover:bg-wagashi-hover
disabled:opacity-50 disabled:cursor-not-allowed
```

### Card / Seasoning Item

```
bg-wagashi-card border border-wagashi-border rounded p-3
```

### Modal Overlay

```
fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4
```

- コンテンツ: `bg-white rounded-lg shadow-xl w-full max-w-sm p-5`

### Sticky Footer

```
fixed bottom-0 left-0 right-0 bg-wagashi-bg border-t border-wagashi-border z-40 px-4 py-3
```

---

## Iconography

- アイコンフォントは使用しない
- 操作ラベルはテキスト（「削除」「追加」「⚙ 編集」など）またはシンプルな Unicode 記号（`✕`, `⚙`）
- 装飾的なアイコン不使用

---

## Motion & Interaction

- トランジションは最小限（`hover:opacity-90` 程度）
- アニメーションなし（料理中の操作を想定 → シンプルさ優先）
- モーダル表示はフェードなし（即時表示）

---

## Responsive Strategy

- **モバイルファースト**: スマートフォンでの片手操作を前提
- ブレークポイントは使用しない（`max-w-lg` 単一カラムで完結）
- タップターゲット最小: `py-2` 以上を確保

---

## UX Heuristics (Nielsen's 10)

ニールセンの10ヒューリスティクスに基づく設計方針と現状評価。

### H1: システム状態の可視化 ✅
- 計算結果はその場に即時表示
- エラーはオレンジ背景で明示
- `鍋ごと計量`モード時、食材重量をリアルタイム表示
- **改善余地**: 計算済み状態をフッターボタンで示すと良い

### H2: システムと現実世界の一致 ✅
- 「大さじ」「小さじ」など実際の計量単位を使用
- 「はかりの表示」「食材の重量」など台所の言葉に統一
- 塩分濃度のラベルは「薄味・スープ」など具体的な料理に紐付け

### H3: ユーザーのコントロールと自由 ✅
- リセット機能あり（確認ダイアログ付き）
- 調味料を自由に追加・削除できる
- **改善余地**: Undo 機能なし（削除は即時確定）

### H4: 一貫性と標準準拠 ✅
- 全入力フィールドが同一スタイル
- 削除ボタンは常に赤系で統一
- ボタンのプライマリ/セカンダリ区別が明確

### H5: エラー防止 ⚠️
- 調味料リストは最低1件を保持（空にならない）
- 最大20件制限で追加ボタンを無効化
- **課題**: 鍋管理モーダルで全鍋削除後に「鍋ごと計量」を選ぶとセレクタが空になる

### H6: 認識より想起 ✅
- 塩分濃度はボタンで選択（数値を覚える必要なし）
- 調味料はセレクトボックスから選択（タイプ不要）
- 鍋はプリセット登録済みで即選択可能

### H7: 柔軟性と効率性 ✅
- 鍋プリセット（localStorage 永続化）で毎回入力不要
- デフォルト値（500g、0.7%、醤油）で最短操作が可能
- **改善余地**: よく使う調味料セットのプリセット保存は未実装

### H8: 審美的でミニマルなデザイン ✅
- 1カラムのシンプルレイアウト
- 不要な装飾なし
- **改善余地**: ResultTable の `<details>` 展開は初見で気づきにくい

### H9: エラーの認識・診断・回復 ⚠️
- エラーメッセージあり（塩分源なし時）
- **課題**: メッセージが技術的で長い。「醤油など塩分を含む調味料を1つ以上追加してください」など短く直感的にすべき

### H10: ヘルプとドキュメント ⚠️
- ロジカルクッキングの参照リンクあり
- 塩分濃度の各プリセットに料理の例を付与 ✅
- **課題**: 調味料の「比率」の意味が初見ユーザーに伝わりにくい（「醤油:砂糖:みりん = 1:1:1」の説明は page.tsx 冒頭の1行のみ）

---

## Known Issues & Backlog

| 優先度 | カテゴリ | 内容 |
|---|---|---|
| High | H9 エラー | エラーメッセージを短く直感的に改善 |
| High | H5 エラー防止 | 鍋が0件のときの「鍋ごと計量」フォールバック処理 |
| Medium | H10 ヘルプ | 「比率」の概念をツールチップか注釈で説明 |
| Medium | H8 ミニマル | ResultTable の詳細展開 (`<details>`) を視覚的に目立たせる |
| Low | H3 自由度 | 調味料削除時の Undo（一定時間内に取り消し可能） |
| Low | H7 効率性 | 調味料セットのプリセット保存機能 |
