import {ruleKeywords} from '../../src/enhanced/search-keywords';
import {getSearchAliases} from '../../src/enhanced/ui/rule-item';
import {setLanguage} from '../../src/lang/helpers';
import {rules, rulesDict} from '../../src/rules';
import '../../src/rules-registry';

/**
 * Obsidian の設定検索と同じ条件（空白で区切った語が、名前・説明文・別名のどれか1つにすべて含まれる）で探す
 * @param {string} query 検索する言葉
 * @return {string[]} 見つかったルール
 */
function search(query: string): string[] {
  const words = query.toLowerCase().split(' ');
  return rules.filter((rule) => {
    const texts = [rule.getName(), rule.getDescription().replace(/<[^>]*>/g, ''), ...getSearchAliases(rule, false)];
    return texts.some((text) => words.every((word) => text.toLowerCase().includes(word)));
  }).map((rule) => rule.alias);
}

describe('設定検索のキーワード', () => {
  beforeAll(() => setLanguage('ja'));
  afterAll(() => setLanguage('en'));

  it('すべてのルールにキーワードがあり、存在しないルールのキーワードがない', () => {
    expect(rules.filter((rule) => !ruleKeywords[rule.alias]?.length).map((rule) => rule.alias)).toEqual([]);
    expect(Object.keys(ruleKeywords).filter((alias) => !rulesDict[alias])).toEqual([]);
  });

  it.each([
    ['空行', ['consecutive-blank-lines', 'heading-blank-lines', 'paragraph-blank-lines', 'empty-line-around-tables', 'compact-yaml']],
    ['箇条書き', ['unordered-list-style', 'ordered-list-style', 'space-after-list-markers', 'remove-empty-list-markers']],
    ['日付', ['yaml-timestamp']],
    ['プロパティ', ['yaml-title', 'yaml-key-sort', 'format-yaml-array', 'move-tags-to-yaml']],
    ['見出し 空行', ['heading-blank-lines']],
    ['太字', ['strong-style']],
    ['ペースト', ['proper-ellipsis-on-paste']],
    ['Header increment', ['header-increment']],
    ['タイトルケース', ['capitalize-headings']],
  ])('「%s」で関連するルールが見つかる', (query, expected) => {
    expect(search(query)).toEqual(expect.arrayContaining(expected));
  });

  it('関係のない言葉では見つからない', () => {
    expect(search('存在しない言葉')).toEqual([]);
  });
});
