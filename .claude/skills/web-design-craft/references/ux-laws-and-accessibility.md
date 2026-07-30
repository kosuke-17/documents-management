# UX Laws & Accessibility

Read this when: you are designing or building any SaaS / business-tool UI and need to bake in proven usability principles and WCAG-conformant accessibility by default — not as a polish pass, but as the structure of the work. These are the invisible reasons real products feel trustworthy, fast, and "professional."

## Table of Contents

1. [Laws of UX](#1-laws-of-ux) — psychology to apply per screen
2. [Nielsen's 10 Usability Heuristics](#2-nielsens-10-usability-heuristics)
3. [Cognitive Load & Progressive Disclosure](#3-cognitive-load--progressive-disclosure)
4. [Accessibility — WCAG 2.2 Essentials for SaaS](#4-accessibility--wcag-22-essentials-for-saas)
5. [Quick Pre-Ship Checklist](#5-quick-pre-ship-checklist)
6. [Sources](#sources)

How to use this file: treat each "Apply in SaaS" as a default. Deviate only with a concrete reason. When two laws conflict (e.g. Hick's "fewer choices" vs. power-user density), resolve by user expertise and frequency of the task.

---

## 1. Laws of UX

### Jakob's Law — Convention beats novelty

Users spend most of their time on _other_ sites, so they expect yours to work the same way.
**Apply in SaaS:**

- Put the logo top-left (links home), primary nav in a left sidebar or top bar, account/avatar top-right, search where users look (top center/right).
- Use platform-standard patterns: gear = settings, magnifier = search, trash = delete, pencil = edit, three-dot/kebab = "more actions."
- Make destructive actions look destructive (red), confirmations confirm, and links look clickable. Don't reinvent the date picker, multiselect, or table sort.
- Reserve novelty for genuine differentiators, never for core navigation or form controls. Innovation in _plumbing_ costs trust.

### Hick's Law — More choices = slower decisions

Decision time grows with the number and complexity of options.
**Apply in SaaS:**

- One primary action per screen/section; demote the rest to secondary/tertiary styling or a "more" menu.
- Break long forms and onboarding into steps (wizard) rather than one wall of fields.
- Group and categorize menu items; collapse advanced/admin options behind "Advanced settings."
- Use smart defaults and recommended options ("Most popular," preselected plan) to shortcut decisions.
- Don't over-apply: hiding frequently used options behind menus hurts power users. Density is fine when every item is relevant to the task.

### Fitts's Law — Target size & distance govern speed

Time to hit a target is a function of its size and distance from the pointer.
**Apply in SaaS:**

- Make primary buttons large; make frequent and important targets bigger than rare ones.
- Place related actions near where the user's attention/cursor already is (e.g. inline row actions, context menus at click point).
- Exploit "magic" pixels: screen edges and corners are infinitely large targets (full-bleed sidebars, sticky bottom bars on mobile).
- Increase the clickable hit area beyond the visual icon (padding), so a 16px icon still has a ≥24px (ideally 44px) tappable region.
- Keep destructive actions _away_ from frequent ones to prevent misclicks; add spacing or confirmation.

### Miller's Law — Chunk information (~7±2, but really "chunk")

Working memory holds a limited number of items; group content into meaningful chunks.
**Apply in SaaS:**

- Chunk phone numbers, card numbers, IDs, and dates visually (e.g. `4242 4242 4242 4242`).
- Group form fields into labeled sections (Account / Billing / Notifications) instead of one long list.
- Limit top-level nav to a handful of clear categories; nest the rest.
- Don't weaponize "7" as a hard rule — the real lesson is _chunking and structure_, not an item cap. A well-structured table can show many rows.

### Aesthetic-Usability Effect — Pretty feels more usable

Users perceive aesthetically pleasing design as more usable and forgive minor issues.
**Apply in SaaS:**

- Invest in consistent spacing, type scale, alignment, and color discipline — it buys real tolerance and trust.
- Caveat: visual polish can _mask_ usability problems in testing. Validate with task success, not just "looks good." Don't let beauty excuse a broken flow.

### Von Restorff / Isolation Effect — The different one gets noticed & remembered

When multiple similar objects are present, the one that differs is most likely to be remembered.
**Apply in SaaS:**

- Give the single most important action visual weight (solid/filled primary button) while secondary actions stay subdued (outline/ghost/text).
- Highlight the recommended plan, the new feature, or a critical alert with contrast — but use isolation sparingly; if everything is highlighted, nothing is.
- Don't rely on color alone to isolate (see accessibility): pair with size, weight, position, or an icon.

### Doherty Threshold — Respond in under 400ms

Productivity soars and engagement holds when system response stays below ~400ms; both human and machine should not wait on each other.
**Apply in SaaS:**

- Give _immediate_ feedback on every interaction: button press states, optimistic UI updates, instant input echo.
- For operations >400ms, show progress: skeleton screens, spinners with context, progress bars; for >1s, show percent or step.
- Use optimistic updates (show the result immediately, reconcile in background) for likes, toggles, reorders, and saves.
- Perceived performance counts: load above-the-fold content first, lazy-load the rest, prefetch likely next pages.
- Skeletons beat spinners for content layouts because they communicate structure and reduce perceived wait.

### Gestalt: Proximity, Common Region, Similarity — Layout encodes relationships

- **Proximity:** things placed close together are perceived as related.
- **Common Region:** elements sharing a bounded area (card, panel, border, shared background) are perceived as a group.
- **Similarity:** elements that look alike (color, shape, size) are perceived as related/the same type.
  **Apply in SaaS:**
- Use spacing as your primary grouping tool: tighten space within a group, widen space between groups. Label spacing, not borders, does most of the work.
- Put a field's label close to _its_ input, and the input close to _its_ helper/error text; keep unrelated fields farther apart.
- Use cards/panels (common region) to bundle a settings cluster, a dashboard metric, or a list item's content.
- Style all clickable links one way, all primary buttons another (similarity) so type predicts behavior.

### Serial Position Effect — First and last are remembered best

Users best recall the first and last items in a series.
**Apply in SaaS:**

- Put the most important nav items at the start and end of menus; bury rarely-used ones in the middle.
- In a toolbar, anchor the key action at an end. In tables, lead with the identifying column and end with the actions column.

### Peak-End Rule — People judge an experience by its peak and its end

Memory of an experience is dominated by its most intense moment and how it ended, not the average.
**Apply in SaaS:**

- Engineer positive peaks: a delightful empty-state, a smooth first "aha" moment, a satisfying success confirmation.
- Nail endings: confident success states ("Invoice sent ✓"), clear completion screens, graceful logouts and offboarding.
- Minimize negative peaks: never end a flow on a raw error. Recover gracefully with a clear next step.

### Tesler's Law — Conservation of Complexity

Every system has irreducible complexity; the question is _who_ absorbs it — the user or the product.
**Apply in SaaS:**

- Absorb complexity into the product, not the user: smart defaults, auto-detection (timezone, currency, format), inference over interrogation.
- Don't ask the user for what you can compute or already know. Pre-fill, derive, and guess sensibly with an easy override.
- When complexity is essential, expose it progressively (advanced mode) rather than dumping it on everyone.

### Postel's Law (Robustness) — Be liberal in what you accept, conservative in what you send

Accept varied user input gracefully; produce predictable, well-formed output.
**Apply in SaaS:**

- Accept messy input: trim whitespace, accept phone/card numbers with or without spaces/dashes, parse multiple date formats, be case-insensitive on emails.
- Don't reject on format technicalities you can normalize. Validate intent, then format for the user.
- Give resilient, predictable output and clear feedback when input truly can't be understood.

### Zeigarnik Effect — Unfinished tasks nag (use it for momentum)

People remember and feel pulled toward incomplete tasks.
**Apply in SaaS:**

- Show setup/onboarding checklists with completed vs. remaining steps ("3 of 5 done").
- Use progress indicators on multi-step flows and profile completeness meters to drive completion.
- Surface "Continue where you left off" and draft-saved states. Don't manufacture anxiety — keep it helpful.

### Goal-Gradient Effect — Motivation rises near the finish

Effort increases as people get closer to a goal; artificial early progress helps.
**Apply in SaaS:**

- Show progress bars on wizards/checkouts; the visible "almost there" pulls users to finish.
- Give a head start (pre-complete step 1, or "20% done" on signup) to trigger the gradient earlier.
- Reduce remaining steps/fields as the goal nears; never add friction in the final stretch.

---

## 2. Nielsen's 10 Usability Heuristics

1. **Visibility of system status** — Always tell users what's happening. Show loading, saving ("Saved ✓" / "Saving…"), sync state, current page (active nav), selection counts, and which filters are applied. Never leave an action without acknowledgment.

2. **Match between system and the real world** — Use the user's language, not internal jargon or DB column names. "Trash," not "Soft-delete flag." Order things logically (calendar like a calendar). Money, dates, and units in the user's locale.

3. **User control and freedom** — Provide clear exits: Cancel, Back, Close, and especially **Undo** for destructive or bulk actions (prefer Undo toast over a blocking confirm dialog for reversible actions). Don't trap users in flows; let them escape modals via Esc and backdrop.

4. **Consistency and standards** — Same word for same thing everywhere; same component for same job. Follow platform conventions (Jakob's Law). One button hierarchy, one date picker, one toast system across the whole app. Internal + external consistency.

5. **Error prevention** — Prevent errors before they happen: disable/guard invalid actions, use constrained inputs (pickers, steppers, dropdowns) over free text, confirm destructive actions, warn on unsaved changes, validate inline before submit. Good defaults prevent whole error classes.

6. **Recognition rather than recall** — Don't make users remember; show options. Visible menus over memorized commands, recently-used and suggestions, autocomplete, inline format hints ("MM/DD/YYYY"), persistent labels (not placeholder-only). Keep needed info visible across steps.

7. **Flexibility and efficiency of use** — Serve novices and experts: keyboard shortcuts, bulk actions, command palette (Cmd/Ctrl-K), saved views/filters, templates, and the ability to customize. Accelerators must not clutter the path for beginners.

8. **Aesthetic and minimalist design** — Every extra element competes for attention. Remove or defer the non-essential; prioritize the primary task. Use progressive disclosure for advanced options. Whitespace and hierarchy over decoration.

9. **Help users recognize, diagnose, and recover from errors** — Error messages in plain language: say what went wrong, _why_, and _how to fix it_. No raw codes/stack traces to end users. Place the message next to the cause (field-level), use Von Restorff to make it noticeable, and offer a recovery action.

10. **Help and documentation** — Ideally usable without docs, but provide searchable help, contextual tooltips/(i) icons, inline guidance, and empty-state hints right where the task happens. Help should appear in a consistent location (WCAG 2.2 SC 3.2.6 Consistent Help).

---

## 3. Cognitive Load & Progressive Disclosure

Cognitive load = mental effort to use the interface. Three types: **intrinsic** (task's inherent difficulty), **extraneous** (load _you_ add via poor design — eliminate this), **germane** (productive learning). Goal: crush extraneous load so the user's brain is spent on their actual task.

**Reduce extraneous load:**

- Minimize choices and visible options per step (Hick's). One clear primary path.
- Reuse consistent patterns so users learn once (Jakob's, Consistency).
- Chunk and group (Miller's, Gestalt). Strong visual hierarchy so the eye knows where to go first.
- Offload memory to the screen: keep context visible, show summaries, autosave, breadcrumbs.
- Cut visual noise: limit fonts, colors, borders, and competing CTAs.

**Smart defaults (the highest-leverage tool):**

- Pre-select the safest/most common option; pre-fill from context (account data, locale, last used).
- Defaults should fit the majority while remaining easy to change. A good default removes a decision entirely.
- Detect rather than ask: timezone, language, currency, country from signals; confirm if it matters.

**Progressive disclosure:**

- Show core options first; reveal advanced ones on demand ("Show advanced," accordions, "More options," secondary screens).
- Staged disclosure for complex tasks (wizards/steppers) reduces per-screen load and leverages Goal-Gradient/Zeigarnik.
- Use tooltips and (i) popovers for explanations instead of permanent helper text walls.

**Sensible empty states (a first-impression peak — never show a blank void):**

- Explain what this area is for, why it's empty, and the single next action (a primary CTA).
- Offer a fast path: "Create your first project," sample/demo data, templates, or an import option.
- Use empty states for onboarding and education; make them encouraging, not dead ends.
- Distinguish "empty because new" from "empty because of a filter/search" (the latter offers "clear filters"), and from error/loading states.

---

## 4. Accessibility — WCAG 2.2 Essentials for SaaS

Why this matters: accessibility is an **ethical baseline** (≈15% of people have a disability), a **quality signal** (accessible apps are usually clearer, faster, more keyboard-efficient for everyone), and increasingly a **legal requirement** — the EU **European Accessibility Act (EAA)** is in force since **28 June 2025** (penalties up to €100,000 or ~4% of revenue; existing services have until 2030), and US **ADA** Title II/III case law plus DOJ rules treat web/app accessibility (commonly WCAG 2.1/2.2 AA) as required. Target **WCAG 2.2 Level AA**. Build it in; retrofitting is far costlier.

### Color & contrast

- **Body/normal text: ≥ 4.5:1** contrast against its background (WCAG 1.4.3).
- **Large text (≥ 24px, or ≥ 18.66px/14pt bold): ≥ 3:1** (1.4.3).
- **Non-text — UI components & meaningful graphics: ≥ 3:1** — input borders, button edges, icons, focus rings, chart segments, toggles (WCAG 1.4.11 Non-text Contrast).
- Check contrast in _all_ states (hover, disabled-but-readable, dark mode). Don't put text on busy images without a scrim.
- Disabled controls are exempt from contrast minimums, but if users must _read_ them, keep them legible.

### Don't rely on color alone (WCAG 1.4.1 Use of Color)

- Never encode meaning by color only. Pair color with **text, icon, pattern, or shape**.
- Required fields: add a `*` and/or "(required)" text, not just a red label.
- Errors: icon + message + color, not red border alone. Status chips: icon + label, not just green/red dot.
- Charts: use labels, direct annotations, patterns/dashes, or distinct shapes — not color-only legends.

### Visible focus indicators (WCAG 2.4.7; 2.2 adds 2.4.11 Focus Not Obscured & 2.4.13 Focus Appearance)

- **Never** `outline: none` without a replacement. Every interactive element needs a clearly visible focus state.
- Focus indicator should be ≥ 3:1 contrast against adjacent colors and reasonably thick (2.4.13 wants an area ≥ a 2px-thick perimeter of the control).
- Use `:focus-visible` to show rings for keyboard users without distracting mouse users.
- **2.4.11 Focus Not Obscured:** ensure focused elements aren't hidden behind sticky headers, footers, or cookie/chat widgets — scroll-margin and z-index matter.

### Full keyboard operability (WCAG 2.1.1 Keyboard, 2.1.2 No Keyboard Trap)

- Everything doable with a mouse must be doable with the keyboard: Tab/Shift-Tab to move, Enter/Space to activate, Arrow keys within composite widgets (menus, tabs, radio groups, listboxes), Esc to close overlays.
- No keyboard traps — focus must be able to leave any component.
- Manage focus on dynamic UI: when opening a modal, move focus into it and **trap focus within it** until closed; on close, **return focus** to the trigger. Move focus to newly revealed content / error summaries.
- Provide a **"Skip to main content"** link as the first focusable element.
- **2.5.7 Dragging Movements:** any drag interaction (reorder, slider, kanban) must have a single-pointer/keyboard alternative (e.g. move buttons, number input).

### Logical focus & reading order (WCAG 2.4.3, 1.3.2)

- DOM order = visual/reading order. Don't reorder visually with CSS in a way that breaks tab sequence.
- Avoid positive `tabindex`; use `tabindex="0"` to include custom controls and `-1` to remove from tab order while keeping programmatic focus.

### Semantic HTML & landmarks (WCAG 1.3.1, 4.1.2)

- Prefer native elements: `<button>` for actions, `<a href>` for navigation, `<input>/<select>/<textarea>`, `<table>` for tabular data. Native = free keyboard, focus, and semantics.
- Use landmarks: `<header>`, `<nav>`, `<main>` (one per page), `<aside>`, `<footer>`. One `<h1>` per page; don't skip heading levels — they form the screen-reader outline.
- A `<div>` with a click handler is **not** a button. If you must, add `role`, `tabindex="0"`, and key handlers — but just use `<button>`.

### Accessible names & labels (WCAG 4.1.2, 2.5.3 Label in Name)

- Every control needs an accessible name. Icon-only buttons need `aria-label` (e.g. `aria-label="Delete row"`).
- Visible label text should be _included in_ the accessible name (2.5.3) so voice-control users can say what they see.
- Images: meaningful `alt`; decorative images `alt=""`. Don't caption "image of."

### Forms — labels & error association (WCAG 3.3.1, 3.3.2, 1.3.1)

- Every field has a real `<label for>` (or wraps the input). **Placeholders are not labels** — they vanish on input and fail contrast.
- Group related controls with `<fieldset>`/`<legend>` (radios, checkboxes, address blocks).
- Associate help text and errors via `aria-describedby`; mark invalid fields with `aria-invalid="true"`.
- On submit error: list errors, link each to its field, move focus to the summary or first error. Errors must say how to fix (3.3.3 Error Suggestion).
- **2.2 SC 3.3.7 Redundant Entry:** don't force re-entering info already given in the same flow — prefill or offer "same as above."
- **2.2 SC 3.3.8 Accessible Authentication:** don't require remembering passwords/solving puzzles/transcription as the only path — allow paste, password managers, copy, and avoid cognitive-test-only logins.

### ARIA basics — and "no ARIA is better than bad ARIA"

- **First rule of ARIA: don't use ARIA if a native element does the job.** Bad ARIA actively breaks screen readers; native HTML is safer.
- Use ARIA to fill gaps: `aria-expanded` on disclosure/menu triggers, `aria-current="page"` on active nav, `aria-controls`, `role="dialog"` + `aria-modal="true"` + labelled title on modals.
- **Live regions:** announce async updates with `aria-live="polite"` (toasts, autosave, search result counts) or `assertive` for urgent errors. Toasts that disappear must be announced and ideally dismissible/reachable.
- Don't override native roles (no `role="button"` on a `<button>`); don't put interactive elements inside elements with conflicting roles. Hide purely decorative things with `aria-hidden="true"` (never on focusable content).

### Target sizes (WCAG 2.2 SC 2.5.8 Target Size (Minimum))

- Interactive targets **≥ 24×24 CSS px** (AA minimum), with spacing exceptions. **44×44 px is the recommended/ideal** (matches WCAG 2.5.5 AAA and Apple/Android guidance) for primary touch targets.
- Expand hit area with padding so small icons still meet the minimum; keep adjacent targets spaced to avoid mis-taps.

### Motion (WCAG 2.3.3 Animation from Interactions; 2.2.2 Pause/Stop/Hide)

- Respect `@media (prefers-reduced-motion: reduce)`: disable or strongly reduce non-essential animation, parallax, autoplaying motion, and large transitions.
- No content that flashes more than 3×/second (2.3.1 — seizure risk).
- Auto-advancing/animated/auto-updating content (carousels, tickers) must be pausable/stoppable and shouldn't move faster than readable.
- Keep essential motion (e.g. a loading spinner) but make decorative motion opt-out.

### Screen-reader considerations

- Test with a real screen reader (VoiceOver on macOS/iOS, NVDA on Windows) and keyboard-only — automated tools catch ~30–40% of issues.
- Ensure a logical heading outline, descriptive link text ("View invoice" not "click here"), and announced dynamic changes (live regions, focus moves).
- Don't convey info only visually (position, color, shape) without a text equivalent.

### Accessible data tables (common in SaaS dashboards)

- Use real `<table>` with `<thead>`, `<tbody>`, `<th scope="col">` / `<th scope="row">`. Add `<caption>` or an `aria-label` describing the table.
- Avoid faking tables with divs unless you fully replicate semantics with ARIA grid roles (hard — prefer native).
- Sortable columns: indicate state with `aria-sort` and keep sort controls keyboard-operable, with a non-color sort indicator (arrow icon).
- For huge/virtualized tables, ensure keyboard navigation and that off-screen rows are still reachable or paginated accessibly.

---

## 5. Quick Pre-Ship Checklist

- [ ] One clear primary action per screen; secondary actions visually demoted (Von Restorff, Hick's).
- [ ] Every action gives feedback < 400ms; long ops show skeletons/progress (Doherty).
- [ ] Conventional layout & component patterns; no reinvented core controls (Jakob's, Consistency).
- [ ] Forms: real labels, inline + summarized errors with fixes, smart defaults, no placeholder-only labels.
- [ ] Empty states explain + offer a first action; loading/error/empty states all distinct.
- [ ] Undo/cancel for destructive & bulk actions; Esc closes modals; focus trapped + returned.
- [ ] Keyboard-only pass: tab order logical, skip link, no traps, visible `:focus-visible` rings.
- [ ] Contrast: text ≥ 4.5:1, large/UI ≥ 3:1; never color-alone for meaning.
- [ ] Targets ≥ 24px (aim 44px); adequate spacing.
- [ ] Semantic HTML + landmarks + one h1; ARIA only where native HTML falls short.
- [ ] `prefers-reduced-motion` respected; no >3 flashes/sec; carousels pausable.
- [ ] Tested with screen reader + keyboard, not just an automated scanner.

---

## Sources

- Laws of UX — Jon Yablonski: https://lawsofux.com/
- Doherty Threshold — Laws of UX: https://lawsofux.com/doherty-threshold/
- NN/g — 10 Usability Heuristics for User Interface Design: https://www.nngroup.com/articles/ten-usability-heuristics/
- NN/g — Aesthetic-Usability Effect: https://www.nngroup.com/articles/aesthetic-usability-effect/
- NN/g — Progressive Disclosure: https://www.nngroup.com/articles/progressive-disclosure/
- NN/g — Minimizing Cognitive Load: https://www.nngroup.com/articles/minimize-cognitive-load/
- NN/g — The Peak-End Rule: https://www.nngroup.com/articles/peak-end-rule/
- NN/g — Empty States: https://www.nngroup.com/articles/empty-state-interface-design/
- W3C WAI — What's New in WCAG 2.2: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- W3C — Understanding SC 1.4.3 Contrast (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C — Understanding SC 1.4.11 Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- W3C — Understanding SC 1.4.1 Use of Color: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- W3C — Understanding SC 2.4.7 Focus Visible: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
- W3C — Understanding SC 2.4.11 Focus Not Obscured (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- W3C — Understanding SC 2.4.13 Focus Appearance: https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- W3C — Understanding SC 2.5.7 Dragging Movements: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- W3C — Understanding SC 2.5.8 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- W3C — Understanding SC 3.3.7 Redundant Entry: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
- W3C — Understanding SC 3.3.8 Accessible Authentication (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
- W3C — Understanding SC 3.2.6 Consistent Help: https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html
- W3C WAI-ARIA Authoring Practices Guide (APG): https://www.w3.org/WAI/ARIA/apg/
- W3C — Using ARIA / "No ARIA is better than Bad ARIA": https://www.w3.org/TR/using-aria/
- W3C WAI — Forms Tutorial: https://www.w3.org/WAI/tutorials/forms/
- W3C WAI — Tables Tutorial: https://www.w3.org/WAI/tutorials/tables/
- MDN — prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- MDN — :focus-visible: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
- European Accessibility Act (official EU page): https://employment-social-affairs.ec.europa.eu/policies-and-activities/social-protection-social-inclusion/persons-disabilities/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en
- ADA.gov — Guidance on Web Accessibility and the ADA: https://www.ada.gov/resources/web-guidance/
