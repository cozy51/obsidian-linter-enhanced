import type en from '../../lang/locale/en';

/**
 * Linter Enhanced の日本語表示。
 *
 * 本家の src/lang/locale/ja.ts の代わりに使う。型を en と同じにしているので、本家で文言が増えると
 * typecheck で不足が分かる（実行時は、不足した文言だけ英語で表示される）。
 *
 * 書き方の方針は docs/ENHANCED.md を参照。
 */
const ja: typeof en = {
  'commands': {
    'lint-file': {
      'name': '現在のファイルをLintする',
      'error-message': '次のファイルのLint中にエラーが発生しました：',
    },
    'lint-file-unless-ignored': {
      'name': '現在のファイルをLintする（除外対象は除く）',
    },
    'preview-lint-file': {
      'name': '現在のファイルのLint結果をプレビューする',
    },
    'restart-background-workers': {
      'name': 'Linterのバックグラウンド処理を再起動する',
    },
    'lint-all-files': {
      'name': 'Vault内のすべてのファイルをLintする',
      'error-message': 'すべてのファイルのLint中に、次のファイルでエラーが発生しました：',
      'success-message': 'すべてのファイルをLintしました',
      'errors-message-singular': 'すべてのファイルをLintしました。エラーが1件ありました。',
      'errors-message-plural': 'すべてのファイルをLintしました。エラーが{NUM}件ありました。',
      'start-message': 'Vault内のすべてのファイルを書き換えます。意図しない変更が入る可能性があります。',
      'submit-button-text': 'すべてLintする',
      'submit-button-notice-text': 'すべてのファイルをLintしています...',
    },
    'migrate-old-frontmatter-keys': {
      'name': 'Linterの古いプロパティを、すべてのファイルで「linter」の下へ移動する',
      'start-message': 'プロパティの最上位にある linter-yaml-title-alias と disabled rules を、「linter」キーの下へ移動します。除外していないすべてのファイルが対象で、すべてのルールを無効にしたファイルも含みます。それ以外の内容は変更しません。',
      'submit-button-text': '古いプロパティを移動する',
      'submit-button-notice-text': 'Linterの古いプロパティを移動しています...',
      'error-message': 'Linterの古いプロパティの移動中に、次のファイルでエラーが発生しました：',
      'success-message': '{NUM}個のファイルで、Linterの古いプロパティを移動しました。',
      'errors-message-singular': 'エラーが1件ありました。',
      'errors-message-plural': 'エラーが{ERROR_COUNT}件ありました。',
    },
    'lint-all-files-in-folder': {
      'name': '現在のフォルダ内のすべてのファイルをLintする',
      'start-message': '{FOLDER_NAME} 内のすべてのファイル（サブフォルダを含む）を書き換えます。意図しない変更が入る可能性があります。',
      'submit-button-text': '{FOLDER_NAME} 内をすべてLintする',
      'submit-button-notice-text': '{FOLDER_NAME} 内のすべてのファイルをLintしています...',
      'error-message': 'フォルダ内のLint中に、次のファイルでエラーが発生しました：',
      'success-message': '{FOLDER_NAME} 内の{NUM}個のファイルをLintしました。',
      'message-singular': '{FOLDER_NAME} 内の{NUM}個のファイルをLintしました。エラーが1件ありました。',
      'message-plural': '{FOLDER_NAME} 内の{FILE_COUNT}個のファイルをLintしました。エラーが{ERROR_COUNT}件ありました。',
    },
    'paste-as-plain-text': {
      'name': 'プレーンテキストとして貼り付ける（整形しない）',
    },
    'ignore-folder': {
      'name': 'フォルダをLintの対象から除外する',
    },
    'ignore-file': {
      'name': 'ファイルをLintの対象から除外する',
    },
    'lint-file-pop-up-menu-text': {
      'name': 'ファイルをLintする',
    },
    'lint-folder-pop-up-menu-text': {
      'name': 'フォルダをLintする',
    },
    'ignore-file-pop-up-menu-text': {
      'name': 'ファイルをLintの対象から除外する',
    },
    'ignore-folder-pop-up-menu-text': {
      'name': 'フォルダをLintの対象から除外する',
    },
  },

  'logs': {
    'plugin-load': 'プラグインを読み込んでいます',
    'plugin-unload': 'プラグインを終了しています',
    'folder-lint': 'フォルダをLintしています：',
    'linter-run': 'Lintを実行しています',
    'file-change-yaml-lint-run': '編集内容の変更に合わせて、プロパティの日時を更新しています',
    'file-change-yaml-lint-skipped': '内容が変わっていないため、プロパティの日時は更新しませんでした',
    'file-change-yaml-lint-skipped-empty': 'ファイルが空のため、プロパティの日時は更新しませんでした',
    'file-change-yaml-lint-warning': 'ファイル情報がない状態で、プロパティの日時の更新が始まりました。どこかで問題が起きています。',
    'paste-link-warning': 'クリップボードの内容がリンクなので、貼り付け時の整形を中止しました。貼り付けを扱うほかのプラグインとの競合を避けるためです。',
    'see-console': '詳しくはコンソールを確認してください。',
    'unknown-error': 'Lint中に不明なエラーが発生しました。',
    'overlapping-replacements-error': 'ルールの置換箇所は、順番どおりで重なりがない必要があります',
    'paragraph-gap-conflict-error': '同じ間隔を共有する段落どうしで、置換内容が一致していません',
    'protected-ranges-combine-error': 'Lintのコンテキストから作られていない保護範囲には、除外する種類を追加できません',
    'protected-ranges-projection-error': 'Lintのコンテキストから作られていない保護範囲からは、変換後の文章を取得できません',
    'invalid-projection-replacements-error': '変換用の置換箇所は、並び順が正しく、空でなく、重なりのない範囲と、空でない文字列で指定する必要があります',
    'moment-locale-not-found': 'Moment.jsのロケールを {MOMENT_LOCALE} に切り替えようとしましたが、{CURRENT_LOCALE} になりました',
    'file-change-lint-message-start': 'Lintしました：',
    'custom-command-callback-warning': 'カスタムコマンドのコールバックは、統合テストでのみ設定してください。',
    'file-content-changed-mid-lint': 'Lintの実行中に「{FILE_NAME}」の内容が変わったため、Lintの結果を破棄しました',
    'file-skipped': 'すべてのルールが無効なので、「{FILE_NAME}」はLintしませんでした。',

    // rules-runner.ts
    'pre-rules': '通常のルールより前に実行するルール',
    'post-rules': '通常のルールより後に実行するルール',
    'rule-running': '通常のルール',
    'custom-regex': 'カスタム正規表現',
    'running-custom-regex': 'カスタム正規表現を実行しています',
    'running-custom-lint-command': 'カスタムコマンドを実行しています',
    'custom-lint-duplicate-warning': '同じコマンド（「{COMMAND_NAME}」）を、カスタムコマンドとして2回実行することはできません。',
    'custom-lint-error-message': 'カスタムコマンド',

    // rules-runner.ts and rule-builder.ts
    'disabled-text': 'は無効です',

    // rule-builder.ts
    'run-rule-text': '実行中：',

    // logger.ts
    'timing-key-not-found': '計測用のキー「{TIMING_KEY}」が一覧にないため、無視しました',
    'milliseconds-abbreviation': 'ms',

    'invalid-date-format-error': '「{FILE_NAME}」の作成日時「{DATE}」の形式を判別できなかったため、作成日時は変更しませんでした',

    // yaml.ts
    'invalid-delimiter-error-message': '区切り文字に指定できるのは1文字だけです',

    // mdast.ts
    'missing-footnote-error-message': '脚注「{FOOTNOTE}」は、注釈より前に本文からの参照がないため処理できません。すべての脚注について、注釈より前の本文に参照を入れてください。',
    'too-many-footnotes-error-message': '脚注の番号「{FOOTNOTE_KEY}」に、注釈が2つ以上あります。1つの番号につき注釈が1つになるように修正してください。',

    // rules.ts
    'wrapper-yaml-error': 'プロパティ（YAML）のエラー：{ERROR_MESSAGE}',
    'wrapper-unknown-error': '不明なエラー：{ERROR_MESSAGE}',
    'error-message-format': '「{RULE_NAME}」でエラーが発生しました。{ERROR_MESSAGE}',

    // table.ts
    'unexpected-pre-table-content': '表の行の先頭を整える処理で、想定外の結果になりました。表の行「{TABLE_ROW}」の前にある引用の部分に、空白以外の文字が見つかりました（行の先頭：「{START_OF_LINE}」）。',

    // worker
    'worker-identifier': 'Linterのバックグラウンド処理 {NUM}',
  },

  'validation': {
    // utils/validation.ts
    'yaml-key-no-whitespace': '「{KEY}」の前後に空白を入れないでください',
    'yaml-key-no-colon': '「{KEY}」には、コロン（:）を付けずにキーの名前だけを入力してください',
    'yaml-key-only': '「{KEY}」には、キーの名前だけを入力してください（末尾のコロンはあってもかまいません）',
    'invalid-yaml-key': '「{KEY}」はYAMLのキーとして正しくありません：{ERROR_MESSAGE}',
    'invalid-yaml': '「{YAML}」はYAMLとして正しくありません',
    'no-whitespace': '「{TEXT}」に空白を含めることはできません',
    'no-hashtag-in-tag': '「{TAG}」の先頭に # を付けないでください',
    'invalid-tag': '「{TAG}」はObsidianのタグとして正しくありません',
  },

  'notice-text': {
    'empty-clipboard': 'クリップボードに内容がありません。',
    'characters-added': '文字を追加',
    'characters-removed': '文字を削除',
    'apply-lint-preview': '適用',
    'diff-large-file-warning': 'ファイルが大きいため、差分はまだ表示していません。',
    'diff-skipped-lines': '変更のない{COUNT}行を省略しています',
    'diff-summary': '+{LINES_ADDED}行 / -{LINES_REMOVED}行、+{CHARS_ADDED}文字 / -{CHARS_REMOVED}文字',
    'lint-preview-title': 'Lint結果のプレビュー',
    'no-preview-changes': '変更はありません。',
    'show-diff': '差分を表示',
  },

  // rule-alias-suggester.ts
  'all-rules-option': 'すべて',

  // settings.ts
  'linter-title': 'Linter Enhanced',
  'empty-search-results-text': '検索に一致する設定がありません',

  // lint-confirmation-modal.ts
  'warning-text': '警告',
  'file-backup-text': '先にファイルのバックアップを取ってください。',
  'custom-command-warning': 'カスタムコマンドを有効にしたまま複数のファイルをLintすると、サイドバーでファイルを1つずつ開くため、時間がかかります。カスタムコマンドを使わない場合と比べて明らかに遅くなるので、注意してください。',
  'save-button-text': '保存',
  'cancel-button-text': 'キャンセル',
  'do-not-show-again': '今後この確認を表示しない',

  'disabled-other-rule-notice': '<code>{NAME_1}</code>を有効にすると、<code>{NAME_2}</code>が無効になります。続けますか？',
  'disabled-conflicting-rule-notice': '「{NAME_1}」は「{NAME_2}」と同時に使えないため、無効にしました。どちらを使うかは設定画面で変更できます。',

  // confirm-rule-disable-modal.ts
  'ok': 'OK',

  // parse-results-modal.ts
  'parse-results-heading-text': '読み込んだ置換リスト',
  'file-parse-description-text': '{FILE} から読み込んだ置換リストです。',
  'no-parsed-values-found-text': '{FILE} に置換リストが見つかりませんでした。{FILE} の表が2列だけで、すべての行が縦棒（|）で始まり、縦棒で終わっていることを確認してください。',
  'find-header-text': '置換前の語',
  'replace-header-text': '置換後の語',
  'close-button-text': '閉じる',

  // add-list-entry-modals.ts
  'required': '入力してください',
  'already-in-list': 'すでに一覧にあります',
  'edit-tooltip': '編集',
  'add-tooltip': '追加',

  'tabs': {
    'names': {
      // tab.ts
      'general': '一般',
      'custom': 'カスタム',
      'yaml': 'YAML',
      'heading': '見出し',
      'content': '内容',
      'footnote': '脚注',
      'spacing': 'スペース',
      'paste': '貼り付け',
      'debug': 'デバッグ',
    },
    'general': {
      // settings.ts
      'yaml': 'プロパティ（YAML）と数式の共通設定',
      'files-and-folders': 'ファイルとフォルダ',
      'rules': '整形ルール',

      // general-tab.ts
      'lint-on-save': {
        'name': '保存時にLintを実行',
        'description': '手動で保存したとき（<code>Ctrl + S</code>、Macでは<code>Cmd + S</code>、Vimキーバインドでは<code>:w</code>）に、開いているファイルを整形します。Obsidianの自動保存では実行されません。',
      },
      'display-message': {
        'name': 'Lint後にメッセージを表示',
        'description': 'Lintの後に、追加・削除した文字数を画面の隅に表示します。',
      },
      'suppress-message-when-no-change': {
        'name': '変更がないときはメッセージを表示しない',
        'description': 'Lintしても内容が変わらなかったときは、メッセージを表示しません。',
      },
      'enable-diff-preview-view': {
        'name': 'Lint結果のプレビューを使う',
        'description': 'Lintで変わる箇所を、適用する前に専用の画面で確認できます。コマンド「現在のファイルのLint結果をプレビューする」で開きます。オフにすると、プレビュー画面を閉じ、コマンドも表示しません。',
      },
      'lint-on-file-change': {
        'name': '別のファイルに切り替えたときにLintを実行',
        'description': 'ファイルを閉じたときや、別のファイルに移ったときに、直前まで開いていたファイルを整形します。サイドバーに移っただけでは実行されません。',
      },
      'display-lint-on-file-change-message': {
        'name': 'ファイル切り替え時のLintでメッセージを表示',
        'description': '「別のファイルに切り替えたときにLintを実行」で内容が変わったときに、ファイル名を画面の隅に表示します。',
      },
      'ignore-outside-vault': {
        'name': 'Vaultの外にあるファイルを除外',
        'description': 'オンにすると、Vaultの外から開いたファイルを、保存時やファイル切り替え時の自動Lintの対象から外します。',
      },
      'folders-to-ignore': {
        'name': '除外するフォルダ',
        'description': '指定したフォルダ（サブフォルダを含む）を、保存時・ファイル切り替え時・一括のLintの対象から外します。<br><b>注意：</b>コマンド「現在のファイルをLintする」を直接実行した場合は、除外したフォルダ内のファイルも整形されます。',
        'folder-search-placeholder-text': 'フォルダ名',
        'add-input-button-text': '除外するフォルダを追加',
        'empty-state': '除外しているフォルダはありません。',
      },
      'files-to-ignore': {
        'name': '除外するファイル',
        'description': 'パスが正規表現（文字列のパターンを表す書き方）に一致したファイルを、保存時・ファイル切り替え時・一括のLintの対象から外します。例：<code>^Templates/</code> は Templates フォルダ内のファイルすべてに一致します。<br><b>注意：</b>コマンド「現在のファイルをLintする」を直接実行した場合は、除外したファイルも整形されます。',
        'file-search-placeholder-text': '除外するファイルの正規表現',
        'add-input-button-text': '除外するファイルの条件を追加',
        'label-placeholder-text': '名前（メモ用）',
        'flags-placeholder-text': 'フラグ',
        'pattern-required': '正規表現を入力してください',
        'empty-state': '除外しているファイルはありません。',
      },
      'additional-file-extensions': {
        'name': '追加するファイル拡張子',
        'description': 'md 以外にLintの対象とする拡張子を、先頭のドットを付けずに指定します（例：<code>mdx</code>、<code>svx</code>）。<br><b>注意：</b>対象になるのは、ObsidianがMarkdownとして開けるファイルだけです。',
        'extension-placeholder': '例：mdx',
        'add-input-button-text': '拡張子を追加',
        'empty-state': '追加した拡張子はありません。',
      },
      'override-locale': {
        'name': '日時に使う言語',
        'description': '「作成日時・更新日時を記録」ルールで、曜日や月の名前に使う言語を指定します。設定画面の表示言語は変わりません。',
      },
      'same-as-system-locale': 'システムと同じ（{SYS_LOCALE}）',
      'yaml-aliases-section-style': {
        'name': 'エイリアスのリスト形式',
        'description': 'プロパティの <code>aliases</code>（ノートの別名）を、「1行」なら <code>[a, b]</code>、「複数行」なら1行に1つずつ <code>- a</code> の形で書きます。エイリアスを書き換えるルールが有効なときに使われます。',
      },
      'yaml-tags-section-style': {
        'name': 'タグのリスト形式',
        'description': 'プロパティの <code>tags</code> を、「1行」なら <code>[a, b]</code>、「複数行」なら1行に1つずつ <code>- a</code> の形で書きます。タグを書き換えるルールが有効なときに使われます。',
      },
      'default-array-style': {
        'name': 'その他のリスト形式',
        'description': '<code>tags</code> と <code>aliases</code> 以外のリストの書き方です。「リストの書式を統一」（個別に形式を指定したキーを除く）と、「インラインフィールドをプロパティへ移動」（値が2つ以上になるキー）で使われます。',
      },
      'default-escape-character': {
        'name': '値を囲む引用符',
        'description': 'プロパティの値を引用符で囲む必要があるときに使う記号です。値にこの記号が含まれている場合は、もう一方の引用符を使います。',
      },
      'remove-unnecessary-escape-chars-in-multi-line-arrays': {
        'name': '複数行のリストで不要な引用符を外す',
        'description': 'リストを「複数行」で書くときに、値を囲む引用符のうち、なくても意味が変わらないものを外します（例：カンマを含む値）。',
      },
      'number-of-dollar-signs-to-indicate-math-block': {
        'name': '数式ブロックとみなす「$」の数',
        'description': '1行で書いた数式を、文中の数式ではなく独立した数式ブロックとして扱うために必要な「$」の数です。通常は、Obsidianの書き方と同じ 2（<code>$$…$$</code>）のままで問題ありません。',
        'invalid': '1以上の整数を入力してください。',
      },
    },
    'debug': {
      // debug-tab.ts
      'log-level': {
        'name': 'ログの詳しさ',
        'description': '開発者ツールのコンソールに出力するログの種類です。下にある種類ほど深刻なものだけに絞られます。通常は「エラー」のままで問題ありません。',
      },
      'linter-config': {
        'name': '現在の設定内容',
        'description': '設定画面を開いた時点の、このプラグインの設定（data.json の内容）です。読み取り専用です。不具合を報告するときに使えます。',
      },
      'log-collection': {
        'name': 'Lintのログを記録',
        'description': '保存時のLintと「現在のファイルをLintする」のログを記録し、下の欄に表示します。整形結果がおかしいときの原因調査や、不具合の報告に使えます。',
      },
      'linter-logs': {
        'name': 'Lintのログ',
        'description': '最後に行った保存時のLint、または「現在のファイルをLintする」のログです。',
      },
    },
  },

  'options': {
    'custom-command': {
      // custom-command-option.ts
      'name': 'カスタムコマンド',
      'description': 'Lintの最後に、指定したObsidianのコマンドを上から順に実行します。ほかのプラグインの整形コマンドを続けて実行したいときに使います。<br><b>注意：</b>更新日時の記録より後に実行されるため、コマンドが内容を変えると、次のLintで更新日時が変わることがあります。同じコマンドは1回だけ登録できます。',

      'add-input-button-text': 'コマンドを追加',
      'command-search-placeholder-text': 'Obsidianのコマンド',
      'empty-state': 'カスタムコマンドはまだありません。',
      'edit-tooltip': '編集',
      'enabled': '有効',
    },
    'custom-replace': {
      // custom-replace-option.ts
      'name': 'カスタム正規表現による置換',
      'description': '正規表現（文字列のパターンを表す書き方）に一致した箇所を、指定した文字列に置き換えます。用意されたルールにない整形をしたいときに使います。<br><b>注意：</b>コードブロック、数式、プロパティの中も置換の対象になります。先に「現在のファイルのLint結果をプレビューする」で結果を確認してください。',
      'add-input-button-text': '置換を追加',
      'regex-to-find-placeholder-text': '検索する正規表現',
      'flags-placeholder-text': 'フラグ',
      'regex-to-replace-placeholder-text': '置換後の文字列',
      'label-placeholder-text': '名前（メモ用）',
      'edit-tooltip': '編集',
      'empty-state': 'カスタム正規表現はまだありません。',
      'invalid-regex': '正規表現が正しくありません',
      'enabled': '有効',
    },
    'custom-auto-correct': {
      'delete-tooltip': '削除',
      'show-parsed-contents-tooltip': '読み込んだ置換リストを表示',
      'custom-row-parse-warning': '「{ROW}」は置換リストの行として正しくありません。列は2つだけにしてください。',
      'file-search-placeholder-text': 'ファイル名',
      'add-new-replacement-file-tooltip': '修正リストのファイルを追加',
      'warning-text': '選んだファイルでは「{NAME}」が自動的に無効になります。',
      'refresh-tooltip-text': '修正リストを読み込み直す',
    },
  },

  // rules
  'rules': {
    // auto-correct-common-misspellings.ts
    'auto-correct-common-misspellings': {
      'name': 'よくあるつづり間違いを修正',
      'description': '英単語のよくあるつづり間違いを、内蔵の<a href="https://github.com/platers/obsidian-linter/tree/master/src/utils/default-misspellings.md">修正リスト</a>に従って直します（例：recieve → receive）。英文のノートが多い場合に便利です。<br><b>注意：</b>日本語の誤字は直しません。初めて有効にしたときに、修正リストをGitHubからダウンロードします。固有名詞などが意図せず変わる場合は、下の「修正しない語」に追加してください。',
      'ignore-words': {
        'name': '修正しない語',
        'description': 'つづり間違いとみなさない語を、小文字で指定します。',
        'empty-state': '修正しない語はまだありません。',
        'placeholder-text': '修正しない語（小文字）',
      },
      'extra-auto-correct-files': {
        'name': '追加の修正リスト',
        'description': '「間違った語」と「正しい語」の2列の表を書いたノートを、修正リストとして追加します。大文字と小文字は区別しません。<b>注意：</b>表の各行は <code>|</code> で始めて <code>|</code> で終えてください。',
      },
      'skip-words-with-multiple-capitals': {
        'name': '途中に大文字がある語を修正しない',
        'description': '先頭以外に大文字がある語（略語の「NASA」や「iPhone」など）を修正の対象から外します。',
      },
      'default-install': '「よくあるつづり間違いを修正」で使う修正リストをダウンロードしています。ダウンロードは初回だけです。しばらくお待ちください...',
      'default-install-failed': '{URL} のダウンロードに失敗したため、「よくあるつづり間違いを修正」を無効にしました。',
      'defaults-missing': '内蔵の修正リストが見つかりません：{FILE}',
    },
    // add-blank-line-after-yaml.ts
    'add-blank-line-after-yaml': {
      'name': 'プロパティの後に空行を追加',
      'description': 'プロパティ（YAML）のすぐ下に本文が続いているときに、間に空行を1行入れます。すでに空行がある場合や、本文がない場合は変更しません。',
    },
    // align-table-columns.ts
    'align-table-columns': {
      'name': '表の列幅をそろえる',
      'description': '表のセルに半角スペースを足して、縦棒（|）の位置をそろえます。ソースモードで表を見やすくしたいときに便利です。閲覧時の表示は変わりません。<br><b>注意：</b>全角文字を半角2文字分として計算します。使っているフォントによっては、エディタ上で少しずれて見えます。',
    },
    // blockquotify-on-paste.ts
    'add-blockquote-indentation-on-paste': {
      'name': '引用の中への貼り付けに「>」を付ける',
      'description': '引用やコールアウトの行にカーソルがあるときに貼り付けると、2行目以降の先頭に「>」を付けます。複数行を貼り付けても引用が途切れません。',
    },
    // blockquote-style.ts
    'blockquote-style': {
      'name': '引用の「>」の書き方を統一',
      'description': '引用の記号「>」の後に、半角スペースを入れるかどうかを統一します。',
      'style': {
        'name': '「>」の後の空白',
        'description': '「>」の後に半角スペースを入れるか、入れないかを選びます。',
      },
    },
    // capitalize-headings.ts
    'capitalize-headings': {
      'name': '見出しの英字の大文字・小文字を統一',
      'description': '見出しに含まれる英単語の大文字・小文字を、選んだ形式にそろえます。英語の見出しが多い場合に便利です。<br><b>注意：</b>日本語は変わりません。固有名詞の表記が変わることがあるので、必要なら「変更しない語」に追加してください。',
      'style': {
        'name': '大文字・小文字の形式',
        'description': '「タイトルケース」は主な単語の先頭、「先頭の1文字だけ大文字」は見出しの最初の文字、「すべて大文字」は全部の英字を大文字にします。',
      },
      'ignore-case-words': {
        'name': '大文字を含む語を変更しない',
        'description': 'すべて小文字の語だけを対象にします。「JavaScript」や「API」など、もともと大文字を含む語はそのまま残ります。「タイトルケース」のときだけ使われます。',
      },
      'ignore-words': {
        'name': '変更しない語',
        'description': '大文字・小文字を変更しない語を指定します。「タイトルケース」のときだけ使われます。',
        'empty-state': '変更しない語はまだありません。',
        'placeholder-text': '変更しない語',
      },
      'lowercase-words': {
        'name': '小文字のままにする語',
        'description': '「タイトルケース」で、小文字のままにする語（冠詞や前置詞など）を指定します。見出しの先頭にある場合は大文字にします。',
        'empty-state': '小文字のままにする語はまだありません。',
        'placeholder-text': '小文字のままにする語',
      },
      'starting-word-ignore-characters': {
        'name': '単語の前に付いていてもよい記号',
        'description': 'ここにある記号が前に付いていても、英単語とみなします（例：「(」があるので、「(note」も対象になります）。「タイトルケース」のときだけ使われます。',
      },
      'ending-word-ignore-characters': {
        'name': '単語の後に付いていてもよい記号',
        'description': 'ここにある記号が後ろに付いていても、英単語とみなします（例：「:」があるので、「note:」も対象になります）。「タイトルケース」のときだけ使われます。',
      },
    },
    // compact-yaml.ts
    'compact-yaml': {
      'name': 'プロパティ内の余分な空行を削除',
      'description': 'プロパティ（YAML）の先頭と末尾にある空行を削除します。プロパティをソースモードで編集して空行が残ったときに便利です。',
      'inner-new-lines': {
        'name': '途中の空行も削除',
        'description': 'プロパティの途中で2行以上続く空行も削除します。1行だけの空行は残ります。',
      },
    },
    // consecutive-blank-lines.ts
    'consecutive-blank-lines': {
      'name': '連続する空行を1行にまとめる',
      'description': '2行以上続く空行を1行にします。閲覧時の表示は変わりません。コードブロック、数式ブロック、プロパティの中は変更しません。',
    },
    // convert-bullet-list-markers.ts
    'convert-bullet-list-markers': {
      'name': '「•」などをMarkdownの箇条書きに変換',
      'description': '行の先頭にある「•」と「§」を「-」に変えて、Markdownの箇条書きにします。WordやPDFから貼り付けた文章を整えるときに便利です。<br><b>注意：</b>全角の「・」は変換しません。',
    },
    // convert-spaces-to-tabs.ts
    'convert-spaces-to-tabs': {
      'name': '行頭の空白をタブに変換',
      'description': '行の先頭にある半角スペースを、決まった数ごとにタブ1つへ変えます。箇条書きの字下げをタブに統一したいときに便利です。コードブロックの中は変更しません。',
      'tabsize': {
        'name': 'タブ1つに変換する空白の数',
        'description': 'タブ1つに置き換える半角スペースの数です。スペース2つで字下げしている場合は 2 にします。この数に満たない空白は変換されません。',
      },
    },
    // dedupe-yaml-array-values.ts
    'dedupe-yaml-array-values': {
      'name': 'リストの重複を削除',
      'description': 'プロパティのリストに同じ値が2つ以上あるときに、1つだけ残します。大文字と小文字が違う値は、別の値として残します。<br><b>注意：</b>タグとエイリアスは、「一般」で選んだリスト形式に書き換わります。',
      'dedupe-alias-key': {
        'name': 'エイリアスの重複を削除',
        'description': '<code>aliases</code> の重複を削除します。',
      },
      'dedupe-tag-key': {
        'name': 'タグの重複を削除',
        'description': '<code>tags</code> の重複を削除します。',
      },
      'dedupe-array-keys': {
        'name': 'その他のリストの重複を削除',
        'description': '<code>tags</code> と <code>aliases</code> 以外のリストの重複を削除します。',
      },
      'ignore-keys': {
        'name': '重複を残すキー',
        'description': '重複を削除しないキーを、末尾のコロンを付けずに指定します。点数の記録など、同じ値が並ぶことに意味があるリストに使います。',
        'empty-state': '重複を残すキーはまだありません。',
        'placeholder-text': '重複を残すキー',
      },
    },
    // default-language-for-code-fences.ts
    'default-language-for-code-fences': {
      'name': 'コードブロックに既定の言語を指定',
      'description': '言語が指定されていないコードブロックに、決めた言語名を付けます。言語名があると、コードが色分けして表示されます。すでに言語があるコードブロックは変更しません。',
      'default-language': {
        'name': '言語名',
        'description': '付ける言語名です（例：<code>bash</code>）。空欄のままだと何も変わりません。使える言語名は<a href="https://prismjs.com/#supported-languages">こちら</a>で確認できます。',
      },
    },
    // emphasis-style.ts
    'emphasis-style': {
      'name': '斜体の記号を統一',
      'description': '斜体（強調）に使う記号を、<code>*文字*</code> か <code>_文字_</code> のどちらかに統一します。閲覧時の表示は通常変わりません。<br><b>注意：</b>日本語の文中で前後に空白がない場合、「_」は斜体として認識されないことがあります。日本語のノートには「*」をおすすめします。',
      'style': {
        'name': '使う記号',
        'description': '斜体に使う記号を選びます。',
      },
    },
    // empty-line-around-blockquotes.ts
    'empty-line-around-blockquotes': {
      'name': '引用の前後に空行を追加',
      'description': '引用やコールアウトの前後に空行を1行入れます。直後の文章が引用に取り込まれて表示されるのを防げます。ノートの先頭と末尾には追加しません。入れ子の引用では、1つ外側の「>」だけの行を空行の代わりに入れます。',
    },
    // empty-line-around-code-fences.ts
    'empty-line-around-code-fences': {
      'name': 'コードブロックの前後に空行を追加',
      'description': 'コードブロック（Mermaidなどの図を含む）の前後に空行を1行入れます。ノートの先頭と末尾には追加しません。コードの中は変更しません。',
    },
    // empty-line-around-math-block.ts
    'empty-line-around-math-blocks': {
      'name': '数式ブロックの前後に空行を追加',
      'description': '数式ブロック（<code>$$</code> で囲んだ数式）の前後に空行を1行入れます。ノートの先頭と末尾には追加しません。数式の中は変更しません。1行で書いた数式は、「一般」の「数式ブロックとみなす「$」の数」以上の場合だけ対象になります。',
    },
    // empty-line-around-tables.ts
    'empty-line-around-tables': {
      'name': '表の前後に空行を追加',
      'description': '表の前後に空行を1行入れます。直前の文章とくっついて、表として表示されなくなるのを防げます。ノートの先頭と末尾には追加しません。',
    },
    // escape-yaml-special-characters.ts
    'escape-yaml-special-characters': {
      'name': '特殊な記号を含む値を引用符で囲む',
      'description': 'プロパティの値に、コロン＋半角スペース（<code>: </code>）や引用符（<code>\'</code> <code>"</code>）が含まれるときに、値全体を引用符で囲みます。タイトルに「: 」を入れたためにプロパティが読み込めなくなる、といった問題を防げます。',
      'try-to-escape-single-line-arrays': {
        'name': '1行のリストの中の値も囲む',
        'description': '<code>[a, b]</code> の形で書いたリストの値も対象にします。<b>注意：</b>カンマを必ず区切りとみなすため、値の中にカンマがあると、そこで分かれます。',
      },
    },
    // file-name-heading.ts
    'file-name-heading': {
      'name': 'ファイル名を見出し1として追加',
      'description': '見出し1（<code># 見出し</code>）がないノートの先頭（プロパティの後）に、ファイル名を見出し1として追加します。<br><b>注意：</b>後からファイル名を変えても、追加した見出しは更新されません。Obsidianの「インラインタイトル」を表示していると、同じ名前が2つ並びます。「見出しを見出し2から始める」とは同時に使えません。',
    },
    // footnote-after-punctuation.ts
    'footnote-after-punctuation': {
      'name': '脚注番号を句読点の後ろへ移動',
      'description': '半角の句読点（<code>, . ; ! : ?</code>）の直前にある脚注番号を、句読点の後ろへ移します（例：<code>pen[^1].</code> → <code>pen.[^1]</code>）。英文の書き方に合わせたいときに便利です。<br><b>注意：</b>全角の「。」や「、」は対象外なので、日本語の文章では変わりません。',
    },
    // force-yaml-escape.ts
    'force-yaml-escape': {
      'name': '指定したキーの値を必ず引用符で囲む',
      'description': '指定したキーの値を、必ず引用符で囲みます。<code>1.10</code> や <code>2026-04-01</code> を、数値や日付ではなく文字列として扱いたいときに便利です。',
      'force-yaml-escape-keys': {
        'name': '対象のキー',
        'description': '値を引用符で囲むキーを指定します。すでに囲まれている値は変わりません。<b>注意：</b>リストを持つキーには使わないでください。',
        'empty-state': '対象のキーはまだありません。',
        'placeholder-text': '値を引用符で囲むキー',
      },
    },
    // format-tags-in-yaml.ts
    'format-tags-in-yaml': {
      'name': 'プロパティのタグから「#」を削除',
      'description': 'プロパティの <code>tags</code> に書いたタグから「#」を取り除きます。プロパティでは「#」以降がコメントとみなされ、タグとして認識されないためです。本文のタグは変更しません。',
    },
    // format-yaml-array.ts
    'format-yaml-array': {
      'name': 'リストの書式を統一',
      'description': 'プロパティのリストを、「1行」（<code>[a, b]</code>）か「複数行」（1行に1つずつ <code>- a</code>）に統一します。形式は「一般」の「タグのリスト形式」「エイリアスのリスト形式」「その他のリスト形式」で選びます。値そのものは変わりません。',
      'alias-key': {
        'name': 'エイリアスの書式を統一',
        'description': '<code>aliases</code> を対象にします。<b>注意：</b>「タイトルをエイリアスに追加」と一緒に使うと、想定外の書式になることがあります。その場合は、こちらをオフにしてください。',
      },
      'tag-key': {
        'name': 'タグの書式を統一',
        'description': '<code>tags</code> を対象にします。',
      },
      'default-array-keys': {
        'name': 'その他のリストの書式を統一',
        'description': '<code>tags</code> と <code>aliases</code> 以外のリストを対象にします。',
      },
      'force-single-line-array-style': {
        'name': '必ず1行にするキー',
        'description': '「一般」の設定に関係なく、必ず「1行」で書くキーを指定します。',
        'empty-state': '必ず1行にするキーはまだありません。',
        'placeholder-text': '必ず1行にするキー',
      },
      'force-multi-line-array-style': {
        'name': '必ず複数行にするキー',
        'description': '「一般」の設定に関係なく、必ず「複数行」で書くキーを指定します。',
        'empty-state': '必ず複数行にするキーはまだありません。',
        'placeholder-text': '必ず複数行にするキー',
      },
    },
    // header-increment.ts
    'header-increment': {
      'name': '見出しレベルの飛びを直す',
      'description': '見出しレベルが2つ以上飛んでいるときに、1つずつ深くなるように直します（例：見出し1の次が見出し3なら、見出し2にする）。アウトラインの階層を整えたいときに便利です。<br><b>注意：</b>最初の見出しは必ず見出し1になります。見出し2から書き始めているノートでは、全体が1段浅くなります（有効にすると選べる「見出しを見出し2から始める」で防げます）。',
      'start-at-h2': {
        'name': '見出しを見出し2から始める',
        'description': '見出し1を使わず、最も大きい見出しを見出し2にします。見出し1をノートのタイトル専用にしている場合に使います。「ファイル名を見出し1として追加」とは同時に使えません。',
      },
    },
    // heading-blank-lines.ts
    'heading-blank-lines': {
      'name': '見出しの前後に空行を追加',
      'description': '見出しの前後に空行を1行ずつ入れます。2行以上ある空行は1行にまとめます。ノートの先頭と末尾には追加しません。',
      'bottom': {
        'name': '見出しの後にも空行を入れる',
        'description': 'オフにすると、見出しの前だけに空行を入れます。すでに見出しの後にある空行は削除しません。<b>注意：</b>「段落の前後に空行を入れる」が有効だと、オフにしても見出しの後に空行が入ります。',
      },
      'empty-line-after-yaml': {
        'name': 'プロパティと見出しの間に空行を入れる',
        'description': 'オフにすると、プロパティのすぐ下に見出しがあるときに、間の空行を削除します。',
      },
    },
    // headings-start-line.ts
    'headings-start-line': {
      'name': '見出しの前の空白を削除',
      'description': '見出しの「#」の前にある空白を削除し、行の先頭から始まるようにします。半角スペース4つ以上の字下げはコードとして扱われるため、変更しません。',
    },
    // insert-yaml-attributes.ts
    'insert-yaml-attributes': {
      'name': 'プロパティを追加',
      'description': '指定したキーがノートにないときに、プロパティの先頭へ追加します。すべてのノートに <code>tags</code> や <code>status</code> を用意したいときに便利です。すでにあるキーの値は変更しません。<br><b>注意：</b>プロパティがないノートには、新しくプロパティを作ります。',
      'text-to-insert': {
        'name': '追加するプロパティ',
        'description': '追加する内容を、<code>キー: 値</code> の形で1つずつ指定します（例：<code>status: 下書き</code>）。値は空でもかまいません。',
        'empty-state': '追加するプロパティはまだありません。',
        'placeholder-text': 'キー: 値',
      },
    },
    // line-break-at-document-end.ts
    'line-break-at-document-end': {
      'name': 'ノートの末尾を改行で終える',
      'description': 'ノートの末尾に改行がなければ追加し、余分な改行があれば1つにします。Gitなどで管理しているノートで、不要な差分を減らしたいときに便利です。空のノートは変更しません。',
    },
    // move-footnotes-to-the-bottom.ts
    'move-footnotes-to-the-bottom': {
      'name': '脚注をノートの末尾へ移動',
      'description': '本文の途中にある脚注の注釈（<code>[^1]: 注釈</code>）を、ノートの末尾に集めます。注釈は、本文で番号が出てくる順に並びます。番号そのものは変わりません。<br><b>注意：</b>本文から参照されていない注釈や、参照より前に書いた注釈があるとエラーになり、Lint全体が中断されます。',
      'include-blank-line-between-footnotes': {
        'name': '脚注の間に空行を入れる',
        'description': '末尾に集めた注釈と注釈の間に、空行を1行ずつ入れます。',
      },
    },
    // move-inline-fields-to-yaml.ts
    'move-inline-fields-to-yaml': {
      'name': 'インラインフィールドをプロパティへ移動',
      'description': 'Dataviewプラグインのインラインフィールド（<code>キー:: 値</code>）を、プロパティへ移動します。Dataview用の情報をObsidian標準のプロパティにまとめたいときに便利です。<br><b>注意：</b>リスト項目とタスクの中のフィールドは対象外です。プロパティがないノートには、新しくプロパティを作ります。',
      'how-to-handle-full-line-fields': {
        'name': '1行全体がフィールドの場合',
        'description': '<code>キー:: 値</code> だけが書かれた行の扱いを選びます。',
      },
      'how-to-handle-bracketed-fields': {
        'name': '文中のかっこ付きフィールドの場合',
        'description': '<code>[キー:: 値]</code> や <code>(キー:: 値)</code> の扱いを選びます。',
      },
      'how-to-handle-existing-keys': {
        'name': '同じキーがプロパティにある場合',
        'description': '移動先に同じキーがすでにあるときの扱いを選びます。大文字と小文字が違うキーは、別のキーとして扱います。',
      },
      'inline-keys-to-ignore': {
        'name': '移動しないキー',
        'description': '本文に残しておくインラインフィールドのキーを指定します。',
        'empty-state': '移動しないキーはまだありません。',
        'placeholder-text': '移動しないキー',
      },
    },
    // move-math-block-indicators-to-their-own-line.ts
    'move-math-block-indicators-to-their-own-line': {
      'name': '数式ブロックの「$$」を独立した行にする',
      'description': '数式ブロックの始まりと終わりの「$$」を、それぞれ独立した行に分けます。数式の内容は変わりません。1行で書いた数式は、「一般」の「数式ブロックとみなす「$」の数」以上の場合だけ対象になります。',
    },
    // move-tags-to-yaml.ts
    'move-tags-to-yaml': {
      'name': '本文のタグをプロパティへ追加',
      'description': '本文に書いたタグ（<code>#タグ</code>）を、プロパティの <code>tags</code> に追加します。タグをプロパティでまとめて管理したいときに便利です。<br><b>注意：</b>本文のタグは、既定ではそのまま残ります。プロパティがないノートには、新しくプロパティを作ります。',
      'how-to-handle-existing-tags': {
        'name': '本文のタグの扱い',
        'description': 'プロパティへ追加した後に、本文のタグをどうするかを選びます。「タグごと削除」では、タグの直前の空白も1つ消えます。',
      },
      'tags-to-ignore': {
        'name': '対象外のタグ',
        'description': 'プロパティへ追加せず、本文にもそのまま残すタグを指定します。<b>「#」は付けないでください。</b>',
        'empty-state': '対象外のタグはまだありません。',
        'placeholder-text': '対象外のタグ',
      },
    },
    // no-bare-urls.ts
    'no-bare-urls': {
      'name': 'URLを「< >」で囲む',
      'description': '本文にそのまま書いたURLを <code>&lt;https://example.com&gt;</code> の形にします。ほかのMarkdownアプリでも、確実にリンクとして表示されるようになります。すでにリンクになっているURLや、引用符・角かっこ・インラインコードで囲んだURLは変更しません。',
      'no-bare-uris': {
        'name': 'URL以外のURIも囲む',
        'description': '<code>obsidian://</code> など、http 以外で始まるアドレスも対象にします。',
      },
    },
    // ordered-list-style.ts
    'ordered-list-style': {
      'name': '番号付きリストの番号を統一',
      'description': '番号付きリストの番号と、番号の後ろの記号をそろえます。項目を入れ替えて番号がずれたときに便利です。<br><b>注意：</b>字下げは、半角スペース2つまたはタブ1つを1段と数えます。途中の番号から始まるリストは、既定では1から振り直されます。',
      'number-style': {
        'name': '番号の付け方',
        'description': '「連番」は1つずつ増える番号、「すべて同じ番号」は全項目を同じ番号にします。「今の番号のまま」では番号を変えません。',
      },
      'list-end-style': {
        'name': '番号の後ろの記号',
        'description': '番号の後ろに付ける記号を、「1.」と「1)」から選びます。',
      },
      'preserve-start': {
        'name': '最初の番号を変えない',
        'description': 'リストの最初の番号を1に直さず、その番号から数えます。途中に文章をはさんで、4から番号を続けたいときなどに使います。',
      },
    },
    // paragraph-blank-lines.ts
    'paragraph-blank-lines': {
      'name': '段落の前後に空行を入れる',
      'description': '本文の行と行の間に空行を入れて、それぞれを独立した段落にします。2行以上ある空行は1行にまとめます。<br><b>注意：</b>改行だけで区切った文章は、1行ごとに別の段落になります。行末に半角スペース2つ・<code>&lt;br&gt;</code>・<code>\\</code> がある行は、次の行と分けません。「文章の改行に改行記号を付ける」とは同時に使えません。',
    },
    // prevent-double-checklist-indicator-on-paste.ts
    'prevent-double-checklist-indicator-on-paste': {
      'name': 'チェックボックスの重複を防ぐ',
      'description': 'チェックリストの行に、チェックリストの項目を貼り付けたときに、貼り付ける側の「- [ ]」を取り除きます。「- [ ] - [ ] 項目」のように重なるのを防げます。',
    },
    // prevent-double-list-item-indicator-on-paste.ts
    'prevent-double-list-item-indicator-on-paste': {
      'name': '箇条書き記号の重複を防ぐ',
      'description': '箇条書きの行に、箇条書きの項目を貼り付けたときに、貼り付ける側の「- 」を取り除きます。「- - 項目」のように重なるのを防げます。',
    },
    // proper-ellipsis-on-paste.ts
    'proper-ellipsis-on-paste': {
      'name': '貼り付け時に「...」を「…」に変換',
      'description': '貼り付ける文章の「...」と「. . .」を、三点リーダー1文字「…」に変えます。<br><b>注意：</b>貼り付ける内容がコードでも変わります（例：<code>...args</code>）。コードをよく貼り付ける場合は、オフにしておくことをおすすめします。',
    },
    // proper-ellipsis.ts
    'proper-ellipsis': {
      'name': '「...」を「…」に変換',
      'description': '半角のピリオド3つ「...」を、三点リーダー1文字「…」に変えます。<br><b>注意：</b>コードブロックと数式ブロックの中は変わりませんが、文中のインラインコードと数式（<code>$…$</code>）の中は変わります。',
    },
    // quote-style.ts
    'quote-style': {
      'name': '引用符の形を統一',
      'description': '本文の引用符を、直線の形（<code>"</code> <code>\'</code>）か、曲線の形（<code>“ ”</code> <code>‘ ’</code>）に統一します。Webサイトから貼り付けた文章で形が混ざったときに便利です。コード、数式、リンク、プロパティの中は変更しません。日本語の「」は対象外です。',
      'single-quote-enabled': {
        'name': '一重引用符を統一する',
        'description': '一重引用符と、英語のアポストロフィ（It\'s など）を対象にします。',
      },
      'single-quote-style': {
        'name': '一重引用符の形',
        'description': '一重引用符に使う形を選びます。',
      },
      'double-quote-enabled': {
        'name': '二重引用符を統一する',
        'description': '二重引用符を対象にします。',
      },
      'double-quote-style': {
        'name': '二重引用符の形',
        'description': '二重引用符に使う形を選びます。',
      },
    },
    // re-index-footnotes.ts
    're-index-footnotes': {
      'name': '脚注番号を振り直す',
      'description': '脚注の番号を、注釈（<code>[^1]: 注釈</code>）が並んでいる順に1から振り直します。<code>[^note]</code> のような名前付きの脚注も、番号に変わります。<br><b>注意：</b>本文に出てくる順にしたい場合は、「脚注をノートの末尾へ移動」も有効にしてください。同じ番号の注釈が2つ以上あるノートでは、正しく振り直せません。',
    },
    // remove-consecutive-list-markers.ts
    'remove-consecutive-list-markers': {
      'name': '重複した箇条書き記号を削除',
      'description': '「- - 項目」のように重なった箇条書きの記号を1つにします。箇条書きをコピーして貼り付けたときに便利です。',
    },
    // remove-empty-lines-between-list-markers-and-checklists.ts
    'remove-empty-lines-between-list-markers-and-checklists': {
      'name': 'リスト項目の間の空行を削除',
      'description': '箇条書き、番号付きリスト、チェックリストの項目の間にある空行を削除して、間隔を詰めます。種類の違うリストの間（箇条書きと番号付きリストなど）の空行は残します。',
    },
    // remove-empty-list-markers.ts
    'remove-empty-list-markers': {
      'name': '空のリスト項目を削除',
      'description': '「-」や「- [ ]」だけで内容のない項目を、行ごと削除します。<br><b>注意：</b>後で書くために空けておいた項目も消えます。',
    },
    // empty-line-around-horizontal-rules.ts
    'empty-line-around-horizontal-rules': {
      'name': '水平線の前後に空行を追加',
      'description': '水平線（<code>---</code> や <code>***</code>）の前後に空行を1行入れます。ノートの先頭と末尾には追加しません。<br><b>注意：</b>文章のすぐ下にある「---」は、Markdownでは水平線ではなく見出しの記号なので、対象になりません。',
    },
    // remove-hyphenated-line-breaks.ts
    'remove-hyphenated-line-breaks': {
      'name': '英単語の途中のハイフンを削除',
      'description': '英単語の途中にある「ハイフン＋空白」を削除して、1つの単語につなげます（例：<code>exam- ple</code> → <code>example</code>）。PDFや書籍から写した英文を整えるときに便利です。<br><b>注意：</b>「pre- and post-」のように意図して書いた箇所もつながります。インラインコードの中も変わります。',
    },
    // remove-hyphens-on-paste.ts
    'remove-hyphens-on-paste': {
      'name': '貼り付け時に行末のハイフンを削除',
      'description': '貼り付ける英文で、行末のハイフンで分かれた単語を1つにつなげます。PDFや書籍からコピーした英文に便利です。<br><b>注意：</b>「pre- and post-」のように意図して書いた箇所や、コードの中もつながります。',
    },
    // remove-leading-or-trailing-whitespace-on-paste.ts
    'remove-leading-or-trailing-whitespace-on-paste': {
      'name': '貼り付け時に前後の空白を削除',
      'description': '貼り付ける文章全体の、最初と最後にある空白と改行を削除します。字下げを保つため、最初にあるタブは残します。',
    },
    // remove-leftover-footnotes-from-quote-on-paste.ts
    'remove-leftover-footnotes-from-quote-on-paste': {
      'name': '貼り付け時に残った脚注番号を削除',
      'description': '貼り付ける文章で、ピリオドやカンマの直後に残った脚注番号を削除します（例：<code>writer.12</code> → <code>writer</code>）。<br><b>注意：</b>直前のピリオドやカンマも一緒に消えます。「.5」のような小数も消えるので、数値を含む文章には向きません。',
    },
    // remove-link-spacing.ts
    'remove-link-spacing': {
      'name': 'リンクの文字の前後の空白を削除',
      'description': 'リンクとして表示する文字の、前後にある空白を削除します（例：<code>[ サイト ](URL)</code> → <code>[サイト](URL)</code>）。リンク先は変わりません。',
    },
    // remove-multiple-blank-lines-on-paste.ts
    'remove-multiple-blank-lines-on-paste': {
      'name': '貼り付け時に連続する空行を1行にする',
      'description': '貼り付ける文章で、2行以上続く空行を1行にします。Webサイトからコピーした文章に便利です。<br><b>注意：</b>貼り付ける内容にコードが含まれる場合は、コードの中の空行も1行になります。',
    },
    // remove-multiple-spaces.ts
    'remove-multiple-spaces': {
      'name': '連続する空白を1つにまとめる',
      'description': '文字と文字の間に2つ以上続く半角スペースを1つにします。行頭の字下げ、行末の空白、全角スペースは変わりません。コード、数式、表、リンク、プロパティの中も変更しません。',
    },
    // remove-space-around-characters.ts
    'remove-space-around-characters': {
      'name': '全角文字・記号の前後の空白を削除',
      'description': '全角の記号や英数字の前後にある、半角スペースとタブを削除します（例：「設定 （ 一般 ）」→「設定（一般）」）。日本語の文章に不要な空白が混ざるときに便利です。<br><b>注意：</b>ひらがな・カタカナ・漢字どうしの間の空白と、全角スペースは削除しません。引用の「>」や表の縦棒の隣にある空白も消えることがありますが、閲覧時の表示は変わりません。',
      'include-fullwidth-forms': {
        'name': '全角の英数字・記号を対象にする',
        'description': '「（）！？：ＡＢＣ１２３」など、<a href="https://en.wikipedia.org/wiki/Halfwidth_and_Fullwidth_Forms_(Unicode_block)">全角の英数字と記号</a>の前後を対象にします。',
      },
      'include-cjk-symbols-and-punctuation': {
        'name': '句読点・かぎかっこを対象にする',
        'description': '「、。「」『』【】」など、<a href="https://en.wikipedia.org/wiki/CJK_Symbols_and_Punctuation">日本語の句読点とかっこ</a>の前後を対象にします。',
      },
      'include-dashes': {
        'name': 'ダッシュを対象にする',
        'description': 'ダッシュ「–」（短い）と「—」（長い）の前後を対象にします。半角のハイフン「-」は含みません。',
      },
      'other-symbols': {
        'name': '追加する記号',
        'description': '対象に加える記号を、続けて入力します（例：<code>/&amp;</code>）。<b>注意：</b><code>#</code> や <code>-</code> など、Markdownで意味を持つ記号を入れると、書式が崩れることがあります。',
      },
    },
    // remove-space-before-or-after-characters.ts
    'remove-space-before-or-after-characters': {
      'name': '半角記号の前後の空白を削除',
      'description': '句読点や閉じかっこの前、開きかっこの後にある、半角スペースとタブを削除します（例：<code>Hello , world</code> → <code>Hello, world</code>）。英文の書き方を整えるときに便利です。<br><b>注意：</b>文中の数式（<code>$…$</code>）の中も変わります。',
      'characters-to-remove-space-before': {
        'name': '前の空白を削除する記号',
        'description': 'ここに指定した記号の前にある空白を削除します。<b>注意：</b><code>{</code> と <code>}</code> は、内部の処理でも使う記号なので、指定すると想定外の箇所が変わることがあります。',
      },
      'characters-to-remove-space-after': {
        'name': '後ろの空白を削除する記号',
        'description': 'ここに指定した記号の後ろにある空白を削除します。<b>注意：</b><code>{</code> と <code>}</code> は、内部の処理でも使う記号なので、指定すると想定外の箇所が変わることがあります。',
      },
    },
    // remove-trailing-punctuation-in-heading.ts
    'remove-trailing-punctuation-in-heading': {
      'name': '見出しの末尾の句読点を削除',
      'description': '見出しの末尾にある句読点を削除します（例：<code># はじめに。</code> → <code># はじめに</code>）。<code>&amp;amp;</code> のような<a href="https://en.wikipedia.org/wiki/List_of_XML_and_HTML_character_entity_references">HTMLの文字参照</a>の「;」は残します。',
      'punctuation-to-remove': {
        'name': '削除する記号',
        'description': '見出しの末尾から削除する記号を、続けて入力します。「？」や「、」は既定では含まれません。',
      },
    },
    // remove-yaml-keys.ts
    'remove-yaml-keys': {
      'name': 'プロパティを削除',
      'description': '指定したキーを、値ごとプロパティから削除します。使わなくなったプロパティを、多くのノートからまとめて消したいときに便利です。<br><b>注意：</b>削除した値は、Lintでは元に戻せません。',
      'yaml-keys-to-remove': {
        'name': '削除するキー',
        'description': '削除するキーを指定します。末尾のコロンはあってもなくてもかまいません。',
        'empty-state': '削除するキーはまだありません。',
        'placeholder-text': '削除するキー',
      },
    },
    // sort-yaml-array-values.ts
    'sort-yaml-array-values': {
      'name': 'リストの値を並べ替え',
      'description': 'プロパティのリストの値を、昇順または降順に並べ替えます。タグの順番をそろえたいときに便利です。<br><b>注意：</b>漢字は読みがな順になりません。タグとエイリアスは、「一般」で選んだリスト形式に書き換わります。',
      'sort-alias-key': {
        'name': 'エイリアスを並べ替える',
        'description': '<code>aliases</code> を並べ替えます。',
      },
      'sort-tag-key': {
        'name': 'タグを並べ替える',
        'description': '<code>tags</code> を並べ替えます。',
      },
      'sort-array-keys': {
        'name': 'その他のリストを並べ替える',
        'description': '<code>tags</code> と <code>aliases</code> 以外のリストを並べ替えます。',
      },
      'ignore-keys': {
        'name': '並べ替えないキー',
        'description': '並べ替えないキーを、末尾のコロンを付けずに指定します。手順など、順番に意味があるリストに使います。',
        'empty-state': '並べ替えないキーはまだありません。',
        'placeholder-text': '並べ替えないキー',
      },
      'sort-order': {
        'name': '並び順',
        'description': '値の並び順を選びます。',
      },
    },
    // space-after-list-markers.ts
    'space-after-list-markers': {
      'name': 'リスト記号の後の空白を1つにする',
      'description': '「-」や「1.」、「- [ ]」の後ろにある空白を、半角スペース1つにそろえます。',
    },
    // space-between-chinese-japanese-or-korean-and-english-or-numbers.ts
    'space-between-chinese-japanese-or-korean-and-english-or-numbers': {
      'name': '日本語と英数字の間に空白を追加',
      'description': '日本語（中国語・韓国語も含む）と半角英数字の間に、半角スペースを1つ入れます（例：「2026年に」→「2026 年に」）。リンクとインラインコード、文中の数式の前後にも入れます。<br><b>注意：</b>ノート全体の表記が大きく変わります。空白を入れない書き方をしている場合は、オフのままにしてください。',
      'english-symbols-punctuation-before': {
        'name': '日本語の前にあるとき、空白を入れる記号',
        'description': 'ここに指定した半角記号のすぐ後ろに日本語が続くときも、間に空白を入れます（例：<code>50%です</code> → <code>50% です</code>）。「*」は常に対象です。',
      },
      'english-symbols-punctuation-after': {
        'name': '日本語の後にあるとき、空白を入れる記号',
        'description': '日本語のすぐ後ろに、ここに指定した半角記号が続くときも、間に空白を入れます（例：<code>価格$50</code> → <code>価格 $50</code>）。「*」は常に対象です。',
      },
    },
    // strong-style.ts
    'strong-style': {
      'name': '太字の記号を統一',
      'description': '太字に使う記号を、<code>**文字**</code> か <code>__文字__</code> のどちらかに統一します。閲覧時の表示は通常変わりません。<br><b>注意：</b>日本語の文中で前後に空白がない場合、「__」は太字として認識されないことがあります。日本語のノートには「**」をおすすめします。',
      'style': {
        'name': '使う記号',
        'description': '太字に使う記号を選びます。太字では、選んだ記号を2つ重ねて使います。',
      },
    },
    // trailing-spaces.ts
    'trailing-spaces': {
      'name': '行末の空白を削除',
      'description': '行末にある半角スペースとタブを削除します。全角スペースは残ります。<br><b>注意：</b>Markdownでは、行末の半角スペース2つが改行を表します。Obsidianの「厳密な改行」を有効にしている場合や、ほかのアプリで表示する場合は、改行が消えることがあります。',
      'two-space-line-break': {
        'name': '改行を表す空白2つを残す',
        'description': '行末の半角スペースがちょうど2つのときは、改行の記号とみなして残します。',
      },
    },
    // two-spaces-between-lines-with-content.ts
    'two-spaces-between-lines-with-content': {
      'name': '文章の改行に改行記号を付ける',
      'description': '次の行に文章が続く行の末尾に、改行を表す記号を付けます。段落、引用、リスト項目の中の文章が対象です。Obsidianの「厳密な改行」を有効にしている場合や、ほかのMarkdownアプリでも、改行したとおりに表示されます。<br><b>注意：</b>「段落の前後に空行を入れる」とは同時に使えません。',
      'line-break-indicator': {
        'name': '改行記号',
        'description': '行末に付ける記号を選びます。',
      },
    },
    // unordered-list-style.ts
    'unordered-list-style': {
      'name': '箇条書きの記号を統一',
      'description': '箇条書きの先頭の記号（<code>-</code>、<code>*</code>、<code>+</code>）を1種類にそろえます。閲覧時の表示は変わりません。',
      'list-style': {
        'name': '使う記号',
        'description': '箇条書きに使う記号を選びます。',
      },
    },
    // yaml-key-sort.ts
    'yaml-key-sort': {
      'name': 'プロパティを並べ替え',
      'description': 'プロパティのキーを、決めた順番に並べ替えます。どのノートでも同じ順番で表示したいときに便利です。<br><b>注意：</b>プロパティ内の空行は、位置が変わったり消えたりすることがあります。入れ子になったキーは並べ替えません。',
      'yaml-key-priority-sort-order': {
        'name': '優先するキーの順番',
        'description': '並べたい順に、キーを1つずつ指定します。ノートにないキーは無視されます。',
      },
      'priority-keys-at-start-of-yaml': {
        'name': '優先するキーを先頭に置く',
        'description': 'オフにすると、優先するキーをプロパティの末尾に置きます。',
        'empty-state': '優先するキーはまだありません。',
        'placeholder-text': '優先するキー',
      },
      'yaml-sort-order-for-other-keys': {
        'name': 'その他のキーの並び順',
        'description': '「優先するキーの順番」にないキーを、どう並べるかを選びます。',
      },
    },
    // yaml-timestamp.ts
    'yaml-timestamp': {
      'name': '作成日時・更新日時を記録',
      'description': 'ノートの作成日時と更新日時を、プロパティに書き込みます。Dataviewなどで日付順に並べたいときに便利です。<br><b>注意：</b>更新日時には、Lintを実行した時刻が入ります。プロパティがないノートには、新しくプロパティを作ります。',
      'date-created': {
        'name': '作成日時を記録',
        'description': 'ファイルの作成日時をプロパティに書き込みます。',
      },
      'date-created-key': {
        'name': '作成日時のキー',
        'description': '作成日時を書き込むキーの名前です（例：<code>created</code>）。',
      },
      'date-created-source-of-truth': {
        'name': '作成日時の基準',
        'description': '作成日時がすでにプロパティにあり、下の「日時の形式」と書き方が違うときの扱いを選びます。「ファイルの日時に合わせる」は、ファイルの作成日時で上書きします。「プロパティの値を優先」は、書いてある日時を残し、書き方だけを直します。書き方が同じなら、どちらを選んでも変わりません。同期やコピーでファイルの作成日時が変わる環境では、「プロパティの値を優先」が安全です。',
      },
      'date-modified-source-of-truth': {
        'name': '更新日時の基準',
        'description': '更新日時がすでにプロパティにあるとき、いつ更新するかを選びます。「ファイルの日時に合わせる」は、ファイルの更新日時と5秒を超えてずれていれば更新します。「Obsidianで変更したときだけ」は、Lintで内容が変わったときや、下の「編集後に更新日時を自動更新」が動いたときだけ更新します。',
      },
      'date-modified': {
        'name': '更新日時を記録',
        'description': '更新日時をプロパティに書き込みます。',
      },
      'date-modified-key': {
        'name': '更新日時のキー',
        'description': '更新日時を書き込むキーの名前です（例：<code>updated</code>）。',
      },
      'format': {
        'name': '日時の形式',
        'description': '日時の書き方です。<code>YYYY-MM-DD</code> なら 2026-04-01、<code>YYYY-MM-DD HH:mm</code> なら 2026-04-01 09:00 になります。使える記号は<a href="https://momentjscom.readthedocs.io/en/latest/moment/04-displaying/01-format/">Momentの説明（英語）</a>で確認できます。Obsidianの日時プロパティとして使うなら <code>YYYY-MM-DDTHH:mm:ss</code> が適しています。',
      },
      'convert-to-utc': {
        'name': '協定世界時（UTC）で記録',
        'description': '現地の時刻の代わりに、協定世界時で記録します。日本時間より9時間前の時刻になります。',
      },
      'update-on-file-contents-updated': {
        'name': '編集後に更新日時を自動更新',
        'description': 'ノートの編集が止まってから指定した時間がたつと、このルールだけを自動で実行します。ほかのルールは実行しません。',
      },
    },
    // yaml-title-alias.ts
    'yaml-title-alias': {
      'name': 'タイトルをエイリアスに追加',
      'description': '最初の見出し1（なければファイル名）を、プロパティの <code>aliases</code>（ノートの別名）に追加します。見出しの言葉でもノートを検索したり、リンクしたりできるようになります。<br><b>注意：</b>見出しの変更を追跡するため、既定では <code>linter</code> というプロパティも追加します。プロパティがないノートには、新しくプロパティを作ります。',
      'preserve-existing-alias-section-style': {
        'name': '今のエイリアスの書式を保つ',
        'description': 'すでに <code>aliases</code> があるときは、今の書式のまま追加します。オフにすると、「一般」の「エイリアスのリスト形式」に書き換えます。',
      },
      'keep-alias-that-matches-the-filename': {
        'name': 'ファイル名と同じエイリアスも残す',
        'description': 'ファイル名と同じ名前のエイリアスも追加します。ファイル名だけで検索できるため、通常はオフのままで問題ありません。',
      },
      'use-yaml-key-to-keep-track-of-old-filename-or-heading': {
        'name': '見出しの変更に合わせてエイリアスを置き換える',
        'description': '前回追加したエイリアスをプロパティに記録しておき、見出し1やファイル名が変わったときに、古いエイリアスを新しいものに置き換えます。オフにすると記録を残さず、古いエイリアスも残ります。',
      },
      'alias-helper-key': {
        'name': '記録用のキー',
        'description': '前回追加したエイリアスを記録するキーです。既定の <code>linter-yaml-title-alias</code> のままなら、<code>linter</code> の下の <code>yaml-title-alias</code> に保存します。通常は変更する必要がありません。',
      },
      'remove-alias-if-empty': {
        'name': '空になったエイリアスを削除',
        'description': 'エイリアスが1つもなくなったときに、<code>aliases</code> のキーごと削除します。',
      },
    },
    // yaml-title.ts
    'yaml-title': {
      'name': 'タイトルをプロパティに追加',
      'description': 'ノートのタイトルを、プロパティの <code>title</code> に書き込みます。Webサイトの生成ツールなど、<code>title</code> を使うほかのソフトと連携するときに便利です。<br><b>注意：</b>すでに <code>title</code> がある場合は、Lintのたびに上書きします。プロパティがないノートには、新しくプロパティを作ります。',
      'title-key': {
        'name': 'タイトルのキー',
        'description': 'タイトルを書き込むキーの名前です。',
      },
      'mode': {
        'name': 'タイトルの取得元',
        'description': 'タイトルとして使うものを選びます。',
      },
    },
  },

  // These are the string values in the UI for enum values and thus they do not follow the key format as used above
  'enums': {
    'Title Case': 'タイトルケース（主な単語の先頭を大文字）',
    'ALL CAPS': 'すべて大文字',
    'First letter': '先頭の1文字だけ大文字',
    '.': '.',
    ')': ')',
    'ERROR': 'エラー',
    'TRACE': 'トレース（最も詳しい）',
    'DEBUG': 'デバッグ',
    'INFO': '情報',
    'WARN': '警告',
    'SILENT': '出力しない',
    'ascending': '連番（1, 2, 3）',
    'lazy': 'すべて同じ番号（1, 1, 1）',
    'preserve': '今の番号のまま',
    'Nothing': 'そのまま残す',
    'Remove hashtag': '「#」だけを削除',
    'Remove whole tag': 'タグごと削除',
    // move-inline-fields-to-yaml.ts
    'Leave in place': '移動しない',
    'Move and keep in text': '移動し、本文にもそのまま残す',
    'Move and keep value in text': '移動し、本文には値だけを残す',
    'Move and remove': '移動し、本文から削除',
    'Skip': '移動しない',
    'Merge into list': 'リストにまとめる',
    'Overwrite': '上書きする',
    'asterisk': '*（アスタリスク）',
    'underscore': '_（アンダースコア）',
    'consistent': 'ノート内で最初に使われた記号',
    '-': '-',
    '*': '*',
    '+': '+',
    'space': '空白あり（> 引用）',
    'no space': '空白なし（>引用）',
    'None': '今の順番のまま',
    'Ascending Alphabetical': '昇順（A → Z）',
    'Descending Alphabetical': '降順（Z → A）',
    // yaml.ts
    'multi-line': '複数行',
    'single-line': '1行',
    // yaml-title.ts
    'first-h1': '最初の見出し1',
    'first-h1-or-filename-if-h1-missing': '最初の見出し1（なければファイル名）',
    'filename': 'ファイル名',
    // settings-data.ts
    'never': '自動更新しない',
    'after 5 seconds': '5秒後',
    'after 10 seconds': '10秒後',
    'after 15 seconds': '15秒後',
    'after 30 seconds': '30秒後',
    'after 1 minute': '1分後',
    // yaml-timestamp.ts
    'file system': 'ファイルの日時に合わせる',
    'frontmatter': 'プロパティの値を優先',
    'user or Linter edits': 'Obsidianで変更したときだけ',
    // quote-style.ts
    '\'\'': '\'\'',
    '‘’': '‘’',
    '""': '""',
    '“”': '“”',
    // two-spaces-between-lines-with-content.ts
    '\\': '\\',
    '<br>': '<br>',
    '  ': '半角スペース2つ',
    '<br/>': '<br/>',
  },
};

export default ja;
