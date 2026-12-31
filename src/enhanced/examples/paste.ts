import {lines, RuleExamples} from './types';

export const pasteExamples: RuleExamples = {
  'add-blockquote-indentation-on-paste': [
    {
      title: '引用の中に複数行を貼り付ける場合',
      context: {lineContent: '> メモ：'},
      note: '「> メモ：」の行に貼り付けた場合の例です。1行目は元の行に続くため、「>」は付きません。',
      before: lines('1行目', '2行目', '3行目'),
    },
  ],
  'prevent-double-checklist-indicator-on-paste': [
    {
      title: 'チェックリストの行に、チェックリストの項目を貼り付ける場合',
      context: {lineContent: '- [ ] ', selectedText: ''},
      note: '「- [ ] 」と入力済みの行に貼り付けた場合の例です。',
      before: '- [ ] 資料を送る',
    },
  ],
  'prevent-double-list-item-indicator-on-paste': [
    {
      title: '箇条書きの行に、箇条書きの項目を貼り付ける場合',
      context: {lineContent: '- ', selectedText: ''},
      note: '「- 」と入力済みの行に貼り付けた場合の例です。',
      before: '- りんご',
    },
  ],
  'proper-ellipsis-on-paste': [
    {
      title: '「...」や「. . .」を「…」に変換',
      before: 'つづく... そして. . .',
    },
  ],
  'remove-hyphens-on-paste': [
    {
      title: '行末のハイフンで分かれた英単語をつなぐ',
      before: lines('This is an exam-', 'ple of text.'),
    },
  ],
  'remove-leading-or-trailing-whitespace-on-paste': [
    {
      title: '貼り付ける文章の前後の空白と改行を削除',
      before: lines('', '  貼り付ける文章です。  ', ''),
    },
  ],
  'remove-leftover-footnotes-from-quote-on-paste': [
    {
      title: '句読点の後ろに残った脚注番号を削除',
      before: 'He was a famous writer.12 He lived in Tokyo,3 Japan.',
      note: '番号の直前にある「.」や「,」も一緒に消えます。',
    },
    {
      title: '「.5」のような小数も消えるので注意',
      before: '確率は .5 です。',
    },
  ],
  'remove-multiple-blank-lines-on-paste': [
    {
      title: '2行以上続く空行を1行にする',
      before: lines('最初の段落です。', '', '', '', '次の段落です。'),
    },
  ],
};
