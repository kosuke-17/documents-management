---
name: web-design-craft
description: >-
  Distilled, professional web/SaaS UI design knowledge — apply this to make any
  interface look and feel like a top-tier product (Linear/Stripe/Vercel quality).
  Use this skill WHENEVER building, designing, styling, refactoring, or reviewing
  any web UI, screen, page, component, dashboard, table, form, modal, or layout —
  even if the user doesn't say "design." Trigger on requests to choose colors,
  spacing, typography, or layout; to "make it look good / polished / professional /
  modern / clean"; to improve UX, visual hierarchy, or the look-and-feel; to build
  a design system or design tokens; to add motion/animation/micro-interactions; or
  to critique an existing UI. Especially for SaaS, admin, dashboard, and
  business/internal tools. When in doubt while producing UI, consult this skill.
---

# Web Design Craft

A distillation of world-class web/SaaS design fundamentals so that UI you produce
looks and feels professionally designed — even with no design background. This
skill exists because **good UI is mostly the disciplined application of rules and
constraints, not innate artistic talent.** Follow the constraints below and the
output is professional by construction; the references go deeper per topic.

Primary target: **SaaS / business / admin / dashboard tools** (information-dense,
used repeatedly by the same people). The fundamentals apply to any web UI.

## The mindset (read first)

1. **Design is problem-solving with constraints, not decoration.** "Praised" UI =
   effortless to use + trustworthy + feels good — rarely "heavily decorated."
2. **Constrain every choice.** The single highest-leverage move for a non-designer
   is to pick from a small fixed set of spacing, type, color, radius, and shadow
   values — never arbitrary numbers. Constraint _is_ the craft.
