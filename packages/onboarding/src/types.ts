/**
 * オンボーディングツアー（スポットライト型）の型定義。
 *
 * 各ステップは画面上の実 UI 要素を CSS セレクタで指し、暗転オーバーレイの
 * 「切り抜き（spotlight）」でハイライトしながら吹き出しで説明する。
 * `target` を省略したステップは中央モーダル（イントロ/アウトロ向け）になる。
 */

export type TourPlacement = "top" | "bottom" | "left" | "right" | "auto";

export type TourStep = {
  /**
   * ハイライト対象の CSS セレクタ。例: '[data-tour="search"]'。
   * 省略すると画面中央のモーダルとして表示する。
   * 解決できない（要素が存在しない）場合も中央モーダルにフォールバックする。
   */
  target?: string;
  /** 吹き出しの見出し。 */
  title: string;
  /** 吹き出しの本文。 */
  body: string;
  /** 吹き出しを出す向き。既定は "auto"（空きの大きい側へ）。 */
  placement?: TourPlacement;
  /** false のときスマホ幅では出さない（PC 専用の説明など）。既定 true。 */
  mobile?: boolean;
};

export type OnboardingContextValue = {
  /** ツアー表示中か。 */
  running: boolean;
  /** 既に一度完走/スキップ済みか（localStorage 由来）。 */
  seen: boolean;
  /** 現在のステップ番号（0 始まり、実行中のみ意味を持つ）。 */
  index: number;
  /** 未読のときだけ開始する（初回自動表示と同じ挙動）。 */
  start: () => void;
  /** 既読でも必ず最初から再生する（設定の「再生」ボタン用）。 */
  restart: () => void;
  /** 中断する（既読フラグは立てる）。 */
  stop: () => void;
};
