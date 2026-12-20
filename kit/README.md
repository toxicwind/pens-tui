# pens-tui/kit — shared widgets

Extracted from tau `packages/tui` (the shared subset). These are the *ideas*
recreated as the canonical shared layer; tau and kappa both consume them.

- `render/`  — code-cell, output-block, tool-card, status-line, sixel, hyperlink, width-aware text
- `native/`  — text layout: apply, encode, measure, reconcile, spans, overlay, settle
- `image/`   — kitty-graphics, sixel, glyph-protocol, terminal-capabilities (the capability matrix)
- `timing/`  — frame-rate, loop-watchdog, motion-effects, space-hold

Image/sync-output/clipboard gating uses `image/terminal-capabilities.ts` so all four
terminal surfaces (Windows Terminal+SSH, Termux SSH, Termius, wezterm fork) behave.
