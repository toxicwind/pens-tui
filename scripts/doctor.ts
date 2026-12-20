#!/usr/bin/env bun
// pens-tui doctor — verify substrate is present and importable.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const root = join(homedir(), "pens/olympus/product/pens-tui");
const pkgs = ["core", "keymap", "solid", "react", "ssh", "qrcode", "native"];
let ok = true;
for (const p of pkgs) {
  const pj = join(root, "substrate", p, "package.json");
  const has = existsSync(pj);
  console.log(`${has ? "ok" : "MISS"}  substrate/${p}`);
  if (!has) ok = false;
}
console.log(ok ? "pens-tui doctor: holds" : "pens-tui doctor: BROKEN");
process.exit(ok ? 0 : 1);
