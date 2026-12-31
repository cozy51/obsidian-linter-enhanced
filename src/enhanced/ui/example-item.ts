import type {SettingDefinition} from 'obsidian';
import {Rule, RuleType} from '../../rules';
import {logError} from '../../utils/logger';
import {DiffSegment, diffExample} from '../diff';
import {getExampleOptionLabels, runExample} from '../example-runner';
import {ruleExamples} from '../examples';
import {RuleExample} from '../examples/types';
import {EnhancedText, getEnhancedText} from './text';

// 設定を変えるたびに画面が描き直されるので、開いた具体例が閉じないように覚えておく
const openRules = new Set<string>();

/**
 * ルールの具体例を表示する行を作る。
 * @param {Rule} rule ルール
 * @return {SettingDefinition[]} 具体例の行。具体例がないルールでは空
 */
export function getExampleItems<K extends string>(rule: Rule): SettingDefinition<K>[] {
  const examples = ruleExamples[rule.alias];
  if (!examples?.length) {
    return [];
  }

  const text = getEnhancedText();
  return [{
    name: text.examples,
    // 具体例の文章で検索結果が埋まらないよう、検索はルールの行だけを対象にする
    searchable: false,
    render: (setting) => {
      setting.settingEl.empty();
      setting.settingEl.addClass('linter-enhanced-examples');

      const detailsEl = setting.settingEl.createEl('details');
      const summaryEl = detailsEl.createEl('summary', {text: text.examples});
      summaryEl.createSpan({cls: 'linter-enhanced-example-count', text: text.exampleCount.replace('{COUNT}', String(examples.length))});

      // 整形処理は、具体例を開いたときに初めて実行する
      let rendered = false;
      const renderExamples = () => {
        if (rendered) {
          return;
        }
        rendered = true;
        renderLegend(detailsEl, text);
        for (const example of examples) {
          renderExample(detailsEl, rule, example, text);
        }
      };

      if (openRules.has(rule.alias)) {
        detailsEl.open = true;
        renderExamples();
      }
      detailsEl.addEventListener('toggle', () => {
        if (detailsEl.open) {
          openRules.add(rule.alias);
          renderExamples();
        } else {
          openRules.delete(rule.alias);
        }
      });
    },
  }];
}

function renderLegend(parentEl: HTMLElement, text: EnhancedText) {
  const legendEl = parentEl.createDiv('linter-enhanced-legend');
  legendEl.createEl('del', {text: text.legendRemoved});
  legendEl.createEl('ins', {text: text.legendAdded});
  for (const [character, label] of [[' ', text.legendSpace], ['\u3000', text.legendWideSpace], ['\t', text.legendTab], ['\n', text.legendNewline]]) {
    const itemEl = legendEl.createSpan('linter-enhanced-legend-item');
    appendVisibleText(itemEl, character);
    itemEl.appendText(label);
  }
}

function renderExample(parentEl: HTMLElement, rule: Rule, example: RuleExample, text: EnhancedText) {
  const exampleEl = parentEl.createDiv('linter-enhanced-example');
  exampleEl.createDiv({cls: 'linter-enhanced-example-title', text: example.title});

  const labels = getExampleOptionLabels(rule, example);
  if (labels.length > 0) {
    const optionsEl = exampleEl.createDiv('linter-enhanced-example-options');
    optionsEl.createSpan({text: `${text.options}：`});
    for (const {name, value} of labels) {
      optionsEl.createSpan({cls: 'linter-enhanced-example-option', text: `${name}：${formatOptionValue(value, text)}`});
    }
  }

  let after: string;
  try {
    after = runExample(rule, example);
  } catch (error) {
    logError(text.error, error instanceof Error ? error : new Error(String(error)));
    exampleEl.createDiv({text: text.error});
    return;
  }

  const isPaste = rule.type === RuleType.PASTE;
  const diff = diffExample(example.before, after);
  const panesEl = exampleEl.createDiv('linter-enhanced-example-panes');
  renderPane(panesEl, isPaste ? text.beforePaste : text.before, diff.before, 'del');
  const afterEl = renderPane(panesEl, isPaste ? text.afterPaste : text.after, diff.after, 'ins');
  if (after === example.before) {
    afterEl.createSpan({cls: 'linter-enhanced-example-unchanged', text: text.unchanged});
  }

  if (example.note) {
    exampleEl.createDiv({cls: 'linter-enhanced-example-note', text: example.note});
  }
}

function renderPane(parentEl: HTMLElement, label: string, segments: DiffSegment[], changedTag: 'del' | 'ins'): HTMLElement {
  const paneEl = parentEl.createDiv('linter-enhanced-example-pane');
  const labelEl = paneEl.createDiv({cls: 'linter-enhanced-example-label', text: label});
  const preEl = paneEl.createEl('pre');
  for (const segment of segments) {
    appendVisibleText(segment.changed ? preEl.createEl(changedTag) : preEl, segment.text);
  }

  return labelEl;
}

const whitespaceClasses: Record<string, string> = {
  ' ': 'mod-space',
  '\u3000': 'mod-wide-space',
  '\t': 'mod-tab',
  '\n': 'mod-newline',
};

/**
 * 空白と改行が見えるように、記号を重ねて文章を追加する。
 * 記号はCSSで表示するため、コピーした文章には含まれない。
 * @param {HTMLElement} el 追加先
 * @param {string} text 文章
 */
function appendVisibleText(el: HTMLElement, text: string) {
  for (const part of text.split(/([ \u3000\t\n])/)) {
    const whitespaceClass = whitespaceClasses[part];
    if (whitespaceClass) {
      el.createSpan({cls: ['linter-enhanced-whitespace', whitespaceClass], text: part});
    } else if (part !== '') {
      el.appendText(part);
    }
  }
}

function formatOptionValue(value: unknown, text: EnhancedText): string {
  if (typeof value === 'boolean') {
    return value ? text.on : text.off;
  }
  const items: unknown[] = Array.isArray(value) ? value : [value];
  return items.map(String).join('、') || text.empty;
}
