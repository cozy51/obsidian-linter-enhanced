import {lines, RuleExamples} from './types';

export const spacingExamples: RuleExamples = {
  'align-table-columns': [
    {
      title: '列の幅をそろえる',
      before: lines('| 品名 | 価格 |', '|---|---:|', '| りんご | 120 |', '| シャインマスカット | 1980 |'),
    },
  ],
  'compact-yaml': [
    {
      title: '先頭と末尾の空行を削除（既定の動作）',
      before: lines('---', '', 'title: 会議メモ', '', 'tags: [会議]', '', '---'),
    },
    {
      title: '途中の空行も削除する場合',
      options: {'inner-new-lines': true},
      before: lines('---', 'title: 会議メモ', '', '', 'tags: [会議]', '', 'status: 完了', '---'),
      note: '途中の空行は、2行以上続く場合だけ削除されます。1行だけの空行は残ります。',
    },
  ],
  'consecutive-blank-lines': [
    {
      title: '2行以上続く空行を1行にする',
      before: lines('最初の段落です。', '', '', '', '次の段落です。'),
    },
    {
      title: 'コードブロックの中の空行は変わらない',
      unchanged: true,
      before: lines('```', 'a = 1', '', '', 'b = 2', '```'),
    },
  ],
  'convert-spaces-to-tabs': [
    {
      title: '半角スペース4つをタブ1つにする（既定の動作）',
      before: lines('- 果物', '    - りんご', '        - ふじ'),
    },
    {
      title: '半角スペース2つをタブ1つにする場合',
      options: {'tabsize': '2'},
      before: lines('- 果物', '  - りんご', '    - ふじ'),
    },
  ],
  'empty-line-around-blockquotes': [
    {
      title: '引用の前後に空行を追加',
      before: lines('本文です。', '> 引用文です。', '', '## 次の見出し', '> 別の引用です。', '# 終わり'),
    },
  ],
  'empty-line-around-code-fences': [
    {
      title: 'コードブロックの前後に空行を追加',
      before: lines('次のコマンドを実行します。', '```bash', 'npm install', '```', '完了です。'),
    },
  ],
  'empty-line-around-horizontal-rules': [
    {
      title: '水平線の前後に空行を追加',
      before: lines('最初の段落です。', '***', '次の段落です。'),
    },
    {
      title: '文章の直後の「---」は水平線ではなく見出しとみなされる',
      unchanged: true,
      note: 'Markdownの仕様で、文章のすぐ下の「---」は、その文章を見出し2にする記号です。',
      before: lines('最初の段落です。', '---', '', '次の段落です。'),
    },
  ],
  'empty-line-around-math-blocks': [
    {
      title: '数式ブロックの前後に空行を追加',
      before: lines('次の式が成り立ちます。', '$$', 'E = mc^2', '$$', '以上です。'),
    },
  ],
  'empty-line-around-tables': [
    {
      title: '表の前後に空行を追加',
      before: lines('価格表です。', '| 品名 | 価格 |', '| --- | --- |', '| りんご | 120 |', '# 次の見出し'),
    },
  ],
  'heading-blank-lines': [
    {
      title: '見出しの前後に空行を追加（既定の動作）',
      before: lines('本文です。', '## 見出し', '次の本文です。'),
    },
    {
      title: '見出しの前だけに空行を追加する場合',
      options: {'bottom': false},
      before: lines('本文です。', '## 見出し', '次の本文です。'),
    },
    {
      title: 'プロパティと最初の見出しの間を詰める場合',
      options: {'empty-line-after-yaml': false},
      before: lines('---', 'tags: [会議]', '---', '', '# 見出し', '本文です。'),
    },
  ],
  'line-break-at-document-end': [
    {
      title: '末尾に改行がない場合',
      before: '本文の最後の行です。',
    },
    {
      title: '末尾に余分な改行がある場合',
      before: lines('本文の最後の行です。', '', '', ''),
    },
  ],
  'move-math-block-indicators-to-their-own-line': [
    {
      title: '「$$」をそれぞれ独立した行に分ける',
      before: '$$E = mc^2$$',
    },
  ],
  'paragraph-blank-lines': [
    {
      title: '改行だけで区切った文章を、別々の段落にする',
      before: lines('最初の文です。', '次の文です。', '', '', '最後の文です。'),
    },
    {
      title: '行末に半角スペース2つや「<br>」がある行は分けない',
      unchanged: true,
      before: lines('1行目です。  ', '2行目です。<br>', '3行目です。'),
    },
  ],
  'remove-empty-lines-between-list-markers-and-checklists': [
    {
      title: '項目の間の空行を削除',
      before: lines('- りんご', '', '- みかん', '', '1. 準備', '', '2. 実行', '', '- [ ] 確認', '', '- [x] 送信'),
    },
  ],
  'remove-link-spacing': [
    {
      title: 'リンクの表示文字の前後の空白を削除',
      before: lines('[ 公式サイト ](https://example.com)', '[[会議メモ| 前回の会議 ]]'),
    },
  ],
  'remove-space-around-characters': [
    {
      title: '全角の記号の前後にある空白を削除（既定の動作）',
      before: '設定 （ 一般 ） を開き 、 「 保存 」 を押す 。',
    },
    {
      title: '半角の「/」も対象に加える場合',
      options: {'other-symbols': '/'},
      before: 'Windows / macOS',
    },
  ],
  'remove-space-before-or-after-characters': [
    {
      title: '既定の記号の前後の空白を削除',
      before: 'Hello , world ! ( note ) “ quote ”',
    },
  ],
  'space-after-list-markers': [
    {
      title: 'リスト記号の後ろの空白を1つにする',
      before: lines('-   りんご', '1.  準備', '- [ ]   確認'),
    },
  ],
  'space-between-chinese-japanese-or-korean-and-english-or-numbers': [
    {
      title: '日本語と英数字の間に半角スペースを追加',
      before: '2026年にObsidianを3回更新しました。',
    },
    {
      title: 'リンクとコードの前後にも追加され、太字の前後は変わらない',
      before: '設定の`config`と[公式サイト](https://example.com)を確認し、**API**を使う。',
    },
  ],
  'trailing-spaces': [
    {
      title: '行末の空白をすべて削除（既定の動作）',
      before: lines('1行目です。  ', '2行目です。\t', '3行目です。'),
    },
    {
      title: '改行を表す半角スペース2つを残す場合',
      options: {'two-space-line-break': true},
      before: lines('1行目です。  ', '2行目です。 ', '3行目です。'),
    },
  ],
};
