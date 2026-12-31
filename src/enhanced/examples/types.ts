/** 設定画面に表示する、整形ルールの具体例。整形後の文章は持たず、表示時に整形エンジンで生成する。 */
export type RuleExample = {
  title: string;
  /** 整形前の文章。貼り付けルールの場合は貼り付ける文章 */
  before: string;
  /** 既定値と異なる設定値。キーは data.json に保存されるキー（configKey）と同じ */
  options?: Record<string, unknown>;
  /** ファイル名など、設定ではなく実行時に決まる値。キーは各ルールの Options クラスのプロパティ名 */
  context?: Record<string, unknown>;
  /** 具体例を読むうえでの補足 */
  note?: string;
  /** 「対象外の箇所は変更されない」ことを示す例では true */
  unchanged?: boolean;
};

export type RuleExamples = Record<string, RuleExample[]>;

/**
 * 行末の空白や改行をエディタの自動整形で失わないよう、1行ずつ渡して文章を組み立てる。
 * @param {string[]} text 各行の文章
 * @return {string} 改行でつないだ文章
 */
export function lines(...text: string[]): string {
  return text.join('\n');
}
