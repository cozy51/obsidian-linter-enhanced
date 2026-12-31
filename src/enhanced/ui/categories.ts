import {setIcon} from 'obsidian';
import {RuleType} from '../../rules';
import {EnhancedText, getEnhancedText} from './text';

type Category = RuleType | 'Custom' | 'Debug';

/** Obsidian に含まれる Lucide アイコンだけを使う */
const categories: Record<Category, {icon: string, text: keyof EnhancedText['categories']}> = {
  [RuleType.YAML]: {icon: 'lucide-table-properties', text: 'yaml'},
  [RuleType.HEADING]: {icon: 'lucide-heading', text: 'heading'},
  [RuleType.FOOTNOTE]: {icon: 'lucide-superscript', text: 'footnote'},
  [RuleType.CONTENT]: {icon: 'lucide-pilcrow', text: 'content'},
  [RuleType.SPACING]: {icon: 'lucide-separator-horizontal', text: 'spacing'},
  [RuleType.PASTE]: {icon: 'lucide-clipboard-paste', text: 'paste'},
  Custom: {icon: 'lucide-wrench', text: 'custom'},
  Debug: {icon: 'lucide-bug', text: 'debug'},
};

/**
 * カテゴリの説明文をアイコン付きで作る。
 *
 * 設定ページの定義にはアイコンの項目がないため、説明文の中に入れ、CSSで行の左端に配置する。
 * @param {Category} category カテゴリ
 * @return {DocumentFragment} アイコンと説明文
 */
export function categoryDescription(category: Category): DocumentFragment {
  const {icon, text} = categories[category];
  return createFragment((fragment) => {
    setIcon(fragment.createSpan({cls: 'linter-enhanced-category-icon', attr: {'aria-hidden': 'true'}}), icon);
    fragment.appendText(getEnhancedText().categories[text]);
  });
}
