import {lines, RuleExamples} from './types';

export const contentExamples: RuleExamples = {
  'auto-correct-common-misspellings': [
    {
      title: '英単語のつづり間違いを修正',
      context: {misspellingToCorrection: new Map([['teh', 'the'], ['recieve', 'receive']])},
      note: 'この例では、内蔵の修正リストの一部だけを使っています。',
      before: 'I will recieve teh document.',
    },
    {
      title: '「teh」を修正しない語に指定した場合',
      options: {'ignore-words': ['teh']},
      context: {misspellingToCorrection: new Map([['teh', 'the'], ['recieve', 'receive']])},
      before: 'I will recieve teh document.',
    },
  ],
  'blockquote-style': [
    {
      title: '「>」の後に空白を入れる場合（既定の動作）',
      options: {'style': 'space'},
      before: lines('>引用文です。', '>>入れ子の引用です。'),
    },
    {
      title: '「>」の後の空白を削除する場合',
      options: {'style': 'no space'},
      before: lines('> 引用文です。', '> > 入れ子の引用です。'),
    },
  ],
  'convert-bullet-list-markers': [
    {
      title: '「•」や「§」を「-」に変換',
      before: lines('• りんご', '  § ふじ', '• みかん'),
    },
    {
      title: '全角の「・」は対象外',
      unchanged: true,
      before: lines('・りんご', '・みかん'),
    },
  ],
  'default-language-for-code-fences': [
    {
      title: '既定の言語を「bash」にした場合',
      options: {'default-language': 'bash'},
      note: 'すでに言語が指定されているコードブロックは変わりません。',
      before: lines('```', 'npm install', '```', '', '```js', 'const a = 1;', '```'),
    },
  ],
  'emphasis-style': [
    {
      title: 'ノート内で最初に使われた記号に統一する場合（既定の動作）',
      options: {'style': 'consistent'},
      before: 'これは *重要* で、これも _重要_ です。',
    },
    {
      title: '「_」に統一する場合',
      options: {'style': 'underscore'},
      before: 'これは *重要* です。',
    },
    {
      title: '「*」に統一する場合',
      options: {'style': 'asterisk'},
      before: 'これは _重要_ です。',
    },
  ],
  'no-bare-urls': [
    {
      title: 'URLを「< >」で囲む',
      before: lines('詳細は https://example.com を参照', '', '[公式サイト](https://example.com)'),
    },
    {
      title: '「obsidian://」などのURIも囲む場合',
      options: {'no-bare-uris': true},
      before: 'ノートは obsidian://open?vault=memo で開く',
    },
  ],
  'ordered-list-style': [
    {
      title: '1から順に番号を振る場合（既定の動作）',
      options: {'number-style': 'ascending'},
      before: lines('1. 準備', '1. 実行', '5. 確認'),
    },
    {
      title: 'すべて「1」にする場合',
      options: {'number-style': 'lazy'},
      before: lines('1. 準備', '2. 実行', '3. 確認'),
    },
    {
      title: '番号の後ろの記号だけを「)」にする場合',
      options: {'number-style': 'preserve', 'list-end-style': ')'},
      before: lines('1. 準備', '5. 実行'),
    },
    {
      title: '最初の番号を保って連番にする場合',
      options: {'preserve-start': true},
      before: lines('4. 準備', '4. 実行', '9. 確認'),
    },
  ],
  'proper-ellipsis': [
    {
      title: '「...」を「…」に変換',
      before: '考え中... あと少し...',
    },
    {
      title: 'インラインコードの中も変わるので注意',
      before: '`fn(...args)` のように書きます。',
    },
  ],
  'quote-style': [
    {
      title: '直線の引用符に統一する場合（既定の動作）',
      options: {'double-quote-style': '""', 'single-quote-style': '\'\''},
      before: '“重要”な点は It’s OK です。',
    },
    {
      title: '曲線の引用符に統一する場合',
      options: {'double-quote-style': '“”', 'single-quote-style': '‘’'},
      before: '"重要"な点は It\'s OK です。',
    },
  ],
  'remove-consecutive-list-markers': [
    {
      title: '二重になった「-」を1つにする',
      before: lines('- りんご', '- - みかん'),
    },
  ],
  'remove-empty-list-markers': [
    {
      title: '内容のない項目を行ごと削除',
      before: lines('- りんご', '-', '- [ ]', '- みかん'),
    },
  ],
  'remove-hyphenated-line-breaks': [
    {
      title: '英単語の途中に残った「- 」を削除',
      before: 'This is an exam- ple of hyphen- ation.',
    },
    {
      title: '意図して書いた「- 」もつながるので注意',
      before: 'pre- and post-processing',
    },
  ],
  'remove-multiple-spaces': [
    {
      title: '連続する半角スペースを1つにする',
      before: 'Obsidian  の設定   です。',
    },
    {
      title: '行頭の字下げと全角スペースは変わらない',
      unchanged: true,
      before: lines('  - 入れ子の項目', '', '氏名　　佐藤'),
    },
  ],
  'strong-style': [
    {
      title: 'ノート内で最初に使われた記号に統一する場合（既定の動作）',
      options: {'style': 'consistent'},
      before: 'これは **重要** で、これも __重要__ です。',
    },
    {
      title: '「__」に統一する場合',
      options: {'style': 'underscore'},
      before: 'これは **重要** です。',
    },
    {
      title: '「**」に統一する場合',
      options: {'style': 'asterisk'},
      before: 'これは __重要__ です。',
    },
  ],
  'two-spaces-between-lines-with-content': [
    {
      title: '行末に半角スペースを2つ追加する場合（既定の動作）',
      options: {'line-break-indicator': '  '},
      before: lines('1行目です。', '2行目です。', '', '次の段落です。'),
    },
    {
      title: '行末に「<br>」を追加する場合',
      options: {'line-break-indicator': '<br>'},
      before: lines('1行目です。', '2行目です。'),
    },
    {
      title: '行末に「\\」を追加する場合',
      options: {'line-break-indicator': '\\'},
      before: lines('1行目です。', '2行目です。'),
    },
  ],
  'unordered-list-style': [
    {
      title: 'ノート内で最初に使われた記号に統一する場合（既定の動作）',
      options: {'list-style': 'consistent'},
      before: lines('* りんご', '- みかん', '+ ぶどう'),
    },
    {
      title: '「-」に統一する場合',
      options: {'list-style': '-'},
      before: lines('* りんご', '+ みかん', '  * 温州みかん'),
    },
  ],
};
