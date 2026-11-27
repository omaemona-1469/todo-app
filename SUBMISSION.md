# 提出用（Webアプリケーション開発３）— 下書き

> 2026-11-28 07:45 JST 時点の下書き。公開済み。WebアプリケーションのURLは https://todo-app-6hlg.onrender.com。
> 作成済みのアプリ本体は `~/workspace/todo-app/`（index.js / lib/ / views/index.pug / prisma/schema.prisma / render.yaml / README.md）。

## 記入用テンプレート

- **作品名：** やることリスト
- **作品名の説明：** サーバーに保存するシンプルなTODOアプリです。Node.jsの標準HTTPサーバ + Pug + Prisma（PostgreSQL）で作りました。やることの追加・一覧表示・完了切替・削除ができ、Cookieでダークモードを30日間覚えます。
- **頑張った所や、工夫した所、見どころなど：** 講義の技術を1つずつ対応づけました。Pugの自動エスケープによるXSS対策（講義13）、状態を変える操作をすべてPOSTにするCSRF対策の基本（講義14）、RESTfulなURI設計と `index.js` / `lib/` のモジュール分割（講義06）、Cookieによるダークモード（講義12）。データベースは講義08の通りPostgreSQLで、Renderの無料枠はデータベース1つまでなので、nn-chat用の既存PostgreSQLを使い回してtodo用のデータベースを作り、Webサービスだけ新規作成しました。
- **WebアプリケーションのURL：** https://todo-app-6hlg.onrender.com
- **GitHubのURL：** https://github.com/omaemona-1469/todo-app

## 検証済み（2026-11-28 朝、りそな調べ）

- `index.js` と `lib/` 各ファイルの構文OK。`prisma generate` は成功（v6.19.3）。
- ローカルでPostgreSQL 16を起動し、`prisma db push` が成功（DB `todo` と同期済み）。サーバーを起動してcurlで全項目を確認済み：GET /（200）、タスク追加・一覧表示、完了切替、削除、ダークモードのCookie付与と表示切替、/health（200）、/style.css（200）、存在しないURLで404、`<script>` 入力は `&lt;script&gt;` にエスケープされる（XSS対策が働く）。DBには生の文字列のまま保存され、表示時のみエスケープされることも確認済み。
- Renderで公開済み（2026-11-28 07:44 JST、デプロイ成功・Live）。URLは https://todo-app-6hlg.onrender.com（todo-app.onrender.com は既に使われていたため、Renderが -6hlg を付けた）。公開URLを開いて「やることリスト」「0 / 0 件が完了しています」が表示されることを確認済み。デプロイしたコミットは 5ab9d2f（ユーザーがREADMEを整理したもの）。無料プランのため、アクセスがないとスリープし、次回アクセス時に50秒以上かかる場合がある。
- 失敗したBlueprint「todo-app」がRenderのダッシュボードに残っている（リソースは作られていない）。`render.yaml` はtodo-dbの新規作成を書いたままなので、このままBlueprintを同期すると同じエラーになる。

## 残りの手順

1. 上のテンプレートを提出するだけ。GitHubへのpushは毎回1回限りの承認が必要（SUBMISSION.mdのURL記入分はまだpushしていない）。

## 注意

- 2026-11-07時点の情報ではWebアプリケーション開発３の最終締切は11月29日とされていましたが、ユーザーは2026-11-23に「大学は終わってる」と言ってS8〜S10の追跡を削除済みです。この課題に今も締切があるのかは未確認です。締切があるなら残り手順は今日・明日中の対応が必要です。
