import {lines, RuleExamples} from './types';

export const headingExamples: RuleExamples = {
  'capitalize-headings': [
    {
      title: 'タイトルケース（主要な単語の先頭を大文字にする）',
      options: {'style': 'Title Case'},
      before: lines('# introduction to the obsidian', '## how to use JavaScript'),
    },
    {
      title: '先頭の1文字だけを大文字にする',
      options: {'style': 'First letter'},
      before: '# introduction to the obsidian',
    },
    {
      title: 'すべて大文字にする',
      options: {'style': 'ALL CAPS'},
      before: '# introduction to the obsidian',
    },
    {
      title: '日本語の見出しは変わらない',
      unchanged: true,
      before: '# はじめに',
    },
  ],
  'file-name-heading': [
    {
      title: '見出し1がないノート',
      context: {fileName: '会議メモ'},
      note: 'ファイル名は「会議メモ」です。',
      before: lines('---', 'tags: [会議]', '---', '本文です。'),
    },
    {
      title: '見出し1があるノートは変更しない',
      context: {fileName: '会議メモ'},
      unchanged: true,
      before: lines('# 議事録', '', '本文です。'),
    },
  ],
  'header-increment': [
    {
      title: '見出しレベルの飛びを詰める',
      before: lines('# 第1章', '### 概要', '##### 補足', '### 詳細'),
    },
    {
      title: '見出し2から書き始めているノートでは、全体が1段浅くなる',
      before: lines('## 概要', '### 背景', '## 詳細'),
    },
    {
      title: '見出し2から始める場合',
      options: {'start-at-h2': true},
      before: lines('# 第1章', '### 概要', '# 第2章'),
    },
  ],
  'headings-start-line': [
    {
      title: '見出しの前の空白を削除',
      before: lines('  ## 概要', '    ## 詳細'),
    },
  ],
  'remove-trailing-punctuation-in-heading': [
    {
      title: '既定の記号（. , ; : ! 。 ， ； ： ！）を削除',
      before: lines('# はじめに。', '## 注意点：', '## Overview.'),
    },
    {
      title: '対象に含めていない「？」や「、」は残る',
      unchanged: true,
      before: lines('# 目的とは？', '## まず、'),
    },
  ],
};
