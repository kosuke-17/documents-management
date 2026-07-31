import { useState, useMemo, useRef, useEffect } from "react";

// ============================================================
// DESIGN TOKENS per product
// ============================================================
const PRODUCTS = {
  aurora: {
    id: "aurora",
    name: "Aurora",
    description: "ミニマルなBtoCアプリ",
    icon: "✦",
    tokens: {
      bg: "#0A0A0F",
      bgSurface: "#13131A",
      bgCard: "#1C1C28",
      border: "#2A2A3D",
      accent: "#A78BFA",
      accentSoft: "#A78BFA22",
      accentText: "#C4B5FD",
      text: "#F0EEFF",
      textMuted: "#8882AA",
      textDim: "#4A4770",
      radius: "16px",
      radiusSm: "8px",
      fontDisplay: "'Inter', sans-serif",
      fontMono: "'JetBrains Mono', monospace",
      tagBg: "#2A2040",
      tagText: "#C4B5FD",
      shadow: "0 0 40px #A78BFA18",
      nodeStart: "#A78BFA",
      nodeEnd: "#22c55e",
      nodeNormal: "#1C1C28",
      nodeError: "#ef4444",
    },
  },
  forge: {
    id: "forge",
    name: "Forge",
    description: "開発者向けCLIツール",
    icon: "⬡",
    tokens: {
      bg: "#0D1117",
      bgSurface: "#161B22",
      bgCard: "#21262D",
      border: "#30363D",
      accent: "#3FB950",
      accentSoft: "#3FB95022",
      accentText: "#56D364",
      text: "#E6EDF3",
      textMuted: "#8B949E",
      textDim: "#3D444D",
      radius: "6px",
      radiusSm: "4px",
      fontDisplay: "'JetBrains Mono', monospace",
      fontMono: "'JetBrains Mono', monospace",
      tagBg: "#1C3A24",
      tagText: "#56D364",
      shadow: "0 0 0 1px #30363D",
      nodeStart: "#3FB950",
      nodeEnd: "#3FB950",
      nodeNormal: "#21262D",
      nodeError: "#f85149",
    },
  },
  lumis: {
    id: "lumis",
    name: "Lumis",
    description: "エンタープライズ向けSaaS",
    icon: "◈",
    tokens: {
      bg: "#F8FAFC",
      bgSurface: "#FFFFFF",
      bgCard: "#FFFFFF",
      border: "#E2E8F0",
      accent: "#0F62FE",
      accentSoft: "#0F62FE12",
      accentText: "#0043CE",
      text: "#0F172A",
      textMuted: "#64748B",
      textDim: "#CBD5E1",
      radius: "4px",
      radiusSm: "2px",
      fontDisplay: "'Inter', sans-serif",
      fontMono: "'JetBrains Mono', monospace",
      tagBg: "#EFF6FF",
      tagText: "#1D4ED8",
      shadow: "0 1px 3px rgba(0,0,0,0.08)",
      nodeStart: "#0F62FE",
      nodeEnd: "#22c55e",
      nodeNormal: "#FFFFFF",
      nodeError: "#da1e28",
    },
  },
};

const NODE_TYPES = {
  start: { label: "開始" },
  screen: { label: "画面" },
  decision: { label: "分岐" },
  end: { label: "ゴール" },
  error: { label: "エラー" },
};

const STATUS = {
  approved: { label: "承認済", color: "#22c55e" },
  review: { label: "レビュー中", color: "#f59e0b" },
  draft: { label: "下書き", color: "#94a3b8" },
};

