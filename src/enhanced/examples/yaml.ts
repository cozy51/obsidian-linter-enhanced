import {lines, RuleExamples} from './types';

export const yamlExamples: RuleExamples = {
  'add-blank-line-after-yaml': [
    {
      title: 'プロパティの直後に本文がある場合',
      before: lines('---', 'tags: [日記]', '---', '本文です。'),
    },
  ],
  'dedupe-yaml-array-values': [
    {
      title: 'タグ・エイリアス・その他のリストの重複を削除',
      before: lines('---', 'tags: [仕事, 会議, 仕事]', 'aliases: [議事録, 議事録]', 'members: [佐藤, 鈴木, 佐藤]', '---'),
    },
    {
      title: '大文字と小文字が違う値は別の値として残る',
      before: lines('---', 'tags: [Work, work, Work]', '---'),
    },
    {
      title: '重複を許すキーを指定した場合',
      options: {'ignore-keys': ['scores']},
      before: lines('---', 'scores: [80, 90, 80]', 'members: [佐藤, 佐藤]', '---'),
    },
  ],
  'escape-yaml-special-characters': [
    {
      title: '値に「: 」（コロン＋半角スペース）や引用符が含まれる場合',
      before: lines('---', 'title: 会議メモ: 第1回', 'comment: "重要"な議題', '---'),
    },
    {
      title: '1行リストの中の値もエスケープする場合',
      options: {'try-to-escape-single-line-arrays': true},
      before: lines('---', 'topics: [予算: 確認, 日程]', '---'),
    },
  ],
  'force-yaml-escape': [
    {
      title: '「version」の値を必ず引用符で囲む場合',
      options: {'force-yaml-escape-keys': ['version']},
      note: '引用符で囲むと、1.10 が数値ではなく文字列として扱われます。',
      before: lines('---', 'version: 1.10', 'title: 仕様書', '---'),
    },
  ],
  'format-tags-in-yaml': [
    {
      title: 'タグに付いた「#」を削除',
      before: lines('---', 'tags: #日記 #旅行', '---'),
    },
    {
      title: '複数行のタグ',
      before: lines('---', 'tags:', '  - #日記', '  - #旅行', '---'),
    },
  ],
  'format-yaml-array': [
    {
      title: '一般設定のリスト形式が「1行」の場合',
      before: lines('---', 'tags:', '  - 日記', '  - 旅行', 'aliases: 京都旅行', 'members:', '  - 佐藤', '  - 鈴木', '---'),
    },
    {
      title: '一般設定のリスト形式が「複数行」の場合',
      context: {tagArrayStyle: 'multi-line', aliasArrayStyle: 'multi-line', defaultArrayStyle: 'multi-line'},
      note: '「一般」の「タグのリスト形式」「エイリアスのリスト形式」「その他のリスト形式」をすべて「複数行」にした結果です。',
      before: lines('---', 'tags: [日記, 旅行]', 'aliases: [京都旅行]', 'members: [佐藤, 鈴木]', '---'),
    },
    {
      title: '「members」だけを必ず複数行にする場合',
      options: {'force-multi-line-array-style': ['members']},
      before: lines('---', 'tags: [日記, 旅行]', 'members: [佐藤, 鈴木]', '---'),
    },
  ],
  'insert-yaml-attributes': [
    {
      title: '既定の「aliases」と「tags」を追加',
      before: lines('---', 'title: 会議メモ', '---', '本文です。'),
    },
    {
      title: 'すでにあるキーは上書きしない',
      options: {'text-to-insert': ['status: 下書き', 'rating: 0']},
      before: lines('---', 'status: 完了', '---', '本文です。'),
    },
    {
      title: 'プロパティがないノート',
      options: {'text-to-insert': ['status: 下書き']},
      before: '本文です。',
    },
  ],
  'move-inline-fields-to-yaml': [
    {
      title: '1行全体がインラインフィールドの場合（既定の動作）',
      before: lines('著者:: 夏目漱石', '', '読書の感想です。'),
    },
    {
      title: '文中の [キー:: 値] も移動し、本文には値だけを残す場合',
      options: {'how-to-handle-bracketed-fields': 'Move and keep value in text'},
      before: '評価は [評価:: 5] です。',
    },
    {
      title: 'プロパティにある同じキーへ値を追加する場合',
      options: {'how-to-handle-existing-keys': 'Merge into list'},
      before: lines('---', '著者: 夏目漱石', '---', '著者:: 森鴎外', '', '本文です。'),
    },
    {
      title: 'リスト項目の中のフィールドは移動しない',
      unchanged: true,
      before: lines('- 著者:: 夏目漱石', '- 評価:: 5'),
    },
  ],
  'move-tags-to-yaml': [
    {
      title: '本文のタグを残す場合（既定の動作）',
      before: '今日は京都へ行きました。 #旅行 #日記',
    },
    {
      title: '本文のタグから「#」だけを削除する場合',
      options: {'how-to-handle-existing-tags': 'Remove hashtag'},
      before: '今日は #京都 へ行きました。',
    },
    {
      title: '本文からタグを削除する場合',
      options: {'how-to-handle-existing-tags': 'Remove whole tag'},
      before: '今日は京都へ行きました。 #旅行 #日記',
    },
  ],
  'remove-yaml-keys': [
    {
      title: '「draft」を削除する場合',
      options: {'yaml-keys-to-remove': ['draft']},
      before: lines('---', 'title: 会議メモ', 'draft: true', '---', '本文です。'),
    },
  ],
  'sort-yaml-array-values': [
    {
      title: '昇順に並べ替え（既定の動作）',
      before: lines('---', 'tags: [work, diary, Travel]', '---'),
    },
    {
      title: '降順に並べ替え',
      options: {'sort-order': 'Descending Alphabetical'},
      before: lines('---', 'tags: [work, diary, Travel]', '---'),
    },
    {
      title: '並び順に意味があるキーを除外する場合',
      options: {'ignore-keys': ['steps']},
      before: lines('---', 'steps: [plan, do, check]', 'members: [Sato, Abe]', '---'),
    },
  ],
  'yaml-key-sort': [
    {
      title: '優先するキーを先頭に並べる場合',
      options: {'yaml-key-priority-sort-order': ['title', 'date', 'tags']},
      note: '一覧にないキーは、元の順番のまま後ろに続きます。',
      before: lines('---', 'status: 完了', 'tags: [会議]', 'date: 2026-04-01', 'title: 会議メモ', '---'),
    },
    {
      title: '優先するキー以外をアルファベット順に並べる場合',
      options: {'yaml-key-priority-sort-order': ['title'], 'yaml-sort-order-for-other-keys': 'Ascending Alphabetical'},
      before: lines('---', 'status: 完了', 'author: 佐藤', 'title: 会議メモ', '---'),
    },
    {
      title: '優先するキーを末尾に置く場合',
      options: {'yaml-key-priority-sort-order': ['tags'], 'priority-keys-at-start-of-yaml': false},
      before: lines('---', 'tags: [会議]', 'title: 会議メモ', 'status: 完了', '---'),
    },
  ],
  'yaml-timestamp': [
    {
      title: '日時の形式を「YYYY-MM-DD HH:mm」にした場合',
      options: {'format': 'YYYY-MM-DD HH:mm'},
      note: '2026-04-01 09:00 に作成したノートを、2026-04-10 18:30 に整形した場合の例です。',
      before: lines('---', 'title: 会議メモ', '---', '本文です。'),
    },
    {
      title: 'キー名を変え、更新日時だけを記録する場合',
      options: {'format': 'YYYY-MM-DD', 'date-created': false, 'date-modified-key': 'updated'},
      note: '2026-04-10 に整形した場合の例です。',
      before: lines('---', 'updated: 2026-04-01', '---', '本文です。'),
    },
  ],
  'yaml-title': [
    {
      title: '最初の見出し1をタイトルにする場合（既定の動作）',
      context: {fileName: '2026-04-01 会議'},
      note: 'ファイル名は「2026-04-01 会議」です。',
      before: lines('# 企画会議の議事録', '', '本文です。'),
    },
    {
      title: 'ファイル名をタイトルにする場合',
      options: {'mode': 'filename'},
      context: {fileName: '2026-04-01 会議'},
      note: 'ファイル名は「2026-04-01 会議」です。',
      before: lines('# 企画会議の議事録', '', '本文です。'),
    },
  ],
  'yaml-title-alias': [
    {
      title: '見出し1をエイリアスに追加',
      context: {fileName: '2026-04-01 会議'},
      note: 'ファイル名は「2026-04-01 会議」です。「linter」は、見出しの変更を追跡するための記録です。',
      before: lines('# 企画会議の議事録', '', '本文です。'),
    },
    {
      title: '見出し1を変更した場合は、古いエイリアスを置き換える',
      context: {fileName: '2026-04-01 会議'},
      before: lines('---', 'aliases: [企画会議, 定例]', 'linter:', '  yaml-title-alias: 企画会議', '---', '# 企画会議の議事録'),
    },
    {
      title: '追跡用の記録を残さない場合',
      options: {'use-yaml-key-to-keep-track-of-old-filename-or-heading': false},
      context: {fileName: '2026-04-01 会議'},
      before: lines('# 企画会議の議事録', '', '本文です。'),
    },
  ],
};
