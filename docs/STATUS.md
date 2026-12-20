# pens-tui STATUS — 2026-12-05

## Done (slice 1)
- `substrate/` = opentui vendored (core, keymap, solid, react, ssh, qrcode, native). Tracks upstream main.
- `kit/` = full copy of tau `packages/tui` (465 .ts). Self-contained; @tau/* imports resolve in tau workspace, mapped via compat later.
- `scripts/doctor.ts` → `pens-tui doctor: holds` (exit 0).
- Fixed 2 merge artifacts in `kit/prompt/welcome.ts` (dup class decl, refused_by comment).

## Next
- compat layer: map `@tau/*` + `@oh-my-pi/*` imports → kit/substrate so kit typechecks standalone.
- Extract starfield/water splash as a clean kit module (idea, not code).
- kappa re-point opentui imports → substrate.
- tau renderer big-bang swap → compat adapter over opentui.

## Note
tsc in isolation shows cascade errors (types → never) because @tau/* deps absent; not real defects.
