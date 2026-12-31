import {diffExample} from '../../src/enhanced/diff';
import {ruleExamples} from '../../src/enhanced/examples';
import {runExample} from '../../src/enhanced/example-runner';
import {rulesDict} from '../../src/rules';
import '../../src/rules-registry';

describe('整形前後の違い', () => {
  it('削除と追加を、それぞれの文章の中で区切る', () => {
    expect(diffExample('- a\n* b', '- a\n- b')).toEqual({
      before: [{text: '- a\n', changed: false}, {text: '*', changed: true}, {text: ' b', changed: false}],
      after: [{text: '- a\n', changed: false}, {text: '-', changed: true}, {text: ' b', changed: false}],
    });
  });

  it('変化がなければ、強調する部分がない', () => {
    expect(diffExample('同じ', '同じ')).toEqual({
      before: [{text: '同じ', changed: false}],
      after: [{text: '同じ', changed: false}],
    });
  });

  it('すべての具体例で、つなげると元の文章に戻る', () => {
    for (const [alias, examples] of Object.entries(ruleExamples)) {
      for (const example of examples) {
        const after = runExample(rulesDict[alias], example);
        const diff = diffExample(example.before, after);
        expect(diff.before.map((segment) => segment.text).join('')).toBe(example.before);
        expect(diff.after.map((segment) => segment.text).join('')).toBe(after);
      }
    }
  });
});
