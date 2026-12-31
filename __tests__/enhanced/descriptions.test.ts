import {runExample} from '../../src/enhanced/example-runner';
import {rules, rulesDict, RuleType} from '../../src/rules';
import '../../src/rules-registry';

/**
 * 日本語の説明文に書いた注意点が、実際の動作と合っていることを確かめる。
 * 本家の更新でここが失敗したら、src/enhanced/locale/ja.ts の説明文も見直す。
 */

const apply = (alias: string, before: string, options: Record<string, unknown> = {}) => runExample(rulesDict[alias], {title: '', before, options, context: {lineContent: '', selectedText: ''}});

// 特別な書き方の中にある、整形の対象になりやすい文字
const inner = 'a  b...\n* x\n\n\n\n+ y  \nhttps://example.com *c* __d__ (e )  f 日本語abc re-\n sult';
const protectedBlocks: Record<string, string> = {
  コードブロック: '```js\n' + inner + '\n```',
  Mermaid: '```mermaid\ngraph TD\n' + inner + '\n```',
  数式ブロック: '$$\n' + inner + '\n$$',
};

// 特別な書き方の中も変えるルール。説明文に注意を書いているものだけを挙げる
const changesInside: Record<string, string[]> = {
  コードブロック: ['proper-ellipsis-on-paste', 'remove-hyphens-on-paste', 'remove-multiple-blank-lines-on-paste'],
  Mermaid: ['proper-ellipsis-on-paste', 'remove-hyphens-on-paste', 'remove-multiple-blank-lines-on-paste'],
  数式ブロック: ['proper-ellipsis-on-paste', 'remove-hyphens-on-paste', 'remove-multiple-blank-lines-on-paste'],
};

describe('説明文と実際の動作', () => {
  it.each(Object.entries(protectedBlocks))('%sの中を変えるのは、説明文に注意を書いたルールだけ', (name, block) => {
    const changed = rules.filter((rule) => !apply(rule.alias, `前の文\n\n${block}\n\n後の文\n`).includes(block)).map((rule) => rule.alias).sort();
    expect(changed).toEqual(changesInside[name]);
  });

  it('YAMLのルール以外は、プロパティの中を変えない', () => {
    const yaml = '---\ntitle: a  b...\nurl: https://example.com\nitems:\n  - "x"\n  - \'y\'\n---';
    const changed = rules.filter((rule) => rule.type !== RuleType.YAML && rule.type !== RuleType.PASTE && !apply(rule.alias, `${yaml}\n\n本文\n`).startsWith(yaml)).map((rule) => rule.alias);
    expect(changed).toEqual([]);
  });

  it('見出しレベルの飛びを直す: 最初の見出しは必ず見出し1になる', () => {
    expect(apply('header-increment', '### a\n\n#### b\n')).toBe('# a\n\n## b\n');
  });

  it('脚注番号の振り直し: 本文の順番ではなく、注釈の並び順で番号を付ける', () => {
    const text = '本文A[^2]、本文B[^1]\n\n[^1]: B\n[^2]: A\n';
    expect(apply('re-index-footnotes', text)).toBe(text);
  });

  it('脚注の移動と番号の振り直しを両方使うと、本文に出てくる順番になる', () => {
    const text = '本文A[^2]、本文B[^1]\n\n[^1]: B\n[^2]: A\n';
    expect(apply('re-index-footnotes', apply('move-footnotes-to-the-bottom', text)).trimEnd()).toBe('本文A[^1]、本文B[^2]\n\n[^1]: A\n[^2]: B');
  });

  it('脚注の移動: 本文から参照されていない注釈があるとエラーになる', () => {
    expect(() => apply('move-footnotes-to-the-bottom', '本文\n\n[^1]: 使っていない注釈\n')).toThrow();
  });
});
