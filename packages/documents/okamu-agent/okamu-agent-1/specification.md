# チャット画面

# チャット画面

## 概要

AIエージェントとメッセージをやり取りするメイン画面。ルート `/session/:id` に対応する。
サイドバー・チャットエリア・ファイルツリーの3カラム構成で、セッションIDごとに会話を管理する。

## 画面構成

- **サイドバー（Sidebar）**: セッション一覧・新規チャットボタン・テーマ切替ボタンを表示
- **チャットエリア（main）**: メッセージ履歴をスクロール表示。空の場合はプレースホルダーを表示
- **処理中インジケーター**: `status === 'running'` のときパルスアニメーション付きドットと「処理中...」を表示
- **入力エリア（InputArea）**: テキスト入力・送信・中断ボタン
- **ファイルツリー（FileTree）**: 右端にファイル構造を表示

## 使用コンポーネント

- `src/web/src/components/Sidebar.tsx` — セッションリスト・新規作成・テーマ切替
- `src/web/src/components/ChatMessage.tsx` — 個々のメッセージ表示
- `src/web/src/components/InputArea.tsx` — メッセージ入力・送信・abort
- `src/web/src/components/FileTree.tsx` — ファイルツリーパネル

## 使用フック

- `src/web/src/hooks/useChat.ts` — messages, status, sendMessage, abort, clearMessages, setMessages
- `src/web/src/hooks/useConversations.ts` — conversations, createNew, selectConversation, updateMessages, deleteConversation

## ユーザーアクション

- **メッセージ送信**: テキストを入力してエージェントに送信（通常モード / Agentモード選択可）
- **処理中断**: 処理中に abort ボタンで停止
- **新規チャット作成**: サイドバーのボタンから新しいセッションを作成し `/session/:newId` へ遷移
- **セッション切り替え**: サイドバーから別セッションを選択して遷移
- **テーマ切替**: サイドバーのトグルで water / leaf テーマを切り替え（localStorage 永続化）

## 受け入れ条件

Document ID: `OKAMU-AGENT-1`  
更新日: 2026-06-28
