# Linter Enhanced の保守

Linter Enhancedは、[platers/obsidian-linter](https://github.com/platers/obsidian-linter)のコミット `41c7b28` を元にしています。

## 方針

- 整形処理（`src/rules/`、`src/rules-runner.ts`、`src/utils/`）は変更しません。
- 設定キー、保存形式、ルールのIDは変更しません。
- 独自の処理は `src/enhanced/` に置き、本家のファイルには呼び出しだけを書きます。

## 独自に追加したファイル

| 場所 | 内容 |
| --- | --- |
| `src/enhanced/locale/ja.ts` | 日本語の文言。本家の `src/lang/locale/ja.ts` の代わりに使う |
| `src/enhanced/examples/` | 具体例。カテゴリごとに分けている |
| `src/enhanced/example-runner.ts` | 本家の整形ルールで、具体例の整形後を作る |
| `src/enhanced/diff.ts` | 整形前後の違いを区切る |
| `src/enhanced/search-keywords.ts` | 設定検索のキーワード |
| `src/enhanced/ui/` | カテゴリの説明、具体例の表示、本家と同時に有効なときの警告 |
| `src/enhanced/styles.css` | 追加した画面の見た目 |
| `__tests__/enhanced/` | 上記のテスト |
| `docs/ENHANCED.md`、`docs/images/` | この文書と、READMEの画像 |

## 変更した本家のファイル

更新を取り込むときに競合しやすいのは、ここに挙げたファイルです。

| ファイル | 変更点 |
| --- | --- |
| `src/lang/helpers.ts` | 日本語の読み込み先 |
| `src/ui/settings.ts` | カテゴリの説明、検索キーワード、具体例の呼び出し。ルールの説明文は、検索対象になるよう定義側へ移動 |
| `src/main.ts` | 本家と同時に有効なときの警告の呼び出し |
| `manifest.json`、`manifest-beta.json`、`versions.json`、`package.json`、`package-lock.json` | 名前、ID、バージョン、CSSの結合 |
| `scripts/js/docs.ts` | 本家のREADMEの出力先を `docs/README.upstream.md` に変更 |
| `.github/workflows/` | 対象ブランチに `main` を追加。リリースは、`main` のバージョンが上がったときに自動で公開する。本家専用の処理は、このリポジトリでは実行しない |
| `esbuild.config.mjs`、`.gitignore`、`test-vault/` | プラグインのフォルダ名 |
| `README.md` | 日本語で新しく作成 |

すべての差分は、次のコマンドで確認できます。

```bash
git diff upstream/master...HEAD
```

## 本家の更新を取り込む

最初の1回だけ、本家を登録します。

```bash
git remote add upstream https://github.com/platers/obsidian-linter.git
```

1. 作業用のブランチを作り、本家の更新をマージします。履歴を保つため、squashではなくマージを使います。

   ```bash
   git fetch upstream
   ```

   ```bash
   git merge upstream/master
   ```

2. 競合したら、本家の変更を取り込んだうえで、上の表にある変更を残します。`README.md` と、名前・ID・バージョンは、このリポジトリの内容を残します。
3. 依存関係を更新し、検証します。

   ```bash
   npm ci
   ```

   ```bash
   npm run compile
   ```

4. 失敗した内容に応じて直します。

   | 失敗した検証 | 直すところ |
   | --- | --- |
   | 型チェックで `locale/ja.ts` がエラー | 増減した文言を、日本語にも反映する |
   | 「結果が変わる具体例が1つ以上ある」 | 新しいルールの具体例を追加する |
   | 「すべてのルールにキーワードがあり…」 | 新しいルールのキーワードを追加する |
   | 具体例のスナップショット | 整形結果が変わっている。説明文と具体例を見直してから、スナップショットを更新する |
   | `descriptions.test.ts` | 説明文に書いた注意点が、実際の動作と合わなくなっている。説明文を見直す |

5. 本家の英語の説明文が変わっていないか確認します。テストでは分からないため、次の差分を見て、必要なら日本語にも反映します。

   ```bash
   git diff ORIG_HEAD HEAD -- src/lang/locale/en.ts
   ```

6. この文書の先頭にある、元にしたコミットを更新します。

## 説明文の書き方

- 英語の直訳ではなく、ソースとテストで確かめた動作を書きます。
- 「何が変わるか」「どんなときに便利か」「注意」の順に、短く書きます。
- 意図しない変更が起こりうる場合は、`<br><b>注意：</b>` に続けて書きます。
- 専門用語には、短い補足を付けます。
- 記号や入力例は `<code>` で囲みます。`<br>` は、閉じタグのある文でだけ使えます。
- 本家の説明と実際の動作が違う場合は、実際の動作を書きます。

## 具体例の書き方

`src/enhanced/examples/` の、カテゴリ別のファイルに書きます。

- 書くのは整形前だけです。整形後は、本家の整形ルールで作ります。
- 設定値で結果が変わる場合は、代表的な設定値ごとに例を作ります。設定値は `options` に、保存データと同じキーで書きます。
- 結果が変わらないことを示す例には、`unchanged: true` を付けます。

追加したらスナップショットを更新し、整形後が説明文と合っているか、必ず目で確認します。

```bash
npx jest __tests__/enhanced -u
```

## リリース

`main` にある `manifest.json` のバージョンがまだリリースされていなければ、GitHub Actionsがテストとビルドをして、リリースを自動で公開します。BRATの利用者には、このリリースが更新として届きます。バージョンを上げないマージでは、何も公開されません。

1. 作業ブランチで、次のバージョンを指定して実行します。関係するファイルのバージョンが更新され、コミットとpushまで行われます（`jq` が必要です）。

   ```bash
   bash scripts/pre-regular-release 1.0.1
   ```

2. PRを作り、`main` にマージします。
3. [Actions](https://github.com/cozy51/obsidian-linter-enhanced/actions)の「Release Obsidian plugin」が成功し、リリースが公開されたことを確認します。失敗した場合は、原因を直してから、同じ画面で再実行します。

BRATに正しく届けるために、次の点を守ります。

- バージョンは必ず前より大きくします。BRATは、導入済みのバージョンより大きい場合だけ更新します。
- バージョンの先頭に `v` を付けません。タグには `manifest.json` のバージョンがそのまま使われます。
- リリースには `main.js`、`manifest.json`、`styles.css` を必ず添付します（自動で添付されます）。
- 下書きのリリースはBRATから見えません。
- `1.1.0-beta.1` のように `-` を含むバージョンはプレリリースになります。BRATの利用者にはプレリリースも届きます。

`scripts/create-release` は本家用なので使いません。

ビルドで作られる `main.js` と `styles.css` は、リポジトリには含めません。
