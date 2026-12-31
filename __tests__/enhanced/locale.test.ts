import en from '../../src/lang/locale/en';
import ja from '../../src/enhanced/locale/ja';
import {localeMap} from '../../src/lang/helpers';

type Strings = {[key: string]: string | Strings};

function flatten(strings: Strings, path: string[] = []): [string, string][] {
  return Object.entries(strings).flatMap(([key, value]) => typeof value === 'string' ? [[[...path, key].join(' > '), value] as [string, string]] : flatten(value, [...path, key]));
}

const enTexts = new Map(flatten(en));
const jaTexts = new Map(flatten(ja));
const placeholders = (text: string) => [...new Set(text.match(/\{[A-Z_0-9]+\}/g) ?? [])].sort();

describe('日本語表示', () => {
  it('設定画面で使われる', () => {
    expect(localeMap.ja).toBe(ja);
  });

  it('英語と同じ項目がすべてあり、余分な項目がない', () => {
    expect([...enTexts.keys()].filter((key) => !jaTexts.has(key))).toEqual([]);
    expect([...jaTexts.keys()].filter((key) => !enTexts.has(key))).toEqual([]);
  });

  it('差し込み用の {…} が英語と同じ', () => {
    const different = [...enTexts].filter(([key, text]) => placeholders(text).join() !== placeholders(jaTexts.get(key) ?? '').join()).map(([key]) => key);
    expect(different).toEqual([]);
  });

  it('英語のまま残っている文がない', () => {
    // 記号や製品名だけの項目は、日本語でも同じ表示にする
    const sameOnPurpose = ['OK', 'ms', 'YAML', 'Linter Enhanced', 'md'];
    const untranslated = [...jaTexts].filter(([, text]) => /[a-z]/i.test(text) && !/[ぁ-んァ-ヶ一-龠]/.test(text) && !text.startsWith('<br') && !sameOnPurpose.includes(text)).map(([key]) => key);
    expect(untranslated).toEqual([]);
  });

  it('HTMLのタグが正しく閉じている', () => {
    const broken = [...jaTexts].filter(([key, text]) => {
      if (key.startsWith('enums')) return false;
      const open = (text.match(/<(code|b|a)[ >]/g) ?? []).length;
      const close = (text.match(/<\/(code|b|a)>/g) ?? []).length;
      // richDescription は閉じタグがある文だけをHTMLとして扱うため、<br> だけの文は使えない
      return open !== close || (/<br>/.test(text) && close === 0);
    }).map(([key]) => key);
    expect(broken).toEqual([]);
  });

  it('説明文で挙げている設定名が、実際の設定名と一致する', () => {
    const names = new Set([...jaTexts].filter(([key]) => key.endsWith('name') || key.startsWith('enums') || key.startsWith('tabs > names')).map(([, text]) => text));
    // 設定名への参照は、次の表に含まれる名前だけを使う（名前を変えたときに気づけるようにするため）
    const referenced = [
      '現在のファイルをLintする', '現在のファイルのLint結果をプレビューする', '別のファイルに切り替えたときにLintを実行', '作成日時・更新日時を記録',
      'リストの書式を統一', 'インラインフィールドをプロパティへ移動', 'よくあるつづり間違いを修正', '修正しない語', '見出しを見出し2から始める',
      'ファイル名を見出し1として追加', 'タグのリスト形式', 'エイリアスのリスト形式', 'その他のリスト形式', 'タイトルをエイリアスに追加',
      '段落の前後に空行を入れる', '文章の改行に改行記号を付ける', '数式ブロックとみなす「$」の数', '脚注をノートの末尾へ移動', '優先するキーの順番',
      '編集後に更新日時を自動更新', '日時の形式', '変更しない語', 'タグごと削除', 'すべて同じ番号（1, 1, 1）', '今の番号のまま', 'ファイルの日時に合わせる',
      'プロパティの値を優先', 'Obsidianで変更したときだけ', '先頭の1文字だけ大文字', 'すべて大文字', '一般',
    ];
    expect(referenced.filter((name) => !names.has(name))).toEqual([]);
    const all = [...jaTexts.values()].join('\n');
    expect(referenced.filter((name) => !all.includes(`「${name.replace(/（.*）$/, '')}`))).toEqual([]);
  });
});
