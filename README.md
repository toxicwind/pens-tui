# pens-tui

One TUI substrate for every pens TUI-based tool. kappa and tau are the first two
products; future TUI tools import `pens-tui/kit` only.

## Layout
- `substrate/` — opentui (upstream `main`, kept in parity). Consumed, never hard-forked.
- `patches/`   — our on-top patches, rebased per opentui bump.
- `compat/`    — adapters (tau-tui API → opentui; kappa solid → shared).
- `kit/`       — pens-owned widgets both products use (render, chat, chrome, composer,
                 status-line, native, kitty/sixel image budget, splash).
- `theme/`     — one theme schema.

## Parity rule
`substrate/` tracks upstream opentui `main`. All pens changes live in `patches/` or
`kit/`. A bump = rebase patches + run both products' TUI suites. No substrate edits
that can't be a patch.

## Status
Scoping done (see `docs/PLAN-pens-tui.md`). First slice: substrate vendored + doctor.
