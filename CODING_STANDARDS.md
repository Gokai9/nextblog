# Coding standards

Judgement-call conventions for this repo. Mechanical rules live in `eslint.config.mjs` and are enforced by the pre-commit/CI guardrail; this file covers what no linter can check.

See `AGENTS.md` for operational conventions (package manager, Next.js version, language, commands).

## Naming

- **No bare numeric magic values.** A numeric whose unit or meaning is unclear at the call site is a possible Mysterious Name. Reveal the unit in the name (e.g. `sizePx`, not `px`) or pair it with a typed constant.
- Names must reveal what a function, variable, or type does or holds. If no honest name comes, the design is murky — revisit before renaming.

## Component library (`components/ui/`)

- All new UI primitives live under `components/ui/`.
- Primitives are Server Components by default (no `"use client"`) unless they manage interactive state.
- Each primitive exports a typed `Props` interface, a `displayName`, and a default export.

## Variants and hover colors

- Variant values are a closed union type (`"default" | "outline" | …`), stored in a `Record<Variant, string>` lookup — not an if/switch cascade.
- A `destructive` variant must deepen its own destructive tone on hover (`hover:bg-destructive-*`), never shift to a different accent color.

## File location

- Route pages: `app/<route>/page.tsx` and `app/layout.tsx`.
- Shared components: `components/` for page sections, `components/ui/` for new design-system primitives. Never `app/componets/` (misspelled legacy folder — enforced by `nextblog/no-wrong-component-location`).