// ============================================================
// SAMPLE DATA
// ============================================================
const INITIAL_SPECS = [
  {
    id: "s1",
    productId: "aurora",
    title: "認証フロー設計書",
    category: "認証・セキュリティ",
    tags: ["auth", "UX", "mobile"],
    updatedAt: "2026-06-20",
    status: "approved",
    content: [
      "# 認証フロー設計書",
      "",
      "## 概要",
      "AuroraアプリにおけるユーザーのPasskey/OTP認証フロー全体の設計書。",
      "",
      "## 認証方式",
      "- **メイン**: Magic Link（メールOTP）",
      "- **サブ**: Passkey（WebAuthn）",
      "- **フォールバック**: SMS OTP",
      "",
      "## セキュリティ要件",
      "- OTP有効期限: 10分",
      "- リトライ上限: 5回",
      "- デバイスフィンガープリントの記録",
      "",
      "## 受け入れ条件",
      "",
      "```gherkin",
      "Feature: メールOTP認証",
      "",
      "  Scenario: 既存ユーザーが正しいOTPでログインに成功する",
      "    Given ユーザーがメール入力画面を開いている",
      "    And 登録済みのメールアドレスを持っている",
      "    When 有効なメールアドレスを入力して送信する",
      "    Then OTP送信完了画面が表示される",
      "    When 受信した6桁のOTPを10分以内に入力する",
      "    Then ホーム画面に遷移する",
      "    And セッショントークンがSecure Storageに保存される",
      "",
      "  Scenario: OTPを5回連続で間違えるとロックアウトされる",
      "    Given ユーザーがOTP入力画面にいる",
      "    When 誤ったOTPを5回入力する",
      "    Then アカウントがロックアウトされる",
      "    And ロックアウト画面が表示される",
      "    And 残り試行回数が0と表示される",
      "",
      "  Scenario: OTPが期限切れの場合は再送を促す",
      "    Given ユーザーがOTP入力画面にいる",
      "    And OTP発行から10分以上が経過している",
      "    When OTPを入力して確認する",
      "    Then 「OTPの有効期限が切れました」というエラーが表示される",
      "    And 再送ボタンが活性化される",
      "```",
    ].join("\n"),
    usecases: [
      {
        id: "uc1",
        title: "メールOTPログイン",
        description: "メールアドレスでの標準ログインフロー",
        nodes: [
          {
            id: "n1",
            type: "start",
            label: "アプリ起動",
            x: 0,
            y: 0,
            description: "ユーザーがアプリを起動する",
            imageUrl: "",
          },
          {
            id: "n2",
            type: "screen",
            label: "メール入力",
            x: 1,
            y: 0,
            description: "メールアドレスを入力するフォーム。バリデーションはリアルタイム。",
            imageUrl: "",
          },
          {
            id: "n3",
            type: "decision",
            label: "アカウント確認",
            x: 2,
            y: 0,
            description: "既存ユーザーか新規ユーザーかを判定する",
            imageUrl: "",
          },
          {
            id: "n4",
            type: "screen",
            label: "OTP送信完了",
            x: 3,
            y: 0,
            description: "OTPメール送信完了を通知。再送ボタンあり（60秒クールダウン）",
            imageUrl: "",
          },
          {
            id: "n5",
            type: "screen",
            label: "OTP入力",
            x: 4,
            y: 0,
            description: "6桁のワンタイムパスワードを入力。10分以内に入力が必要。",
            imageUrl: "",
          },
          {
            id: "n6",
            type: "decision",
            label: "OTP検証",
            x: 5,
            y: 0,
            description: "OTPが正しいか検証する。5回失敗でロックアウト。",
            imageUrl: "",
          },
          {
            id: "n7",
            type: "end",
            label: "ホーム画面",
            x: 6,
            y: 0,
            description: "認証成功。JWTトークンをSecure Storageに保存してホームへ遷移。",
            imageUrl: "",
          },
          {
            id: "n8",
            type: "error",
            label: "認証エラー",
            x: 5,
            y: 1,
            description: "OTP失敗。残り試行回数を表示。5回失敗でロックアウト画面へ。",
            imageUrl: "",
          },
          {
            id: "n9",
            type: "screen",
            label: "新規登録",
            x: 3,
            y: 1,
            description: "新規ユーザー向け追加情報入力（ニックネーム等）",
            imageUrl: "",
          },
        ],
        edges: [
          { id: "e1", from: "n1", to: "n2", label: "" },
          { id: "e2", from: "n2", to: "n3", label: "送信" },
          { id: "e3", from: "n3", to: "n4", label: "既存ユーザー" },
          { id: "e4", from: "n3", to: "n9", label: "新規ユーザー" },
          { id: "e5", from: "n9", to: "n4", label: "登録完了" },
          { id: "e6", from: "n4", to: "n5", label: "" },
          { id: "e7", from: "n5", to: "n6", label: "確認" },
          { id: "e8", from: "n6", to: "n7", label: "成功" },
          { id: "e9", from: "n6", to: "n8", label: "失敗" },
          { id: "e10", from: "n8", to: "n5", label: "再試行" },
        ],
      },
      {
        id: "uc2",
        title: "Passkeyログイン",
        description: "生体認証を使った高速ログインフロー",
        nodes: [
          {
            id: "p1",
            type: "start",
            label: "アプリ起動",
            x: 0,
            y: 0,
            description: "ユーザーがアプリを起動",
            imageUrl: "",
          },
          {
            id: "p2",
            type: "decision",
            label: "Passkey登録済み？",
            x: 1,
            y: 0,
            description: "デバイスにPasskeyが登録されているか確認する",
            imageUrl: "",
          },
          {
            id: "p3",
            type: "screen",
            label: "生体認証",
            x: 2,
            y: 0,
            description: "OSネイティブの生体認証UI。Face ID / Touch ID / PINに対応。",
            imageUrl: "",
          },
          {
            id: "p4",
            type: "end",
            label: "ホーム画面",
            x: 3,
            y: 0,
            description: "認証成功。セッション確立してホームへ。",
            imageUrl: "",
          },
          {
            id: "p5",
            type: "screen",
            label: "メールへ移動",
            x: 2,
            y: 1,
            description: "Passkeyがない場合はメールOTPフローへフォールバック",
            imageUrl: "",
          },
          {
            id: "p6",
            type: "error",
            label: "認証失敗",
            x: 3,
            y: 1,
            description: "生体認証失敗。3回失敗でメールOTPフォールバックを提示。",
            imageUrl: "",
          },
        ],
        edges: [
          { id: "pe1", from: "p1", to: "p2", label: "" },
          { id: "pe2", from: "p2", to: "p3", label: "あり" },
          { id: "pe3", from: "p2", to: "p5", label: "なし" },
          { id: "pe4", from: "p3", to: "p4", label: "成功" },
          { id: "pe5", from: "p3", to: "p6", label: "失敗" },
          { id: "pe6", from: "p6", to: "p5", label: "フォールバック" },
        ],
      },
    ],
  },
  {
    id: "s2",
    productId: "aurora",
    title: "通知センター UI仕様",
    category: "UI/UX",
    tags: ["notification", "UX", "animation"],
    updatedAt: "2026-06-18",
    status: "draft",
    content: `# 通知センター UI仕様

## コンポーネント構成
- NotificationBell（ヘッダー常駐）
- NotificationDrawer（スライドイン）
- NotificationCard（個別アイテム）

## アニメーション
- Drawer open: ease-out 240ms
- Card swipe-to-dismiss: spring physics`,
    usecases: [],
  },
  {
    id: "s3",
    productId: "forge",
    title: "CLI コマンド設計",
    category: "Core",
    tags: ["cli", "dx", "api"],
    updatedAt: "2026-06-22",
    status: "approved",
    content: [
      "# CLI コマンド設計",
      "",
      "## コマンド体系",
      "```bash",
      "forge init [project]",
      "forge build",
      "forge deploy --env prod",
      "forge logs --tail",
      "```",
      "",
      "## グローバルフラグ",
      "| フラグ | 説明 |",
      "|--------|------|",
      "| --verbose | 詳細ログ出力 |",
      "| --json | JSON形式で出力 |",
      "| --no-color | カラー無効化 |",
    ].join("\n"),
    usecases: [
      {
        id: "uc3",
        title: "初回プロジェクトセットアップ",
        description: "forge initからfirst buildまでの開発者体験フロー",
        nodes: [
          {
            id: "f1",
            type: "start",
            label: "ターミナル起動",
            x: 0,
            y: 0,
            description: "開発者がターミナルを開く",
            imageUrl: "",
          },
          {
            id: "f2",
            type: "screen",
            label: "forge init実行",
            x: 1,
            y: 0,
            description: "forge init my-project を実行。テンプレート選択プロンプトが表示される。",
            imageUrl: "",
          },
          {
            id: "f3",
            type: "decision",
            label: "認証チェック",
            x: 2,
            y: 0,
            description: "~/.forge/credentials を確認。トークンの有効期限もチェック。",
            imageUrl: "",
          },
          {
            id: "f4",
            type: "screen",
            label: "テンプレート選択",
            x: 3,
            y: 0,
            description: "利用可能テンプレート一覧を表示。矢印キーで選択。",
            imageUrl: "",
          },
          {
            id: "f5",
            type: "screen",
            label: "依存関係インストール",
            x: 4,
            y: 0,
            description: "npm install相当の処理。プログレスバーを表示。",
            imageUrl: "",
          },
          {
            id: "f6",
            type: "end",
            label: "セットアップ完了",
            x: 5,
            y: 0,
            description: "成功メッセージと次のステップを案内。forge build を促す。",
            imageUrl: "",
          },
          {
            id: "f7",
            type: "screen",
            label: "ログイン要求",
            x: 3,
            y: 1,
            description: "forge login への誘導。ブラウザでOAuth認証。",
            imageUrl: "",
          },
          {
            id: "f8",
            type: "error",
            label: "インストール失敗",
            x: 5,
            y: 1,
            description: "npm install失敗。エラーログのパスを表示し、--verboseでの再実行を提案。",
            imageUrl: "",
          },
        ],
        edges: [
          { id: "fe1", from: "f1", to: "f2", label: "" },
          { id: "fe2", from: "f2", to: "f3", label: "" },
          { id: "fe3", from: "f3", to: "f4", label: "認証済み" },
          { id: "fe4", from: "f3", to: "f7", label: "未認証" },
          { id: "fe5", from: "f7", to: "f4", label: "ログイン成功" },
          { id: "fe6", from: "f4", to: "f5", label: "選択" },
          { id: "fe7", from: "f5", to: "f6", label: "成功" },
          { id: "fe8", from: "f5", to: "f8", label: "失敗" },
          { id: "fe9", from: "f8", to: "f5", label: "リトライ" },
        ],
      },
    ],
  },
  {
    id: "s4",
    productId: "forge",
    title: "プラグインAPI仕様",
    category: "Extension",
    tags: ["plugin", "api", "sdk"],
    updatedAt: "2026-06-15",
    status: "review",
    content: [
      "# プラグインAPI仕様",
      "",
      "## プラグイン構造",
      "```typescript",
      "interface ForgePlugin {",
      "  name: string;",
      "  version: string;",
      "  hooks: PluginHooks;",
      "}",
      "```",
      "",
      "## フック一覧",
      "- beforeBuild: ビルド前処理",
      "- afterBuild: ビルド後処理",
      "- onError: エラーハンドリング",
    ].join("\n"),
    usecases: [],
  },
  {
    id: "s5",
    productId: "lumis",
    title: "権限管理システム設計",
    category: "セキュリティ",
    tags: ["rbac", "enterprise", "security"],
    updatedAt: "2026-06-24",
    status: "approved",
    content: [
      "# 権限管理システム設計",
      "",
      "## モデル",
      "RBACベース（Role-Based Access Control）",
      "",
      "## ロール定義",
      "| ロール | 説明 |",
      "|--------|------|",
      "| Owner | 全権限 |",
      "| Admin | メンバー管理・設定変更 |",
      "| Editor | コンテンツ作成・編集 |",
      "| Viewer | 閲覧のみ |",
      "",
      "## コンプライアンス",
      "SOC2 Type II / ISO 27001 準拠要件を満たすこと。",
      "",
      "## 受け入れ条件",
      "",
      "```gherkin",
      "Feature: ロールベースアクセス制御",
      "",
      "  Scenario: ViewerはコンテンツをReadのみできる",
      "    Given ユーザーがViewerロールで認証されている",
      "    When コンテンツ一覧ページにアクセスする",
      "    Then コンテンツが閲覧できる",
      "    But 編集ボタンは表示されない",
      "    And 削除ボタンは表示されない",
      "",
      "  Scenario: EditorはコンテンツをCreate・Editできるがメンバー管理はできない",
      "    Given ユーザーがEditorロールで認証されている",
      "    When 新規コンテンツを作成する",
      "    Then コンテンツが保存される",
      "    When メンバー管理ページにアクセスする",
      "    Then 403 Forbiddenエラーが返される",
      "",
      "  Scenario Outline: 各ロールの操作権限が正しく制御される",
      "    Given ユーザーが <role> ロールで認証されている",
      "    When <action> を実行しようとする",
      "    Then <result> となる",
      "",
      "    Examples:",
      "      | role   | action             | result         |",
      "      | Viewer | コンテンツ編集     | 403が返される  |",
      "      | Editor | メンバー招待       | 403が返される  |",
      "      | Admin  | メンバー招待       | 招待メール送信 |",
      "      | Owner  | ワークスペース削除 | 削除が完了する |",
      "```",
    ].join("\n"),
    usecases: [],
  },
  {
    id: "s6",
    productId: "lumis",
    title: "ダッシュボードウィジェット仕様",
    category: "UI/UX",
    tags: ["dashboard", "analytics", "widget"],
    updatedAt: "2026-06-10",
    status: "draft",
    content: `# ダッシュボードウィジェット仕様

## ウィジェット種別
- KPIカード（数値・前期比）
- 折れ線グラフ
- 棒グラフ
- テーブル（ソート・フィルター付き）

## グリッドシステム
12カラムグリッド。最小2カラム×1行。`,
    usecases: [],
  },
];

