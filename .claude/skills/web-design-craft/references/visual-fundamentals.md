# Visual Fundamentals

Read this when you are designing or building any web/SaaS UI (dashboards, data tables, forms, admin tools) and need the timeless visual rules — spacing, type, color, hierarchy, depth, finishing — that make a non-designer's interface instantly look professional. These are concrete, applyable rules, not theory.

## Table of contents

1. [The meta-rule: constrain everything to a system](#the-meta-rule-constrain-everything-to-a-system)
2. [Spacing & layout](#spacing--layout)
3. [Typography](#typography)
4. [Color](#color)
5. [Visual hierarchy](#visual-hierarchy)
6. [Depth & elevation](#depth--elevation)
7. [Borders, radius & finishing details](#borders-radius--finishing-details)
8. [Pre-ship checklist](#pre-ship-checklist)
9. [Sources](#sources)

---

## The meta-rule: constrain everything to a system

Amateur UIs use arbitrary values (`margin: 13px`, `#3a7bd2`, `font-size: 15px` chosen ad hoc). Professional UIs pick every value from a small predefined set. **The single highest-leverage habit: never invent a value inline — always choose from a scale.** Define spacing, type, color, radius, and shadow scales _before_ building, then compose from tokens.

Why it works: a constrained palette forces relationships to be visually obvious (sizes/spaces differ by enough to read as "different"), kills the death-by-a-thousand-near-misses look, and makes the whole UI feel like one designer made it.

Defaults to start every project (Tailwind-compatible):

- Spacing: `4 8 12 16 24 32 48 64 96 128`
- Type: `12 14 16 18 20 24 30 36 48 60`
- Gray: 9–10 steps (50→900)
- Radius: `0 4 6 8 12 9999`
- Shadow: 5 elevation levels
- Weights: 2–3 only (e.g. 400 / 500 / 600 or 700)

---

## Spacing & layout

### The 8pt grid + 4pt subgrid

Base unit = 8px; allow 4px as a half-step for fine adjustments (icon gaps, dense tables). Every margin, padding, gap, width, and height should be a multiple of 4, ideally 8. This keeps elements aligning to an invisible grid and renders crisply at 1x/2x.

Spacing scale (use these, nothing between):

```
4   8   12   16   24   32   48   64   96   128
0.5 1   1.5  2    3    4    6    8    12   16   (×8 / rem at 16px base)
```

Notice the scale **grows non-linearly** (roughly ×1.5). Linear scales (8,16,24,32,40,48…) give you too many near-identical large values and not enough distinction. The gaps between adjacent steps should be large enough that a wrong choice looks obviously wrong — that is the point.

Rule: if 16px feels too tight and 24px too loose, **do not reach for 20px** — re-examine the layout; one of the two is correct. Constraint > precision.

### Whitespace is a tool, not leftover space

- Start with too much whitespace, then remove. Beginners cram; pros give elements room to breathe.
- Don't fill the screen edge-to-edge just because space exists. Generous padding signals quality and calm.
- Whitespace defines grouping more cheaply than borders or boxes (see proximity below).

### Proximity = relationship (the most important spacing rule)

Space communicates which things belong together. **Inner spacing (within a group) must be smaller than outer spacing (between groups).**

Do / Don't — a form field:

```
DON'T (equal gaps → ambiguous)         DO (tight label, loose between fields)
Label                                  Label
16px                                   6px
[ input ]                              [ input ]
16px                                   24px
Label                                  Label
16px                                   6px
[ input ]                              [ input ]
```

Same idea for a card: title→body 8px, body→meta 4px, card→card 24px. If a label looks like it belongs to the field _below_ it, your inner/outer ratio is wrong.

### Layout grids, columns & content width

- Use a 12-column grid for page layout (divisible by 2/3/4/6 → flexible spans). Gutters from the spacing scale (16 or 24px typical).
- **Max line/content width matters.** Don't let text or forms stretch full-width on large screens. Cap reading containers at ~`60–75ch` (≈640–760px); cap app content shells around 1200–1280px, then center.
- Don't force elements to be the same width just because they're in a row. A form field and its button can size to their content; a sidebar can be fixed (e.g. 240/280px) while main content is fluid.
- Give every element a **max-width** so it degrades gracefully — fluid down, capped up.

### Alignment

- Establish few alignment lines and stick to them; every new left/right edge is visual noise. Align labels, inputs, and headings to a shared left edge.
- Prefer left-aligned text for LTR reading. Center only short, isolated text (empty states, hero, single-line CTAs). Never center long paragraphs.
- **Optical vs mathematical alignment:** the math is not always right to the eye.
  - Icons with a play triangle, or asymmetric shapes, need nudging to _look_ centered.
  - A button with a leading icon needs slightly less padding on the icon side than the text side.
  - Circular avatars/badges often need to be a hair larger than square ones to read as equal weight.
  - Trust your eye over the pixel value; align optically.

### Density

Density is a deliberate choice, not an accident. Marketing pages = airy (low density). Data tools = compact (high density) so users see more without scrolling. Pick a density target per surface and apply it consistently — don't mix a cramped table with a balloon-spaced toolbar.

### SaaS application

- **Define a spacing token set and forbid raw px** in components. Dashboards die from inconsistent gutters between widgets — one `gap` token (e.g. 24px) for the dashboard grid fixes most of it.
- **Data tables:** row height from the 8pt grid — comfortable 48px, default 40px, compact 32px. Cell padding 12–16px horizontal, 8px vertical. Offer a density toggle (comfortable/compact) by swapping row-height + padding tokens.
- **Forms:** vertical rhythm — 6–8px label→input, 20–24px between fields, 32–40px between sections. Group related fields with extra space + an optional section heading rather than boxes.
- **App shell:** fixed sidebar (240–280px), top bar (56–64px), content max-width ~1200–1280px centered with 24–32px page padding. Keep these as layout tokens.
- Don't waste a 1440px screen on a 1440px-wide table of 6 columns — cap width and left-align, or the eye travels too far between columns.

---

## Typography

### Build a constrained type scale (hand-picked, not pure ratio)

Pure modular ratios (1.25, 1.333…) generate ugly fractional values and too many sizes for UI work. **Hand-pick a scale** of rounded values you'll actually use:

```
12  14  16  18  20  24  30  36  48  60   (px)
```

- 16px = body default (never below 14px for primary body text; 12–13px only for secondary/meta/captions).
- Most app UIs need only ~5–6 of these. Marketing pages use the larger end for impact.
- Dashboards/data tools want **lower contrast** between steps (e.g. 14/16/20/24) — too-large headings waste vertical space. Landing pages want **high contrast** (16 body vs 48–60 hero).

### Line-height (leading): inverse to size

- Body / small text: **1.5–1.6** (`16px → ~24px`). Lands on the 8pt grid and aids readability.
- Subheads ~1.3–1.4.
- Headings / large display: **1.1–1.25** (tighter; big text needs less leading or it floats apart).
- Rule of thumb: smaller text + longer lines → more line-height; larger text + shorter lines → less.

### Measure (line length)

Keep body text **45–75 characters per line** (~`60ch`, ~20–35em). Too long = the eye loses its place; too short = choppy. Set `max-width: 65ch` on prose containers. This single rule fixes most "wall of text" readability problems.

### Weight for hierarchy (limit to 2–3)

- Use weight, not just size, to create emphasis. Body 400, emphasis/labels 500, headings 600–700.
- **Don't go below 400 for body text**; thin weights (100–300) are illegible at small sizes and on low-quality screens. Reserve light weights for large headings only.
- Limit yourself to 2–3 weights total. More weights = muddier hierarchy.

### Letter-spacing (tracking)

- Body text: leave default (0). The font is already tuned.
- All-caps labels/overlines: add **+0.05em to +0.1em** tracking — caps need air.
- Large/display headings: tighten slightly, **−0.01em to −0.02em**, for a refined look.

### Color & de-emphasis for text (do this with the gray scale, not opacity over images)

Three text levels, all meeting contrast: primary (gray-900), secondary (gray-600/700), muted/placeholder (gray-500). Build hierarchy with size + weight + gray level, _then_ stop adding sizes.

### Font choice

- **System font stack** is a professional, zero-latency default:
  ```css
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  ```
  Or Inter, which is purpose-built for UI and pairs well with the scale above.
- If using a web font, pick a neutral sans with **5+ weights and good legibility at small sizes** (Inter, IBM Plex Sans, Source Sans, system UI). Optimize for legibility over personality in tools.
- Pairing: safest is **one family, multiple weights/sizes**. If pairing two families, pick ones that differ enough to be clearly intentional (e.g. a distinctive display serif for headings + neutral sans for body) and share similar x-height.

### Numeric / tabular figures (critical for data UIs)

By default many fonts use _proportional_ figures (each digit a different width) so numbers in a column don't align and visibly jitter. For any column of numbers, money, IDs, timestamps, or live-updating counters, enable **tabular (monospaced) figures**:

```css
.numeric {
  font-variant-numeric: tabular-nums; /* or font-feature-settings: "tnum" 1; */
}
```

Right-align numeric columns so decimals/units line up. Use `slashed-zero` for IDs/codes where 0 vs O matters.

### SaaS application

- **Tables:** body 14px, header labels 12–13px uppercase or 12px medium gray-600, **tabular-nums on every numeric column, right-aligned.** Row text gray-900, secondary cell text gray-500.
- **Forms:** label 14px/500, input text 14–16px (16px on mobile avoids iOS zoom-on-focus), helper/error 12–13px.
- **Dashboards:** big-number stat cards can use 30–36px for the metric, 12–14px gray-500 for the label — one of the few places large type earns its keep in an app.
- Keep the hierarchy shallow (2–3 type sizes per screen). Apps lose to over-varied type, not under.

---

## Color

### Build the palette before you build the UI

Picking colors one-at-a-time as needs arise is _the_ classic amateur mistake → inconsistent, muddy palette. Define the full system up front.

A complete palette =

1. **Grays/neutrals — 8 to 10 steps.** The workhorses: text, backgrounds, borders, dividers, disabled states. You'll use these more than any color. Beginners ship too few grays and end up faking shades with opacity. Need near-white → near-black with even perceptual steps.
2. **One primary** — brand/action color, **5–10 steps** (light tints for backgrounds/hover-fills, mid for buttons & links, dark for hover/active/text-on-light). 9 shades is a good sweet spot.
3. **Semantic colors** — success (green), warning (amber/yellow), error (red), info (blue) — each needs ~5–10 steps too (you'll need a light bg, a mid for icon/border, a dark for text).
4. Optionally 1 accent/secondary for charts or highlights.

Step naming: `50 100 200 300 400 500 600 700 800 900` (50 = lightest, 500 = base, 900 = darkest). Provide an `950` if you do dark mode.

### Use HSL or OKLCH, not hex, to reason about color

- HSL lets you build a ramp by holding hue and varying lightness/saturation.
- **OKLCH is the modern best choice** — it's _perceptually uniform_, so equal lightness steps _look_ equally spaced (HSL lightness lies: HSL 50% yellow looks far brighter than 50% blue). Generate ramps by incrementing the L value:
  ```css
  --primary-500: oklch(0.62 0.17 256);
  --primary-600: oklch(0.55 0.17 256); /* lower L = darker, same hue */
  --primary-400: oklch(0.7 0.15 256); /* lighter, slightly less chroma */
  ```
  Browser support is universal (Chrome/Edge/Firefox/Safari). It's the color format mandated by the W3C Design Tokens spec.
- **Perceived brightness:** as you darken a ramp, also rotate hue slightly and tweak chroma to avoid dull, muddy mids — bright colors lighten toward warmer/cooler hues at the extremes. OKLCH makes this controllable; if hand-tuning HSL, lower saturation near the light end and raise it in the mids.

### Don't make grays truly neutral — tint them

Pure gray (`#808080`, chroma 0) looks dead. Give neutrals a subtle tint by sharing a hue with your brand (a few degrees of chroma in OKLCH, or a slight S in HSL). Cool-blue-tinted grays read modern/techy; warm grays read soft/editorial. Pick one temperature and apply across all neutrals.

### The 60-30-10 rule

Balance the composition: **~60% dominant** (usually a neutral/background), **~30% secondary** (surfaces, secondary text, supporting UI), **~10% accent** (your primary — buttons, links, key highlights). The accent is rare _by design_; that scarcity is what makes a primary button pop. If primary color is everywhere, nothing stands out.

### Saturation discipline

Beginners use too-saturated colors everywhere → garish, tiring. Pros:

- Reserve high saturation for small, important elements (primary CTA, active state).
- Use desaturated/light tints for large areas (page backgrounds, section fills, banners).
- For colored backgrounds with text, **don't switch text to gray** — pick a same-hue color with lower lightness/higher-or-lower saturation so it harmonizes (e.g. dark-green text on a light-green success banner, not gray text).

### Accessible contrast (WCAG 2.2 AA — non-negotiable)

- **Body text: ≥ 4.5:1** against its background.
- **Large text (≥24px, or ≥18.66px bold): ≥ 3:1.**
- **UI components & graphics** (input borders, focus rings, icons, chart lines, toggles): **≥ 3:1** (SC 1.4.11 Non-text Contrast).
- AAA (stricter, for body-heavy reading): 7:1 normal / 4.5:1 large.
- Don't rely on color alone to convey state (color-blind users) — pair error-red with an icon/text, success-green with a check.
- Verify with a contrast checker; "looks fine on my monitor" is not a measurement. Mid-gray placeholder text on white (`gray-400`) frequently fails — check it.

### Color for state

Map states to semantic ramps consistently:

| State   | bg       | border/icon | text          |
| ------- | -------- | ----------- | ------------- |
| success | green-50 | green-500   | green-700/800 |
| warning | amber-50 | amber-500   | amber-800     |
| error   | red-50   | red-500     | red-700/800   |
| info    | blue-50  | blue-500    | blue-700/800  |

Interactive states from the primary ramp: default `500`, hover `600`, active/pressed `700`, focus ring `500 @ 40%` or a 3:1 outline, disabled = gray + reduced contrast (not just opacity over a busy bg).

### SaaS application

- **Keep apps mostly neutral.** A great dashboard is 90% grays + small doses of color for actions and status. Resist coloring whole rows/cards — use a colored dot, badge, or left-border accent instead.
- **Status badges/pills:** semantic light-bg + dark-text from the same ramp (e.g. `green-50` bg, `green-700` text). Consistent across the whole app.
- **Charts:** use a curated categorical sequence with similar perceived brightness (OKLCH equal-L) so no single series dominates; keep gridlines/axes at gray-200/300 (3:1 against bg).
- **Dark mode:** don't invert. Build a parallel neutral ramp; surfaces get _lighter_ as they rise (elevation by lightness, since shadows vanish on dark). Desaturate accent colors slightly so they don't vibrate on dark backgrounds.

---

## Visual hierarchy

Hierarchy = making important things look important and secondary things recede, so users grasp structure before reading a word.

### Use all four levers, not just size

Beginners reach only for font-size. Pros combine:

1. **Size** — bigger = more important (but it's the bluntest tool; use sparingly).
2. **Weight** — 600/700 vs 400 creates emphasis without taking space. Often better than size in dense UIs.
3. **Color/contrast** — gray-900 vs gray-500 vs gray-400. De-emphasizing secondary text does as much work as emphasizing primary.
4. **Spacing** — isolation and proximity. A well-spaced element reads as important without being bigger or bolder.

Example — a stat card, no size change needed:

```
$24,500     ← gray-900, weight 600, 30px
Revenue     ← gray-500, weight 400, 13px   (label de-emphasized, not the number enlarged)
↑ 12%       ← green-600, weight 500, 13px
```

### Emphasis by de-emphasis

When everything competes, nothing wins. Often the fix isn't to make the hero bigger — it's to **mute everything around it** (lower contrast, lighter weight, more space). Secondary actions become text/ghost buttons; metadata goes gray-500; labels shrink. Make primary content powerful _by contrast_.

### Don't use gray for secondary text on colored backgrounds

On a colored surface, "secondary" = same hue, lower contrast — not gray (gray on color looks washed-out/dirty).

### Establish one clear primary action per view

One solid/filled primary button. Secondary actions = outline or ghost. Tertiary = plain text link. Two equally-loud buttons side by side = no hierarchy.

### The squint test (your fastest QA)

Squint (or blur) at the screen until text is illegible. The elements that still stand out are your hierarchy. If the wrong thing pops — or everything is uniformly gray mush — fix it. Rigorous version: screenshot → grayscale → 5px Gaussian blur; whatever remains visible is what users see first.

### SaaS application

- **Tables:** the data is the hierarchy. De-emphasize chrome — header labels gray-500/12px, gridlines gray-200, row text gray-900. The primary key column can be weight-500; everything else 400. Don't bold whole rows.
- **Dashboards:** one hero metric per card, large + dark; supporting numbers small + gray. Card titles are _labels_ (small, muted), not headlines.
- **Toolbars/headers:** primary action = filled button (top-right convention); filters/secondary = ghost/outline. Don't render five filled buttons.
- **Forms:** the submit button is the only loud element; "Cancel" is a ghost/text button. Field labels are quiet (gray-700/500), inputs are where the contrast lives.
- Run the grayscale-blur test on every dense screen — it catches "everything is gray" instantly.

---

## Depth & elevation

Depth tells users what floats above the surface (menus, modals, popovers), what's interactive, and what's flat background. Use it deliberately and subtly.

### Shadows as a 5-level elevation system

Define a shadow scale; each level = a height. Higher elements cast larger, softer, more-offset shadows. ~5 levels is plenty:

```css
--shadow-xs: 0 1px 2px rgb(16 24 40 / 0.05); /* subtle lift: inputs, cards */
--shadow-sm: 0 1px 3px rgb(16 24 40 / 0.1), 0 1px 2px rgb(16 24 40 / 0.06);
--shadow-md:
  0 4px 8px rgb(16 24 40 / 0.1), 0 2px 4px rgb(16 24 40 / 0.06); /* dropdowns, popovers */
--shadow-lg: 0 12px 16px rgb(16 24 40 / 0.1), 0 4px 6px rgb(16 24 40 / 0.05); /* modals */
--shadow-xl: 0 24px 48px rgb(16 24 40 / 0.18); /* dialogs over backdrop */
```

### Layered / realistic shadows

Real shadows aren't a single blur. **Stack two (or more) shadows:** one tight, dark, low-offset (the contact/ambient shadow) + one larger, softer, more-offset (the cast shadow). This reads far more realistic than one `0 4px 6px`. Note the examples above each have two layers.

- Light comes from **above** → shadows offset **downward** (positive Y), never upward.
- Tint the shadow toward your neutral hue / dark-blue rather than pure black (`rgb(16 24 40)` not `#000`); pure-black shadows look heavy and gray-muddy.
- Keep shadow color consistent across the scale; only size/blur/opacity change with height.

### Borders vs shadows vs background — three ways to separate

You don't always need a shadow. To distinguish a region from its surroundings, pick the lightest tool that reads:

1. **Background color difference** — e.g. white card on gray-50 page. Cleanest, flattest, modern. Great for cards in a grid.
2. **Border** — `1px solid gray-200`. Crisp, low-emphasis, good for tables/inputs and when elements sit on the same background.
3. **Shadow** — implies elevation/floating. Reserve for things that actually float (menus, modals, sticky bars) or for a subtle hover-lift.

Don't combine all three on one element (border + heavy shadow + bg) — pick one, maybe two. A flat card on a tinted background with no border or shadow often looks the most refined.

### Flat vs subtle depth

Current best practice = **mostly flat with restrained, purposeful depth.** Use elevation to communicate _function_ (this menu floats above content), not decoration. Avoid skeuomorphic heavy bevels/gradients. A faint shadow on hover to signal "interactive/draggable" is a great, subtle use.

### SaaS application

- **Layering convention:** page (0) < cards/surface (xs–sm) < sticky headers/toolbars (sm) < dropdowns/popovers (md) < modals (lg–xl). Make it a fixed map so elevation is meaningful, not random.
- **Tables:** separate rows with `1px gray-100/200` dividers, not shadows. A sticky header gets a subtle bottom shadow only when content scrolls under it.
- **Cards in a dashboard grid:** prefer white-on-gray-50 + `1px gray-200`, or `shadow-sm`. Don't give every card a big drop shadow — it looks like floating clutter.
- **Modals/drawers:** `shadow-xl` + a `rgb(0 0 0 / 0.4–0.5)` backdrop to pull focus.
- **Dark mode:** shadows are nearly invisible — convey elevation with **lighter surface colors** (raised = lighter gray) plus optional subtle borders.

---

## Borders, radius & finishing details

The details that separate "fine" from "polished." Restraint is the theme.

### Consistent radius scale

Pick a small set and apply by component role:

```
0      sharp (tables, full-bleed sections)
4px    inputs, small buttons, badges, tags
6–8px  cards, buttons, dropdowns, modals
12px+  large feature cards, marketing surfaces
9999px pills, avatars, toggles, circular icon buttons
```

- **Pick one personality and commit:** sharp (0–4px) = serious/technical/data-dense; rounded (8–12px) = friendly/consumer. Don't mix sharp inputs with very-round cards.
- **Nested radius rule:** an inner element's radius should be ≈ outer radius − padding, so corners stay concentric. A `12px` card with `8px` inner padding → inner element `~4px`, not another `12px`.
- A button and the input next to it should share the same radius.

### Border colors — use contrast, not just "gray"

- Default UI border on white: `gray-200/300` (light, low-emphasis). For a border that should be _visible_ (input outline, focus), step darker for the needed 3:1 contrast.
- **On colored/dark backgrounds, don't reuse your light gray border.** Instead use a semi-transparent black or white (`rgb(0 0 0 / 0.1)` on light surfaces, `rgb(255 255 255 / 0.12)` on dark) so the border adapts to whatever it's on.
- Tint borders toward your neutral hue (same as grays) — never pure `#000`/`#ccc` guesses.
- Focus rings must hit **3:1** against the adjacent color and be clearly visible (2px ring/outline + offset). Don't remove outlines without replacing them.

### Dividers

- Use the lightest line that does the job: `1px gray-100/200`. A divider should whisper.
- Better than a divider: more whitespace. Reach for a line only when space alone doesn't group/separate clearly (e.g. dense table rows, list items).
- Don't box everything. Replacing borders/boxes with **spacing + a subtle background** usually looks cleaner ("de-clutter by removing borders").

### The value of restraint (finishing pass)

- **Reduce borders.** Every line is visual noise; delete the ones not doing real work.
- **One radius personality, one border treatment, one shadow scale, 2–3 weights, 2–3 emphasis colors.** Consistency reads as competence.
- Accent with a thin colored top/left border on a card or a colored left-border on an active nav item instead of filling whole regions with color.
- Align icons optically with their text; match icon stroke weight to text weight; size icons to the line-height (16–20px next to 14–16px text).
- Snap every value to a token before shipping.

### SaaS application

- **Tables:** sharp or 4px outer radius; horizontal row dividers `gray-100/200` only (drop vertical gridlines unless data demands them); sticky header with a `gray-200` bottom border. No per-cell borders — they create a busy spreadsheet look.
- **Inputs:** 4–6px radius, `gray-300` border (≥3:1), `primary-500` border + ring on focus, `red-500` on error. Keep all form controls the same radius and border treatment.
- **Cards/panels:** 8px radius, `1px gray-200` _or_ `shadow-sm` (not both), `gray-50` page behind white cards.
- **Nav:** active item = `primary-50` bg + `primary-700` text + optional 2–3px primary left-border; inactive = gray-600, hover gray-100 bg. Consistent radius on every nav pill.

---

## Pre-ship checklist

- [ ] Every spacing value comes from the scale (4/8/12/16/24/32/48/64…). No stray `13px`/`20px`.
- [ ] Inner spacing < outer spacing for every group (labels hug their inputs).
- [ ] Reading/content width capped (text ≤ ~70ch; shell ≤ ~1280px), centered.
- [ ] ≤ 6 type sizes, ≤ 3 weights on screen; body ≥ 14px, line-height ~1.5.
- [ ] Numeric columns use `tabular-nums` and are right-aligned.
- [ ] Palette = 8–10 grays (tinted) + 1 primary ramp + 4 semantic ramps; built in OKLCH/HSL.
- [ ] Primary color is rare (~10%); UI is mostly neutral.
- [ ] All text ≥ 4.5:1 (large 3:1); borders/icons/focus ≥ 3:1; state never color-only.
- [ ] Squint/grayscale-blur test: the right element stands out; the rest recedes.
- [ ] One primary action per view; secondary actions are ghost/outline.
- [ ] One shadow scale used for real elevation; no element has border + heavy shadow + bg all at once.
- [ ] One radius personality; nested radii concentric; borders tinted, not pure gray/black.
- [ ] Borders/dividers minimized — removed where spacing already separates.

---

## Sources

- [Refactoring UI — book summary (S. Lavoie)](https://www.sglavoie.com/posts/2023/09/09/book-summary-refactoring-ui/) — distilled spacing, type, gray/weight/shadow counts, line-length rules from Adam Wathan & Steve Schoger.
- [Refactoring UI — book summary (alt index)](https://www.sglavoie.com/posts/book-summary-refactoring-ui/)
- [Notes: Refactoring UI (Mohit Khare)](https://mohitkhare.me/blog/notes-refactoring-ui/)
- [Refactoring UI — an essential guide (Bootcamp/Medium)](https://medium.com/design-bootcamp/refactoring-ui-an-essential-guide-72014f1d77a4)
- [The Comprehensive 8pt Grid Guide (Vitsky, The Startup)](https://medium.com/swlh/the-comprehensive-8pt-grid-guide-aa16ff402179)
- [Designing in the 8pt grid system (Bootcamp/Medium)](https://medium.com/design-bootcamp/designing-in-the-8pt-grid-system-f3c1183ea6e8)
- [Spacing best practices — 8pt grid, internal ≤ external (Cieden)](https://cieden.com/book/sub-atomic/spacing/spacing-best-practices)
- [Space, grids, and layouts (DesignSystems.com)](https://www.designsystems.com/space-grids-and-layouts/)
- [Typography guides (DesignSystems.com)](https://www.designsystems.com/typography-guides/)
- [A Deep Dive on Typescales (IBM Design / Medium)](https://medium.com/design-ibm/a-deep-dive-on-typescales-16c7b1473d83)
- [Modular scale — Every Layout](https://every-layout.dev/rudiments/modular-scale/)
- [More Meaningful Typography — A List Apart](https://alistapart.com/article/more-meaningful-typography/)
- [OKLCH in CSS: consistent, accessible color palettes (LogRocket)](https://blog.logrocket.com/oklch-css-consistent-accessible-color-palettes)
- [OKLCH color in design: why perceptual color space changes how you build palettes (ColorArchive)](https://colorarchive.org/guides/oklch-perceptual-color-design-guide/)
- [About OKLCH (anxndsgn)](https://www.anxndsgn.com/en/writing/oklch)
- [Elevation design patterns: tokens, shadows, and roles (DesignSystems.surf)](https://designsystems.surf/articles/depth-with-purpose-how-elevation-adds-realism-and-hierarchy)
- [Visual hierarchy in UI design: 7 principles that work (Art of Styleframe)](https://artofstyleframe.com/blog/visual-hierarchy-ui-design-principles/)
- [Contrast requirements for WCAG 2.2 Level AA (Make Things Accessible)](https://www.makethingsaccessible.com/guides/contrast-requirements-for-wcag-2-2-level-aa/)
- [Web Content Accessibility Guidelines (WCAG) 2.2 — W3C](https://www.w3.org/TR/WCAG22/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
