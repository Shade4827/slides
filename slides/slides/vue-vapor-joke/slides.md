---
theme: seriph
title: Vapor Mode(大嘘)を体験!
info: Vue 3.6から登場するVapor Mode、まさに「くる技術」ですよね。
date: 2026-12-19
class: text-center
drawings:
  persist: false
transition: slide-left
mdc: true
duration: 35min
routerMode: hash
---

<Cover title="Vapor Mode(大嘘)を体験!" />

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
- https://www.shade4827.net

<br>
<br>

### 最近のハイライト
- カードが不正利用されたかもと思ったらAmazonの決済が遅延・分割してされていました

---
transition: slide-left
layout: center
---

<p class="text-5xl">Vue.js使ってますか 🖐️</p>

---
transition: slide-left
layout: center
---

<p class="text-5xl">👍</p>

---
transition: slide-left
---

# 今年来た<span class="text-xl">(広義)</span> Vue.js の技術

- Vue.js 3.6.0-rc
  - alien-signals 
  - Vapor Mode
- Nuxt 4.3~4.7
  - Nuxt 3 は EOL
  - Nuxt 5 いつ出るの(2026Q4予定だった)
- Vite 8
- Rolldown 1.0
- Vite+ 1.0
- Vize

---
transition: slide-left
layout: center
---

<p class="text-5xl"><span class="text-green-500">Vapor Mode</span> が来るらしい</p>

---
transition: slide-left
layout: center
---

<p class="text-5xl">どんなモード?</p>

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

<p class="text-5xl">こういうことではない</p>

---
transition: slide-left
---

# Vapor Mode(真)とは

## Vue.js 3.6.0 から登場するコンパイルモード

<br>

- Solid.js から着想を得ている
- 仮想 DOM を使わず、テンプレートから DOM を直接操作するコードを生成する
- Composition API だけで使える
- 「蒸気のように軽く、速く、柔軟に」

<br>

> Cuz we hope Vue Vapor can be lighter, faster, and more flexible. Just like steam… the inspiration for Vapor comes from Solid.js. We hope Vapor can become the Vue version of Solid.

<p class="text-right">
  <a href="https://github.com/sxzz/talks/tree/main/2024-10-vue-fes-japan" target="_blank" rel="noopener norefferer" class="text-sm">
  https://github.com/sxzz/talks/tree/main/2024-10-vue-fes-japan
  </a>
</p>

---
transition: slide-left
---

# Web開発者・利用者にとって何が嬉しいのか

## 破壊的変更がないまま仮想 DOMがなくなる

<br>

- **パフォーマンス向上**: 仮想 DOM の差分比較がなくなり、変更された箇所だけを直接更新する
- **バンドルサイズ縮小**: 仮想 DOM のランタイムが入らなくなる
- **メモリ使用量が減る**: 仮想 DOM のツリーを持たないためメモリが減る

---
transition: slide-left
---

# 体験してみよう!

https://github.com/Shade4827/vue-vapor-overlay

<!-- ここに計測結果を書いたりしたい -->
