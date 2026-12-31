import {moment} from 'obsidian';
import {DropdownOption} from '../option';
import type {Rule} from '../rules';
import type {RuleExample} from './examples/types';

/**
 * 実際のLintでは rules-runner が渡す値の代わりに使う、具体例用の値。
 * ノートや Vault は参照しない。
 * @return {Record<string, unknown>} 各ルールの Options クラスのプロパティ名をキーとする値
 */
function getSampleContext(): Record<string, unknown> {
  return {
    fileName: 'サンプルノート',
    fileCreatedTime: '2026-04-01T09:00:00',
    fileModifiedTime: '2026-04-10T18:30:00',
    currentTime: moment('2026-04-10T18:30:00'),
    alreadyModified: false,
    locale: 'en',
    aliasArrayStyle: 'single-line',
    tagArrayStyle: 'single-line',
    defaultArrayStyle: 'single-line',
    defaultEscapeCharacter: '"',
    minimumNumberOfDollarSignsToBeAMathBlock: 2,
  };
}

/**
 * 具体例の整形後の文章を、実際のLintと同じ整形ルールで生成する。
 *
 * 文字列だけを受け渡しするため、ノートは変更されない。ルールの中には渡された配列を並べ替えるものが
 * あるので、既定値と具体例の設定値は複製してから渡す。
 * @param {Rule} rule 実行するルール
 * @param {RuleExample} example 具体例
 * @return {string} 整形後の文章
 */
export function runExample(rule: Rule, example: RuleExample): string {
  return rule.apply(example.before, {
    ...structuredClone(rule.getDefaultOptions()),
    ...getSampleContext(),
    ...example.context,
    ...structuredClone(example.options ?? {}),
  });
}

/**
 * 具体例で使っている設定値を、設定画面と同じ名前で返す。
 * @param {Rule} rule 具体例のルール
 * @param {RuleExample} example 具体例
 * @return {{name: string, value: unknown}[]} 設定名と値
 */
export function getExampleOptionLabels(rule: Rule, example: RuleExample): {name: string, value: unknown}[] {
  return Object.entries(example.options ?? {}).map(([configKey, value]) => {
    const option = rule.options.find((o) => o.configKey === configKey);
    if (option instanceof DropdownOption) {
      const record = option.options.find((r) => r.value.replace('enums.', '') === value);
      return {name: option.getName(), value: record?.getDisplayValue() ?? value};
    }

    return {name: option?.getName() ?? configKey, value};
  });
}
