# やることリスト — サーバーサイドTODOアプリ

Webアプリケーション開発３（01〜14回）で学んだ技術で作りました。
Node.jsの標準HTTPサーバ + Pug + Prisma（PostgreSQL）だけで作った、サーバーに保存するシンプルなやることリストです。講義の構成（`index.js` / `lib/` モジュール分割）をそのまま使っています。

## できること

- やることの追加（140文字まで、空の投稿は受け付けない）
- 一覧表示（新しいものが上に来る）
- 完了・未完了の切替
- 削除（確認ダイアログつき）
- Cookieによるダークモード切替（30日間覚える）
- 完了件数の表示（○ / ○ 件が完了）

## ローカルでの動かし方（Docker、講義01・08と同じ）

```bash
cp .env.example .env
docker compose up --build
npx prisma db push
```

ブラウザで http://localhost:8000 を開く。

Dockerを使わずに動かす場合は、PostgreSQLを用意して `.env` の `DATABASE_URL` を書き換え、`npm install` → `npx prisma db push` → `npm start`。

## Renderでの公開方法（講義04・14と同じ流れ）

1. このリポジトリをGitHubにプッシュする
2. Renderで「New +」→「Blueprint」→このリポジトリを選ぶ（`render.yaml` がWebサービスとPostgreSQLを作る）
3. デプロイが終わったら表示されるURLを開く

ポート番号は `process.env.PORT` から取るので、Render側の設定は不要（講義04）。

## 構成

```
index.js             サーバの起動だけ（講義06）
lib/router.js        URLとメソッドを見て処理に振り分ける（講義06）
lib/tasks-handler.js 一覧・追加・切替・削除・テーマ切替の処理（講義06・08・09・12）
lib/handler-utils.js フォームの読取・リダイレクトなどの共通処理（講義02）
views/index.pug      画面のテンプレート（講義03：Pug）
public/style.css     見た目（講義10・11：デザイン改善、ダークモード対応）
prisma/schema.prisma データベースの形（講義08：Prisma、Taskモデル）
Dockerfile           講義01と同じ作りのDockerイメージ
compose.yaml         アプリ + PostgreSQL のローカル起動用（講義01・08）
render.yaml          Renderへのデプロイ設定（講義04・14）
```

## 講義との対応

| 講義 | 使っているところ |
| --- | --- |
| 01 HTTPサーバー / ログ | アクセスログとエラーログを `console.info` / `console.error` で出す。Dockerfileも講義と同じ作り |
| 02 HTTPのメソッド / フォーム | 追加・切替・削除・テーマ切替はすべてPOSTフォーム。フォームの内容は `parseBody` で読む |
| 03 テンプレートエンジン | Pugで一覧とフォームを描く |
| 04 Renderで公開 | `process.env.PORT`、render.yaml |
| 06 UI・URI・モジュールの設計 | `/tasks`、`/tasks/:id/toggle`、`/tasks/:id/delete` のRESTfulなURI。処理は `lib/` に分ける |
| 08 データベースへの保存 | Prisma + PostgreSQLで保存・読出・削除。`Task` モデルは講義の `Post` モデルと同じ考え方 |
| 09 削除機能 | 削除ボタンと確認ダイアログ |
| 12 Cookieで作るダークモード | `cookies` モジュールで `theme` Cookie（有効期限30日）を読み書きして配色を切り替える |
| 13 XSS脆弱性の対策 | Pugの `#{ }` は自動エスケープ。`<script>` を入力しても文字として表示される |
| 14 CSRF脆弱性の対策 | 状態を変える操作はすべてPOST。テーマ切替もリンク（GET）ではなくフォームにした |

## 注意

- Renderの無料PostgreSQLは90日で期限が切れる。長く使う場合は有料プランにするか、作り直すこと。
