import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { Spotlight } from "./Spotlight";
import { readSeen, writeSeen } from "./storage";
import type { OnboardingContextValue, TourStep } from "./types";
import { useTargetRect } from "./useTargetRect";

const Ctx = createContext<OnboardingContextValue | null>(null);

/** スマホ幅の判定（useIsMobile と同じ 768px 境界）。 */
const MOBILE_QUERY = "(max-width: 767px)";

type Props = {
  /** ツアーのステップ定義。 */
  steps: TourStep[];
  /** 既読フラグの保存キー。内容を変えたらサフィックス（:v2 等）を上げる。 */
  storageKey: string;
  /** 初回（未読）に自動表示するか。既定 true。 */
  autoStart?: boolean;
  /** 自動表示前の待ち時間 ms（レイアウト確定待ち）。既定 500。 */
  autoStartDelay?: number;
  children: ReactNode;
};

export function OnboardingProvider({
  steps,
  storageKey,
  autoStart = true,
  autoStartDelay = 500,
  children,
}: Props) {
  const [seen, setSeen] = useState(() => readSeen(storageKey));
  const [running, setRunning] = useState(false);
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches,
  );

  // 自動表示タイマーが進行中ツアーを巻き戻さないための最新 running 参照。
  const runningRef = useRef(running);
  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // スマホで非対応のステップ（mobile:false）は除外する。
  const activeSteps = useMemo(
    () => steps.filter((s) => (isMobile ? s.mobile !== false : true)),
    [steps, isMobile],
  );

  const finish = useCallback(() => {
    setRunning(false);
    setSeen(true);
    writeSeen(storageKey, true);
  }, [storageKey]);

  const start = useCallback(() => {
    if (seen || activeSteps.length === 0) return;
    setIndex(0);
    setRunning(true);
  }, [seen, activeSteps.length]);

  const restart = useCallback(() => {
    if (activeSteps.length === 0) return;
    setIndex(0);
    setRunning(true);
  }, [activeSteps.length]);

  const stop = useCallback(() => finish(), [finish]);

  const next = useCallback(() => {
    setIndex((i) => {
      if (i >= activeSteps.length - 1) {
        finish();
        return i;
      }
      return i + 1;
    });
  }, [activeSteps.length, finish]);

  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  // 初回自動表示。発火時に既に手動でツアーが始まっていれば巻き戻さない。
  useEffect(() => {
    if (!autoStart || seen || activeSteps.length === 0) return;
    const t = window.setTimeout(() => {
      if (runningRef.current) return;
      setIndex(0);
      setRunning(true);
    }, autoStartDelay);
    return () => window.clearTimeout(t);
    // seen が変わるのは finish 時のみ。初回マウント時の自動表示が目的。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 実行中のキーボード操作。キャプチャ段階で捕捉し、ツアー以外のキーは
  // stopImmediatePropagation でアプリ側のグローバルショートカット（n/e/h/矢印 等）に
  // 渡さない＝ツアーをモーダル化する。Tab はフォーカストラップ（Spotlight）へ委ねる。
  useEffect(() => {
    if (!running) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") return; // フォーカストラップに委譲
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        e.preventDefault();
        finish();
        return;
      }
      // ツアー表示中はアプリ側ショートカットを抑止する。
      e.stopImmediatePropagation();
      // ダイアログ内のボタンにフォーカスがあるなら Enter/Space は本来の活性化に委ねる。
      const target = e.target as HTMLElement | null;
      const inDialog = !!target?.closest?.('[role="dialog"]');
      if (inDialog && (e.key === "Enter" || e.key === " ")) return;
      if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [running, next, prev, finish]);

  // index がステップ数を超えないよう保険（ステップ数が動的に減った場合）。
  const safeIndex = Math.min(index, Math.max(0, activeSteps.length - 1));
  const step = running ? activeSteps[safeIndex] : undefined;
  const rect = useTargetRect(step?.target, running, safeIndex);

  const value = useMemo<OnboardingContextValue>(
    () => ({ running, seen, index: safeIndex, start, restart, stop }),
    [running, seen, safeIndex, start, restart, stop],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      {running && step && (
        <Spotlight
          rect={rect}
          step={step}
          index={safeIndex}
          total={activeSteps.length}
          isFirst={safeIndex === 0}
          isLast={safeIndex === activeSteps.length - 1}
          onPrev={prev}
          onNext={next}
          onSkip={finish}
        />
      )}
    </Ctx.Provider>
  );
}

/** ツアーの状態と操作（start / restart / stop）を取得する。 */
export function useOnboarding(): OnboardingContextValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOnboarding は OnboardingProvider の内側で使ってください");
  return ctx;
}
