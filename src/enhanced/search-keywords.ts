import {RuleType} from '../rules';

/**
 * 設定検索で使う日本語のキーワード。
 *
 * 検索そのものは Obsidian 標準の設定検索を使う。名前と説明文は最初から検索対象なので、
 * ここには、名前と説明文に出てこない言い換えや別の表記だけを書く。
 */
export const categoryKeywords: Record<RuleType, string[]> = {
  [RuleType.YAML]: ['YAML', 'プロパティ', 'メタデータ', 'フロントマター', 'frontmatter'],
  [RuleType.HEADING]: ['見出し', 'ヘッダー', 'ヘッディング', 'タイトル'],
  [RuleType.FOOTNOTE]: ['脚注', '注釈', '注', 'フットノート'],
  [RuleType.CONTENT]: ['内容', '本文', '文章'],
  [RuleType.SPACING]: ['スペース', '空白', '余白', '間隔'],
  [RuleType.PASTE]: ['貼り付け', 'ペースト', 'コピペ', 'クリップボード'],
};

export const ruleKeywords: Record<string, string[]> = {
  // YAML
  'add-blank-line-after-yaml': ['空行', '改行'],
  'dedupe-yaml-array-values': ['重複', '配列', 'タグ', 'エイリアス', '別名'],
  'escape-yaml-special-characters': ['エスケープ', 'コロン', 'クォート', '記号', 'エラー'],
  'force-yaml-escape': ['エスケープ', 'クォート', '文字列', '日付', '数値'],
  'format-tags-in-yaml': ['ハッシュタグ', 'タグ'],
  'format-yaml-array': ['配列', 'タグ', 'エイリアス', '別名', '複数行', '1行', '単一行'],
  'insert-yaml-attributes': ['挿入', '属性', 'テンプレート', '項目'],
  'move-inline-fields-to-yaml': ['Dataview', 'データビュー', '属性'],
  'move-tags-to-yaml': ['ハッシュタグ', 'タグ', '移動'],
  'remove-yaml-keys': ['属性', '項目', 'キー'],
  'sort-yaml-array-values': ['ソート', '整列', '配列', 'タグ', 'エイリアス', '順番'],
  'yaml-key-sort': ['ソート', '整列', '順番', '優先', 'キー'],
  'yaml-timestamp': ['日付', '日時', '時刻', '作成日', '更新日', 'タイムスタンプ', 'created', 'updated', 'modified'],
  'yaml-title': ['タイトル', '題名', '見出し', 'ファイル名'],
  'yaml-title-alias': ['タイトル', '題名', '別名', '見出し', 'ファイル名'],

  // 見出し
  'capitalize-headings': ['大文字', '小文字', '英語', 'キャピタライズ'],
  'file-name-heading': ['タイトル', '挿入', 'H1'],
  'header-increment': ['階層', 'レベル', 'アウトライン', 'H1', 'H2'],
  'headings-start-line': ['空白', 'インデント', '字下げ', '行頭'],
  'remove-trailing-punctuation-in-heading': ['句点', '読点', '記号', 'コロン', '語尾'],

  // 脚注
  'footnote-after-punctuation': ['句点', 'ピリオド', 'カンマ', '位置'],
  'move-footnotes-to-the-bottom': ['文末', '末尾', '一番下', '並べ替え'],
  're-index-footnotes': ['連番', '採番', '通し番号', '番号'],

  // 内容
  'auto-correct-common-misspellings': ['誤字', '脱字', 'スペル', 'スペルミス', '校正', '自動修正', '英語'],
  'blockquote-style': ['引用', 'コールアウト', '空白'],
  'convert-bullet-list-markers': ['箇条書き', 'リスト', '中黒', '黒丸', '変換'],
  'default-language-for-code-fences': ['コード', 'プログラム', 'シンタックスハイライト', '色分け'],
  'emphasis-style': ['強調', 'イタリック', '斜体', 'アスタリスク', 'アンダースコア'],
  'no-bare-urls': ['リンク', 'アドレス', '山かっこ', 'URI'],
  'ordered-list-style': ['箇条書き', '番号', '連番', '採番', '番号付きリスト', 'ナンバリング'],
  'proper-ellipsis': ['三点リーダー', '省略記号', '点々', 'ピリオド'],
  'quote-style': ['クォート', 'クォーテーション', 'アポストロフィ', '記号'],
  'remove-consecutive-list-markers': ['箇条書き', 'リスト', '二重', '重複'],
  'remove-empty-list-markers': ['箇条書き', 'リスト', 'チェックリスト', 'タスク', '空欄'],
  'remove-hyphenated-line-breaks': ['ハイフン', '英語', 'PDF', '改行'],
  'remove-multiple-spaces': ['スペース', '空白', '半角スペース', '余分'],
  'strong-style': ['ボールド', '太字', '強調', 'アスタリスク', 'アンダースコア'],
  'two-spaces-between-lines-with-content': ['改行', '行末', 'スペース', '厳密な改行', 'br'],
  'unordered-list-style': ['箇条書き', 'リスト', '記号', 'ハイフン', 'アスタリスク'],

  // スペース
  'align-table-columns': ['表', 'テーブル', '整列', '桁揃え', '列'],
  'compact-yaml': ['空行', '改行', 'プロパティ', 'YAML', 'メタデータ', 'フロントマター'],
  'consecutive-blank-lines': ['空行', '空白行', '改行', 'まとめる'],
  'convert-spaces-to-tabs': ['インデント', '字下げ', 'タブ', '箇条書き'],
  'empty-line-around-blockquotes': ['空行', '空白行', '改行', '引用', 'コールアウト'],
  'empty-line-around-code-fences': ['空行', '空白行', '改行', 'コード', 'Mermaid'],
  'empty-line-around-horizontal-rules': ['空行', '空白行', '改行', '区切り線', '罫線', '横線'],
  'empty-line-around-math-blocks': ['空行', '空白行', '改行', '数式', 'LaTeX', 'MathJax'],
  'empty-line-around-tables': ['空行', '空白行', '改行', '表', 'テーブル'],
  'heading-blank-lines': ['空行', '空白行', '改行', '見出し'],
  'line-break-at-document-end': ['改行', '文末', '最終行', '空行', 'Git'],
  'move-math-block-indicators-to-their-own-line': ['数式', 'LaTeX', 'MathJax', '改行', 'ドル記号'],
  'paragraph-blank-lines': ['空行', '空白行', '改行', '段落'],
  'remove-empty-lines-between-list-markers-and-checklists': ['空行', '空白行', '箇条書き', 'リスト', 'チェックリスト', 'タスク'],
  'remove-link-spacing': ['リンク', '内部リンク', '空白'],
  'remove-space-around-characters': ['全角', '句読点', 'かっこ', '括弧', '日本語'],
  'remove-space-before-or-after-characters': ['半角', '句読点', 'カンマ', 'ピリオド', 'かっこ', '括弧', '英語'],
  'space-after-list-markers': ['箇条書き', '番号付きリスト', 'チェックリスト', 'タスク'],
  'space-between-chinese-japanese-or-korean-and-english-or-numbers': ['半角スペース', '和欧間', '英語', '数字', '全角', '半角', 'CJK'],
  'trailing-spaces': ['行末', '末尾', '余分', '改行', '半角スペース'],

  // 貼り付け
  'add-blockquote-indentation-on-paste': ['引用', 'コールアウト'],
  'prevent-double-checklist-indicator-on-paste': ['チェックリスト', 'タスク', '二重', '箇条書き'],
  'prevent-double-list-item-indicator-on-paste': ['箇条書き', 'リスト', '二重'],
  'proper-ellipsis-on-paste': ['三点リーダー', '省略記号', '点々'],
  'remove-hyphens-on-paste': ['ハイフン', '英語', 'PDF', '改行'],
  'remove-leading-or-trailing-whitespace-on-paste': ['スペース', '改行', '空行', '余分'],
  'remove-leftover-footnotes-from-quote-on-paste': ['脚注', '注釈', '引用', '番号'],
  'remove-multiple-blank-lines-on-paste': ['空行', '空白行', '改行'],
};
