---
theme: seriph
title: Vapor Modeを体験!
info: Vue 3.6から登場するVapor Mode、2027年に「くる技術」ですよね。Vapor Mode の要点と嬉しさを紹介します。
date: 2026-12-19
class: text-center
drawings:
  persist: false
transition: slide-left
mdc: true
duration: 35min
routerMode: hash
---

<Cover>
  くる技術!<br>Vapor Mode<s class="text-gray-500"> (大嘘) </s>を体験!
</Cover>

---
transition: slide-left
layout: image-right
image: /images/icon.png
---

# **かげろん** です

- Webエンジニア
  - フロントエンド寄り
  - Vue.js / Nuxt, TypeScript
- 北海道出身・在住
- カードゲーム、コミュニティ活動
  - フロントエンドカンファレンス北海道
  - TechRAMEN Conference
- https://www.shade4827.net

---
transition: slide-left
layout: center
---

<p class="lead">Vue.js使ってますか 🖐️</p>

---
transition: slide-left
layout: center
---

<p class="lead">👍</p>

---
transition: slide-left
---

# 今年来た<span class="text-xl text-gray-500 font-normal">(広義)</span> Vue.js の技術

- Vue.js 3.6.0-rc
  - alien-signals
  - <span v-mark.underline="{ color: 'var(--accent)' }">Vapor Mode</span>
- Nuxt 4.3~4.7
  - Nuxt 3 は EOL
  - Nuxt 5 いつ出るの(2026Q4予定だった) → 昨日来た
    - https://x.com/nuxt_js/status/2133577055258423497?a=YSQrQpPSXAWgB6TcCi0&s=20
- Vite 8
- Rolldown 1.0
- Vite+ 1.0
- Vize

---
transition: slide-left
layout: center
---

<p class="lead"><span class="key">Vapor Mode</span> が来るらしい</p>

---
transition: slide-left
layout: center
---

<p class="lead">どんなモード?</p>

---
transition: slide-left
---

# Vapor = 蒸気

<VaporPlayground width="600px" top="8.5rem" />

<style>
:deep(.vapor-playground-panel) {
  max-height: calc(100% - 9rem);
}
</style>

---
transition: slide-left
layout: center
---

<p class="lead">こういうことではない</p>

---
transition: slide-left
---

# <span class="key">Vapor Mode</span>(真)とは

## Vue.js 3.6.0 から登場するコンパイルモード

- Solid.js から着想を得ている
- <span class="key">仮想 DOM を使わず</span>、テンプレートから DOM を直接操作するコードを生成する
- Composition API でのみ使える
- 「蒸気のように<span class="key">軽く、速く、柔軟に</span>」

> Cuz we hope Vue Vapor can be lighter, faster, and more flexible. Just like steam… the inspiration for Vapor comes from Solid.js. We hope Vapor can become the Vue version of Solid.

<p class="text-right cite">
  <a href="https://github.com/sxzz/talks/tree/main/2024-10-vue-fes-japan" target="_blank" rel="noopener noreferrer">
  https://github.com/sxzz/talks/tree/main/2024-10-vue-fes-japan
  </a>
</p>

---
transition: slide-left
clicks: 2
---

# 何に差が出るのか

<a class="repo-link" href="https://github.com/Shade4827/vue-vapor-overlay" target="_blank" rel="noopener noreferrer">
https://github.com/Shade4827/vue-vapor-overlay
</a>

<div class="benchmark">
  <div class="benchmark-main">
    <div class="benchmark-cell benchmark-head">項目</div>
    <div class="benchmark-cell benchmark-head num">Vue 3.5</div>
    <div class="benchmark-cell benchmark-head">Vapor Mode</div>
    <div class="benchmark-cell">JS 合計サイズ（gzip）</div>
    <div class="benchmark-cell num">30,559 B</div>
    <div class="benchmark-cell num"><span :class="{ key: $clicks >= 1 }">28,919 B</span></div>
    <div class="benchmark-cell">マウントから蒸気が描かれるまで（1枚）</div>
    <div class="benchmark-cell num">44.9ms</div>
    <div class="benchmark-cell num">45.6ms</div>
    <div class="benchmark-cell">props の連続更新 1000回（1枚）</div>
    <div class="benchmark-cell num">23.3ms</div>
    <div class="benchmark-cell num"><span :class="{ key: $clicks >= 2 }">15.2ms</span></div>
    <div class="benchmark-cell">props の連続更新 1000回（50枚）</div>
    <div class="benchmark-cell num">442ms</div>
    <div class="benchmark-cell num"><span :class="{ key: $clicks >= 2 }">301ms</span></div>
    <div class="benchmark-cell">FPS（1枚）</div>
    <div class="benchmark-cell num">35.5</div>
    <div class="benchmark-cell num">34.1</div>
    <div class="benchmark-cell benchmark-cell--last">JS ヒープ（1枚、マウント後）</div>
    <div class="benchmark-cell benchmark-cell--last num">1.85MB</div>
    <div class="benchmark-cell benchmark-cell--last num">1.82MB</div>
  </div>
  <div class="benchmark-notes">
    <div class="benchmark-notes-head"></div>
    <div class="benchmark-notes-row">
      <span v-click="1" class="benchmark-note">← <span class="key">バンドルサイズ</span>が小さい!</span>
    </div>
    <div class="benchmark-notes-row"></div>
    <div class="benchmark-notes-row benchmark-notes-row--span2">
      <span v-click="2" class="benchmark-note">← <span class="key">props 更新</span>が早い!</span>
    </div>
    <div class="benchmark-notes-row"></div>
    <div class="benchmark-notes-row"></div>
  </div>
</div>

---
transition: slide-left
---

# なぜ仮想 DOM をなくすとパフォーマンスが上がる?

## 仮想 DOM の役割: 画面のどこを書き換えるかを決める

1. 描画関数を実行し直して、仮想 DOM を新しく丸ごと作る
2. 新しく作ったものと前のものを比較して、違う所を探す
3. 見つかった違いだけを、実際の画面（DOM）に反映する

<div v-click>
  <p class="takeaway">
  ビルド時点で違いが生まれる箇所が判別できるようになり、<br>
  <span class="key">仮想 DOM をなくして 3 の処理だけ</span>やれば良くなる
  </p>

  <p class="note">※本来は描画速度も上がるが、canvas は Vue が動かしているわけではないため影響しなかった</p>
</div>

---
transition: slide-left
---

# 開発者・利用者にとって何が嬉しいのか

## 簡単にパフォーマンスを上げ、今後も改善しやすくなる

- **破壊的変更がない**
  - Vue.js 2系→3系で破壊的変更が多かった
  - `createVaporApp`, `<script setup vapor>` を使うだけで、修正のコストが少ない
  - 部分的な導入も可能
    - Vuetify などのライブラリが未対応の場合には自分の実装部分だけを Vapor Mode にできる
- **手動での最適化が減る**
  - 細かくコンポーネントを分けてもメモリ使用量が増えにくい
  - 描画が改善され、それ以外の最適化に注力できる

<p v-click class="takeaway">
改善が簡単になる = <span class="key">改善が届くまでが早くなる</span>
</p>

---
transition: slide-left
layout: center
---

<p class="lead">「くる技術」、</p>
<p class="lead key key-finale">Vapor Mode（Vue.js 3.6）</p>
<p class="lead lead-end">に期待!</p>
