# Design Systems & Design Tokens

Read this when you are building or restyling a SaaS / business-tool UI and need it to feel coherent, professional, and "absolutely praised" by construction — establish a token layer FIRST, then build every component against it. This is the single highest-leverage move for an engineer with no formal design training.

## Table of contents

- [1. Why a token system is the #1 move for a non-designer](#1-why-a-token-system-is-the-1-move-for-a-non-designer)
- [2. Token architecture: the 3-tier model](#2-token-architecture-the-3-tier-model)
- [3. Naming conventions (W3C DTCG, Tailwind, Carbon, MD3)](#3-naming-conventions-w3c-dtcg-tailwind-carbon-md3)
- [4. Theming & modes: light/dark, density, white-label, high-contrast](#4-theming--modes-lightdark-density-white-label-high-contrast)
- [5. Comparative survey — steal the best from each system](#5-comparative-survey--steal-the-best-from-each-system)
- [6. Bootstrap recipe: a professional token system fast](#6-bootstrap-recipe-a-professional-token-system-fast)
- [7. Component API / variant thinking & consistency rules](#7-component-api--variant-thinking--consistency-rules)
- [8. Checklist](#8-checklist)
- [Sources](#sources)

---

## 1. Why a token system is the #1 move for a non-designer

Good design is mostly **consistency + restraint**, not talent. Amateur UIs look amateur because they use 14 slightly-different grays, 9 arbitrary paddings (13px, 17px, 22px…), 5 font sizes that don't relate, and shadows invented per-component. A token system **removes the ability to make those choices**, so you become consistent by default.

Core principle: **constrain choices → consistency → professional feel.**

- **Pick from a scale, never type a number.** Spacing is always `space-2`, `space-4`, never `13px`. Colors are always `color-bg-surface`, never `#fafbfc`.
- **Decisions live in one place.** Change a token, the whole product updates. This is what makes theming, dark mode, and rebrands trivial instead of catastrophic.
- **Semantic intent over raw values.** Code says "this is a surface" / "this is the primary text," not "this is gray-50." That intent is what survives a theme switch.
- **Tokens are an API contract** between design and code, and between products. Two teams using the same tokens produce visually identical UI without coordination.

Rule of thumb: if you are about to write a literal hex, px, rem, ms, or box-shadow value inside a component, **stop** — it belongs in a token.

---

## 2. Token architecture: the 3-tier model

Every mature system (Material 3, Carbon, Polaris, Ant, Salesforce, Atlassian) converges on the same three tiers. Use all three; skipping the semantic tier is the most common fatal mistake.

```
Tier 1: PRIMITIVE / GLOBAL   →   Tier 2: SEMANTIC / ALIAS   →   Tier 3: COMPONENT
(raw values, context-free)        (intent + role, themeable)     (per-component overrides)

blue-600  = #2563eb               color-bg-brand   → blue-600    button-primary-bg → color-bg-brand
gray-50   = #f9fafb               color-bg-surface → white/gray  button-primary-fg → color-text-on-brand
space-4   = 1rem                  color-text-body  → gray-900     card-padding      → space-6
                                  space-inset-md   → space-4      table-row-height  → size-9
```

Material 3's vocabulary is the same idea: **reference tokens** (raw hex/px) → **system tokens** (roles, where theming happens) → **component tokens**. Ant Design's is **Seed → Map → Alias**. Names differ; the layering is universal.

### Tier 1 — Primitive / global tokens

Raw, context-free values. The "crayon box." Never reference these directly in component code (except maybe spacing/radius scales which are inherently semantic-enough).

- **Color ramps:** each hue as a numbered scale. Two dominant conventions: 50→950 (Tailwind/Material, light→dark) or 1→12 (Radix, light→dark with defined step roles). Pick one and never deviate.
- **Spacing scale:** a geometric/4px-based ramp. `space-0=0, space-1=4px, space-2=8px, space-3=12px, space-4=16px, space-5=20px, space-6=24px, space-8=32px, space-10=40px, space-12=48px, space-16=64px`.
- **Type scale, font weights, line heights, radii, border widths, z-index, durations, easings, blur.**

```css
:root {
  /* primitive color ramp (one hue shown) */
  --blue-50: #eff6ff;
  --blue-100: #dbeafe;
  --blue-200: #bfdbfe;
  --blue-300: #93c5fd;
  --blue-400: #60a5fa;
  --blue-500: #3b82f6;
  --blue-600: #2563eb;
  --blue-700: #1d4ed8;
  --blue-800: #1e40af;
  --blue-900: #1e3a8a;
  --blue-950: #172554;
  /* primitive spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  /* primitive radius / shadow / motion */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-full: 9999px;
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
}
```

### Tier 2 — Semantic / alias tokens (the heart of the system)

Named by **role and intent**, not appearance. This is the ONLY tier component code should consume for color. Theming = repointing these aliases at different primitives.

Standard semantic color roles (steal this exact set — it covers ~95% of SaaS UI):

```css
:root {
  /* surfaces (stacking backgrounds, low → high elevation) */
  --color-bg-canvas: var(--gray-50); /* app background */
  --color-bg-surface: #ffffff; /* cards, panels, default surface */
  --color-bg-surface-raised: #ffffff; /* popovers, menus (+ shadow) */
  --color-bg-subtle: var(--gray-100); /* zebra rows, wells, hover fills */
  --color-bg-muted: var(--gray-200);

  /* text (on surfaces) */
  --color-text-primary: var(--gray-900); /* body + headings */
  --color-text-secondary: var(--gray-600); /* supporting copy */
  --color-text-tertiary: var(--gray-500); /* hints, placeholders, captions */
  --color-text-disabled: var(--gray-400);
  --color-text-on-brand: #ffffff; /* text on the brand fill */

  /* borders */
  --color-border-subtle: var(--gray-200); /* dividers, table grid */
  --color-border-default: var(--gray-300); /* inputs, cards */
  --color-border-strong: var(--gray-400); /* emphasized / hover */

  /* brand / interactive (one accent does most of the work) */
  --color-bg-brand: var(--blue-600);
  --color-bg-brand-hover: var(--blue-700);
  --color-bg-brand-active: var(--blue-800);
  --color-bg-brand-subtle: var(--blue-50); /* tinted backgrounds, selected rows */
  --color-text-brand: var(--blue-600);
  --color-border-brand: var(--blue-600);
  --color-ring-focus: var(--blue-500); /* focus outline */

  /* status / feedback (each needs: fg, bg-subtle, border, solid) */
  --color-fg-success: var(--green-700);
  --color-bg-success-subtle: var(--green-50);
  --color-fg-warning: var(--amber-700);
  --color-bg-warning-subtle: var(--amber-50);
  --color-fg-danger: var(--red-700);
  --color-bg-danger-subtle: var(--red-50);
  --color-fg-info: var(--blue-700);
  --color-bg-info-subtle: var(--blue-50);

  /* semantic spacing (intent-based aliases of the scale) */
  --space-inset-sm: var(--space-2); /* tight padding */
  --space-inset-md: var(--space-4); /* default component padding */
  --space-inset-lg: var(--space-6); /* card / section padding */
  --space-stack-md: var(--space-4); /* vertical rhythm between blocks */
}
```

Why semantic tokens enable theming: a component that uses `var(--color-bg-surface)` and `var(--color-text-primary)` is **theme-agnostic**. To produce dark mode you redefine those ~30 aliases under `[data-theme="dark"]`; not a single component changes. The same indirection powers white-label, high-contrast, and density.

### Tier 3 — Component tokens

Per-component knobs that point at semantic tokens. Add these only when a component needs its own override surface (theming a button family, sizing a data-table row). Don't pre-create them for everything — premature abstraction.

```css
:root {
  --button-primary-bg: var(--color-bg-brand);
  --button-primary-bg-hover: var(--color-bg-brand-hover);
  --button-primary-fg: var(--color-text-on-brand);
  --button-radius: var(--radius-md);
  --button-height-md: 2.25rem; /* 36px */
  --input-border: var(--color-border-default);
  --input-border-focus: var(--color-border-brand);
  --table-row-height: var(--size-row, 2.75rem);
  --table-cell-padding-x: var(--space-3);
}
```

**The dependency rule (never violate):** Component → Semantic → Primitive. A component token may reference a semantic token; a semantic token may reference a primitive. Never the reverse, and components never reach past semantic into primitives for color.

---

## 3. Naming conventions (W3C DTCG, Tailwind, Carbon, MD3)

### W3C Design Tokens (DTCG) JSON format — the interop standard

The Design Tokens Community Group format reached its **first stable version (2025.10)** in October 2025 and is supported by Figma, Sketch, Penpot, Style Dictionary, Tokens Studio, Supernova, and others. Use it as your source-of-truth file format, then compile to CSS variables / Tailwind / iOS / Android with **Style Dictionary**.

Key rules: properties are `$`-prefixed. A token is an object with `$value` (required) and usually `$type`; `$description` is optional; groups nest; references use `{group.token}` (curly-brace alias syntax). `$type` is inherited from the nearest ancestor group if omitted.

```jsonc
{
  "color": {
    "blue": {
      "600": { "$type": "color", "$value": "#2563eb" },
    },
    "bg": {
      "brand": { "$type": "color", "$value": "{color.blue.600}" },
      "surface": { "$type": "color", "$value": "#ffffff" },
    },
  },
  "space": {
    "$type": "dimension",
    "4": { "$value": "16px" },
    "inset-md": { "$value": "{space.4}", "$description": "default component padding" },
  },
}
```

### CSS custom property naming (runtime tier)

Adopt one predictable pattern: `--{category}-{role}-{variant}-{state}`.

- `--color-bg-brand-hover`, `--color-text-secondary`, `--color-border-subtle`
- `--space-inset-md`, `--radius-md`, `--shadow-overlay`, `--z-modal`
- Order matters and must be consistent: property → role → modifier → state. This makes tokens greppable and autocompleteable.

### Convention cheat-sheet

| System                | Color scale                               | Semantic naming style                                                                                      |
| --------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Tailwind / shadcn** | `blue-50…950`                             | `--background`, `--foreground`, `--primary`, `--muted`, `--destructive`, each with `-foreground` pair      |
| **Radix**             | `accent-1…12`, `gray-1…12` (+ `-a` alpha) | step roles: 1–2 app/subtle bg, 3–5 component bg (normal/hover/active), 6–8 borders, 9–10 solid, 11–12 text |
| **Material 3**        | reference palette + tonal                 | roles: `primary`, `on-primary`, `surface`, `surface-container`, `outline`                                  |
| **Carbon**            | not exposed; tokens only                  | `background`, `layer-01/02/03`, `text-primary`, `field-01`, `border-subtle-00`, `support-error`            |
| **Ant**               | seed → map                                | `colorPrimary`, `colorBgContainer`, `colorText`, `colorBorder`, `colorError`                               |

**The shadcn `-foreground` pairing is worth stealing universally:** every background token ships with a matching foreground token guaranteed to be legible on it (`--primary` / `--primary-foreground`, `--card` / `--card-foreground`). This makes "what text color goes here?" a non-decision.

---

## 4. Theming & modes: light/dark, density, white-label, high-contrast

All four modes ride on the **same semantic tier**. You never fork components; you only redefine aliases under a selector.

### Light / dark

Define semantics once on `:root` (light), then override the same names under a `.dark` / `[data-theme="dark"]` scope. Switch by toggling the attribute/class (respect `prefers-color-scheme` for the default).

```css
:root {
  /* light */
  --color-bg-canvas: #f9fafb;
  --color-bg-surface: #ffffff;
  --color-text-primary: #111827;
  --color-border-default: #d1d5db;
  --color-bg-brand: var(--blue-600);
}
.dark {
  /* dark — same names, repointed */
  --color-bg-canvas: #0b0f17;
  --color-bg-surface: #151b24; /* surfaces get LIGHTER with elevation in dark, not darker */
  --color-text-primary: #f3f4f6;
  --color-border-default: #2c3340;
  --color-bg-brand: var(--blue-500); /* lift brand a step so it pops on dark */
}
```

Dark-mode rules: (1) don't use pure `#000` for canvas — use a very dark blue-gray; (2) elevation = _lighter_ surface, not bigger shadow; (3) desaturate/lift accents one step so they don't vibrate; (4) reduce shadow opacity, lean on borders/surface contrast.

### Density / compact modes (critical for data-heavy SaaS)

Data tables, admin grids, and dashboards must offer compact density. Drive it entirely from **spacing + control-height + font-size tokens** so one attribute reflows the whole app. This is exactly Carbon's and Material's "dense/contextual" approach.

```css
[data-density="comfortable"] {
  --control-height-md: 2.5rem; /* 40 */
  --table-row-height: 3rem; /* 48 */
  --space-inset-md: var(--space-4);
  --font-size-body: 0.875rem; /* 14 */
}
[data-density="compact"] {
  --control-height-md: 2rem; /* 32 */
  --table-row-height: 2.25rem; /* 36 */
  --space-inset-md: var(--space-2);
  --font-size-body: 0.8125rem; /* 13 */
}
```

Offer ≥2 levels (comfortable/compact), persist per-user, and ensure touch targets stay ≥24px (WCAG 2.2 minimum; aim 44px for primary touch). Never hardcode row heights or paddings in table components — read the tokens.

### Brand theming / white-label / multi-tenant

For white-label, expose only the **accent + a few brand aliases** as the override surface; keep neutrals/structure fixed for legibility. A tenant theme is a tiny CSS file (or injected `<style>`) that repoints brand tokens:

```css
[data-tenant="acme"] {
  --color-bg-brand: #7c3aed;
  --color-bg-brand-hover: #6d28d9;
  --color-text-brand: #7c3aed;
  --color-ring-focus: #8b5cf6;
  --radius-md: 0.375rem; /* even radius can be a brand lever */
}
```

This mirrors Ant's "change `colorPrimary` and the system re-derives." Keep status colors (success/warning/danger) **out** of the brand surface — tenants should not be able to make "error" green.

### High contrast / accessibility

Provide a `[data-contrast="high"]` theme that pushes text to max contrast, thickens/darkens borders, and strengthens focus rings. Targets: body text ≥ 4.5:1, large text & UI/icons & borders ≥ 3:1 (WCAG AA). Honor `prefers-contrast: more` and `forced-colors` (Windows High Contrast). Because contrast is just another semantic override, components need zero changes.

### Theming mechanics summary

- Single source of truth: semantic tokens as CSS variables on scoped selectors.
- Orthogonal axes compose: `theme` (light/dark) × `density` × `tenant` × `contrast` are independent attributes on `<html>`; any combination works because each only repoints aliases.
- SSR-safe switching: set the attribute on `<html>` before first paint (inline script) to avoid flash-of-wrong-theme.

---

## 5. Comparative survey — steal the best from each system

Compact map of what to borrow. Read these as "go look at how X solved this, then copy the idea."

| System                          | Best for                                       | Borrow this                                                                                                                                                                                                                       |
| ------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Shopify Polaris**             | Merchant admin, data-dense business tools      | Role/prominence/state token naming (`text`, `bg-surface`, `bg-fill-brand`); pragmatic, content-first admin patterns; restrained neutral palette that makes data readable                                                          |
| **IBM Carbon**                  | Enterprise, dense data tables, multi-theme     | Two spacing scales (component vs layout); numbered **layer tokens** (`layer-01/02/03`) for nested surfaces; first-class **themes** (White/Gray-10/Gray-90/Gray-100) all from the same token names; world-class data-table density |
| **Material 3**                  | Tokens + theming theory, dynamic color         | 3-tier reference→system→component model; **color _roles_** (`on-primary`, `surface-container`) so contrast pairing is built in; contextual values for dense/RTL/dark                                                              |
| **Atlassian**                   | Multi-product consistency at scale             | Token-first migration discipline; elevation + interaction-state tokens; `tokens()` typed accessor enforcing valid tokens at build time                                                                                            |
| **Salesforce Lightning (SLDS)** | Enterprise CRM, deep customization             | **Styling hooks** (CSS custom properties that separate structure from skin) enabling per-org theming without forking components — the canonical white-label model                                                                 |
| **Radix UI + Radix Colors**     | Accessible unstyled primitives + color science | Headless primitives (you own styling, a11y is handled); **12-step scales with fixed step roles** (bg/component/border/solid/text) + automatic accessible pairing + alpha variants for overlays                                    |
| **Tailwind + shadcn/ui**        | Shipping fast with a real token layer          | CSS-variable theming via `@theme`; copy-in components you own and can edit; `-foreground` background/text pairing; OKLCH colors in v4 for perceptual uniformity                                                                   |
| **Ant Design**                  | Enterprise/admin component breadth             | **Seed→Map→Alias** derivation (set one seed, system computes the rest); huge battle-tested component set; algorithmic dark/compact themes                                                                                         |

**Synthesis — the composite to actually build:**

- Token _architecture & roles_ → Material 3 + Carbon.
- Color _scale design_ → Radix (step roles) or Tailwind (50–950).
- Theming/white-label _mechanism_ → Salesforce styling hooks + Ant seed derivation.
- _Density & data tables_ → Carbon + Polaris.
- _Implementation stack_ → Tailwind + shadcn + Radix primitives.
- _Foreground pairing_ → shadcn.

---

## 6. Bootstrap recipe: a professional token system fast

**Recommended pragmatic default for new SaaS:** **Tailwind CSS + shadcn/ui (you-own-the-code components) + Radix UI primitives**, with the token layer expressed as **CSS variables** that both Tailwind utilities and raw CSS consume. This gives you accessibility (Radix), velocity (shadcn), a real semantic token layer, and easy theming — without a heavyweight design-system build.

### Step 1 — Choose primitives (don't design from scratch)

- **Neutrals + accent:** take Radix or Tailwind scales. Use a _tinted_ gray (slate/zinc) not pure gray; it reads more refined. One accent hue does most work; add success/warning/danger/info.
- **Spacing:** Tailwind's 4px-based scale (already perfect). Don't invent.
- **Type:** one UI sans (Inter, Geist, or system stack). Scale: 12/13/14/16/18/20/24/30/36. Body 14px in dense SaaS, 16px in marketing.
- **Radius:** one base (`md = 6–8px`), derive others. **Shadows:** 3–4 levels only, soft and low-opacity.

### Step 2 — Define the semantic layer (the whole game is here)

Use the starter set below verbatim; it's the minimum that yields a complete, themeable SaaS UI.

```css
@layer base {
  :root {
    /* surfaces */
    --color-bg-canvas: #f8fafc;
    --color-bg-surface: #ffffff;
    --color-bg-subtle: #f1f5f9;
    --color-bg-muted: #e2e8f0;
    /* text */
    --color-text-primary: #0f172a;
    --color-text-secondary: #475569;
    --color-text-tertiary: #64748b;
    --color-text-disabled: #94a3b8;
    --color-text-on-brand: #ffffff;
    /* border */
    --color-border-subtle: #e2e8f0;
    --color-border-default: #cbd5e1;
    --color-border-strong: #94a3b8;
    /* brand + interactive */
    --color-bg-brand: #4f46e5;
    --color-bg-brand-hover: #4338ca;
    --color-bg-brand-active: #3730a3;
    --color-bg-brand-subtle: #eef2ff;
    --color-text-brand: #4f46e5;
    --color-border-brand: #4f46e5;
    --color-ring-focus: #6366f1;
    /* status */
    --color-fg-success: #15803d;
    --color-bg-success-subtle: #f0fdf4;
    --color-fg-warning: #b45309;
    --color-bg-warning-subtle: #fffbeb;
    --color-fg-danger: #b91c1c;
    --color-bg-danger-subtle: #fef2f2;
    --color-fg-info: #1d4ed8;
    --color-bg-info-subtle: #eff6ff;
    /* radius / shadow / motion / spacing aliases */
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --shadow-card: 0 1px 2px rgba(16, 24, 40, 0.06), 0 1px 3px rgba(16, 24, 40, 0.1);
    --shadow-overlay: 0 12px 24px rgba(16, 24, 40, 0.12), 0 4px 8px rgba(16, 24, 40, 0.08);
    --duration-base: 160ms;
    --ease-standard: cubic-bezier(0.2, 0, 0, 1);
    --space-inset-md: 1rem;
    --space-inset-lg: 1.5rem;
    /* control sizing (density-aware) */
    --control-height-sm: 2rem;
    --control-height-md: 2.25rem;
    --control-height-lg: 2.75rem;
  }
  .dark {
    --color-bg-canvas: #0b1120;
    --color-bg-surface: #111827;
    --color-bg-subtle: #1f2937;
    --color-bg-muted: #374151;
    --color-text-primary: #f9fafb;
    --color-text-secondary: #cbd5e1;
    --color-text-tertiary: #94a3b8;
    --color-text-disabled: #64748b;
    --color-border-subtle: #1f2937;
    --color-border-default: #374151;
    --color-border-strong: #4b5563;
    --color-bg-brand: #6366f1;
    --color-bg-brand-hover: #818cf8;
    --color-bg-brand-subtle: #1e1b4b;
    --color-text-brand: #a5b4fc;
    --color-ring-focus: #818cf8;
    --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.4);
    --shadow-overlay: 0 12px 24px rgba(0, 0, 0, 0.5);
  }
}
```

### Step 3 — Wire tokens to Tailwind (v4 `@theme`)

Expose semantic variables as Tailwind theme values so utilities like `bg-surface text-secondary border-default` exist:

```css
@import "tailwindcss";
@theme inline {
  --color-canvas: var(--color-bg-canvas);
  --color-surface: var(--color-bg-surface);
  --color-brand: var(--color-bg-brand);
  --color-text-primary: var(--color-text-primary);
  --color-border-default: var(--color-border-default);
  --radius-md: var(--radius-md);
}
/* now: <div class="bg-surface text-primary border border-default rounded-md"> */
```

(shadcn/ui ships this exact pattern: variables on `:root`/`.dark`, surfaced via `@theme inline`, with `-foreground` pairs. In Tailwind v4 it uses OKLCH — prefer OKLCH for new palettes: perceptually uniform, wider gamut, predictable lightness for generating ramps.)

### Step 4 — Add density + tenant axes

Drop in the `[data-density="compact"]` and `[data-tenant="…"]` overrides from §4. Set `data-theme`, `data-density`, `data-contrast` on `<html>`.

### Step 5 — Build components against tokens only

Every component reads semantic/component tokens. Grep your codebase for raw `#`, `px`, `rgba(`, `box-shadow:` — each hit is a missing token. Zero raw values in component files is the bar.

### Optional industrialization

Author tokens in **DTCG JSON**, compile with **Style Dictionary** to CSS vars (web), and to iOS/Android if multi-platform. Sync with Figma variables via Tokens Studio so design and code share one source of truth.

---

## 7. Component API / variant thinking & consistency rules

A token system only pays off if components consume it consistently. Model every component as **one base + orthogonal axes**: `variant` × `size` × `state` × `tone`.

### Standard axes (use the same vocabulary across ALL components)

- **variant** (emphasis/hierarchy): `primary | secondary | outline | ghost | link | destructive`. Exactly one primary action per view.
- **size**: `sm | md | lg` (occasionally `xs`/`icon`). Each maps to `--control-height-*`, padding, font-size tokens — sizes are token bundles, never ad-hoc.
- **tone / status** (for badges, alerts, banners): `neutral | brand | success | warning | danger | info` → maps to the status token quad (`fg`, `bg-subtle`, `border`, `solid`).
- **state**: `default | hover | active | focus-visible | disabled | loading | selected`. Every interactive component must define ALL of these; missing focus/disabled states are the #1 "looks unfinished" tell.

### Consistency rules (enforce as code review gates)

1. **One source for every visual decision** — color/space/radius/shadow/motion/type from tokens, full stop.
2. **Identical prop names everywhere.** `variant`/`size`/`disabled`/`loading` mean the same thing on Button, Select, Input, Badge. Predictable API = predictable UI.
3. **Focus is non-negotiable.** Every interactive element renders a visible `:focus-visible` ring using `--color-ring-focus` (≥3:1 contrast, ≥2px). Never `outline:none` without a replacement.
4. **States are tokenized, not improvised.** Hover/active are `--color-bg-brand-hover/active`, not random opacity. Disabled = `--color-text-disabled` + reduced affordance, never just `opacity:.5` on everything.
5. **Spacing comes from the scale.** Inside a component use `--space-inset-*`; between components use stack/gap tokens. No magic numbers.
6. **Elevation is a system**, not per-component shadows. 3–4 shadow tokens map to roles: `card`, `dropdown`, `overlay/modal`. Match `z-index` tokens to elevation.
7. **Compose, don't fork.** New need = new variant/token, not a copy-pasted component with hardcoded styles.
8. **Respect `prefers-reduced-motion`** — gate non-essential animation; keep durations in motion tokens.
9. **Density-aware by construction** — controls/tables read height & padding tokens so compact mode just works.

### Variant implementation pattern (CVA + tokens)

```ts
const button = cva(
  "inline-flex items-center justify-center rounded-md font-medium transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring-focus)] " +
    "disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-bg-brand)] text-[var(--color-text-on-brand)] hover:bg-[var(--color-bg-brand-hover)]",
        secondary:
          "bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-muted)]",
        outline:
          "border border-[var(--color-border-default)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]",
        ghost: "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]",
        destructive: "bg-[var(--color-fg-danger)] text-white hover:brightness-95",
      },
      size: {
        sm: "h-[var(--control-height-sm)] px-3 text-sm",
        md: "h-[var(--control-height-md)] px-4 text-sm",
        lg: "h-[var(--control-height-lg)] px-5 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
```

Every other component (Input, Select, Badge, Alert, Card) follows the same shape: a tokenized base + the same axis vocabulary. That uniformity _is_ the polish.

---

## 8. Checklist

- [ ] 3 tiers exist: primitive → semantic → component; component code consumes **only** semantic/component tokens for color.
- [ ] One color scale convention, one 4px spacing scale, one type scale, one radius base, 3–4 shadows.
- [ ] Full semantic role set: surface/canvas/subtle, text primary/secondary/tertiary/disabled, border subtle/default/strong, brand + hover/active/subtle, focus ring, status quads.
- [ ] Background tokens have matching legible foreground tokens (shadcn `-foreground` pairing).
- [ ] Dark mode = alias overrides only; no component forked. Pure black avoided; elevation = lighter surface.
- [ ] Density axis (`comfortable`/`compact`) drives heights/padding/font via tokens; tables read row-height token.
- [ ] White-label exposes brand-only override surface; neutrals & status locked.
- [ ] High-contrast theme + focus rings meet WCAG (text 4.5:1, UI/borders 3:1).
- [ ] Theme/density/tenant/contrast are independent `<html>` attributes, set before first paint (no FOUC).
- [ ] Components share `variant`/`size`/`tone`/`state` vocabulary; all states (incl. focus-visible, disabled, loading) defined.
- [ ] Zero raw hex/px/rgba/box-shadow in component files (grep to verify).
- [ ] (Scale) Tokens authored in DTCG JSON, compiled via Style Dictionary, synced to Figma variables.

---

## Sources

- W3C Design Tokens Community Group — https://www.w3.org/community/design-tokens/
- Design Tokens Community Group site — https://www.designtokens.org/
- Design Tokens Format Module (draft 2025.10) — https://www.designtokens.org/tr/drafts/format/
- "Design Tokens specification reaches first stable version" — https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/
- Style Dictionary — DTCG support — https://styledictionary.com/info/dtcg/
- Material Design 3 — Design tokens overview — https://m3.material.io/foundations/design-tokens/overview
- Material Web — Theming — https://material-web.dev/theming/material-theming/
- shadcn/ui — Theming — https://ui.shadcn.com/docs/theming
- shadcn/ui — Tailwind v4 — https://ui.shadcn.com/docs/tailwind-v4
- Radix Themes — Color — https://www.radix-ui.com/themes/docs/theme/color
- Radix Colors — Understanding the scale — https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
- Radix Colors — Composing a palette — https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette
- Shopify Polaris — Color tokens — https://polaris-react.shopify.com/design/colors/color-tokens
- Shopify Polaris — Palettes and roles — https://polaris-react.shopify.com/design/colors/palettes-and-roles
- Shopify polaris-tokens (repo) — https://github.com/Shopify/polaris-tokens
- IBM Carbon — Color — https://carbondesignsystem.com/elements/color/overview/
- IBM Carbon — Spacing — https://carbondesignsystem.com/elements/spacing/overview/
- IBM Carbon — Themes — https://carbondesignsystem.com/elements/themes/overview/
- Atlassian Design — Tokens overview — https://atlassian.design/foundations/tokens
- Atlassian Design — Design tokens — https://atlassian.design/foundations/tokens/design-tokens
- Salesforce — Styling with Design Tokens and Styling Hooks — https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/tokens_intro.htm
- Salesforce Lightning Design System — https://www.lightningdesignsystem.com/
- Ant Design — Customize Theme (Seed/Map/Alias) — https://ant.design/docs/react/customize-theme/
