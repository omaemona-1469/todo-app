# 提出用（Webアプリケーション開発３）— 下書き

> 2026-11-28 07:10 JST 時点の下書き。WebアプリケーションのURLとGitHubのURLは未確定（公開・pushがまだのため）。
> 作成済みのアプリ本体は `~/workspace/todo-app/`（index.js / lib/ / views/index.pug / prisma/schema.prisma / render.yaml / README.md）。

## 記入用テンプレート

- **作品名：** やることリスト
- **作品名の説明：** サーバーに保存するシンプルなTODOアプリです。Node.jsの標準HTTPサーバ + Pug + Prisma（PostgreSQL）で作った、Webアプリケーション開発３（01〜14回）で学んだ技術で作りました。やることの追加・一覧表示・完了切替・削除ができ、Cookieでダークモードを30日間覚えます。
- **頑張った所や、工夫した所、見どころなど：** 講義の技術を1つずつ対応づけました。Pugの自動エスケープによるXSS対策（講義13）、状態を変える操作をすべてPOSTにするCSRF対策の基本（講義14）、RESTfulなURI設計と `index.js` / `lib/` のモジュール分割（講義06）、Cookieによるダークモード（講義12）。データベースは講義08の通りPostgreSQLで、Renderでは `render.yaml` のBlueprintがWebサービスとデータベースをまとめて作ります。
- **WebアプリケーションのURL：** （未公開 — Renderへのデプロイ待ち）
- **GitHubのURL：** https://github.com/omaemona-1469/todo-app

## 検証済み（2026-11-28 朝、りそな調べ）

- `index.js` と `lib/` 各ファイルの構文OK。`prisma generate` は成功（v6.19.3）。
- ローカルでPostgreSQL 16を起動し、`prisma db push` が成功（DB `todo` と同期済み）。サーバーを起動してcurlで全項目を確認済み：GET /（200）、タスク追加・一覧表示、完了切替、削除、ダークモードのCookie付与と表示切替、/health（200）、/style.css（200）、存在しないURLで404、`<script>` 入力は `&lt;script&gt;` にエスケープされる（XSS対策が働く）。DBには生の文字列のまま保存され、表示時のみエスケープされることも確認済み。
- 未検証：RenderのURLでの実起動。公開後に同じ項目を触って確認すること。

## 残りの手順（承認が必要なもの）

1. GitHubにリポジトリを作り、`todo-app` をpushする（GitHubへのpushは毎回1回限りの承認が必要）。
2. Renderで「New +」→「Blueprint」→そのリポジトリを選択。`render.yaml` がWebサービスとPostgreSQLを作る。Build Command: `npm install && npx prisma generate && npx prisma db push`、Start Command: `node index.js`。
3. 公開されたURLで追加・完了切替・削除・ダークモードを触って確認し、上のテンプレートのURL欄を埋めて提出する。

## 注意

- 2026-11-07時点の情報ではWebアプリケーション開発３の最終締切は11月29日とされていましたが、ユーザーは2026-11-23に「大学は終わってる」と言ってS8〜S10の追跡を削除済みです。この課題に今も締切があるのかは未確認です。締切があるなら残り手順は今日・明日中の対応が必要です。