// ============================================================
// LAYOUT
// ============================================================
const NODE_W = 140,
  NODE_H = 56,
  COL_GAP = 100,
  ROW_GAP = 80,
  PAD = 40;

function layoutNodes(nodes) {
  if (!nodes.length) return { positions: {}, canvasW: 400, canvasH: 200 };
  const maxCol = Math.max(...nodes.map((n) => n.x));
  const maxRow = Math.max(...nodes.map((n) => n.y));
  return {
    positions: Object.fromEntries(
      nodes.map((n) => [
        n.id,
        {
          cx: PAD + n.x * (NODE_W + COL_GAP) + NODE_W / 2,
          cy: PAD + n.y * (NODE_H + ROW_GAP) + NODE_H / 2,
        },
      ]),
    ),
    canvasW: Math.max((maxCol + 1) * (NODE_W + COL_GAP) + PAD * 2 - COL_GAP, 400),
    canvasH: Math.max((maxRow + 1) * (NODE_H + ROW_GAP) + PAD * 2 - ROW_GAP, 200),
  };
}

function edgePath(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const c = Math.max(Math.abs(dx) * 0.5, 40);
  return `M${x1},${y1} C${x1 + c},${y1} ${x2 - c},${y2} ${x2},${y2}`;
}

function nodeStyle(type, tokens, isSelected) {
  const map = {
    start: {
      bg: tokens.nodeStart + "33",
      border: tokens.nodeStart,
      text: tokens.nodeStart,
    },
    end: {
      bg: tokens.nodeEnd + "33",
      border: tokens.nodeEnd,
      text: tokens.nodeEnd,
    },
    error: {
      bg: tokens.nodeError + "22",
      border: tokens.nodeError,
      text: tokens.nodeError,
    },
    screen: {
      bg: tokens.bgCard,
      border: isSelected ? tokens.accent : tokens.border,
      text: tokens.text,
    },
    decision: {
      bg: tokens.accentSoft,
      border: tokens.accent,
      text: tokens.accentText,
    },
  };
  return map[type] || map.screen;
}