3. **Be conventional where users have muscle memory; be original only where you
   make the job genuinely better.** (Jakob's Law.) See `originality-playbook.md`.
4. **Hierarchy first.** Most "bad" UI is actually _flat_ UI — everything competing.
   Decide what matters most on each screen and make everything else quieter.

## Fast path — non-negotiable defaults

Apply these on EVERY UI task, even quick ones, even without reading the references.
They are the 20% that delivers 80% of "this looks professional."

### Spacing — use an 8px scale only

Use only: **4, 8, 12, 16, 24, 32, 48, 64, 96** px. No 5px, 7px, 13px, etc.

- Space _within_ related groups < space _between_ unrelated groups (proximity).
- Be generous: cramped UI looks amateur. When unsure, add space.
- Tailwind: this maps to the default spacing scale (`p-2`=8, `p-4`=16, `p-6`=24…).

### Typography — a fixed type scale + few weights

- Sizes (px): **12, 14, 16, 20, 24, 30, 36, 48**. Body text **14–16**.
- Line-height: body **1.5**, headings **1.1–1.3**. Line length **45–75 characters**.
- Weights: use **2–3 only** (e.g. 400 body, 500 medium, 600/700 headings). Create
  emphasis with weight + color, not just size.
- For numbers in tables/dashboards use **tabular-nums** and right-align.
- Default to a clean system/neutral font (Inter, system-ui) unless there's a reason.

### Color — restrained, neutral-heavy

- **One primary** accent (brand) used sparingly — mainly the primary action.
- A **full neutral/gray ramp (9–11 steps)** — this is where most UI color lives.
- **Semantic** colors: success (green), warning (amber), error (red), info (blue).
- Beginners' two biggest tells: **too few grays** and **over-saturated colors.**
  Most text is dark-gray on white, most surfaces are white/near-white.
- Backgrounds light → dark by elevation; text must hit **WCAG 4.5:1** (3:1 large/UI).
- Prefer **OKLCH/HSL** for predictable, perceptually-even ramps. Consider Radix Colors
  or Tailwind's palette as a ready-made, well-balanced starting point.

### Depth, borders, radius — one small set each

- Radius scale: e.g. **4 / 6 / 8 / 12 px** (+ full for pills/avatars). Be consistent;
  nested corners should look right (outer radius ≥ inner).
- Separate surfaces with **subtle borders OR a small layered shadow OR a background
  shift** — pick one approach and stay consistent. Avoid heavy drop shadows.
- Borders: use a low-contrast neutral, not pure black; ~1px.

### Every interactive element gets states

Hover, focus-visible, active, and disabled — designed, never the browser default.
Visible focus ring is mandatory (accessibility + craft).

### The squint test

Blur your eyes (or imagine it): the most important thing should still pop, and the
screen should read as a few clean groups, not uniform noise. If everything is equal
weight, fix hierarchy before anything else.

## Workflow — designing a SaaS screen

1. **Clarify the job.** What is the ONE thing the user comes to this screen to do,
   and what's the most frequent action? That action should be the most obvious and
   the fastest to reach (Fitts/Von Restorff).
2. **Pick the pattern.** Map the screen to a known SaaS pattern (table, dashboard,
   form, settings, detail view, wizard). Read `saas-patterns.md` for its anatomy and
   rules — don't reinvent conventions.
3. **Lay out with the grid + spacing scale.** Establish structure (app shell, content
   width, columns) and hierarchy before color. Grayscale-first is a great discipline.
4. **Apply tokens.** Use the spacing/type/color/radius/shadow scales above (or the
   project's design tokens). If the project has a system / Tailwind+shadcn, use it.
5. **Design the states.** Empty, loading (skeletons), error, success, and all
   interactive states. These are where craft is won and competitors are lazy.
6. **Add restrained motion.** One or two purposeful, fast (<300ms) transitions that
   give feedback or continuity. Respect `prefers-reduced-motion`. See
   `motion-and-interaction.md`.
7. **Add ONE signature move** (optional, for distinctiveness) — see
   `originality-playbook.md`. Keep everything else quiet so it lands.
8. **Check accessibility & polish.** Contrast, keyboard operability, focus order,
   labels, target sizes, microcopy, number formatting. Run the praise checklist in
   `originality-playbook.md`.

## When to read each reference

Pull these in as the task demands — don't load everything for a small task. The
fast-path defaults above already cover quick jobs.

| Reference                                 | Read it when…                                                                                                                                                                           |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `references/visual-fundamentals.md`       | Choosing/auditing spacing, typography, color, hierarchy, depth, radius. The deep version of the fast path.                                                                              |
| `references/design-systems-and-tokens.md` | Building or extending a design system / design tokens / theming (light-dark, density, white-label); deciding the styling stack.                                                         |
| `references/saas-patterns.md`             | Building any specific SaaS surface — app shell/nav, dashboard, **data table**, form, empty state, onboarding, modal/drawer, settings, notifications, permissions. The pattern playbook. |
| `references/ux-laws-and-accessibility.md` | Making UX decisions (Laws of UX, Nielsen heuristics, cognitive load) and ensuring WCAG 2.2 accessibility.                                                                               |
| `references/motion-and-interaction.md`    | Adding animation, transitions, micro-interactions, loading/optimistic UI — durations, easing, performance, reduced-motion.                                                              |
| `references/taste-and-resources.md`       | The user wants to study real-world references, build taste, or find where to look; doing UI teardowns; a practice routine.                                                              |
| `references/originality-playbook.md`      | Going beyond "clean and correct" to **distinctive, memorable, praised** — signature moves, experience design, the praise checklist, anti-patterns.                                      |

## How to use this when generating UI for the user

- Default to the fast-path tokens unless the project already defines its own — then
  follow the project's system for consistency (consistency beats your preferences).
- Recommend the pragmatic modern stack when starting fresh: **Tailwind CSS +
  shadcn/ui + Radix primitives + Lucide icons**, which bakes most of these
  constraints in. (Details in `design-systems-and-tokens.md`.)
- Show, don't just tell: when proposing a design, state the _why_ in terms of these
  principles (hierarchy, proximity, the job-to-be-done) so the user learns the rules
  too — building their taste is part of the goal.
- It's fine — encouraged — to gently push back on requests that would hurt usability
  (e.g. removing focus rings, ultra-low-contrast text, gratuitous motion), explaining
  the principle at stake.
