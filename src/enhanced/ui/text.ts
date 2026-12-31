import {getLanguage} from 'obsidian';

/** Linter Enhanced で追加した画面の文言。本家の文言は src/enhanced/locale/ja.ts にある。 */
const ja = {
  categories: {
    yaml: 'プロパティやメタデータの書式を整理する',
    heading: '見出しの階層や書式を統一する',
    footnote: '脚注番号や参照を整理する',
    content: '文章、箇条書き、記号などを整形する',
    spacing: '空白、空行、改行を整理する',
    paste: 'テキストの貼り付け時に書式を調整する',
    custom: '独自の整形処理を設定する',
    debug: '動作確認や問題調査を行う',
  },
  examples: '具体例を見る',
  exampleCount: '{COUNT}件',
  before: '整形前',
  after: '整形後',
  beforePaste: 'コピーした文章',
  afterPaste: '貼り付けられる文章',
  unchanged: '変化なし',
  options: 'この例の設定',
  on: 'オン',
  off: 'オフ',
  empty: '（空欄）',
  legendRemoved: '削除',
  legendAdded: '追加',
  legendSpace: '半角スペース',
  legendWideSpace: '全角スペース',
  legendTab: 'タブ',
  legendNewline: '改行',
  error: '具体例を表示できませんでした。',
  conflict: '本家の「Linter」プラグインも有効になっています。二重に整形されるのを防ぐため、設定の「コミュニティプラグイン」で、どちらか一方を無効にしてください。',
};

const en: typeof ja = {
  categories: {
    yaml: 'Tidy up properties and metadata',
    heading: 'Unify heading levels and styles',
    footnote: 'Organize footnote numbers and references',
    content: 'Format text, lists, and symbols',
    spacing: 'Tidy up spaces, blank lines, and line breaks',
    paste: 'Adjust text when it is pasted',
    custom: 'Set up your own formatting',
    debug: 'Check behavior and investigate problems',
  },
  examples: 'Show examples (in Japanese)',
  exampleCount: '{COUNT}',
  before: 'Before',
  after: 'After',
  beforePaste: 'Copied text',
  afterPaste: 'Pasted text',
  unchanged: 'No change',
  options: 'Settings in this example',
  on: 'On',
  off: 'Off',
  empty: '(empty)',
  legendRemoved: 'Removed',
  legendAdded: 'Added',
  legendSpace: 'Space',
  legendWideSpace: 'Full-width space',
  legendTab: 'Tab',
  legendNewline: 'Line break',
  error: 'The examples could not be shown.',
  conflict: 'The original "Linter" plugin is also enabled. Disable one of the two under Community plugins so that notes are not linted twice.',
};

export type EnhancedText = typeof ja;

export function getEnhancedText(): EnhancedText {
  return getLanguage() === 'ja' ? ja : en;
}
