import { useLayoutEffect, useState } from "react";

export type Rect = { top: number; left: number; width: number; height: number };

/**
 * セレクタが指す要素の画面上の矩形を返すフック。
 * - ステップ切替時にまず対象を可視域へスクロールしてから**同期的に**計測する。
 *   useLayoutEffect + 同期計測により、中央モーダル→ターゲットへ進む瞬間に
 *   rect が一時的に null になってスクリムが全画面化するちらつきを防ぐ。
 * - リサイズ・スクロール（キャプチャ）でも追従して再計測する。
 * - 対象が無い／セレクタ未指定なら null（＝中央モーダル扱い）。
 *
 * `key` はステップが変わるたびに変化する値（index 等）を渡す。これを依存に
 * 入れることで、同じセレクタでも再計測のきっかけになる。
 */
export function useTargetRect(
  selector: string | undefined,
  active: boolean,
  key: number,
): Rect | null {
  const [rect, setRect] = useState<Rect | null>(null);

  useLayoutEffect(() => {
    if (!active || !selector) {
      setRect(null);
      return;
    }

    const measure = () => {
      const el = document.querySelector(selector) as HTMLElement | null;
      if (!el) {
        setRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    };

    const el = document.querySelector(selector) as HTMLElement | null;
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
    // 描画前に同期計測（scrollIntoView は behavior 未指定で即時反映）。
    measure();

    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [selector, active, key]);

  return rect;
}
