import {readFileSync} from 'fs';
import {ruleExamples} from '../../src/enhanced/examples';
import {runExample} from '../../src/enhanced/example-runner';
import {DropdownOption} from '../../src/option';
import {rules, rulesDict} from '../../src/rules';
import {parseCustomReplacements} from '../../src/utils/strings';
import '../../src/rules-registry';

const examples = Object.entries(ruleExamples).flatMap(([alias, list]) => list.map((example) => ({alias, title: example.title, example})));

describe('設定画面の具体例', () => {
  it('すべてのルールに、結果が変わる具体例が1つ以上ある', () => {
    const missing = rules.filter((rule) => !ruleExamples[rule.alias]?.some((example) => !example.unchanged)).map((rule) => rule.alias);
    expect(missing).toEqual([]);
  });

  it('存在しないルールの具体例がない', () => {
    expect(Object.keys(ruleExamples).filter((alias) => !rulesDict[alias])).toEqual([]);
  });

  it.each(examples)('$alias: $title', ({alias, example}) => {
    const rule = rulesDict[alias];
    for (const [key, value] of Object.entries(example.options ?? {})) {
      const option = rule.options.find((o) => o.configKey === key);
      expect({key, exists: option !== undefined}).toEqual({key, exists: true});
      if (option instanceof DropdownOption) {
        expect(option.options.map((record) => record.value.replace('enums.', ''))).toContain(value);
      }
    }

    const after = runExample(rule, example);
    if (example.unchanged) {
      expect(after).toBe(example.before);
    } else {
      expect(after).not.toBe(example.before);
    }

    // 表示するたびに結果が変わらないこと（設定値の配列を書き換えるルールへの対策）
    expect(runExample(rule, example)).toBe(after);
    // 整形結果は、説明と合っているかをレビューできるようスナップショットに残す
    expect(`\n--- 整形前 ---\n${example.before}\n--- 整形後 ---\n${after}\n--- 終 ---\n`).toMatchSnapshot();
  });

  it('誤字修正の例は、内蔵の修正リストに含まれる語だけを使う', () => {
    const dictionary = parseCustomReplacements(readFileSync('src/utils/default-misspellings.md', 'utf8').replaceAll('\r', ''));
    for (const example of ruleExamples['auto-correct-common-misspellings']) {
      for (const [word, correction] of example.context.misspellingToCorrection as Map<string, string>) {
        expect(dictionary.get(word)).toBe(correction);
      }
    }
  });
});
