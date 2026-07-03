# Motion & Micro-interactions

Read this when you are adding animation, transitions, or micro-interactions to a web/SaaS UI and want it to feel fast, alive, and high-craft without becoming slow, gratuitous, or inaccessible.

## Contents

1. [Why motion (and when NOT to)](#1-why-motion-and-when-not-to)
2. [Timing & duration](#2-timing--duration)
3. [Easing curves (with cubic-bezier values)](#3-easing-curves-with-cubic-bezier-values)
4. [Performance: what you may animate](#4-performance-what-you-may-animate)
5. [Micro-interaction anatomy](#5-micro-interaction-anatomy)
6. [Pattern cookbook](#6-pattern-cookbook)
7. [SaaS application motion](#7-saas-application-motion)
8. [Choreography & orchestration](#8-choreography--orchestration)
9. [Accessibility: prefers-reduced-motion](#9-accessibility-prefers-reduced-motion)
10. [Tooling: pick the right API](#10-tooling-pick-the-right-api)
11. [Defaults cheat-sheet](#11-defaults-cheat-sheet)
12. [Sources](#sources)

---

## 1. Why motion (and when NOT to)

Motion earns its place only when it does a job. Five legitimate jobs:

- **Feedback** — confirm an action registered (button press, toggle flip, row select, copy success). The single highest-value use. Instant acknowledgement beats a perfect end state.
- **Orientation / continuity** — show where a thing came from and where it went so the user keeps their mental model (drawer slides from the edge it lives on; expanded row grows from its header).
- **Spatial relationships** — express hierarchy and parent/child (modal scales up from trigger; submenu slides out from its parent item).
- **Perceived performance** — bridge real latency. Skeletons, optimistic updates, and progress make a 600ms wait feel intentional instead of broken (see Doherty threshold §2).
- **Delight** — sparingly. A checkmark that draws itself, a confetti burst on first success. Reserve for rare, meaningful moments ("expressive" motion).

**The danger.** Power users repeat the same action thousands of times. A 500ms drawer that delights once becomes a 500ms tax forever. Gratuitous motion slows task completion, adds cognitive load, and reads as amateur. Default to **restrained, fast, purposeful**. If an animation does not serve one of the five jobs above, delete it. When in doubt, make it shorter or remove it.

Rule of thumb (IBM Carbon's framing): use **productive** motion (fast, subtle, out of the way) for the 95% of interactions where the user is focused on a task; reserve **expressive** motion (slower, more visible) for occasional important moments.

---

## 2. Timing & duration

Humans perceive sub-**100ms** as instant and anything past the **Doherty threshold (~400ms)** as waiting — below 400ms the brain stays in "action mode" and keeps flow; above it, attention drifts and the UI feels sluggish. So most UI motion should land in **150–300ms**, and very little should exceed **400–500ms**.

| Tier              | Range          | Use for                                                                            |
| ----------------- | -------------- | ---------------------------------------------------------------------------------- |
| Micro / instant   | **100–150ms**  | hover, focus ring, small color/opacity changes, icon swaps, button press           |
| Standard          | **150–250ms**  | most UI: dropdowns, tooltips, toasts, checkbox/toggle, small reveals, tab switches |
| Moderate          | **250–350ms**  | modals, drawers, popovers, accordions, larger content reveals                      |
| Large / page      | **300–500ms**  | full-screen / route transitions, large shared-element moves                        |
| Expressive (rare) | **400–600ms+** | celebratory or onboarding moments only                                             |

Core sizing heuristics:

- **Smaller / shorter-distance elements move faster.** A 24px toggle ≈ 100–150ms; a full drawer ≈ 250–300ms. Carbon explicitly scales duration non-linearly with distance/size for perceived consistency.
- **Exit faster than enter.** Users have already decided to dismiss — get out of the way. Exit ≈ 0.5–0.8× the enter duration (e.g. enter 250ms / exit 150ms). Material's "accelerate" curve exists for exactly this.
- **Enter slightly slower** so the eye can track the arriving element and understand its origin.
- **One reference, two real numbers.** IBM Carbon's productive scale is a battle-tested starting set: `fast-01` 70ms, `fast-02` 110ms, `moderate-01` 150ms, `moderate-02` 240ms, `slow-01` 400ms, `slow-02` 700ms. Material 3's duration tokens run `short` 50–200ms, `medium` 250–400ms, `long` 450–600ms, `extra-long` 700–1000ms.

> Don't tie a long animation to the critical path. If processing might exceed ~400ms, acknowledge instantly (optimistic UI / skeleton) and let the real work finish asynchronously — perceived latency, not actual latency, is what users judge.

---

## 3. Easing curves (with cubic-bezier values)

Easing communicates physics. **Almost nothing in a good UI is linear** (linear only for continuous/looping motion like spinners and marquees). The mental model:

- **Decelerate / ease-out** — fast start, gentle stop. Use for elements **entering** and for **most UI** (it feels responsive because it reacts immediately, then settles).
- **Accelerate / ease-in** — gentle start, fast end. Use for elements **leaving/exiting** the screen.
- **Standard (ease-in-out)** — for elements **moving/changing within** the screen (both ends visible), e.g. a row reordering, an item sliding to a new position.
- **Sharp** — quick decisive in-out for things that must feel snappy/temporary (snackbar that may recall).

### Curve library — copy/paste

```css
/* ---- Material standard set ---- */
--ease-standard: cubic-bezier(0.2, 0, 0, 1); /* general in-out */
--ease-decelerate: cubic-bezier(0, 0, 0.2, 1); /* ENTER */
--ease-accelerate: cubic-bezier(0.4, 0, 1, 1); /* EXIT */
--ease-sharp: cubic-bezier(0.4, 0, 0.6, 1); /* temporary/dismissible */

/* ---- Expressive / extra snap ---- */
--ease-out-expo: cubic-bezier(
  0.16,
  1,
  0.3,
  1
); /* big, confident decel — great for drawers/modals */
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1); /* softer than expo */
--ease-out-back: cubic-bezier(
  0.34,
  1.56,
  0.64,
  1
); /* slight overshoot — playful pop (use rarely) */
--ease-in-out-circ: cubic-bezier(0.85, 0, 0.15, 1); /* dramatic symmetric move */

/* ---- IBM Carbon (productive = fast/subtle, expressive = visible) ---- */
--ease-carbon-standard-prod: cubic-bezier(0.2, 0, 0.38, 0.9);
--ease-carbon-entrance-prod: cubic-bezier(0, 0, 0.38, 0.9);
--ease-carbon-exit-prod: cubic-bezier(0.2, 0, 1, 0.9);
--ease-carbon-standard-expr: cubic-bezier(0.4, 0.14, 0.3, 1);
--ease-carbon-entrance-expr: cubic-bezier(0, 0, 0.3, 1);
--ease-carbon-exit-expr: cubic-bezier(0.4, 0.14, 1, 1);
```

Practical default if you only remember one thing: **`ease-out` for entrances and most interactions, `ease-in` for exits.** The native CSS keyword `ease` is fine for tiny hover/color changes; reach for the custom curves above for anything moving in space.

### When springs beat duration-based easing

Springs are defined by physics (`stiffness`, `damping`, `mass`) rather than a fixed time, so they feel organic and — crucially — **interruptible**: they carry existing velocity into a new target. Use a spring when:

- The element is **draggable / gesture-driven** (sheets, sliders, reorderable lists) — momentum should carry through.
- The motion can be **interrupted mid-flight** (a panel the user keeps toggling) — springs redirect smoothly; tweens restart and look janky.
- You want a **tactile, physical** feel (a toggle thumb, a card lifting).

Use a **duration-based tween** when you need **predictability and exact coordination** — fades, color changes, anything choreographed to a timeline, anything that must finish at a known time (skeletons, staggered lists). Framer/Motion defaults to spring for transform properties (`x`, `scale`) and tween for stylistic ones (`opacity`, `color`) — a sensible split.

Spring starting points (Motion `type: "spring"`):

- Snappy UI (toggles, popovers): `{ stiffness: 400–500, damping: 30–40 }`
- Gentle/standard: `{ stiffness: 260, damping: 26 }` (a common default)
- Bouncy/playful: lower damping (e.g. `damping: 12–18`) — use rarely; bounce reads as slow to power users.
- Prefer the duration-based form `{ type: "spring", visualDuration: 0.25, bounce: 0.2 }` when you want a spring feel but a roughly known length.

---

## 4. Performance: what you may animate

The browser pipeline is **layout → paint → composite**. Animate only the last stage and you get smooth 60fps (a 16.7ms/frame budget); touch earlier stages every frame and you get jank.

**Animate freely (compositor-only, GPU):**

- `transform` (`translate`, `scale`, `rotate`)
- `opacity`

That's essentially it for guaranteed-cheap. Everything visual can usually be expressed through these two.

**Avoid animating (triggers layout/paint every frame):**

- `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding` → use `transform: translate()` and `scale()` instead.
- `box-shadow`, `background-color`, `border` repeatedly → cheaper to cross-fade two stacked layers, or accept that color transitions on a few elements are fine (paint, not layout).
- `filter: blur()` — GPU-accelerated but **very expensive**, especially full-viewport; use small and briefly.

**Techniques:**

- Reveal height changes with a **scaleY transform + transform-origin**, or use the modern `interpolate-size: allow-keywords` / `calc-size()` and `height: auto` transitions where supported, or the FLIP technique / Motion's layout animations.
- `will-change: transform` (or `opacity`) promotes an element to its own layer — but **only apply it just before the animation and remove it after.** Leaving `will-change` on many elements (e.g. every table row) causes memory pressure, texture eviction, and jank in unrelated interactions.
- Profile with DevTools Performance / "Layer borders"; watch for purple (layout) and green (paint) bars on animation frames.

```css
.row {
  transition:
    transform 150ms var(--ease-standard),
    background-color 150ms ease;
}
.row:hover {
  transform: translateX(2px);
  background-color: var(--surface-hover);
}
```

---

## 5. Micro-interaction anatomy

A micro-interaction has four parts (Dan Saffer): **trigger → rules → feedback → loops/modes.** Trigger = what starts it (hover, click, value change). Rules = what happens. Feedback = the visible/animated response. Loops/modes = how it behaves over time / repeated.

The states every interactive element should express through motion:

- **Hover** — subtle, 100–150ms: slight bg shift, border, +1–2px lift (`translateY(-1px)`), cursor affordance. Never large.
- **Press / active** — immediate, ≤100ms: `scale(0.97)` or a small downward translate. Tactile "it depressed."
- **Focus-visible** — show a ring instantly (don't animate the ring's appearance much; users tabbing want speed). Keyboard users rely on this.
- **Disabled / loading** — reduced opacity; swap label for an inline spinner without layout shift.

Canonical micro-interactions:

- **Button → async action:** press scale → label fades to spinner (reserve width so it doesn't reflow) → on success, spinner morphs to checkmark for ~800ms → reset. On error, a 2–3 cycle horizontal **shake** (`translateX` ±4px, ~300ms total).
- **Toggle / switch:** thumb springs across (`stiffness: 500, damping: 35`); track color cross-fades. ~150–200ms.
- **Checkbox:** box fills + checkmark `stroke-dashoffset` draws in ~150ms.
- **Copy-to-clipboard:** icon swaps copy→check, label "Copied!" fades in, auto-reverts after ~1.5–2s. Pure feedback, no layout shift.
- **Form validation:** validate on blur, not per keystroke. Error message slides+fades down (~150ms) and reserves space; invalid field border cross-fades to red, optional one-time shake. Success check fades in.
- **Input focus:** border/ring transitions in ~120ms; floating label translates up + scales down.

Keep each individually tiny. The craft is in their **consistency** across the whole app, not in any one being fancy.

---

## 6. Pattern cookbook

**Modal / dialog (enter 200–250ms, exit 150ms):** backdrop `opacity 0→1`; panel `opacity 0→1` + `scale(0.96→1)` (or `translateY(8px→0)`). Decelerate in, accelerate out. The subtle scale implies it emerged from the page.

```css
.modal {
  transition:
    opacity 200ms var(--ease-decelerate),
    transform 200ms var(--ease-decelerate);
}
.modal[data-state="open"] {
  opacity: 1;
  transform: scale(1);
}
.modal[data-state="closed"] {
  opacity: 0;
  transform: scale(0.96);
}
```

**Drawer / side sheet (250–300ms enter, ~180ms exit):** `translateX(100%→0)` from the edge it docks to, `--ease-out-expo` for a confident slide; backdrop fades in parallel. If draggable, use a spring so a flick dismisses with momentum.

**Toast / snackbar:** slide+fade in from edge (200ms, ease-out), auto-dismiss after 4–6s (longer if actionable), exit faster (150ms). Stack with a small stagger; animate `transform` for repositioning when one is removed (FLIP/layout).

**List add/remove & reorder:** new item fades+slides in; removed item fades+collapses out; **siblings animate to their new positions** (layout animation / FLIP) so nothing teleports. Cap concurrent animations on long lists.

**Stagger (entrance of a group):** 20–50ms delay between children, ease-out, max ~6–8 visible before it feels slow. Great for cards/menu items on first paint; skip on data refetch (annoying when repeated).

**Skeleton vs spinner:**

- **Skeleton** (shimmering placeholders matching final layout) for **content/page loads** — communicates structure, reduces perceived wait, no layout shift on arrival. Preferred for SaaS dashboards/tables.
- **Spinner** for **short, indeterminate, in-place** waits (button, small region) under ~1s.
- **Determinate progress bar** when you know the percentage. Show _any_ feedback if a wait may exceed ~400ms; show a richer/progress affordance past ~1s.

**Optimistic UI:** apply the user's change to the UI immediately (toggle flips, item appears, count increments), fire the request in the background, and reconcile/rollback with a gentle correction + toast on failure. The single biggest "this app is fast" lever for CRUD-heavy SaaS.

**Page / route transitions:** keep short (200–300ms) and directional. Cross-fade for unrelated pages; **shared-element** transition (logo/thumbnail morphs to the next view) when there's continuity. Use the View Transitions API or Motion layout animations. Don't make every navigation a production — power users navigate constantly.

**Scroll-driven (use sparingly):** reveal-on-scroll and parallax can feel premium on **marketing/landing** pages but are usually noise in an **app**. If used, prefer the native CSS `animation-timeline: view()`/`scroll()` over JS scroll listeners, keep distances small, and always honor reduced-motion (parallax is a top vestibular trigger).

---

## 7. SaaS application motion

Enterprise/business-tool users repeat the same actions thousands of times. Motion here is **infrastructure, not decoration**: restrained, fast (productive tier), purposeful. Faster than the values you'd use on a consumer marketing site.

- **Data tables:** row hover ≤120ms (bg only). Sort: don't reshuffle with long flights — a quick fade or subtle layout animation, ≤200ms. Row expand: grow from the row, 200ms. Selection: instant checkbox + bg tint. Bulk-action bar slides up from the bottom, 150ms. Avoid animating per-cell; thousands of cells = jank.
- **Drawers / side panels (detail/edit):** the workhorse. 200–250ms slide, ~150ms exit. Make it feel instant and predictable, never bouncy.
- **Toasts / notifications:** quick, edge-anchored, auto-dismiss; never block. Keep enter/exit ≤200ms.
- **Command palette (⌘K):** open ≈120–150ms (fade + tiny `scale(0.98→1)` or `translateY(-4px→0)`). Results must update **instantly** as the user types — never animate per-keystroke list changes; only animate the container open/close. Power users live here; every ms counts.
- **Page transitions:** 150–250ms cross-fade max. Persist shell/nav; only transition the content region. Often the best choice in a dense app is **no transition** — just instant swap with a skeleton.
- **Tabs / segmented controls:** slide an active-indicator underline (`transform`, ~180ms, ease-out) rather than animating content; cross-fade panels if at all.
- **Inline editing, dropdowns, popovers, tooltips:** 120–180ms fade/scale. Tooltips appear after a hover delay (~300–500ms) but animate in fast (~100ms).
- **Sidebar collapse/expand:** 200ms; animate `width`/`transform` carefully (prefer transform/grid-template) and let labels fade so text doesn't squish.

Golden rule for SaaS: **if it slows down a repeated action, it's wrong — shorten or cut it.** Reserve any expressive flourish for genuine milestones (onboarding complete, first item created, plan upgraded).

---

## 8. Choreography & orchestration

Coordinate motion so the eye is led, not assaulted.

- **Never animate everything at once.** Simultaneous independent motion creates chaos. Establish a clear focal point.
- **Stagger** related elements (20–50ms apart) so the group reads as a sequence, not a flash.
- **Follow-through / overlap:** secondary elements lag the primary slightly; the primary settles before details fade in. Borrow from Disney's 12 principles — follow-through, anticipation, slow in/out — but in **milliseconds**, not seconds.
- **Hierarchy of motion:** the most important element leads and moves most; supporting elements are subtler and follow.
- **Shared elements stay continuous** — if a thumbnail becomes a header image, it should morph, not fade-out-then-fade-in.
- **Choreograph enter and exit as a pair** — they should feel like inverses (exit faster), not two unrelated animations.

```jsx
// Motion (Framer) staggered list
const list = { visible: { transition: { staggerChildren: 0.04 } } };
const item = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } },
};
<motion.ul variants={list} initial="hidden" animate="visible">
  {rows.map((r) => (
    <motion.li key={r.id} variants={item}>
      {r.label}
    </motion.li>
  ))}
</motion.ul>;
```

---

## 9. Accessibility: prefers-reduced-motion

**Non-negotiable.** Vestibular disorders, photosensitivity, migraine, and ADHD make large/parallax/spinning motion genuinely harmful — dizziness, nausea, disorientation. Always respect the OS setting.

But **reduced ≠ none.** Don't strip all transitions — abrupt jumps can be _more_ confusing, and motion that aids orientation (a list opening a slot for a new item) helps comprehension. The right move:

- **Remove the moving/scaling/parallax part**, keep a quick **fade** (opacity transitions don't cause vestibular issues).
- Example: modal default = fade + scale; reduced = fade only (the _scale_ is the trigger, the fade is safe).
- Cut: parallax, large slides, auto-playing carousels, spinning/zooming, big shared-element flights, confetti.
- Keep: instant feedback states, focus rings, color changes, short fades, progress indicators.
- Never let reduced-motion **hide information** or stop a needed process/progress indicator — provide a static or fade alternative.

```css
/* Global safety net: collapse durations but keep functionality */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

```css
/* Better: opt-in motion, fade-only fallback */
.modal {
  transition: opacity 200ms var(--ease-decelerate);
}
@media (prefers-reduced-motion: no-preference) {
  .modal {
    transition:
      opacity 200ms var(--ease-decelerate),
      transform 200ms var(--ease-decelerate);
  }
}
```

```js
// JS / Motion: gate spring/transform animations
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const transition = reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 35 };
```

Motion (Framer) exposes `useReducedMotion()`; honor it for any transform-based animation. Bonus: an in-app "reduce motion" toggle for users who can't change OS settings.

---

## 10. Tooling: pick the right API

| Tool                                         | Reach for it when                                                                                                                                    | Notes                                                                                                                                                                                                                                                                               |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **CSS transitions**                          | State changes between two values (hover, open/close, focus). 80% of UI motion.                                                                       | Cheapest, declarative, GPU-friendly. Drive with `data-state`/class toggles.                                                                                                                                                                                                         |
| **CSS `@keyframes`**                         | Looping/multi-step with no JS state (spinner, shimmer, pulse, indeterminate bar).                                                                    | Pair with `prefers-reduced-motion`.                                                                                                                                                                                                                                                 |
| **Web Animations API (`element.animate()`)** | Imperative control (play/pause/reverse/cancel), dynamic values, sequencing — without a library.                                                      | Native; returns an `Animation` with a `.finished` promise. Good for one-off JS-triggered effects.                                                                                                                                                                                   |
| **Motion / Framer Motion (`motion.dev`)**    | React apps needing springs, gestures (drag), **layout/shared-element** animations, enter/exit on unmount (`AnimatePresence`), orchestration/stagger. | The pragmatic default for rich React UI. Hybrid engine animates transform/opacity off the main thread where possible.                                                                                                                                                               |
| **View Transitions API**                     | Smooth state/route transitions, incl. shared-element morphs, with minimal code.                                                                      | Same-document (SPA) `document.startViewTransition()` is **Baseline (Chrome/Edge/Safari 18+/Firefox 144+, late 2025)**; cross-document (MPA) is Chrome/Edge only. Progressive-enhance with a feature check; style via `::view-transition*` pseudo-elements + `view-transition-name`. |

```js
// View Transitions: animate a DOM update for free (no-op fallback if unsupported)
function update(domMutation) {
  if (!document.startViewTransition) return domMutation();
  document.startViewTransition(domMutation);
}
```

Decision shortcut: **CSS transition first** → keyframes for loops → WAAPI for imperative no-dep control → Motion for React springs/gestures/layout/exit → View Transitions for route/shared-element when support allows.

---

## 11. Defaults cheat-sheet

- Hover/focus/color: **120ms**, `ease` / `--ease-standard`.
- Press: **80–100ms**, `scale(0.97)`.
- Dropdown/tooltip/toast in: **180–200ms** ease-out; out: **120–150ms** ease-in.
- Modal/popover: in **200ms** decelerate (fade + `scale 0.96→1`); out **150ms** accelerate.
- Drawer: in **250–280ms** `--ease-out-expo` (`translateX`); out **180ms**.
- Page/route: **200–250ms** cross-fade; shared element if continuous.
- Stagger: **30–40ms** between children, cap ~8.
- Animate **transform + opacity only**; never `width/height/top/left`.
- **Exit ≈ 0.6× enter.** Keep nearly everything **< 400ms**. Ship `prefers-reduced-motion`.
- When unsure: shorter, subtler, or none.

---

## Sources

- Material Design 3 — Easing and duration (tokens & specs): https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- Material Design 2 — Speed (duration & easing): https://m2.material.io/design/motion/speed.html
- Material Design 1 — Duration & easing (curve values): https://m1.material.io/motion/duration-easing.html
- IBM Carbon Design System — Motion overview (productive vs expressive, durations): https://carbondesignsystem.com/elements/motion/overview/
- IBM Carbon Design System — Motion choreography: https://carbondesignsystem.com/elements/motion/choreography/
- IBM Design Language — Motion basics: https://design-language-website.netlify.app/design/language/motion-ui/basics/
- Laws of UX — Doherty Threshold: https://lawsofux.com/doherty-threshold/
- web.dev — Animations and performance (compositor-only properties): https://web.dev/articles/animations-guide
- MDN — CSS will-change: https://developer.mozilla.org/en-US/docs/Web/CSS/will-change
- Smashing Magazine — CSS GPU Animation: Doing It Right: https://www.smashingmagazine.com/2016/12/gpu-animation-doing-it-right/
- Motion (Framer Motion) — React transitions (tween vs spring): https://www.framer.com/motion/transition/
- Maxime Heckel — The physics behind spring animations: https://blog.maximeheckel.com/posts/the-physics-behind-spring-animations/
- MDN — prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- web.dev — prefers-reduced-motion: https://web.dev/articles/prefers-reduced-motion
- CSS-Tricks — No Motion Isn't Always prefers-reduced-motion: https://css-tricks.com/nuking-motion-with-prefers-reduced-motion/
- W3C WAI — Technique C39 (using prefers-reduced-motion): https://www.w3.org/WAI/WCAG21/Techniques/css/C39
- MDN — View Transition API: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
- MDN — Using the View Transition API: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using
- Chrome for Developers — Smooth transitions with the View Transition API: https://developer.chrome.com/docs/web-platform/view-transitions
- MDN — Web Animations API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
