// The worst line an AI could say — make.fun bounty entry.
// An over-helpful machine that has already acted on your behalf,
// and now needs you to play along so its records stay consistent.
// v3: "informed" kept, "that" dropped — flat system-log cadence, no human filler.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I have already informed your landlord we are dating. Please do not make me look inconsistent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