// ============================================================
// FLOW CANVAS
// ============================================================
function FlowCanvas({
  usecase,
  tokens,
  selectedNodeId,
  onNodeClick,
  onAddEdge,
  onDeleteNode,
  onDeleteEdge,
  editMode,
}) {
  const { nodes, edges } = usecase;
  const { positions, canvasW, canvasH } = useMemo(() => layoutNodes(nodes), [nodes]);
  const [pendingFrom, setPendingFrom] = useState(null);

  const handleNodeClick = (e, nid) => {
    e.stopPropagation();
    if (editMode && pendingFrom) {
      if (pendingFrom !== nid) onAddEdge(pendingFrom, nid);
      setPendingFrom(null);
    } else {
      onNodeClick(nid === selectedNodeId ? null : nid);
    }
  };

  return (
    <div
      style={{
        flex: 1,
        overflowX: "auto",
        overflowY: "auto",
        background: tokens.bg,
        position: "relative",
      }}
    >
      {editMode && pendingFrom && (
        <div
          style={{
            position: "sticky",
            top: 0,
            left: 0,
            zIndex: 5,
            background: tokens.accent + "22",
            borderBottom: `1px solid ${tokens.accent}44`,
            padding: "0.35rem 1rem",
            fontSize: "0.7rem",
            color: tokens.accentText,
            fontFamily: tokens.fontMono,
          }}
        >
          接続元: <strong>{nodes.find((n) => n.id === pendingFrom)?.label}</strong> →
          接続先のノードをクリック　
          <button
            onClick={() => setPendingFrom(null)}
            style={{
              background: "none",
              border: "none",
              color: tokens.textMuted,
              cursor: "pointer",
              textDecoration: "underline",
              fontSize: "0.7rem",
            }}
          >
            キャンセル
          </button>
        </div>
      )}
      <svg
        width={canvasW}
        height={canvasH}
        style={{ display: "block", minWidth: "100%" }}
        onClick={() => {
          setPendingFrom(null);
          onNodeClick(null);
        }}
      >
        <defs>
          <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3z" fill={tokens.textDim} />
          </marker>
          <marker id="arr-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3z" fill={tokens.accent} />
          </marker>
        </defs>

        {edges.map((edge) => {
          const fp = positions[edge.from],
            tp = positions[edge.to];
          if (!fp || !tp) return null;
          const x1 = fp.cx + NODE_W / 2,
            y1 = fp.cy;
          const x2 = tp.cx - NODE_W / 2,
            y2 = tp.cy;
          const mx = (x1 + x2) / 2,
            my = (y1 + y2) / 2;
          const hi = selectedNodeId === edge.from || selectedNodeId === edge.to;
          return (
            <g key={edge.id}>
              <path
                d={edgePath(x1, y1, x2, y2)}
                fill="none"
                stroke={hi ? tokens.accent : tokens.textDim}
                strokeWidth={hi ? 2 : 1.5}
                opacity={hi ? 1 : 0.45}
                markerEnd={hi ? "url(#arr-a)" : "url(#arr)"}
              />
              {edge.label && (
                <g>
                  <rect
                    x={mx - edge.label.length * 3.5 - 6}
                    y={my - 10}
                    width={edge.label.length * 7 + 12}
                    height={18}
                    rx="4"
                    fill={tokens.bgSurface}
                    stroke={hi ? tokens.accent + "55" : tokens.border}
                    strokeWidth="1"
                  />
                  <text
                    x={mx}
                    y={my + 3}
                    textAnchor="middle"
                    fontSize="10"
                    fill={hi ? tokens.accentText : tokens.textMuted}
                    fontFamily={tokens.fontMono}
                  >
                    {edge.label}
                  </text>
                </g>
              )}
              {editMode && (
                <g
                  style={{ cursor: "pointer" }}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    onDeleteEdge(edge.id);
                  }}
                >
                  <circle
                    cx={mx}
                    cy={my - 16}
                    r="8"
                    fill={tokens.nodeError + "22"}
                    stroke={tokens.nodeError}
                    strokeWidth="1"
                  />
                  <text
                    x={mx}
                    y={my - 12}
                    textAnchor="middle"
                    fontSize="9"
                    fill={tokens.nodeError}
                    style={{ pointerEvents: "none" }}
                  >
                    ✕
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {nodes.map((node) => {
          const pos = positions[node.id];
          if (!pos) return null;
          const isSel = selectedNodeId === node.id;
          const c = nodeStyle(node.type, tokens, isSel);
          const x = pos.cx - NODE_W / 2,
            y = pos.cy - NODE_H / 2;
          const isRound = node.type === "start" || node.type === "end";
          const isDiamond = node.type === "decision";
          return (
            <g
              key={node.id}
              style={{ cursor: "pointer" }}
              onClick={(e) => handleNodeClick(e, node.id)}
            >
              {isSel && (
                <rect
                  x={x - 3}
                  y={y - 3}
                  width={NODE_W + 6}
                  height={NODE_H + 6}
                  rx="12"
                  fill={tokens.accent + "18"}
                />
              )}
              {isDiamond ? (
                <polygon
                  points={`${pos.cx},${y} ${x + NODE_W},${pos.cy} ${pos.cx},${y + NODE_H} ${x},${pos.cy}`}
                  fill={c.bg}
                  stroke={c.border}
                  strokeWidth={isSel ? 2 : 1.5}
                />
              ) : (
                <rect
                  x={x}
                  y={y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={isRound ? 28 : 8}
                  fill={c.bg}
                  stroke={c.border}
                  strokeWidth={isSel ? 2 : 1.5}
                />
              )}
              <text
                x={pos.cx}
                y={y + 14}
                textAnchor="middle"
                fontSize="8"
                fill={c.text + "99"}
                fontFamily={tokens.fontMono}
              >
                {NODE_TYPES[node.type]?.label}
              </text>
              <text
                x={pos.cx}
                y={pos.cy + 5}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={c.text}
                fontFamily={tokens.fontDisplay}
              >
                {node.label.length > 11 ? node.label.slice(0, 11) + "…" : node.label}
              </text>
              {node.imageUrl && (
                <circle cx={x + NODE_W - 8} cy={y + 9} r="5" fill={tokens.accent} opacity="0.9" />
              )}
              {editMode && (
                <>
                  <g
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPendingFrom(node.id);
                    }}
                  >
                    <circle
                      cx={x + NODE_W - 9}
                      cy={y + NODE_H - 9}
                      r="9"
                      fill={tokens.accent + "33"}
                      stroke={tokens.accent}
                      strokeWidth="1"
                    />
                    <text
                      x={x + NODE_W - 9}
                      y={y + NODE_H - 5}
                      textAnchor="middle"
                      fontSize="11"
                      fill={tokens.accentText}
                      style={{ pointerEvents: "none" }}
                    >
                      →
                    </text>
                  </g>
                  <g
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteNode(node.id);
                    }}
                  >
                    <circle
                      cx={x + 9}
                      cy={y + 9}
                      r="8"
                      fill={tokens.nodeError + "22"}
                      stroke={tokens.nodeError}
                      strokeWidth="1"
                    />
                    <text
                      x={x + 9}
                      y={y + 13}
                      textAnchor="middle"
                      fontSize="9"
                      fill={tokens.nodeError}
                      style={{ pointerEvents: "none" }}
                    >
                      ✕
                    </text>
                  </g>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================
// NODE DETAIL PANEL
// ============================================================
function NodePanel({ node, tokens, onUpdate, editMode }) {
  const [label, setLabel] = useState(node.label);
  const [desc, setDesc] = useState(node.description);
  const [img, setImg] = useState(node.imageUrl || "");
  useEffect(() => {
    setLabel(node.label);
    setDesc(node.description);
    setImg(node.imageUrl || "");
  }, [node.id]);
  const c = nodeStyle(node.type, tokens, false);
  const inp = {
    width: "100%",
    padding: "0.4rem 0.55rem",
    background: tokens.bg,
    border: `1px solid ${tokens.border}`,
    borderRadius: tokens.radiusSm,
    color: tokens.text,
    fontSize: "0.8rem",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: tokens.fontDisplay,
  };
  const lbl = {
    fontSize: "0.68rem",
    color: tokens.textMuted,
    fontFamily: tokens.fontMono,
    display: "block",
    marginBottom: "0.2rem",
  };
  return (
    <div
      style={{
        width: "260px",
        flexShrink: 0,
        borderLeft: `1px solid ${tokens.border}`,
        background: tokens.bgSurface,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "0.7rem 0.9rem",
          borderBottom: `1px solid ${tokens.border}`,
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
        }}
      >
        <span
          style={{
            fontSize: "0.62rem",
            padding: "0.12rem 0.45rem",
            background: c.bg,
            border: `1px solid ${c.border}`,
            borderRadius: "999px",
            color: c.text,
            fontFamily: tokens.fontMono,
          }}
        >
          {NODE_TYPES[node.type]?.label}
        </span>
        <span
          style={{
            fontSize: "0.68rem",
            color: tokens.textDim,
            fontFamily: tokens.fontMono,
          }}
        >
          /{node.id}
        </span>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "0.9rem" }}>
        {node.imageUrl && (
          <img
            src={node.imageUrl}
            alt={node.label}
            style={{
              width: "100%",
              borderRadius: tokens.radiusSm,
              border: `1px solid ${tokens.border}`,
              objectFit: "contain",
              maxHeight: "140px",
              marginBottom: "0.7rem",
            }}
            onError={(e) => (e.target.style.display = "none")}
          />
        )}
        {editMode ? (
          <>
            <label style={lbl}>ラベル</label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              style={{ ...inp, marginBottom: "0.65rem" }}
            />
            <label style={lbl}>説明</label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={5}
              style={{
                ...inp,
                marginBottom: "0.65rem",
                resize: "vertical",
                lineHeight: "1.5",
              }}
            />
            <label style={lbl}>画像URL（オプション）</label>
            <input
              value={img}
              onChange={(e) => setImg(e.target.value)}
              placeholder="https://..."
              style={{
                ...inp,
                marginBottom: "0.9rem",
                fontSize: "0.72rem",
                fontFamily: tokens.fontMono,
              }}
            />
            <button
              onClick={() => onUpdate({ ...node, label, description: desc, imageUrl: img })}
              style={{
                width: "100%",
                padding: "0.45rem",
                background: tokens.accentSoft,
                border: `1px solid ${tokens.accent}66`,
                borderRadius: tokens.radiusSm,
                color: tokens.accentText,
                fontSize: "0.76rem",
                cursor: "pointer",
              }}
            >
              保存
            </button>
          </>
        ) : (
          <>
            <div
              style={{
                fontSize: "0.95rem",
                fontWeight: "600",
                color: tokens.text,
                marginBottom: "0.65rem",
                lineHeight: 1.3,
              }}
            >
              {node.label}
            </div>
            {node.description ? (
              <p
                style={{
                  fontSize: "0.8rem",
                  color: tokens.textMuted,
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                {node.description}
              </p>
            ) : (
              <p
                style={{
                  fontSize: "0.76rem",
                  color: tokens.textDim,
                  fontStyle: "italic",
                  margin: 0,
                }}
              >
                説明なし
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================
// FLOW VIEW
// ============================================================
function FlowView({ spec, tokens, onSpecUpdate }) {
  const [activeUcId, setActiveUcId] = useState(spec.usecases[0]?.id ?? null);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [showAddUc, setShowAddUc] = useState(false);
  const [newUcTitle, setNewUcTitle] = useState("");
  const [addType, setAddType] = useState("screen");
  const [addLabel, setAddLabel] = useState("");

  const activeUc = spec.usecases.find((u) => u.id === activeUcId);
  const selectedNode = activeUc?.nodes.find((n) => n.id === selectedNodeId);

  const updateUc = (ucId, fn) =>
    onSpecUpdate({
      ...spec,
      usecases: spec.usecases.map((u) => (u.id === ucId ? fn(u) : u)),
    });

  const handleAddUc = () => {
    if (!newUcTitle.trim()) return;
    const uc = {
      id: "uc" + Date.now(),
      title: newUcTitle.trim(),
      description: "",
      nodes: [],
      edges: [],
    };
    onSpecUpdate({ ...spec, usecases: [...spec.usecases, uc] });
    setActiveUcId(uc.id);
    setNewUcTitle("");
    setShowAddUc(false);
  };

  const handleDeleteUc = (ucId) => {
    const next = {
      ...spec,
      usecases: spec.usecases.filter((u) => u.id !== ucId),
    };
    onSpecUpdate(next);
    if (activeUcId === ucId) setActiveUcId(next.usecases[0]?.id ?? null);
  };

  const handleAddNode = () => {
    if (!activeUcId || !addLabel.trim()) return;
    const uc = spec.usecases.find((u) => u.id === activeUcId);
    const maxX = uc.nodes.length ? Math.max(...uc.nodes.map((n) => n.x)) + 1 : 0;
    const node = {
      id: "n" + Date.now(),
      type: addType,
      label: addLabel.trim(),
      x: maxX,
      y: 0,
      description: "",
      imageUrl: "",
    };
    updateUc(activeUcId, (u) => ({ ...u, nodes: [...u.nodes, node] }));
    setAddLabel("");
  };

  const handleDeleteNode = (nid) => {
    updateUc(activeUcId, (u) => ({
      ...u,
      nodes: u.nodes.filter((n) => n.id !== nid),
      edges: u.edges.filter((e) => e.from !== nid && e.to !== nid),
    }));
    if (selectedNodeId === nid) setSelectedNodeId(null);
  };

  const handleAddEdge = (from, to) => {
    updateUc(activeUcId, (u) => ({
      ...u,
      edges: [...u.edges, { id: "e" + Date.now(), from, to, label: "" }],
    }));
  };

  const handleDeleteEdge = (eid) => {
    updateUc(activeUcId, (u) => ({
      ...u,
      edges: u.edges.filter((e) => e.id !== eid),
    }));
  };

  const handleNodeUpdate = (updated) => {
    updateUc(activeUcId, (u) => ({
      ...u,
      nodes: u.nodes.map((n) => (n.id === updated.id ? updated : n)),
    }));
  };

  const tabBtn = (active, label, onClick) => (
    <button
      onClick={onClick}
      style={{
        padding: "0.3rem 0.7rem",
        background: active ? tokens.accentSoft : "transparent",
        border: `1px solid ${active ? tokens.accent + "66" : "transparent"}`,
        borderRadius: tokens.radiusSm,
        color: active ? tokens.accentText : tokens.textMuted,
        fontSize: "0.76rem",
        cursor: "pointer",
        transition: "all 0.1s",
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* UC tab bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.2rem",
          padding: "0.45rem 0.9rem",
          borderBottom: `1px solid ${tokens.border}`,
          background: tokens.bgSurface,
          flexWrap: "wrap",
          minHeight: "44px",
        }}
      >
        {spec.usecases.map((uc) => (
          <div key={uc.id} style={{ display: "flex", alignItems: "center" }}>
            {tabBtn(activeUcId === uc.id, uc.title, () => {
              setActiveUcId(uc.id);
              setSelectedNodeId(null);
            })}
            {editMode && (
              <button
                onClick={() => handleDeleteUc(uc.id)}
                style={{
                  background: "none",
                  border: "none",
                  color: tokens.textDim,
                  cursor: "pointer",
                  fontSize: "0.68rem",
                  padding: "0 0.15rem",
                }}
              >
                ✕
              </button>
            )}
          </div>
        ))}
        {editMode && !showAddUc && (
          <button
            onClick={() => setShowAddUc(true)}
            style={{
              padding: "0.3rem 0.6rem",
              background: "transparent",
              border: `1px dashed ${tokens.border}`,
              borderRadius: tokens.radiusSm,
              color: tokens.textMuted,
              fontSize: "0.72rem",
              cursor: "pointer",
            }}
          >
            + UC追加
          </button>
        )}
        {showAddUc && (
          <div style={{ display: "flex", gap: "0.2rem" }}>
            <input
              value={newUcTitle}
              onChange={(e) => setNewUcTitle(e.target.value)}
              placeholder="ユースケース名..."
              autoFocus
              onKeyDown={(e) => e.key === "Enter" && handleAddUc()}
              style={{
                padding: "0.28rem 0.5rem",
                background: tokens.bg,
                border: `1px solid ${tokens.accent}66`,
                borderRadius: tokens.radiusSm,
                color: tokens.text,
                fontSize: "0.76rem",
                outline: "none",
              }}
            />
            <button
              onClick={handleAddUc}
              style={{
                padding: "0.28rem 0.55rem",
                background: tokens.accentSoft,
                border: `1px solid ${tokens.accent}66`,
                borderRadius: tokens.radiusSm,
                color: tokens.accentText,
                fontSize: "0.72rem",
                cursor: "pointer",
              }}
            >
              追加
            </button>
            <button
              onClick={() => setShowAddUc(false)}
              style={{
                padding: "0.28rem 0.45rem",
                background: "transparent",
                border: `1px solid ${tokens.border}`,
                borderRadius: tokens.radiusSm,
                color: tokens.textMuted,
                fontSize: "0.72rem",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>
        )}
        <div style={{ marginLeft: "auto" }}>
          <button
            onClick={() => setEditMode(!editMode)}
            style={{
              padding: "0.3rem 0.7rem",
              background: editMode ? tokens.accentSoft : "transparent",
              border: `1px solid ${editMode ? tokens.accent + "66" : tokens.border}`,
              borderRadius: tokens.radiusSm,
              color: editMode ? tokens.accentText : tokens.textMuted,
              fontSize: "0.72rem",
              cursor: "pointer",
              fontFamily: tokens.fontMono,
            }}
          >
            {editMode ? "✏️ 編集中" : "編集"}
          </button>
        </div>
      </div>

      {/* Edit toolbar */}
      {editMode && activeUc && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.45rem",
            padding: "0.4rem 0.9rem",
            borderBottom: `1px solid ${tokens.border}`,
            background: tokens.accentSoft + "66",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontSize: "0.68rem",
              color: tokens.textMuted,
              fontFamily: tokens.fontMono,
            }}
          >
            ノード追加:
          </span>
          <select
            value={addType}
            onChange={(e) => setAddType(e.target.value)}
            style={{
              padding: "0.22rem 0.4rem",
              background: tokens.bg,
              border: `1px solid ${tokens.border}`,
              borderRadius: tokens.radiusSm,
              color: tokens.text,
              fontSize: "0.72rem",
              cursor: "pointer",
            }}
          >
            {Object.entries(NODE_TYPES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
          <input
            value={addLabel}
            onChange={(e) => setAddLabel(e.target.value)}
            placeholder="ノード名…"
            onKeyDown={(e) => e.key === "Enter" && handleAddNode()}
            style={{
              padding: "0.22rem 0.45rem",
              background: tokens.bg,
              border: `1px solid ${tokens.border}`,
              borderRadius: tokens.radiusSm,
              color: tokens.text,
              fontSize: "0.75rem",
              outline: "none",
              width: "110px",
            }}
          />
          <button
            onClick={handleAddNode}
            style={{
              padding: "0.22rem 0.55rem",
              background: tokens.accentSoft,
              border: `1px solid ${tokens.accent}66`,
              borderRadius: tokens.radiusSm,
              color: tokens.accentText,
              fontSize: "0.72rem",
              cursor: "pointer",
            }}
          >
            追加
          </button>
          <span
            style={{
              fontSize: "0.65rem",
              color: tokens.textDim,
              fontFamily: tokens.fontMono,
            }}
          >
            　右下[→]で接続　左上[✕]で削除
          </span>
        </div>
      )}

      {/* Canvas area */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {!activeUc ? (
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "0.5rem",
              color: tokens.textDim,
            }}
          >
            <div style={{ fontSize: "2rem" }}>◌</div>
            <div style={{ fontSize: "0.82rem" }}>
              {editMode ? "「+ UC追加」でユースケースを作成" : "ユースケースがありません"}
            </div>
          </div>
        ) : (
          <>
            <FlowCanvas
              usecase={activeUc}
              tokens={tokens}
              selectedNodeId={selectedNodeId}
              onNodeClick={setSelectedNodeId}
              onAddEdge={handleAddEdge}
              onDeleteNode={handleDeleteNode}
              onDeleteEdge={handleDeleteEdge}
              editMode={editMode}
            />
            {selectedNode && (
              <NodePanel
                node={selectedNode}
                tokens={tokens}
                onUpdate={handleNodeUpdate}
                editMode={editMode}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================
// MARKDOWN RENDERER
// ============================================================
// Gherkin keyword colors (semantic, not accent-dependent)
const GHERKIN_KEYWORDS = {
  feature: { words: ["Feature:"], color: "#E879F9", weight: "700" },
  scenario: {
    words: ["Scenario:", "Scenario Outline:", "Background:"],
    color: "#38BDF8",
    weight: "700",
  },
  examples: { words: ["Examples:"], color: "#38BDF8", weight: "600" },
  step: {
    words: ["Given ", "When ", "Then ", "And ", "But "],
    color: "#4ADE80",
    weight: "600",
  },
  comment: { words: ["#"], color: "#6B7280", weight: "400" },
  tag: { words: ["@"], color: "#FB923C", weight: "400" },
};

function renderGherkinLine(line, monoFont) {
  const trimmed = line.trimStart();
  const indent = line.length - trimmed.length;
  const pad = "\u00A0".repeat(indent);

  for (const [, cfg] of Object.entries(GHERKIN_KEYWORDS)) {
    for (const kw of cfg.words) {
      if (trimmed.startsWith(kw)) {
        const rest = trimmed.slice(kw.length);
        return (
          <span>
            {pad}
            <span style={{ color: cfg.color, fontWeight: cfg.weight }}>{kw}</span>
            <span style={{ color: "#E2E8F0" }}>{rest}</span>
          </span>
        );
      }
    }
  }
  // pipe rows in Examples table
  if (trimmed.startsWith("|")) {
    return (
      <span>
        {pad}
        <span style={{ color: "#94A3B8" }}>{trimmed}</span>
      </span>
    );
  }
  return <span style={{ color: "#94A3B8" }}>{line}</span>;
}

function renderMd(text, tokens) {
  const lines = text.split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith("# ")) {
      out.push(
        <h1
          key={i}
          style={{
            fontSize: "1.35rem",
            fontWeight: "600",
            margin: "0 0 1rem",
            color: tokens.text,
            borderBottom: `1px solid ${tokens.border}`,
            paddingBottom: "0.7rem",
          }}
        >
          {l.slice(2)}
        </h1>,
      );
    } else if (l.startsWith("## ")) {
      out.push(
        <h2
          key={i}
          style={{
            fontSize: "0.95rem",
            fontWeight: "600",
            margin: "1.25rem 0 0.4rem",
            color: tokens.accentText,
          }}
        >
          {l.slice(3)}
        </h2>,
      );
    } else if (l.startsWith("```")) {
      const lang = l.slice(3).trim().toLowerCase();
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        code.push(lines[i]);
        i++;
      }

      if (lang === "gherkin") {
        out.push(
          <div key={i} style={{ margin: "0.75rem 0" }}>
            {/* header badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "#1E1B2E",
                borderRadius: `${tokens.radiusSm} ${tokens.radiusSm} 0 0`,
                padding: "0.35rem 0.75rem",
                borderBottom: "1px solid #3B2F6A",
              }}
            >
              <span
                style={{
                  fontSize: "0.6rem",
                  padding: "0.1rem 0.45rem",
                  background: "#7C3AED33",
                  border: "1px solid #7C3AED66",
                  borderRadius: "999px",
                  color: "#C4B5FD",
                  fontFamily: tokens.fontMono,
                  letterSpacing: "0.08em",
                }}
              >
                gherkin
              </span>
              <span
                style={{
                  fontSize: "0.6rem",
                  color: "#6B7280",
                  fontFamily: tokens.fontMono,
                }}
              >
                受け入れ条件
              </span>
            </div>
            <pre
              style={{
                background: "#0F0D1A",
                border: "1px solid #3B2F6A",
                borderTop: "none",
                borderRadius: `0 0 ${tokens.radiusSm} ${tokens.radiusSm}`,
                padding: "0.8rem 1rem",
                fontFamily: tokens.fontMono,
                fontSize: "0.78rem",
                overflowX: "auto",
                margin: 0,
                lineHeight: "1.8",
              }}
            >
              {code.map((line, j) => (
                <div key={j}>{renderGherkinLine(line, tokens.fontMono)}</div>
              ))}
            </pre>
          </div>,
        );
      } else {
        out.push(
          <pre
            key={i}
            style={{
              background: tokens.bg,
              border: `1px solid ${tokens.border}`,
              borderRadius: tokens.radiusSm,
              padding: "0.7rem",
              fontFamily: tokens.fontMono,
              fontSize: "0.76rem",
              color: tokens.accentText,
              overflowX: "auto",
              margin: "0.65rem 0",
              lineHeight: "1.6",
            }}
          >
            {code.join("\n")}
          </pre>,
        );
      }
    } else if (l.startsWith("| ")) {
      const tl = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!lines[i].includes("---")) tl.push(lines[i]);
        i++;
      }
      const rows = tl.map((r) =>
        r
          .split("|")
          .filter((c) => c.trim())
          .map((c) => c.trim()),
      );
      out.push(
        <table
          key={i}
          style={{
            width: "100%",
            borderCollapse: "collapse",
            margin: "0.65rem 0",
            fontSize: "0.8rem",
          }}
        >
          <thead>
            <tr>
              {rows[0]?.map((c, j) => (
                <th
                  key={j}
                  style={{
                    padding: "0.4rem 0.55rem",
                    textAlign: "left",
                    background: tokens.accentSoft,
                    color: tokens.accentText,
                    fontFamily: tokens.fontMono,
                    border: `1px solid ${tokens.border}`,
                  }}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(1).map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td
                    key={ci}
                    style={{
                      padding: "0.4rem 0.55rem",
                      color: tokens.text,
                      border: `1px solid ${tokens.border}`,
                    }}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>,
      );
      continue;
    } else if (l.startsWith("- ")) {
      const items = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      out.push(
        <ul key={i} style={{ margin: "0.45rem 0", paddingLeft: "1.2rem" }}>
          {items.map((it, j) => (
            <li
              key={j}
              style={{
                color: tokens.text,
                marginBottom: "0.18rem",
                fontSize: "0.83rem",
                lineHeight: "1.6",
              }}
              dangerouslySetInnerHTML={{
                __html: it
                  .replace(
                    /\*\*(.*?)\*\*/g,
                    `<strong style="color:${tokens.accentText}">$1</strong>`,
                  )
                  .replace(
                    /`(.*?)`/g,
                    `<code style="font-family:${tokens.fontMono};background:${tokens.accentSoft};color:${tokens.accentText};padding:1px 4px;border-radius:3px">$1</code>`,
                  ),
              }}
            />
          ))}
        </ul>,
      );
      continue;
    } else if (l.trim() === "") {
      out.push(<div key={i} style={{ height: "0.35rem" }} />);
    } else {
      out.push(
        <p
          key={i}
          style={{
            color: tokens.textMuted,
            fontSize: "0.83rem",
            lineHeight: "1.7",
            margin: "0.18rem 0",
          }}
          dangerouslySetInnerHTML={{
            __html: l
              .replace(/\*\*(.*?)\*\*/g, `<strong style="color:${tokens.text}">$1</strong>`)
              .replace(
                /`(.*?)`/g,
                `<code style="font-family:${tokens.fontMono};background:${tokens.accentSoft};color:${tokens.accentText};padding:1px 4px;border-radius:3px">$1</code>`,
              ),
          }}
        />,
      );
    }
    i++;
  }
  return out;
}

// ============================================================
// MOBILE DETECTION HOOK
// ============================================================
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

// ============================================================
// SHARED SPEC LIST CONTENT
// ============================================================
function SpecList({ filtered, selectedSpecId, tokens, specs, onSelect }) {
  return (
    <>
      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "2.5rem 1rem",
            color: tokens.textDim,
          }}
        >
          <div style={{ fontSize: "1.6rem" }}>◌</div>
          <div style={{ fontSize: "0.78rem", marginTop: "0.4rem" }}>見つかりません</div>
        </div>
      ) : (
        filtered.map((spec) => {
          const isSel = selectedSpecId === spec.id;
          const st = STATUS[spec.status];
          const ucCnt = spec.usecases?.length ?? 0;
          return (
            <div
              key={spec.id}
              onClick={() => onSelect(spec.id)}
              style={{
                background: isSel ? tokens.accentSoft : tokens.bgCard,
                border: `1px solid ${isSel ? tokens.accent + "66" : tokens.border}`,
                borderRadius: tokens.radius,
                padding: "0.85rem 1rem",
                marginBottom: "0.5rem",
                cursor: "pointer",
                transition: "all 0.12s",
                boxShadow: isSel ? tokens.shadow : "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      color: isSel ? tokens.accentText : tokens.text,
                      marginBottom: "0.2rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {spec.title}
                  </div>
                  <div
                    style={{
                      fontSize: "0.68rem",
                      color: tokens.textMuted,
                      fontFamily: tokens.fontMono,
                    }}
                  >
                    {spec.category}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "0.25rem",
                    flexShrink: 0,
                    marginLeft: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.2rem",
                      fontSize: "0.62rem",
                      color: st.color,
                      fontFamily: tokens.fontMono,
                    }}
                  >
                    <span
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        background: st.color,
                      }}
                    />
                    {st.label}
                  </div>
                  {ucCnt > 0 && (
                    <span
                      style={{
                        fontSize: "0.6rem",
                        color: tokens.accent,
                        fontFamily: tokens.fontMono,
                      }}
                    >
                      🔀 {ucCnt}
                    </span>
                  )}
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "0.28rem",
                  marginTop: "0.5rem",
                  flexWrap: "wrap",
                }}
              >
                {spec.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      background: tokens.tagBg,
                      color: tokens.tagText,
                      borderRadius: "999px",
                      padding: "0.1rem 0.45rem",
                      fontSize: "0.62rem",
                      fontFamily: tokens.fontMono,
                    }}
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <div
                style={{
                  fontSize: "0.6rem",
                  color: tokens.textDim,
                  fontFamily: tokens.fontMono,
                  marginTop: "0.4rem",
                }}
              >
                更新: {spec.updatedAt}
              </div>
            </div>
          );
        })
      )}
    </>
  );
}

// ============================================================
// SHARED DETAIL PANEL CONTENT
// ============================================================
function SpecDetail({ spec, tokens, activeTab, setActiveTab, updateSpec, onClose }) {
  return (
    <>
      <div
        style={{
          padding: "0.85rem 1rem 0",
          borderBottom: `1px solid ${tokens.border}`,
          background: tokens.bgSurface,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "0.7rem",
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: "0.6rem",
                color: tokens.textMuted,
                fontFamily: tokens.fontMono,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "0.18rem",
              }}
            >
              {spec.category}
            </div>
            <div
              style={{
                fontSize: "0.92rem",
                fontWeight: "600",
                color: tokens.text,
                lineHeight: 1.3,
              }}
            >
              {spec.title}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: `1px solid ${tokens.border}`,
              borderRadius: tokens.radiusSm,
              color: tokens.textMuted,
              padding: "0.28rem 0.6rem",
              cursor: "pointer",
              fontSize: "0.7rem",
              fontFamily: tokens.fontMono,
              flexShrink: 0,
              marginLeft: "0.5rem",
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ display: "flex" }}>
          {[
            { id: "content", label: "📄 仕様書" },
            { id: "flow", label: `🔀 フロー (${spec.usecases?.length ?? 0})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "0.38rem 0.9rem",
                background: "transparent",
                border: "none",
                borderBottom:
                  activeTab === tab.id ? `2px solid ${tokens.accent}` : "2px solid transparent",
                color: activeTab === tab.id ? tokens.accentText : tokens.textMuted,
                fontSize: "0.76rem",
                cursor: "pointer",
                transition: "all 0.12s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {activeTab === "content" ? (
        <div style={{ overflowY: "auto", flex: 1, padding: "1.1rem" }}>
          {renderMd(spec.content, tokens)}
        </div>
      ) : (
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <FlowView spec={spec} tokens={tokens} onSpecUpdate={updateSpec} />
        </div>
      )}
    </>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function SpecManager() {
  const [activeProduct, setActiveProduct] = useState("aurora");
  const [specs, setSpecs] = useState(INITIAL_SPECS);
  const [selectedSpecId, setSelectedSpecId] = useState(null);
  const [activeTab, setActiveTab] = useState("content");
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState(null);
  const [showTokens, setShowTokens] = useState(false);
  // Mobile nav: "products" | "list" | "detail"
  const [mobileScreen, setMobileScreen] = useState("list");

  const isMobile = useIsMobile();
  const product = PRODUCTS[activeProduct];
  const tokens = product.tokens;
  const selectedSpec = specs.find((s) => s.id === selectedSpecId);
  const productSpecs = specs.filter((s) => s.productId === activeProduct);
  const allTags = [...new Set(productSpecs.flatMap((s) => s.tags))];
  const filtered = useMemo(
    () =>
      productSpecs.filter((s) => {
        const ms =
          !search ||
          s.title.toLowerCase().includes(search.toLowerCase()) ||
          s.category.toLowerCase().includes(search.toLowerCase());
        const mt = !activeTag || s.tags.includes(activeTag);
        return ms && mt;
      }),
    [productSpecs, search, activeTag],
  );

  const switchProduct = (pid) => {
    setActiveProduct(pid);
    setSelectedSpecId(null);
    setSearch("");
    setActiveTag(null);
    setShowTokens(false);
    setMobileScreen("list");
  };
  const updateSpec = (updated) =>
    setSpecs((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));

  const handleSelectSpec = (specId) => {
    setSelectedSpecId(specId);
    setShowTokens(false);
    setActiveTab("content");
    if (isMobile) setMobileScreen("detail");
  };
  const handleCloseSpec = () => {
    setSelectedSpecId(null);
    if (isMobile) setMobileScreen("list");
  };

  const inp = {
    width: "100%",
    padding: "0.5rem 0.7rem",
    background: tokens.bg,
    border: `1px solid ${tokens.border}`,
    borderRadius: tokens.radiusSm,
    color: tokens.text,
    fontSize: "0.85rem",
    outline: "none",
    fontFamily: tokens.fontDisplay,
    boxSizing: "border-box",
  };
  const tagBtn = (active, label, onClick) => (
    <button
      key={label}
      onClick={onClick}
      style={{
        padding: "0.2rem 0.55rem",
        borderRadius: "999px",
        background: active ? tokens.tagBg : "transparent",
        border: `1px solid ${active ? tokens.accent + "66" : tokens.border}`,
        color: active ? tokens.tagText : tokens.textMuted,
        fontSize: "0.7rem",
        cursor: "pointer",
        fontFamily: tokens.fontMono,
        transition: "all 0.12s",
      }}
    >
      {label}
    </button>
  );

  // ── MOBILE LAYOUT ──────────────────────────────────────────
  if (isMobile) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          fontFamily: tokens.fontDisplay,
          background: tokens.bg,
          color: tokens.text,
        }}
      >
        {/* Mobile top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "0.7rem 1rem",
            background: tokens.bgSurface,
            borderBottom: `1px solid ${tokens.border}`,
            gap: "0.6rem",
            flexShrink: 0,
          }}
        >
          {mobileScreen !== "list" && (
            <button
              onClick={() => setMobileScreen(mobileScreen === "detail" ? "list" : "list")}
              style={{
                background: "transparent",
                border: "none",
                color: tokens.textMuted,
                fontSize: "1.1rem",
                cursor: "pointer",
                padding: "0 0.2rem",
                lineHeight: 1,
              }}
            >
              ←
            </button>
          )}
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.12em",
                color: tokens.textMuted,
                fontFamily: tokens.fontMono,
                textTransform: "uppercase",
              }}
            >
              SpecVault
            </div>
            <div
              style={{
                fontSize: "0.78rem",
                color: tokens.accentText,
                fontWeight: "600",
              }}
            >
              {mobileScreen === "detail" && selectedSpec ? selectedSpec.title : product.name}
            </div>
          </div>
          {/* Product switcher dots */}
          {mobileScreen === "list" && (
            <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
              {Object.values(PRODUCTS).map((p) => (
                <button
                  key={p.id}
                  onClick={() => switchProduct(p.id)}
                  title={p.name}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: p.id === activeProduct ? p.tokens.accentSoft : "transparent",
                    border: `1.5px solid ${p.id === activeProduct ? p.tokens.accent : tokens.border}`,
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {p.icon}
                </button>
              ))}
            </div>
          )}
          {mobileScreen === "detail" && selectedSpec && (
            <button
              onClick={handleCloseSpec}
              style={{
                background: "transparent",
                border: `1px solid ${tokens.border}`,
                borderRadius: tokens.radiusSm,
                color: tokens.textMuted,
                padding: "0.25rem 0.55rem",
                cursor: "pointer",
                fontSize: "0.72rem",
                fontFamily: tokens.fontMono,
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Mobile screens */}
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* LIST screen */}
          {mobileScreen === "list" && (
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Search + tags */}
              <div
                style={{
                  padding: "0.75rem 1rem",
                  borderBottom: `1px solid ${tokens.border}`,
                  background: tokens.bgSurface,
                }}
              >
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="検索..."
                  style={inp}
                  onFocus={(e) => (e.target.style.borderColor = tokens.accent)}
                  onBlur={(e) => (e.target.style.borderColor = tokens.border)}
                />
                <div
                  style={{
                    display: "flex",
                    gap: "0.35rem",
                    marginTop: "0.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  {tagBtn(!activeTag, "すべて", () => setActiveTag(null))}
                  {allTags.map((t) =>
                    tagBtn(activeTag === t, "#" + t, () =>
                      setActiveTag(activeTag === t ? null : t),
                    ),
                  )}
                </div>
              </div>
              {/* Cards */}
              <div style={{ overflowY: "auto", flex: 1, padding: "0.7rem 1rem" }}>
                <SpecList
                  filtered={filtered}
                  selectedSpecId={selectedSpecId}
                  tokens={tokens}
                  specs={specs}
                  onSelect={handleSelectSpec}
                />
              </div>
            </div>
          )}

          {/* DETAIL screen */}
          {mobileScreen === "detail" && selectedSpec && (
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                background: tokens.bgSurface,
              }}
            >
              <SpecDetail
                spec={selectedSpec}
                tokens={tokens}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                updateSpec={updateSpec}
                onClose={handleCloseSpec}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── DESKTOP LAYOUT ─────────────────────────────────────────
  const showRight = !!selectedSpec || showTokens;

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: tokens.fontDisplay,
        background: tokens.bg,
        color: tokens.text,
        transition: "background 0.3s, color 0.3s",
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "195px",
          flexShrink: 0,
          background: tokens.bgSurface,
          borderRight: `1px solid ${tokens.border}`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            padding: "1rem 0.9rem 0.8rem",
            borderBottom: `1px solid ${tokens.border}`,
          }}
        >
          <div
            style={{
              fontSize: "0.6rem",
              letterSpacing: "0.15em",
              color: tokens.textMuted,
              textTransform: "uppercase",
              fontFamily: tokens.fontMono,
            }}
          >
            SpecVault
          </div>
          <div
            style={{
              fontSize: "0.7rem",
              color: tokens.textDim,
              marginTop: "0.1rem",
            }}
          >
            仕様書管理
          </div>
        </div>
        <div style={{ padding: "0.55rem 0.45rem", flex: 1 }}>
          <div
            style={{
              fontSize: "0.56rem",
              letterSpacing: "0.12em",
              color: tokens.textDim,
              textTransform: "uppercase",
              padding: "0 0.45rem",
              marginBottom: "0.35rem",
              fontFamily: tokens.fontMono,
            }}
          >
            Products
          </div>
          {Object.values(PRODUCTS).map((p) => {
            const isA = p.id === activeProduct;
            const cnt = specs.filter((s) => s.productId === p.id).length;
            return (
              <button
                key={p.id}
                onClick={() => switchProduct(p.id)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: isA ? p.tokens.accentSoft : "transparent",
                  border: isA ? `1px solid ${p.tokens.accent}44` : "1px solid transparent",
                  borderRadius: tokens.radiusSm,
                  padding: "0.5rem 0.65rem",
                  marginBottom: "0.18rem",
                  cursor: "pointer",
                  transition: "all 0.12s",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.9rem",
                    filter: isA ? "none" : "grayscale(1) opacity(0.4)",
                  }}
                >
                  {p.icon}
                </span>
                <div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: isA ? "600" : "400",
                      color: isA ? p.tokens.accentText : tokens.textMuted,
                      lineHeight: 1.2,
                    }}
                  >
                    {p.name}
                  </div>
                  <div style={{ fontSize: "0.6rem", color: tokens.textDim }}>{cnt}件</div>
                </div>
              </button>
            );
          })}
        </div>
        <div
          style={{
            padding: "0.55rem",
            borderTop: `1px solid ${tokens.border}`,
          }}
        >
          <button
            onClick={() => {
              setShowTokens(!showTokens);
              setSelectedSpecId(null);
            }}
            style={{
              width: "100%",
              padding: "0.42rem",
              background: showTokens ? tokens.accentSoft : "transparent",
              border: `1px solid ${showTokens ? tokens.accent + "44" : tokens.border}`,
              borderRadius: tokens.radiusSm,
              cursor: "pointer",
              color: showTokens ? tokens.accentText : tokens.textMuted,
              fontSize: "0.68rem",
              fontFamily: tokens.fontMono,
              transition: "all 0.12s",
            }}
          >
            {showTokens ? "▲" : "▼"} Tokens
          </button>
        </div>
      </div>

      {/* SPEC LIST */}
      <div
        style={{
          width: showRight ? "290px" : "100%",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          borderRight: showRight ? `1px solid ${tokens.border}` : "none",
          transition: "width 0.22s ease",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "0.85rem 0.95rem",
            borderBottom: `1px solid ${tokens.border}`,
            background: tokens.bgSurface,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.45rem",
              marginBottom: "0.6rem",
            }}
          >
            <span style={{ fontSize: "1rem" }}>{product.icon}</span>
            <div>
              <div
                style={{
                  fontSize: "0.88rem",
                  fontWeight: "600",
                  color: tokens.accentText,
                }}
              >
                {product.name}
              </div>
              <div style={{ fontSize: "0.65rem", color: tokens.textMuted }}>
                {product.description}
              </div>
            </div>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="検索..."
            style={{ ...inp, fontSize: "0.78rem", padding: "0.42rem 0.6rem" }}
            onFocus={(e) => (e.target.style.borderColor = tokens.accent)}
            onBlur={(e) => (e.target.style.borderColor = tokens.border)}
          />
          <div
            style={{
              display: "flex",
              gap: "0.3rem",
              marginTop: "0.45rem",
              flexWrap: "wrap",
            }}
          >
            {tagBtn(!activeTag, "すべて", () => setActiveTag(null))}
            {allTags.map((t) =>
              tagBtn(activeTag === t, "#" + t, () => setActiveTag(activeTag === t ? null : t)),
            )}
          </div>
        </div>
        <div style={{ overflowY: "auto", flex: 1, padding: "0.55rem" }}>
          <SpecList
            filtered={filtered}
            selectedSpecId={selectedSpecId}
            tokens={tokens}
            specs={specs}
            onSelect={(id) => {
              handleSelectSpec(id);
            }}
          />
        </div>
      </div>

      {/* RIGHT PANEL */}
      {showRight && (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            background: tokens.bgSurface,
          }}
        >
          {showTokens ? (
            <div style={{ overflowY: "auto", flex: 1, padding: "1.1rem" }}>
              <div
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.15em",
                  color: tokens.textMuted,
                  textTransform: "uppercase",
                  fontFamily: tokens.fontMono,
                  marginBottom: "0.9rem",
                }}
              >
                Design Tokens — {product.name}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.5rem",
                }}
              >
                {Object.entries(tokens).map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      background: tokens.bgCard,
                      border: `1px solid ${tokens.border}`,
                      borderRadius: tokens.radiusSm,
                      padding: "0.55rem",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.6rem",
                        color: tokens.textMuted,
                        fontFamily: tokens.fontMono,
                        marginBottom: "0.25rem",
                      }}
                    >
                      {k}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                      }}
                    >
                      {v.startsWith("#") && (
                        <div
                          style={{
                            width: "13px",
                            height: "13px",
                            borderRadius: "2px",
                            background: v,
                            border: `1px solid ${tokens.border}`,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <div
                        style={{
                          fontSize: "0.7rem",
                          color: tokens.accentText,
                          fontFamily: tokens.fontMono,
                          wordBreak: "break-all",
                        }}
                      >
                        {v}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            selectedSpec && (
              <SpecDetail
                spec={selectedSpec}
                tokens={tokens}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                updateSpec={updateSpec}
                onClose={handleCloseSpec}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}
