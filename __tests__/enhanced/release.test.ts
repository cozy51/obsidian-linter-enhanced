import {readFileSync} from 'fs';

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as Record<string, string>;

/**
 * リリースは manifest.json のバージョンで公開され、BRAT はそのバージョンを見て更新を判断する。
 * バージョンの上げ忘れや、ファイルごとの食い違いを防ぐ。
 */
describe('リリース用のファイル', () => {
  const manifest = readJson('manifest.json');

  it('BRAT と Obsidian が比較できるバージョンになっている（先頭に v を付けない）', () => {
    expect(manifest.version).toMatch(/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/);
  });

  it('バージョンがすべてのファイルで同じ', () => {
    expect(readJson('package.json').version).toBe(manifest.version);
    expect(readJson('manifest-beta.json')).toEqual(manifest);
    expect(readJson('versions.json')[manifest.version]).toBe(manifest.minAppVersion);
  });
});
