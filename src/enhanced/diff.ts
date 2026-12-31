import DiffMatchPatch from 'diff-match-patch';

export type DiffSegment = {text: string, changed: boolean};

export type ExampleDiff = {
  /** 整形前の文章。changed は削除される部分 */
  before: DiffSegment[];
  /** 整形後の文章。changed は追加された部分 */
  after: DiffSegment[];
};

/**
 * 整形前後の違いを、左右に並べて表示できる形に分ける。
 * @param {string} before 整形前の文章
 * @param {string} after 整形後の文章
 * @return {ExampleDiff} それぞれの文章を、変更の有無で区切ったもの
 */
export function diffExample(before: string, after: string): ExampleDiff {
  const diffMatchPatch = new DiffMatchPatch.diff_match_patch();
  const diffs = diffMatchPatch.diff_main(before, after);
  diffMatchPatch.diff_cleanupSemantic(diffs);

  const result: ExampleDiff = {before: [], after: []};
  for (const [operation, text] of diffs) {
    if (operation !== DiffMatchPatch.DIFF_INSERT) {
      result.before.push({text, changed: operation === DiffMatchPatch.DIFF_DELETE});
    }
    if (operation !== DiffMatchPatch.DIFF_DELETE) {
      result.after.push({text, changed: operation === DiffMatchPatch.DIFF_INSERT});
    }
  }

  return result;
}
