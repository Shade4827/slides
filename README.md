# slides

Slidevで作成したスライドをNuxtアプリ上で公開するサイトです

- Slidevでスライド作成
- CIで静的アセット生成（HTML / PNG / JSON）
- Nuxtで一覧・詳細ページを提供
- Cloudflare Workersでホスティング

## ディレクトリ構成

```
nuxt/                   # フロントエンドアプリケーション
slides/                 # Slidevプロジェクト群
scripts/                # ビルドスクリプト
nuxt/public/slides      # ビルドされたスライド(CI生成)
nuxt/public/slides.json # ビルドされたスライドの一覧
```

## 環境構築

Node.js 26.15.1 と pnpm 12.31.0 を使う。バージョンは `mise.toml`、`.node-version`、各 `package.json` の `packageManager` に固定している。

```bash
pnpm install
pnpm --dir nuxt install
```

## local

```bash
cd nuxt
pnpm exec cf dev
```

`cf dev` は Nuxt の開発サーバーを Workers ランタイムで起動する。`cf dev` と `cf build` にログインは不要。本番へアップロードするときだけ `cf auth login` を一度実行する。

## スライド生成

```bash
pnpm build:slides
```

## 本番ビルド

```bash
pnpm build
```

## Cloudflare Workers へデプロイ

`deploy` ブランチにはスライドの生成物が入っている。Nuxt のビルドと Worker へのアップロードは `nuxt/` で、Cloudflare CLI (`cf`) が行う。Worker 名は `slides`。

```bash
cd nuxt
pnpm exec cf auth login
NUXT_PUBLIC_SITE_URL=https://slides.shade4827.net/ pnpm deploy
```

`pnpm deploy` は `cf deploy`。ビルドもこのコマンドが行う。アップロードせずにビルド結果だけ確認する場合:

```bash
cd nuxt
NUXT_PUBLIC_SITE_URL=https://slides.shade4827.net/ pnpm exec cf build
pnpm exec cf deploy --dry-run
```

開発サーバーは `pnpm preview:cf`（`cf dev`）でも起動できる。

### Workers Builds（ダッシュボード）

Git 接続のビルド設定はリポジトリに無い。この PR をマージして `deploy` ブランチへ生成物が push される前に、Cloudflare ダッシュボードで Worker `slides` の **Settings > Build** を次のとおり変える。変えないと、既定の `npx wrangler deploy` が `cloudflare.config.ts` を読まずデプロイに失敗する。

Workers Builds の Node.js は `nuxt/.node-version`（`26.15.1`）を読む。pnpm は `nuxt/package.json` とリポジトリ直下の `package.json` の `packageManager`（`pnpm@12.31.0`）を読む。ダッシュボードの Build variables に `NODE_VERSION` や `PNPM_VERSION` がある場合は、ファイルより環境変数が優先されることがあるので、`NODE_VERSION=26.15.1` に合わせるか、変数を外してファイルの値を使う。

Node.js 26 の公式配布物には Corepack が入っていない。Workers Builds は pnpm を Corepack 経由で動かすため、この PR をマージしたあとの最初のビルドログで `pnpm install` が成功し、`using pnpm v12.31.0` と出ることを確認する。`corepack: not found` や `pnpm: command not found` で依存関係のインストールが失敗した場合は、Build variables に `SKIP_DEPENDENCY_INSTALL=1` を追加し、Deploy command を `npm install -g pnpm@12.31.0 && pnpm install --frozen-lockfile && pnpm exec cf deploy` に変える。Preview command を使っている場合も、同じように pnpm を先に入れる。

- Root directory: `nuxt`（`cloudflare.config.ts` があるディレクトリ。すでに `nuxt` ならそのままでよい）
- Production branch: `deploy`（変更しない）
- Build command: 空のままにする。`cf deploy` が `nuxt build` を実行する。ここにもビルドを書くと二度ビルドされる
- Deploy command: `pnpm exec cf deploy`
- Preview command（プレビュービルドを有効にしている場合）: `pnpm exec cf previews deploy`
- Build variables: `NUXT_PUBLIC_SITE_URL`=`https://slides.shade4827.net/` を残す

Workers Builds はダッシュボード側の API トークンで認証する。GitHub Actions には `CLOUDFLARE_API_TOKEN` を追加しなくてよい（ワークフローは Wrangler を呼んでいない）。ローカルから本番へ出すときだけ `cf auth login` を使う。

## スライド追加方法

1. slides/slides/ にディレクトリを作成し、slides.md を作成。もしくはtemplateディレクトリをコピー

```
slides/slides/my-slide/
  └── slides.md
```

2. CIが自動で以下を生成
    - HTML
    - サムネイル画像
    - slides.json
3. /slide-view/my-slide/ で公開される

### localでのスライド確認方法

```
pnpm dev slides/[directory]/slides.md
```

## デプロイフロー

1. mainブランチにpush
2. GitHub ActionsでSlidevをビルド
3. 生成物をdeployブランチにpush
4. Cloudflare Workers が `deploy` ブランチをビルドしてデプロイする
