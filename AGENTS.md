<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

## Design System (Single Source of Truth)

Design tokens live in **one** place: the shared workspace package
`packages/design-system` (`@specvault/design-system`). There is no per-product
theming — `ProductTokens` / `product.tokens` / `themeStyle()` were removed. Both
apps (`docs-vault`, `test-vault`) consume the same package and render in one
light-glass theme. Components reference tokens via Tailwind `app-*` classes or
CSS variables (`var(--*)`), never raw color codes. To change the design, edit
`packages/design-system/src/tokens.ts` and `theme.css` `:root` with the same
values. See `apps/docs-vault/DESIGN.md` and `docs/design-system-migration.md`.

## SpecVault App References

The SpecVault app (`apps/docs-vault`) has the following documentation:

- Design tokens and component specs: `apps/docs-vault/DESIGN.md`
- Architecture Decision Records: `apps/docs-vault/docs/adr/`
- Product specifications: `apps/docs-vault/docs/product-spec/`
- Development notes (chat history, feature specs, design decisions): `apps/docs-vault/docs/specvault-dev/`
