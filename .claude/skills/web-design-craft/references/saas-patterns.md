# SaaS UI Patterns

Read this when you are building any SaaS / admin / dashboard / B2B business-tool screen and need to structure it like a top-tier product (Linear, Stripe, Vercel, Notion, Height, Retool). This is a pattern playbook: pick the pattern, follow the anatomy, apply the rules, avoid the listed mistakes. Numbers are defaults you can ship, not laws — adjust for brand/density but stay in the stated ranges.

## Table of contents

1. [App shell & navigation](#1-app-shell--navigation)
2. [Global search & command palette (⌘K)](#2-global-search--command-palette-k)
3. [Dashboards](#3-dashboards)
4. [Data tables](#4-data-tables)
5. [Forms](#5-forms)
6. [Empty states & onboarding](#6-empty-states--onboarding)
7. [Overlays: modal / drawer / popover / inline](#7-overlays-modal--drawer--popover--inline)
8. [Feedback: toasts, banners, loading, optimistic UI](#8-feedback-toasts-banners-loading-optimistic-ui)
9. [Settings, account, billing, roles, team](#9-settings-account-billing-roles-team)
10. [Density & enterprise power-user considerations](#10-density--enterprise-power-user-considerations)
11. [Quick decision cheatsheet](#11-quick-decision-cheatsheet)

---

## 1. App shell & navigation

### Anatomy

- **Left sidebar nav** (220–260px expanded, 56–64px collapsed/icon-rail): logo/workspace switcher at top, primary nav links (grouped), secondary/utility items pinned to bottom (Settings, Help, Invite, user avatar).
- **Top bar** (48–64px tall): contextual — page title / breadcrumb on left, global search or ⌘K trigger center/left, actions + notifications + avatar on right. Often the top bar is _thin_ and page-contextual rather than the primary nav.
- **Content area**: max readable width for forms/text (~720–960px); full-bleed for tables/dashboards. Standard page padding 24–32px.

### Rules / best practices

1. **Default to a left sidebar for SaaS/admin tools.** It scales to many destinations (10–30+), supports grouping, and keeps nav persistent while content scrolls. Top-only nav fits marketing sites and shallow apps (≤5–7 destinations), not data-dense tools.
2. **Use "both" (sidebar + thin top bar) for most products.** Sidebar = where you are in the app (global IA). Top bar = what you can do here (page actions, search, account). This is the Linear/Stripe/Vercel pattern.
3. **Group nav items into 2–5 labeled sections** (e.g. "Workspace", "Projects", "Insights", "Admin"). Each group ≤7 items. Uppercase 11–12px section labels, muted color. Flat lists over ~9 items become unscannable.
4. **Limit nesting to 2 levels in the sidebar.** Deeper hierarchy belongs in a sub-nav (tabs or secondary sidebar inside the page), not in accordion-of-accordion sidebars.
5. **Collapsible sidebar**: persist the collapsed/expanded state per user. Collapsed shows icons only with tooltips on hover; never hide the ability to re-expand. Provide a keyboard toggle (e.g. `[` or `⌘.`).
6. **Active state must be unmistakable**: filled/tinted background + accent left-border or bolder text + colored icon. Don't rely on color alone — also weight/background.
7. **Pin utility items (Settings, Help, profile) to the sidebar bottom**, separated by a divider, so primary IA stays clean.
8. **Workspace/org switcher** lives top-left of sidebar; show current workspace name + avatar; opens a menu to switch or create. Critical for multi-tenant B2B.
9. **Breadcrumbs**: use only for hierarchies ≥3 levels deep (e.g. Project › Board › Item). Show full path, make every segment except the last a link, current page is non-link bold. Truncate the middle (`Home › … › Current`) when space-constrained, never the ends. Don't use breadcrumbs as the _only_ nav or as a substitute for a back button.
10. **Responsive**: below ~1024px collapse sidebar to an icon rail or off-canvas drawer triggered by a hamburger; keep top bar.

### Common mistakes

- Top tab nav forced onto a 20-destination app → overflow, hidden "More" menus, poor scannability.
- No visual grouping → a 15-item flat list users must read top-to-bottom every time.
- Active state too subtle (only a slight text color shift).
- Sidebar that can't collapse on small laptops, eating 260px of a data table's width.
- Breadcrumbs that duplicate the sidebar's job on flat apps (noise, no value).

---

## 2. Global search & command palette (⌘K)

### Anatomy

A centered modal overlay (~560–640px wide, max-height ~60vh) triggered by `⌘K` / `Ctrl+K`: a single search input at top (with placeholder "Search or jump to…"), **grouped results** below (Recent, Pages/Navigation, Records, Actions, Settings), each row = icon + primary label + optional secondary/context + right-aligned shortcut hint. Footer shows nav hints (↑↓ to move, ↵ to select, esc to close).

### Rules / best practices

1. **Make ⌘K the universal accelerator** for any product with >15 destinations/actions. It is the power-user expectation (Linear is the reference standard: every navigation + action reachable from one shortcut with fuzzy search).
2. **Fuzzy match, don't require exact substrings.** "nwp" should find "New Project". Rank by recency + frequency + match quality.
3. **Show useful defaults on open** (before typing): recent items + most-common actions. An empty palette wastes the interaction.
4. **Group and label results** ("Navigation", "Actions", "People"). Cap each group to ~5 visible with "show more". Keep total visible results ≤ ~10 to avoid scroll.
5. **Full keyboard control**: ↑/↓ to move, ↵ to execute, ↹/→ to enter a nested command (e.g. "Assign to → person"), esc to back out one level then close. First result auto-highlighted.
6. **Mix navigation AND actions** (go to page, create item, change status, switch theme, invite). The palette is a command bar, not just search.
7. **Surface the shortcut** for each command in the row so users learn the direct keybinding over time.
8. **Keep latency <100ms** for local results; show inline spinner only for remote search, and never block local results behind a network call.
9. Always also expose a **visible search affordance** in the top bar (input or button showing the `⌘K` hint) — don't make discovery depend on knowing the shortcut.

### Common mistakes

- Palette that only navigates (no actions) — under-powered vs. user expectation.
- Requiring exact-prefix matches; no recents on open.
- Trapping focus so esc doesn't close, or no visible keyboard hints.
- Hiding it entirely with no discoverable trigger.

---

## 3. Dashboards

### Anatomy

Top: page title + global time-range / filter controls (right-aligned). Then a **KPI/stat-card row** (3–5 cards). Below: a responsive grid of charts/tables (12-column grid, consistent gutters 16–24px). Most important content top-left.

### KPI / stat card anatomy

Three slots per card: (1) **headline number** (largest, ~28–40px), (2) **label/title phrased as the question it answers** ("Active users this week"), (3) **delta + comparison context** ("+12% vs last week"), delta color-coded by direction only (green up / red down — and ensure semantics match the metric: lower churn is good). Optional sparkline.

### Rules / best practices

1. **A dashboard is for scanning, not reading.** Apply the 3-second rule: the single most important state must be graspable in ~3 seconds. Users glance, they don't study.
2. **Respect the F-pattern / top-left priority.** Put the most decision-driving KPI top-left; importance decreases going right and down. Eye-tracking: horizontal sweep across top, then down the left.
3. **Lead with answers, not raw data.** Phrase card titles as the question answered; always include units; round to useful precision (2.3k, not 2,317 unless precision matters).
4. **Limit a single view to ~5–7 KPIs / ~6–9 cards.** Beyond that it becomes a data dump. Use progressive disclosure: high-level numbers first, click a KPI to drill into detail.
5. **One primary metric per card.** Don't cram 4 numbers into a tile; split into separate cards or a small table.
6. **Group related metrics spatially** and give each section a heading. Whitespace and grouping do the cognitive sorting.
7. **Every chart needs a purpose and a clear takeaway.** Prefer the simplest chart that answers the question: trend → line; comparison → bar; composition → stacked/100% bar (avoid pie >5 slices); single ratio → big number + delta.
8. **Provide a global time range + filters** at top that apply to the whole view; show the active range so numbers are never ambiguous.
9. **Use color sparingly and meaningfully** — one accent + neutrals; reserve red/green for status/deltas, not decoration. Color-blind safe (don't encode by hue alone; add arrows/labels).
10. **Make it actionable**: each anomaly/KPI should link to the underlying records ("32 failed payments" → filtered table). A dashboard that can't be drilled is a poster.
11. **Empty/first-run dashboard**: show a guided empty state (what will appear + connect-data CTA), not blank tiles.

### Common mistakes

- "Data dump": 20 widgets, no hierarchy, every metric same size → nothing stands out.
- Vanity metrics that don't drive decisions; counts with no comparison/context.
- Decorative gauges/3D pies; rainbow palettes.
- No time-range indicator → "is this today or all-time?"
- KPIs that aren't clickable / don't drill into source data.

---

## 4. Data tables

The core SaaS pattern — get this right and the product feels professional.

### Anatomy

Toolbar (search + filters + density toggle + column config + bulk-action bar) → table with **sticky header row** → rows (with optional leading checkbox + trailing row-action affordance) → footer with pagination / row count. Columns: identifier/name first (often sticky), then attributes, status as a colored badge/chip, dates, and a trailing actions column.

### Density & sizing (concrete numbers)

- **Row heights**: compact ≈ 32–40px, default/comfortable ≈ 44–48px, relaxed ≈ 52–56px. Default to ~44–48px; offer a **density toggle** (compact / default) for data-heavy users and persist the choice.
- **Cell padding**: 8–12px vertical, 12–16px horizontal.
- **Header**: slightly shorter or equal height, muted uppercase or medium-weight labels (12–13px), subtle bottom border, non-wrapping.
- **Font**: 13–14px body; tabular/monospaced figures for numeric columns so digits align.
- **Min column width** ~80px; let the primary name column flex.

### Rules / best practices

1. **Right-align numbers/currency, left-align text, center only icons/status chips.** Use tabular numerals so columns of numbers align vertically for fast scanning.
2. **Sticky header** on scroll, always. For wide tables, also pin the first (identifier) column and the trailing actions column.
3. **Show status as colored badges/chips**, not raw text — instantly scannable. Keep a small fixed palette (success/warn/error/neutral/info).
4. **Sorting**: clickable column headers with a clear sort arrow on the active column; default-sort by the most useful column (usually recency). Indicate sort direction visually.
5. **Filtering** — choose by complexity:
   - Few/simple filters → **inline filter chips/dropdowns** in the toolbar.
   - Many/complex (multi-attribute, AND/OR) → a **filter panel/drawer** or a query/segment builder.
   - Always show **active filters as removable chips** and a "Clear all". Persist filters in the URL so views are shareable/bookmarkable.
6. **Search**: a single text search in the toolbar covering the obvious columns; debounce ~250–300ms; show result count. Don't make users open a dialog to search.
7. **Bulk selection & actions**: leading checkbox column + header "select all (this page / all N matching)". On selection, reveal a **bulk-action bar** (sticky, replaces or overlays the toolbar) showing "N selected" + the relevant batch actions + a clear/deselect. Confirm destructive bulk actions and state the count ("Delete 14 items?").
8. **Row actions**: 1–2 most-common actions can be inline icon buttons (revealed on row hover); put the rest in a trailing `⋯` overflow menu. Always keep destructive actions out of the primary tap target.
9. **Pagination vs infinite scroll**:
   - **Pagination** for goal-oriented, find-a-specific-record work (most B2B tables). Gives sense of scope/completion and lets users jump to a page. Place pagination at the bottom of the table; offer page-size選択 (25/50/100). Match pagination control height to row density.
   - **Infinite scroll / "load more"** only for exploratory, homogeneous feeds where backtracking isn't needed. It breaks the scrollbar, hurts "find a specific item", and blocks the footer. When in doubt for SaaS data, use pagination (or a "Load more" button as the middle ground).
10. **Inline editing**: for quick single-field edits (rename, change status, tags) — click/double-click a cell → input appears in place → save on blur/Enter, cancel on Esc. Show a clear edit affordance on hover and a saving/saved indicator. For multi-field edits, open a drawer/side-panel instead.
11. **Expandable rows / row detail**: use an expander chevron to reveal sub-rows or a detail panel inline for hierarchical or supplementary data; or open a **side drawer** for a full record without losing table context. Don't navigate away for a quick peek.
12. **Column management**: let power users show/hide and reorder columns (gear/columns menu) and persist it. Provide sensible defaults so the table is useful before any config.
13. **Loading state**: skeleton rows (matching column layout, ~5–10 rows) on first load; keep the header/toolbar visible. For pagination/refetch, keep old rows and overlay a subtle loading state rather than blanking the table.
14. **Empty / zero states** (three distinct cases):
    - _No data yet (first run)_ → guidance + primary "Create/Import" CTA + maybe sample data.
    - _No results for filter/search_ → "No matches" + "Clear filters" action; don't show the create-CTA here.
    - _Error_ → message + Retry.
15. **Responsive strategy** for narrow viewports: (a) horizontal scroll with the identifier column pinned (best for true data tables), (b) hide low-priority columns progressively, or (c) collapse each row into a stacked card. Pick per use case; horizontal scroll preserves the table mental model for dense data.

### Common mistakes

- Numbers left-aligned / proportional figures → unscannable columns.
- Non-sticky header → users lose column context after scrolling 20 rows.
- Status as plain text instead of badges.
- Row actions hidden with zero affordance, or destructive action as the primary row click.
- Infinite scroll on a records table users need to search/backtrack → lost position, no footer access.
- Filters that reset on navigation and aren't reflected in the URL.
- Blanking the entire table (header included) on every refetch — jarring.
- No distinct empty-vs-no-results-vs-error states (one generic "No data").
- Over-wide everything: every column the same width, name column not flexing.

---

## 5. Forms

### Anatomy

Optional section header + description → fields (label above input) → helper text → inline error → primary/secondary actions. Multi-section forms use grouped cards or a section sidebar. Multi-step forms add a progress stepper.

### Layout & sizing (concrete)

- **Single column by default.** Multi-column only for short, naturally-paired fields (City/State/Zip, First/Last name, date ranges). Single column = faster completion and fewer misreads.
- **Top-aligned labels** are the default: fastest to scan, allow long labels, work in one column and responsively. (Left-aligned labels only for dense settings forms where vertical space is precious and scanning speed matters less.)
- **Field width should hint at expected input length** (zip code field short, email/name wider). Don't make every input full-width if the data is short.
- **Input height** ~36–44px; **label-to-input gap** ~4–6px; **field-to-field gap** ~16–20px; **section gap** ~32–40px.
- Comfortable max form width ~480–640px for a single column.

### Rules / best practices

1. **One concept per row; label directly above its input** so the eye binds label↔field instantly.
2. **Mark the minority.** If most fields are required, mark only _optional_ ones with "(optional)"; if most are optional, mark required with `*` or "(required)". Never leave it ambiguous, and define the convention once at the top.
3. **Group related fields into labeled sections** with a heading + one-line description. Break long forms (>~7 fields) into sections or steps.
4. **Helper text** lives between label and input (or just below) for format hints/examples ("We'll never share this"). Keep it persistent, not a disappearing placeholder.
5. **Never use placeholder text as the label.** Placeholders vanish on input, increase errors across all users, hurt accessibility, and remove the format hint exactly when it's needed. Placeholders = example values only, and even then sparingly.
6. **Inline validation timing — validate on blur, not on every keystroke.** Per-keystroke validation feels aggressive and disrupts screen-reader users; on-blur catches errors early without nagging. Exception: for fields with live constraints (password strength meter, username availability) show positive/progress feedback as they type. Once a field has _errored_, you may re-validate on keystroke to clear the error as soon as it's fixed.
7. **Error messages**: specific, actionable, human, placed directly below the field, red + icon (not color alone), and they say how to fix it ("Enter a valid email like name@company.com"), not just "Invalid". On submit, scroll to and focus the first error; summarize count if many.
8. **Action placement**: primary button **bottom, right-aligned** in LTR (or left for back-forward flows — be consistent within the product), secondary/cancel to its left as a lower-emphasis button or text link. One primary action per form. Keep actions visible (sticky footer for long forms).
9. **Disable nothing silently.** If the submit is disabled, the user must be able to see why (inline errors), or better — leave it enabled and validate on click, showing errors. Avoid the "why is this greyed out?" dead end.
10. **Multi-step / wizard forms**: use for long or branching flows (onboarding, checkout, complex creation). Show a stepper with labeled steps and progress; allow back without data loss; validate per step; keep steps to ~3–5. Show a summary/review step before final submit.
11. **Autosave** for settings, docs, and长 editing surfaces: save on blur/debounced, show explicit "Saving… / Saved ✓ / Save failed – retry" status near the field or in the header. Don't autosave destructive or transactional forms (payments, irreversible config) — those need an explicit Save/Submit.
12. **Set correct input types & attributes**: `type=email/tel/number/url`, autocomplete tokens, `inputmode`, native date pickers — reduces errors and speeds entry.

### Common mistakes

- Two-column layouts that zigzag the eye and cause skipped fields.
- Placeholder-as-label (the most common form anti-pattern).
- Validating on every keystroke ("Invalid email" before they finish typing).
- Vague errors ("Error", "Invalid input") with no fix.
- Disabled submit with no explanation.
- Primary and secondary buttons both high-emphasis (two "primary" buttons).
- A 25-field single-page form with no sections or steps.

---

## 6. Empty states & onboarding

### Anatomy of an empty state

Icon/illustration (small, optional) + **one-line headline** (what goes here) + **one-line subtext** (why it matters / what to do) + **one primary action** (create the first item) + optional secondary (import, view docs, use sample data).

### Rules / best practices

1. **Treat empty states as the clearest call-to-action in the product**, not dead ends. A good empty state explains _what will appear here_, _why it matters_, and gives _one obvious action_ to create the first item.
2. **One primary action per empty state.** Don't offer five equally-weighted options; pick the single best first step (create) and demote alternatives (import / sample data) to secondary.
3. **Differentiate the three "empty" cases** (also see Tables §4.14): first-run/no-data (guide + create), no-search-results (clear filters, no create-CTA), and error (retry). Using the same blank message for all three is a bug.
4. **First-run experience**: combine empty states + a short **onboarding checklist** (guided task list of 3–5 steps to first value, e.g. "Invite team, Create project, Connect data") with progress. Checklists prevent users getting lost and drive activation (Notion-style).
5. **Drive to "first value" fast.** Define one activation goal (the action that = aha moment) and design onboarding around reaching it quickly. Track time-to-first-key-action and drop-off.
6. **Progressive onboarding / contextual hints over upfront tours.** Reveal capability when it becomes relevant — a tooltip the first time a user reaches a screen, an inline hint by a control, a "what's next" nudge after a milestone. Teach in small doses tied to what the user is doing, not a 10-slide carousel up front.
7. **Sample / demo data** lets users explore a populated UI before they've added anything — powerful for dashboards and tables. Make it clearly labeled as sample and easy to clear/replace.
8. **Coachmarks / tooltips**: use sparingly, dismissible, one concept each, never trap the user, remember dismissal. Two parts instruction to one part personality — clarity first.
9. Keep illustrations light and on-brand; don't let a giant graphic push the actual CTA below the fold.

### Common mistakes

- Empty state that's just "No data" with no guidance or action (dead end).
- Forced multi-step product tour before the user can touch anything.
- Same generic empty message for first-run, no-results, and error.
- Onboarding checklist with no progress indicator or no way to dismiss.
- Overly cute empty-state copy that obscures what to actually do.

---

## 7. Overlays: modal / drawer / popover / inline

### Decision: which overlay?

- **Modal (centered dialog)** — when the user must _stop and complete/decide one focused thing_, background interaction is undesirable, and the task is short. Best for: destructive/irreversible confirmations, required short forms, blocking decisions (yes/no). Cost: interrupts flow — use deliberately.
- **Drawer / side panel (slides from right, sometimes left)** — when the user needs **context from the page behind** or may multitask: viewing/editing a record detail, a filter panel, longer or multi-field edit forms, settings that reference the list behind. Background stays visible so users remember where they were.
- **Popover** — small, contextually-anchored, non-blocking: a quick form (add label, set due date), a menu, an inline picker. Anchored to the trigger; dismiss on outside click/esc.
- **Inline expansion** — reveal detail in place (expandable table row, accordion) when the detail is supplementary and the user benefits from seeing it alongside siblings.
- **Full page / separate route** — when the task is long, complex, multi-step, or deep-linkable (full record edit, multi-section creation, wizards). Don't cram wizards or tabbed flows into a modal — they perform poorly; use a page or drawer.

### Sizing & anatomy

- **Modal widths**: small/confirm ~400px, default ~500–560px, large form ~640–720px; max ~80vh tall with internal scroll if needed; header (title + close X) / body / footer (actions right-aligned). Backdrop scrim ~40–60% black.
- **Drawer widths**: ~360–480px for forms/detail; up to ~640–720px or 40–50vw for rich content. Full-height; header with title + close; sticky footer for actions.
- **Popover**: sized to content, ~240–360px wide typically.

### Rules / best practices

1. **One modal at a time.** Never stack modals; if a flow needs another step, replace contents or use a drawer/page.
2. **Focus management (a11y, non-negotiable)**: on open, move focus into the dialog (first field or the dialog container); **trap focus** within it; `Esc` closes (except mid-destructive-confirm where you may require explicit choice); on close, **return focus to the trigger**. Use `role="dialog"`/`aria-modal`, labelled by the title. Mark background `inert`/`aria-hidden`.
3. **Destructive confirmation**: name the exact object and consequence ("Delete project _Apollo_? This permanently removes 240 tasks and can't be undone."). Primary button is the _destructive_ one, styled red/danger, with an explicit verb label ("Delete project") — never "OK"/"Yes". Cancel is the safe default and gets initial focus. For high-stakes/irreversible actions, require typing the name or a checkbox to enable the destructive button.
4. **Don't confirm reversible actions** — prefer an action + **Undo toast** (delete a row → "Deleted. Undo"). Reserve confirm dialogs for serious/irreversible consequences; confirmation fatigue makes users click through blindly.
5. **Every overlay needs an obvious close**: X in the header + click-scrim/Esc for non-critical ones. Don't make users hunt for the exit.
6. **Don't trigger modals on load/unprompted** (especially marketing interrupts inside a tool) — they're high-interruption-cost.
7. **Drawer for record detail/edit from a table** keeps list context and supports rapid review of many records (next/prev within drawer is a nice power feature).
8. Keep overlay content **scrollable internally** with a fixed header/footer so primary actions are always reachable.

### Common mistakes

- Stacked modals (modal opening a modal).
- Wizards / multi-tab flows shoved into a centered modal.
- Confirm dialog with "OK / Cancel" that doesn't say what will happen.
- Confirming trivial reversible actions instead of offering Undo.
- No focus trap / focus not returned → keyboard & screen-reader users lost.
- Modal used where a non-blocking drawer/popover would let the user keep working.

---

## 8. Feedback: toasts, banners, loading, optimistic UI

### Toast / transient notification

**Anatomy**: small card, typically **top-right** (or bottom-center), status icon + short message + optional single action (Undo / View) + optional close. Auto-dismiss ~4–6s (longer if it has an action); stack newest on top, cap ~3 visible.

**Rules**

1. Use toasts for **confirmations and low-priority, non-blocking notices** ("Saved", "Invite sent", "Export ready"). They're for transient feedback that doesn't tie to a specific spot in the UI.
2. **Don't put critical or actionable-required info only in an auto-dismissing toast** — users miss it (attention span ~3–8s). Errors that need action belong inline.
3. Pair destructive/easy-to-undo actions with an **Undo** toast (give ~5–8s and pause the timer on hover).
4. One message per toast; don't stack more than ~3; allow manual dismiss.

### Inline alert / banner

**Anatomy**: full-width or section-width bar/box, colored by severity (info/success/warning/error) with icon + title + body + optional action/dismiss. Placed at top of the content area or directly next to the relevant element.

**Rules**

1. Use banners for **persistent, contextual status** tied to a page/section (form-level errors, "Billing failed — update card", "Trial ends in 3 days", degraded-mode notices). They stay until resolved/dismissed.
2. **Form validation errors → inline** at field level (and a summary banner at top for many errors), never a toast.
3. Severity color + icon + text (don't rely on color alone). Reserve red for true errors, amber for warnings, green for success, blue/neutral for info.
4. Make banners dismissible unless the condition is blocking/ongoing.

### Loading states

**Rules**

1. **Skeleton screens** for initial loads of structured content (tables, cards, dashboards) — they preview layout and feel faster than spinners. Match the real layout (rows/cards), keep chrome (header/nav) visible.
2. **Spinners** for short, indeterminate waits in a small area (button, inline). For button actions, show the spinner _in the button_ and disable it to prevent double-submit.
3. **Progress bar / % + steps** for known long operations (imports, uploads, bulk jobs); show what's happening and allow it to run in background where possible.
4. **Don't blank the whole screen on refetch** — keep existing content, overlay subtle loading. Avoid layout shift when content arrives.
5. Use perceived-performance tricks: optimistic UI, instant skeletons, and only show a spinner after ~200–300ms so fast responses don't flash.

### Optimistic UI

**Rules**

1. For high-confidence, low-risk mutations (toggle, like, add tag, reorder, rename), **update the UI immediately** and reconcile when the server responds. Makes the app feel instant.
2. **Always handle failure**: roll back the optimistic change and surface a clear error toast/inline ("Couldn't save — reverted"). Never leave a silent divergence between UI and server.
3. Don't use optimistic UI for operations the user must _trust_ completed (payments, irreversible deletes without undo, anything with money/legal weight) — wait for confirmation there.

### Success/empty/error consistency

Keep a consistent system: success = green + check, error = red + alert, warning = amber, info = neutral/blue — same icons and colors everywhere.

### Common mistakes

- Critical errors shown as a 4-second toast the user blinks past.
- Spinners for content loads where skeletons would feel faster.
- Full-screen blanking on every refetch; layout jump when data lands.
- Optimistic update with no rollback on failure (UI lies).
- Double-submit because the button wasn't disabled during the request.
- Mixing color meanings (green warnings, red info).

---

## 9. Settings, account, billing, roles, team

### Layout pattern

**Left sub-nav (secondary sidebar) of settings sections + right content panel** is the standard for anything beyond ~3 sections. Sections grouped into "Personal/Account" (profile, password, notifications, appearance) and "Workspace/Org" (general, members, roles, billing, integrations, security, API). Each section: title + short description + grouped setting rows in cards.

### Rules / best practices

1. **Group settings into labeled categories**; never one giant scroll of every option. ≤7 items per group; order by frequency of use.
2. **Setting row anatomy**: label + helper/description on the left, control (toggle/select/input) on the right; sub-settings indented or revealed when the parent is enabled (progressive disclosure).
3. **Autosave settings on change** (toggle flips and persists) with a "Saved" indicator, OR a clear sticky "Save changes" bar for grouped edits — pick one model and be consistent. Show unsaved-changes warning before navigating away if not autosaving.
4. **Separate personal vs workspace/org settings** clearly — a frequent source of confusion in multi-tenant tools. Label scope ("These apply to everyone in Acme Inc.").
5. **Team / member management**: a table of members (avatar + name + email + role + status + last active) with invite-by-email (multi-email + role picker), pending-invite rows, resend/revoke, and per-row role change + remove. Bulk invite and bulk role change for larger teams.
6. **Roles & permissions (RBAC)**: a Roles list (name, description, # members, system vs custom) → role detail with a **permission matrix** (resources × actions, grouped by area, toggles/checkboxes). Follow **least privilege**; ship sensible default roles (Owner/Admin/Member/Viewer/Billing) so most customers never build custom roles. Show role descriptions inline; warn when removing the last admin/owner.
7. **Permission UI clarity**: group permissions by feature area; use tri-state where relevant (allow / inherit / deny); preview "what this role can do"; prevent users from locking themselves out (can't remove own admin / last owner).
8. **Billing/account page**: current plan + usage vs limits (with bars approaching limits), payment method, billing contact/email, invoice history table (date, amount, status, download), and clear plan-change CTAs. Surface dunning/failed-payment as a **banner**, and confirm destructive plan downgrades (state what's lost). Show prorations/next-charge clearly before confirming.
9. **Danger zone**: destructive account/workspace actions (delete workspace, transfer ownership, leave) grouped at the bottom in a visually distinct "Danger zone" with confirm-by-typing.
10. **Security section**: password, 2FA/MFA, active sessions (with revoke), SSO config, API keys (show once, allow rotate/revoke), audit log link for enterprise.

### Common mistakes

- One enormous settings page with no sub-nav/sections.
- Ambiguous scope (is this changing it for me or the whole org?).
- Mixed save models (some autosave, some need Save) with no indication which.
- Permission matrix with no grouping or descriptions — unreadable.
- Allowing a user to remove the last owner / lock everyone out.
- Failed-payment buried instead of a persistent banner.
- Destructive workspace deletion behind a single un-typed click.

---

## 10. Density & enterprise power-user considerations

### Rules / best practices

1. **Offer density control** (compact/default/comfortable) on data-heavy surfaces and persist per user. Power users want more rows per screen; occasional users want breathing room.
2. **Keyboard-first**: provide shortcuts for the high-frequency actions (navigate rows j/k, select x, create c, command palette ⌘K, search /, save ⌘↵, close esc). Document them (a `?` shortcut overlay) and show hints in menus/tooltips. Linear-grade products are fully drivable by keyboard.
3. **Bulk operations everywhere it matters**: select-all-matching (across pages), batch edit/assign/delete/export, with a clear count and a confirm for destructive ones. Enterprise users act on hundreds of rows.
4. **Maintain state in the URL** (filters, sort, page, selected tab, open record) so views are shareable, bookmarkable, and survive refresh.
5. **Reduce clicks for repeat tasks**: inline editing, quick-add rows, sticky toolbars, "duplicate", saved views/segments, and "remember last used" defaults.
6. **Information density without clutter**: tighten padding and use 13–14px type, but keep alignment, grouping, and clear hierarchy — density ≠ cramming. White space still separates groups.
7. **Performance is UX at scale**: virtualize long lists/tables, paginate or window large datasets, debounce search, keep interactions <100ms; skeletons for the rest.
8. **Saved views / filters**: let users save filter+sort+column combos as named views and set a default — a defining feature of pro tools (Linear, Height, Airtable, Retool).
9. **Consistency compounds**: same status colors, same badge styles, same action placement, same shortcuts across every screen so power users build muscle memory.

### Common mistakes

- One-size density forcing power users to scroll endlessly.
- No keyboard shortcuts / no shortcut discovery.
- Bulk actions limited to the current page only.
- State not in URL → can't share "this filtered view".
- "Density" achieved by removing whitespace until groups blur together.
- Non-virtualized 10k-row tables that jank the browser.

---

## 11. Quick decision cheatsheet

- **Build a dashboard** → 3–5 KPI cards top (most important top-left, each = number + label-as-question + delta), then ≤6–9 purposeful charts on a 12-col grid, global time range, everything drillable. ≤7 KPIs. Scannable in 3s.
- **Build a data table** → toolbar (search + filters-as-chips + density toggle + columns menu), sticky header, ~44px rows (compact toggle), numbers right-aligned/tabular, status as badges, leading checkbox + bulk-action bar, trailing `⋯` row menu, pagination at bottom, URL-persisted state, distinct empty/no-results/error/loading-skeleton states.
- **Build a form** → single column, top-aligned labels, sections for >7 fields, mark the minority (optional/required), helper text persistent (never placeholder-as-label), validate on blur, specific inline errors below fields, primary button bottom-right + secondary to its left, autosave for settings only.
- **Need to interrupt for a decision** → modal (≤560px, focus-trapped, destructive=red verb button, cancel focused). **Need context kept / multitask / record detail** → right drawer (~400px). **Small contextual quick action** → popover. **Long/multi-step** → page or wizard, never a modal. **Reversible action** → just do it + Undo toast.
- **Give feedback** → confirmation = toast (top-right, ~5s, +Undo); persistent/contextual status = inline banner; field errors = inline; initial load = skeleton; button action = in-button spinner + disable; instant-feel mutation = optimistic + rollback on fail.
- **Build settings** → secondary left sub-nav + content panel, grouped sections, separate personal vs org scope, consistent save model, RBAC with default roles + grouped permission matrix, billing failures as banner, danger zone with typed confirm.
- **App shell** → left sidebar (grouped, ≤2 levels, collapsible, utility pinned bottom, workspace switcher top) + thin contextual top bar (page title/breadcrumb + ⌘K + notifications + avatar). ⌘K palette with recents, fuzzy search, nav+actions, full keyboard control.

---

## Sources

- Nielsen Norman Group — Infinite Scrolling is Not for Every Website: https://www.nngroup.com/articles/infinite-scrolling/
- Nielsen Norman Group — Infinite Scrolling: When to Use It, When to Avoid It: https://www.nngroup.com/videos/infinite-scrolling-when/
- Nielsen Norman Group — Alternatives to Pagination on Product-Listing Pages: https://www.nngroup.com/articles/alternatives-pagination-listing-pages/
- Carbon Design System — Data Table usage: https://carbondesignsystem.com/components/data-table/usage/
- Carbon Design System — Pagination usage: https://carbondesignsystem.com/components/pagination/usage/
- Carbon Design System — Notification pattern: https://carbondesignsystem.com/patterns/notification-pattern/
- Carbon Design System — Notification component usage: https://carbondesignsystem.com/components/notification/usage/
- Atlassian Design System — Table component: https://atlassian.design/components/table
- Atlassian Design System — Dynamic table guidelines: https://atlassian.design/guidelines/product/components/tables
- PatternFly — Alert design guidelines: https://www.patternfly.org/components/alert/design-guidelines/
- GitLab Pajamas Design System — Toast: https://design.gitlab.com/components/toast/
- Microsoft Fluent 2 — Onboarding: https://fluent2.microsoft.design/onboarding
- Pencil & Paper — Enterprise data tables UX pattern analysis: https://www.pencilandpaper.io/articles/ux-pattern-analysis-enterprise-data-tables
- Stéphanie Walter — Essential resources to design complex data tables: https://stephaniewalter.design/blog/essential-resources-design-complex-data-tables/
- Andrew Coyle — UI considerations for designing large data tables: https://coyleandrew.medium.com/ui-considerations-for-designing-large-data-tables-aa6c1ea93797
- UI Prep — The Ultimate Guide to Designing Data Tables: https://www.uiprep.com/blog/the-ultimate-guide-to-designing-data-tables
- Eleken — Table design UX: https://www.eleken.co/blog-posts/table-design-ux
- Eleken — Empty state UX examples: https://www.eleken.co/blog-posts/empty-state-ux
- Eleken — Modal UX best practices: https://www.eleken.co/blog-posts/modal-ux
- LogRocket — Modal UX best practices: https://blog.logrocket.com/ux-design/modal-ux-best-practices/
- LogRocket — Toast notifications best practices: https://blog.logrocket.com/ux-design/toast-notifications/
- Smashing Magazine — Modal vs. Separate Page: UX Decision Tree: https://www.smashingmagazine.com/2026/03/modal-separate-page-ux-decision-tree/
- UX Patterns for Developers — Modal vs Popover vs Tooltip: https://uxpatterns.dev/pattern-guide/modal-vs-popover-guide
- UX Patterns for Developers — Breadcrumb pattern: https://uxpatterns.dev/patterns/navigation/breadcrumb
- UX Psychology — How to design better destructive action modals: https://uxpsychology.substack.com/p/how-to-design-better-destructive
- Mobbin — Command Palette UI design: https://mobbin.com/glossary/command-palette
- Maggie Appleton — Command K Bars: https://maggieappleton.com/command-bar
- Appcues — Onboarding UX patterns and best practices: https://www.appcues.com/blog/user-onboarding-ui-ux-patterns
- UserOnboard — Empty States onboarding pattern: https://www.useronboard.com/onboarding-ux-patterns/empty-states/
- DataCamp — Effective Dashboard Design: https://www.datacamp.com/tutorial/dashboard-design-tutorial
- Setproduct — Dashboard design principles: https://www.setproduct.com/blog/effective-dashboard-design-principles
- Bricx Labs — Settings page UI examples: https://bricxlabs.com/blogs/settings-page-ui-examples
- Rina Artstain — How to design a permissions framework: https://rinaarts.com/how-to-design-a-permissions-framework/
