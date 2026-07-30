# Building Taste & Curated Resources

Read this when you (or the engineer you're helping) need a trustworthy map of _where_ to study world-class web/SaaS design and a _repeatable method_ to convert looking into taste — especially as a developer with no formal design training. Everything below is curated ruthlessly: only the genuinely best, each with a one-line reason. All links are verified real (see Sources).

## Table of contents

1. [How to use this file](#1-how-to-use-this-file)
2. [Galleries: where to study REAL product UI](#2-galleries-where-to-study-real-product-ui)
3. [Best-in-class products to study directly (and what to steal)](#3-best-in-class-products-to-study-directly-and-what-to-steal)
4. [Design systems to read as textbooks](#4-design-systems-to-read-as-textbooks)
5. [Books & long-form](#5-books--long-form)
6. [People, newsletters & communities](#6-people-newsletters--communities)
7. [Tools (color, type, components, icons)](#7-tools-color-type-components-icons)
8. [METHODOLOGY: how to build taste](#8-methodology-how-to-build-taste)
9. [A weekly practice routine for a busy engineer](#9-a-weekly-practice-routine-for-a-busy-engineer)
10. [Sources](#sources)

---

## 1. How to use this file

There are two distinct activities and you must not confuse them:

- **Reference / research** — "How do real shippable products solve this exact problem?" Use galleries of _real, shipped_ UI (Mobbin, Refero, Page Flows). Concept art will mislead you here.
- **Aspiration / visual range** — "What's the ceiling? What's possible?" Use award galleries and dribbble-style sites, but treat them as mood, not as buildable specs.

The single biggest mistake an untrained engineer makes is copying a Dribbble shot that was never built, never tested, and ignores empty states, loading, errors, dense data, and accessibility. **Default to real-product galleries. Use aspirational galleries only to expand your sense of what's possible.**

---

## 2. Galleries: where to study REAL product UI

### Tier A — Real, shipped product UI (trust these for "how should this actually work")

| Source         | Link                     | Why it's worth it                                                                                                                                                                                                           |
| -------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mobbin**     | https://mobbin.com       | The gold standard. Tens of thousands of screens from _real shipped_ iOS, Android, and web apps; searchable by pattern (e.g. "settings", "onboarding", "empty state") and filterable by app. Free tier to evaluate; ~$10/mo. |
| **Refero**     | https://refero.design    | The web/SaaS-leaning counterpart to Mobbin — real product screenshots organized by page type and UI component, with strong search. Best for desktop web apps.                                                               |
| **Page Flows** | https://pageflows.com    | Video recordings of _complete_ user flows (onboarding, checkout, cancellation, paywall) from top apps. Use when you need to study a journey, not a single screen.                                                           |
| **Screenlane** | https://screenlane.com   | 100k+ recorded flows and screens. Note: no longer actively updated, but the archive of mobile/web patterns is still valuable and free to browse.                                                                            |
| **Nicelydone** | https://nicelydone.club  | 3,000+ categorized SaaS screens and components from real B2B products — strong for "how do real SaaS apps do X page".                                                                                                       |
| **SaaSFrame**  | https://www.saasframe.io | Real SaaS onboarding flows, marketing pages, and emails, categorized; some with downloadable Figma. Good for activation/onboarding patterns.                                                                                |

**Why real-product galleries matter most:** they show what teams actually shipped after edge cases, usability testing, and engineering constraints — including the unglamorous states (empty, loading, error, dense tables) that aspirational shots skip and that are where most of the real craft lives.

### Tier B — Landing pages & marketing sites (real, shipped)

| Source                | Link                        | Why it's worth it                                                                                                                                        |
| --------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **SaaS Landing Page** | https://saaslandingpage.com | Curated real landing pages from top SaaS companies; great for hero structure, section rhythm, and conversion patterns.                                   |
| **Land-book**         | https://land-book.com       | Large, well-tagged gallery of real websites; filter by industry/style/color. Cheap pro tier.                                                             |
| **Lapa Ninja**        | https://www.lapa.ninja      | 7,000+ landing pages plus copy and section breakdowns; strong for studying messaging + layout together.                                                  |
| **Godly**             | https://godly.website       | Curated high-end web design — the visual ceiling for marketing/landing craft. Aspirational but real shipped sites; use for visual range, not product UX. |

### Tier C — Aspirational / concept (use for inspiration only, NOT as a build spec)

| Source       | Link                     | Caveat                                                                                                                                                                         |
| ------------ | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Dribbble** | https://dribbble.com     | Beautiful but mostly _concept art / portfolio pieces_. Often ignores real states, density, and a11y. Great for color/type/illustration mood; dangerous as a literal blueprint. |
| **Behance**  | https://www.behance.net  | Long-form case studies; better than Dribbble for _process_ and rationale, but still largely aspirational.                                                                      |
| **Awwwards** | https://www.awwwards.com | Award-winning sites — pushes your sense of motion/typography ceiling. Often heavy/experimental; not a model for everyday product UI.                                           |

**Rule of thumb:** if you can't tell whether something on Dribbble/Behance was ever shipped, assume it wasn't. Find the real product on Mobbin/Refero before copying anything.

---

## 3. Best-in-class products to study directly (and what to steal)

The fastest way to build taste is to use these products daily _as a critic_: open them, notice one specific decision, ask "why did they do that?", then write it down. Each has a signature craft worth stealing.

| Product                             | Link                       | What specifically to steal                                                                                                                                                                                                                         |
| ----------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Linear**                          | https://linear.app         | The reference for modern SaaS craft: ruthless consistency, keyboard-first interaction, instant (optimistic) UI, restrained single-accent palette, perfect spacing rhythm, command menu (Cmd-K). Study how _every_ screen feels made by one person. |
| **Stripe**                          | https://stripe.com         | World-class information density done calmly; docs as design; gradient/illustration restraint; the canonical example of making complex things feel simple. Study the docs site and dashboard.                                                       |
| **Vercel**                          | https://vercel.com         | The "high-contrast monochrome + one geometric system" aesthetic (the Geist design system). Study type scale, grid discipline, and dark-mode-first contrast.                                                                                        |
| **Notion**                          | https://notion.com         | Calm content-first layout, generous whitespace, friendly empty states and onboarding checklists, consistent block model. Steal: empty-state and first-run design.                                                                                  |
| **Figma**                           | https://figma.com          | Dense pro-tool UI that stays legible: panel hierarchy, iconography, tight controls, hover/selection affordances. Steal: how to pack controls without clutter.                                                                                      |
| **Raycast**                         | https://raycast.com        | The command-palette interaction model and crisp macOS-native feel; micro-interactions and keyboard ergonomics. Steal: Cmd-K patterns and speed-as-a-feature.                                                                                       |
| **Superhuman**                      | https://superhuman.com     | Speed as the core design value; keyboard shortcuts, zero-latency feel, focused single-purpose screens. Steal: designing _for the power user_.                                                                                                      |
| **Height**                          | https://height.com         | Dense data tables and views that stay scannable; thoughtful color-coding and grouping. Steal: table/list density patterns.                                                                                                                         |
| **Retool**                          | https://retool.com         | How internal-tool / business-app UI handles forms, tables, and dense CRUD without looking ugly. Steal: pragmatic data-app layouts (directly relevant to business tools).                                                                           |
| **Arc / Dia (The Browser Company)** | https://thebrowser.company | Bold reinvention of a familiar UI with playful motion; opinionated information architecture. Steal: tasteful motion and personality without sacrificing usability.                                                                                 |

**How to "steal" responsibly:** copy the _principle_ (e.g. "one accent color, used sparingly, for primary action only"), not the pixels. Rebuild it in your own context and note what changes.

---

## 4. Design systems to read as textbooks

These are free, public, and written by the best teams in the industry. Read the _guidelines/foundations_ prose (color, type, spacing, content, accessibility) — that's the textbook. (These are covered in depth elsewhere in this skill; listed here as learning resources.)

| System                               | Link                                                          | Why read it                                                                                                                             |
| ------------------------------------ | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Shopify Polaris**                  | https://polaris.shopify.com                                   | Best-written guidance for _business/admin tools_ — content, data tables, forms, IA. The closest match to SaaS/back-office work.         |
| **IBM Carbon**                       | https://carbondesignsystem.com                                | Rigorous tokens, grid, and data-viz guidance; excellent for dense enterprise interfaces.                                                |
| **Material Design 3**                | https://m3.material.io                                        | Deep, systematic treatment of color (dynamic color), elevation, motion, and components.                                                 |
| **Atlassian Design System**          | https://atlassian.design                                      | Strong, opinionated guidance for complex productivity products; great content + interaction patterns.                                   |
| **Apple Human Interface Guidelines** | https://developer.apple.com/design/human-interface-guidelines | The clearest writing on _principles_ (clarity, deference, depth) and platform conventions; read even if you don't ship Apple platforms. |

How to use them: pick one topic (say, "spacing" or "empty states"), read that page across two or three systems, and note where they agree. Agreement across these teams ≈ a near-universal rule worth internalizing.

---

## 5. Books & long-form

| Book                                           | Link                                                         | Why (especially for an engineer)                                                                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Refactoring UI** — Wathan & Schoger          | https://refactoringui.com                                    | The single best starting point for developers. Concrete, tactical rules (hierarchy, spacing, color, depth) you can apply the same day. Buy this first.     |
| **Don't Make Me Think** — Steve Krug           | https://sensible.com/dont-make-me-think                      | The foundational usability mindset in a short, readable book. Teaches you to remove friction and stop overthinking.                                        |
| **The Design of Everyday Things** — Don Norman | https://www.nngroup.com/books/design-everyday-things-revised | The mental models (affordances, signifiers, mapping, feedback) behind _why_ good design works. Changes how you see all interfaces.                         |
| **Laws of UX** — Jon Yablonski                 | https://lawsofux.com (site) / https://lawsofux.com/book      | 10+ psychology principles (Fitts's, Hick's, Jakob's, Miller's, Von Restorff…) with examples. The free site is an excellent reference; the book adds depth. |
| **Practical Typography** — Matthew Butterick   | https://practicaltypography.com                              | Free, opinionated, immediately actionable typography rules. Type is 90% of UI; this fixes the most common engineer mistakes.                               |

Reading strategy: read **Refactoring UI** cover to cover, keep **Laws of UX** and **Practical Typography** open as references, and skim the rest for mindset.

---

## 6. People, newsletters & communities

Taste is a _flow_, not a stock — you keep it current by subscribing to good curators. These are established and verifiable; where a personal handle might have changed, follow the publication rather than chasing a username.

| Source                                              | Link                             | Why subscribe                                                                                                       |
| --------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Learn UI Design / "Design Hacks"** — Erik Kennedy | https://www.learnui.design       | Tactical, engineer-friendly UI lessons in 5-minute emails; one of the best for going from "no eye" to "decent eye". |
| **Sidebar**                                         | https://sidebar.io               | Five hand-picked design links every weekday since 2012; a low-effort daily input habit.                             |
| **UX Collective**                                   | https://uxdesign.cc              | One of the largest design publications; weekly newsletter curates the strongest long-form writing.                  |
| **Smashing Magazine**                               | https://www.smashingmagazine.com | Deep, practical front-end + design articles; strong on the build-it craft.                                          |
| **Nielsen Norman Group (NN/g)**                     | https://www.nngroup.com/articles | The research-backed source of truth for usability and UX patterns. When you need evidence, not opinion.             |
| **Refactoring UI on X** — Steve Schoger             | https://x.com/steveschoger       | Bite-sized before/after UI tips; the visual equivalent of the book.                                                 |
| **Adam Wathan** (Tailwind, Refactoring UI)          | https://x.com/adamwathan         | Practical design+build thinking from a developer's POV.                                                             |
| **Pablo Stanley — "Another Design Newsletter"**     | https://x.com/pablostanley       | Personable weekly list of typefaces, tools, and people worth following.                                             |

How to use them: subscribe to **at most three** (Learn UI Design + Sidebar + one publication). More than that becomes noise you'll ignore.

---

## 7. Tools (color, type, components, icons)

You don't need many tools — you need a few good ones used consistently.

### Color

| Tool                      | Link                            | Why                                                                                                                                                               |
| ------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Radix Colors**          | https://www.radix-ui.com/colors | Accessible, perceptually-tuned 12-step scales with built-in light/dark and semantic steps (backgrounds, borders, text). The fastest way to a non-amateur palette. |
| **Leonardo** (Adobe, OSS) | https://leonardocolor.io        | Generates color scales by _target contrast ratio_, so every step is WCAG-accessible by construction.                                                              |
| **oklch.com**             | https://oklch.com               | Color picker/converter in OKLCH — the perceptually-uniform space modern CSS uses; equal numeric steps look equally different. Learn to think in OKLCH.            |
| **Coolors**               | https://coolors.co              | Fast palette generator/explorer for early ideation and locking harmonious combinations.                                                                           |

### Type

| Tool                   | Link                         | Why                                                                                                                           |
| ---------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Typescale**          | https://typescale.com        | Generates a modular type scale (ratios) with live preview and CSS — gives you a consistent, harmonious size system instantly. |
| **Modern Font Stacks** | https://modernfontstacks.com | System-font stacks by classification — zero downloads, no layout shift, instant render. The pragmatic default for fast UIs.   |

### Components & framework

| Tool                    | Link                     | Why                                                                                                                                               |
| ----------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **shadcn/ui**           | https://ui.shadcn.com    | Beautifully-designed, accessible, _copy-into-your-codebase_ components (Radix + Tailwind). The fastest path to a tasteful baseline you fully own. |
| **Tailwind CSS**        | https://tailwindcss.com  | Constraint-based utility system whose default scale (spacing, type, color) _is_ a design education — using it teaches you good defaults.          |
| **Radix UI Primitives** | https://www.radix-ui.com | Unstyled, accessible behavior primitives (menus, dialogs, popovers) so you style with taste while a11y is handled.                                |

### Icons (pick ONE set and stay consistent)

| Set           | Link                      | Why                                                                                                                            |
| ------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Lucide**    | https://lucide.dev        | 1,400+ clean, consistent icons (Feather fork); first-class React/Vue/etc. packages. The safe default, and what shadcn/ui uses. |
| **Phosphor**  | https://phosphoricons.com | Large, flexible family with multiple weights (thin→fill) — great when you need expressive range in one consistent system.      |
| **Heroicons** | https://heroicons.com     | By the Tailwind team; outline + solid variants that pair perfectly with Tailwind/shadcn.                                       |

**The discipline that matters more than the tool:** define tokens once (a spacing scale, a type scale, a 12-step color ramp, one icon set) and never deviate ad hoc. Consistency reads as "professional"; one-off values read as "amateur".

---

## 8. METHODOLOGY: how to build taste

Taste is not innate — it's a trained pattern-recognition skill. You build it by converting _passive looking_ into _active analysis_ and then into _reusable rules_. Here's the system.

### 8.1 The input habit: study daily, and always ask WHY

Looking at good design does little on its own; the gain comes from _interrogating_ it. Every time something looks good, force yourself to name **why** in concrete terms:

- "It feels calm" → _why?_ → generous whitespace + only one accent color + a single type family at two weights.
- "It feels premium" → _why?_ → high contrast text, tight optical alignment, subtle shadows, no pure-black on pure-white.
- "It feels fast" → _why?_ → optimistic UI, skeleton loaders, instant hover feedback, keyboard shortcuts.

If you can't articulate the _why_, you haven't learned anything yet. Vague reactions ("nice", "clean", "modern") are the enemy — push every reaction down to a specific, nameable decision.

### 8.2 The squint test (the single most useful 5-second drill)

Squint at any screen (or blur it / zoom out) until detail disappears. What remains is the **visual hierarchy**. Ask:

- What's the first thing I see? Is it the _most important_ thing?
- Can I tell the primary action from secondary ones with my eyes blurred?
- Do elements group into a clear structure, or is it a flat gray soup?

If the most important element isn't the most prominent when blurred, the hierarchy is broken. This catches 80% of "why does my UI look off" problems and works on your own work too.

### 8.3 The UI teardown (your core deliberate-practice rep)

Pick one screen from a real product (use Mobbin/Refero) and dissect it in ~15 minutes:

1. **Layout & grid** — columns, alignment, what defines the rhythm.
2. **Spacing** — is there a consistent scale (4/8px multiples)? Where's whitespace used to group/separate?
3. **Type** — how many sizes, weights, families? What's the hierarchy (display → heading → body → caption)?
4. **Color** — count the colors. Where's the _one_ accent? What carries meaning (success/warn/error)?
5. **Hierarchy** — apply the squint test; map the order your eye travels.
6. **States** — hunt for empty, loading, error, hover, selected, disabled. (This is where amateurs and pros diverge.)
7. **Motion/interaction** — what animates, how fast, and what does it communicate?

Write down 3 concrete things they did well. That's the rep. Ten teardowns and you'll start _predicting_ what good teams do before you look.

### 8.4 Steal like an artist: copy → then deviate

The fastest skill-builder is **deliberate reconstruction**:

1. Pick a screen you admire from a real product.
2. Rebuild it as closely as you can (in Figma or code). Match spacing, type, color exactly — measuring, not eyeballing.
3. Notice every decision you're forced to make that you'd previously have skipped (line-height, border color, hover state, focus ring).
4. _Then_ deviate deliberately: change it for _your_ content and constraints, and articulate why each change is justified.

You're not plagiarizing a shipped product; you're doing scales like a musician. The copying trains your hands and eyes; the deviation trains your judgment.

### 8.5 Keep a swipe file

Maintain a personal library of design you love, _organized by problem_, not by vibe. Folders like: `empty-states/`, `pricing-pages/`, `data-tables/`, `onboarding/`, `settings/`, `forms/`, `nav/`. Tools: a Mobbin collection, a Notion/Raindrop board, or just a screenshots folder. When you face a design problem, you open the relevant folder and study 5 real solutions _before_ inventing your own. Over time the swipe file becomes your private, problem-indexed pattern library.

### 8.6 Translate "I like this" into reusable rules and tokens

This is the step that converts looking into _taste you can deploy_. Every observation should graduate into one of:

- **A token** — a concrete value you'll reuse: "body text = 16px / 1.5 / Radix `slate-12`"; "card radius = 8px"; "section vertical padding = 96px desktop / 48px mobile".
- **A rule** — a heuristic: "one accent color, used only for the single primary action per view"; "never pure black text; use a near-black"; "max two type weights per screen"; "every interactive element has hover + focus + active + disabled".
- **A principle** — a directional value: "favor density for power users, calm for first-run"; "speed is a feature".

Keep these in a living `design-principles.md` of your own. When you can't decide something, you consult your rules instead of re-deciding from scratch. A growing, personal ruleset _is_ taste made explicit and repeatable.

### 8.7 Critique framework (use on others' work AND your own)

Run any design through these passes, in order, and state findings as specific, fixable observations:

1. **Purpose** — what's the one job of this screen? Does the design make that job obvious?
2. **Hierarchy** — squint test. Is the most important thing the most prominent?
3. **Consistency** — do spacing, type, color follow a system, or are there one-off values?
4. **Density & rhythm** — too cramped? too sparse? Is whitespace doing grouping work?
5. **States & edges** — empty, loading, error, long content, zero/one/many items.
6. **Accessibility** — contrast (≥4.5:1 body), focus visibility, target size, color-only meaning.
7. **Polish** — alignment, optical balance, consistent icon weight, shadow restraint.
   Good critique never says "make it pop". It says "the primary button competes with three other blue elements — desaturate the secondary ones so the eye lands on the CTA first."

---

## 9. A weekly practice routine for a busy engineer

Designed for ~2–3 hours/week, compounding. Consistency beats intensity.

**Daily (5–10 min):**

- Skim one input source (Sidebar email, or 5 minutes on Mobbin/Refero).
- Pick _one_ screen and force a single specific "why does this work / not work" sentence. Save anything great to your swipe file.

**2–3× per week (15 min each): UI teardown**

- Run §8.3 on one real screen related to what you're currently building. Log 3 concrete takeaways into your `design-principles.md`.

**Once per week (45–60 min): copy → deviate**

- Reconstruct one admired screen (§8.4), then adapt it to your own content. This is where the biggest gains live.

**Continuously, while building:**

- Run the squint test (§8.2) on your own work before you call it done.
- Pull from your swipe file _before_ inventing a layout.
- Convert every "I figured out X looks better" into a token or rule (§8.6).

**Monthly (30 min): consolidate**

- Re-read your own `design-principles.md`, merge duplicates, delete what stopped being true. Read one chapter of Refactoring UI or one design-system foundations page and reconcile it with your notes.

The loop is always: **look → ask why → reconstruct → extract a rule → reuse the rule.** Repeat that for a few months and you will have an eye, a vocabulary, and a personal system — which is what "taste" actually is.

---

## Sources

All links below were verified to resolve to the stated resource (June 2026).

**Galleries — real product UI:**

- https://mobbin.com
- https://refero.design
- https://pageflows.com
- https://screenlane.com
- https://nicelydone.club
- https://www.saasframe.io

**Galleries — landing pages & aspirational:**

- https://saaslandingpage.com
- https://land-book.com
- https://www.lapa.ninja
- https://godly.website
- https://dribbble.com
- https://www.behance.net
- https://www.awwwards.com

**Products to study:**

- https://linear.app
- https://stripe.com
- https://vercel.com
- https://notion.com
- https://figma.com
- https://raycast.com
- https://superhuman.com
- https://height.com
- https://retool.com
- https://thebrowser.company

**Design systems:**

- https://polaris.shopify.com
- https://carbondesignsystem.com
- https://m3.material.io
- https://atlassian.design
- https://developer.apple.com/design/human-interface-guidelines

**Books / long-form:**

- https://refactoringui.com
- https://sensible.com/dont-make-me-think
- https://www.nngroup.com/books/design-everyday-things-revised
- https://lawsofux.com
- https://practicaltypography.com

**People / newsletters / communities:**

- https://www.learnui.design
- https://sidebar.io
- https://uxdesign.cc
- https://www.smashingmagazine.com
- https://www.nngroup.com/articles
- https://x.com/steveschoger
- https://x.com/adamwathan
- https://x.com/pablostanley

**Tools — color:**

- https://www.radix-ui.com/colors
- https://leonardocolor.io
- https://oklch.com
- https://coolors.co

**Tools — type:**

- https://typescale.com
- https://modernfontstacks.com

**Tools — components / framework:**

- https://ui.shadcn.com
- https://tailwindcss.com
- https://www.radix-ui.com

**Tools — icons:**

- https://lucide.dev
- https://phosphoricons.com
- https://heroicons.com
