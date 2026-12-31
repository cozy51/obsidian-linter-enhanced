import {lines, RuleExamples} from './types';

export const footnoteExamples: RuleExamples = {
  'footnote-after-punctuation': [
    {
      title: '半角の句読点の前にある脚注番号を後ろへ移動',
      before: lines('This is a pen[^1].', '', '[^1]: note'),
    },
    {
      title: '全角の句読点（「。」「、」など）は対象外',
      unchanged: true,
      before: lines('これはペンです[^1]。', '', '[^1]: 注釈'),
    },
  ],
  'move-footnotes-to-the-bottom': [
    {
      title: '本文の途中にある脚注を末尾へ移動',
      before: lines('最初の段落です[^1]。', '', '[^1]: 最初の注釈', '', '次の段落です[^2]。', '', '[^2]: 次の注釈'),
    },
    {
      title: '脚注の間に空行を入れる場合',
      options: {'include-blank-line-between-footnotes': true},
      before: lines('最初の段落です[^1]。', '', '[^1]: 最初の注釈', '', '次の段落です[^2]。', '', '[^2]: 次の注釈'),
    },
  ],
  're-index-footnotes': [
    {
      title: '注釈が並んでいる順に番号を振り直す',
      before: lines('最初の段落です[^3]。', '次の段落です[^note]。', '', '[^3]: 最初の注釈', '[^note]: 次の注釈'),
    },
    {
      title: '注釈の並び順が基準なので、本文の順番とは限らない',
      unchanged: true,
      before: lines('最初の段落です[^2]。', '次の段落です[^1]。', '', '[^1]: 次の注釈', '[^2]: 最初の注釈'),
      note: '「脚注をノートの末尾へ移動」も有効にすると、注釈が本文の順に並んでから番号が振られます。',
    },
  ],
};
