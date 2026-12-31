import {contentExamples} from './content';
import {footnoteExamples} from './footnote';
import {headingExamples} from './heading';
import {pasteExamples} from './paste';
import {spacingExamples} from './spacing';
import {RuleExamples} from './types';
import {yamlExamples} from './yaml';

/** ルールの alias ごとの具体例 */
export const ruleExamples: RuleExamples = {
  ...yamlExamples,
  ...headingExamples,
  ...footnoteExamples,
  ...contentExamples,
  ...spacingExamples,
  ...pasteExamples,
};
