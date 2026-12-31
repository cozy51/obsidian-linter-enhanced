# Linter Enhanced

Obsidianのノートの書式を整えるプラグイン[「Linter」](https://github.com/platers/obsidian-linter)を、日本語で分かりやすく設定できるようにしたものです。

整形のしくみは本家のLinterと同じです。設定画面の説明文と具体例を見るだけで、各ルールを有効にするかどうかを判断できることを目指しています。

![「連続する空行を1行にまとめる」の説明と、整形前後の具体例](docs/images/examples.png)

## 本家との違い

- **日本語の説明**：すべての設定項目について、何が変わるか、どんなときに便利か、何に注意すべきかを、実際の動作を確かめて書き直しました。
- **整形前後の具体例**：各ルールの「具体例を見る」を開くと、整形前と整形後が並んで表示されます。削除される部分は赤、追加される部分は緑です。空白、タブ、改行も記号で見えます。
- **カテゴリのアイコンと説明**：どのカテゴリに何の設定があるかが、一覧で分かります。
- **日本語での検索**：Obsidianの設定検索で「空行」「箇条書き」「日付」「プロパティ」などと入力すると、関連するルールが見つかります。

具体例は、開いたときに実際の整形処理で作ります。お使いのノートを読んだり変更したりすることはありません。

![カテゴリの一覧と、「箇条書き」で検索した結果](docs/images/categories-and-search.png)

## 導入方法

Obsidian 1.14.4以降が必要です。コミュニティプラグインの一覧には登録していないため、BRATを使うか、手動で導入します。

**本家の「Linter」とは同時に使えません。** 先に本家を無効にしてください。

### BRATで導入する（おすすめ）

[BRAT](https://github.com/TfTHacker/obsidian42-brat)は、一覧に登録されていないプラグインを導入・更新するためのプラグインです。新しいバージョンもBRATから更新できます。

1. コミュニティプラグインの一覧から「BRAT」を導入して有効にします。
2. BRATの設定で「Beta プラグインを追加」を押します。
3. リポジトリの欄に `https://github.com/cozy51/obsidian-linter-enhanced` を入力し、バージョンは「最新バージョン」を選んで追加します。
4. 設定の「コミュニティプラグイン」で「Linter Enhanced」が有効になっているか確認します。

更新するときは、コマンドパレットで「BRAT: Plugins: Check for updates to all beta plugins and UPDATE」を実行します。BRATの設定で、起動時に自動で更新することもできます。更新しても、Linter Enhancedの設定は残ります。

手動で導入済みの場合も、同じ手順でBRATに追加すれば、次からBRATで更新できます。

### 手動で導入する

1. [リリースページ](https://github.com/cozy51/obsidian-linter-enhanced/releases)から `linter-enhanced.zip` をダウンロードして展開します。
2. 展開した `linter-enhanced` フォルダを、Vaultの `.obsidian/plugins/` に入れます。
3. Obsidianを再起動し、設定の「コミュニティプラグイン」で「Linter Enhanced」を有効にします。

### 本家の設定を引き継ぐ

設定の保存形式は本家と同じなので、そのまま使えます。

1. Obsidianを終了します。
2. `.obsidian/plugins/obsidian-linter/data.json` を、`.obsidian/plugins/linter-enhanced/` にコピーします。

Linterのコマンドに割り当てたホットキーは引き継がれないため、設定し直してください。

## 使い方

1. 設定の「Linter Enhanced」を開き、「整形ルール」からカテゴリを選びます。
2. 説明と具体例を確認し、使いたいルールを有効にします。最初はすべて無効です。
3. コマンドパレットで「現在のファイルのLint結果をプレビューする」を実行し、変わる箇所を確認します。
4. 問題がなければ「現在のファイルをLintする」を実行します。

保存したときや、別のファイルに切り替えたときに自動で整形することもできます。どちらも最初はオフです。

> [!IMPORTANT]
> 多くのノートをまとめて整形する前に、Vaultのバックアップを取ってください。

### 知っておきたいこと

- 多くのルールは、コードブロック、Mermaid、数式ブロックの中を変更しません。変更することがあるルールには、説明文に「注意」を書いています。貼り付け時のルールは、貼り付ける内容がコードでも変更します。
- プロパティ（YAML）の書き方に誤りがあると、プロパティを扱うルールでエラーになり、そのノートの整形は中断されます。
- Obsidianの表示言語が日本語以外のときは、本家と同じ各言語の説明が表示されます。具体例の文章は日本語のままです。
- 各ルールの本のアイコンから開く詳しい説明は、本家のドキュメント（英語）です。

## 開発

```bash
npm ci
npm test
npm run build
npm run minify-css
```

本家との差分、更新の取り込み方、説明文と具体例の書き方、リリース手順は[docs/ENHANCED.md](docs/ENHANCED.md)にまとめています。本家のREADMEは[docs/README.upstream.md](docs/README.upstream.md)にあります。

説明文や具体例の誤りは、[このリポジトリのIssue](https://github.com/cozy51/obsidian-linter-enhanced/issues)に報告してください。

## ライセンス

[MIT License](LICENSE)です。整形処理を含む元のプログラムの著作権は、Linterの作者であるVictor Tao氏にあります。
