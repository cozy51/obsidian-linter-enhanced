import en from '../../lang/locale/en';
import {DropdownOption} from '../../option';
import {Rule} from '../../rules';
import {categoryKeywords, ruleKeywords} from '../search-keywords';

/**
 * ルールを設定検索で見つけるための、名前と説明文以外のキーワード。
 *
 * 本家のドキュメントを読んだ人が探せるよう、英語の名前も含める。オプションの行は有効なルールにだけ
 * 表示されるので、無効なルールではオプションの名前と選択肢もルール自身のキーワードにする。
 * @param {Rule} rule ルール
 * @param {boolean} enabled ルールが有効かどうか
 * @return {string[]} 検索キーワード
 */
export function getSearchAliases(rule: Rule, enabled: boolean): string[] {
  const englishName = (en.rules as Record<string, {name: string}>)[rule.alias]?.name;
  // Obsidian の検索は、空白で区切った語がすべて同じ文字列に含まれるときだけ一致する。
  // 「見出し 空行」のように複数の語でも探せるよう、キーワードは1つの文字列にまとめる
  const keywords = [rule.getName(), ...categoryKeywords[rule.type], ...(ruleKeywords[rule.alias] ?? [])].join(' ');
  const aliases = [rule.alias, englishName, keywords].filter((alias) => alias != null);
  if (enabled) {
    return aliases;
  }

  const options = rule.options.slice(1).flatMap((option) => {
    return [option.getName(), ...(option instanceof DropdownOption ? option.options.map((record) => record.getDisplayValue()) : [])];
  });
  return [...aliases, ...options];
}
