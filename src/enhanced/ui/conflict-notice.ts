import {App, Notice} from 'obsidian';
import {getEnhancedText} from './text';

const originalPluginId = 'obsidian-linter';

/**
 * 本家の Linter が同時に有効になっている場合に知らせる。
 * 両方が有効だと、保存時に二重に整形され、同じ種類の画面を登録しようとして後から読み込んだ方が起動に失敗する。
 * @param {App} app Obsidian のアプリ
 */
export function warnIfOriginalLinterIsEnabled(app: App) {
  const enabledPlugins = (app as App & {plugins?: {enabledPlugins?: Set<string>}}).plugins?.enabledPlugins;
  if (enabledPlugins?.has(originalPluginId)) {
    new Notice(getEnhancedText().conflict, 0);
  }
}
