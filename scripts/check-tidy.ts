// Usage: pnpm exec tsx scripts/check-tidy.ts [--json] <file.svg ...>
//
// Reports whether each SVG is in lucide-studio "Tidy" form, i.e. running the
// studio's optimize pipeline over it is a no-op (optimize(file) === file,
// trailing whitespace ignored). A file downloaded from the studio without
// pressing Tidy is formatted but not optimized, so it fails this check.
// Because fillSmallCircles is part of optimize, an unfilled r<=1 circle also
// fails it.
//
// This is the only entry point other repos should use to ask "is this icon
// tidied"; Manifold's assets/iconography/build/lint-icons.mjs shells out to
// it rather than carrying a copy of the pipeline. Exit 1 when any file is
// not tidy, 2 on a read or pipeline error.
//
// --json prints [{ file, tidy, written?, skipped?, error? }] on one line
// instead of the table. --write rewrites every dirty file with its tidied
// form (a truncating write, same bytes the studio's Tidy would give you) and
// reports it as `written`; the exit code then reflects errors only. Review
// the diff. Files with content the pipeline would silently discard (see
// UNSAFE below) are reported as `skipped` and never written.

import { readFileSync, writeFileSync } from "node:fs";
import { optimize } from "../src/lib/optimize";

type Result = {
  file: string;
  tidy: boolean;
  written?: boolean;
  skipped?: string;
  error?: string;
};

// The studio's format() keeps only rect/circle/ellipse/polygon/polyline/
// line/path and a fixed attribute whitelist per element. Everything else is
// dropped silently: a <g transform> wrapper is flattened WITHOUT baking the
// transform into its children (2026-10-20, six Manifold view-* icons were
// mangled this way), and transform=, style=, class=, dasharray, defs/use/
// clipPath/mask vanish. Such a file cannot be judged or rewritten by this
// pipeline; it is reported as skipped and never written.
const UNSAFE = [
  { re: /<g\b/, why: "<g> wrapper (format drops groups without baking transforms)" },
  { re: /\stransform=/, why: "transform attribute (dropped by format)" },
  { re: /<(defs|use|text|clipPath|mask|symbol|style|filter|linearGradient|radialGradient|pattern)\b/, why: "element outside the studio whitelist" },
  { re: /\s(style|class|stroke-dasharray|stroke-dashoffset|opacity|fill-opacity|stroke-opacity|clip-path|mask|filter)=/, why: "attribute outside the studio whitelist" },
];

const unsafeReason = (svg: string) => {
  const body = svg.replace(/<svg\b[^>]*>/, "");
  return UNSAFE.find(({ re }) => re.test(body))?.why;
};

const args = process.argv.slice(2);
const json = args.includes("--json");
const write = args.includes("--write");
const files = args.filter((a) => a !== "--json" && a !== "--write");

if (files.length === 0) {
  console.error(
    "Usage: tsx scripts/check-tidy.ts [--json] [--write] <file.svg ...>",
  );
  process.exit(2);
}

const results: Result[] = files.map((file) => {
  try {
    const source = readFileSync(file, "utf8");
    const skipped = unsafeReason(source);
    if (skipped) return { file, tidy: false, skipped };
    const tidied = optimize(source);
    const tidy = tidied.trim() === source.trim();
    if (!tidy && write) {
      // Keep the file's own trailing-newline convention (the studio's
      // download writes none; most of Manifold's icons have none).
      const eol = /\n$/.test(source) ? "\n" : "";
      writeFileSync(file, tidied.trim() + eol);
      return { file, tidy: false, written: true };
    }
    return { file, tidy };
  } catch (error) {
    return { file, tidy: false, error: String(error) };
  }
});

if (json) {
  console.log(JSON.stringify(results));
} else {
  for (const r of results) {
    const state = r.error
      ? "ERROR"
      : r.skipped
        ? "SKIP "
        : r.written
          ? "WROTE"
          : r.tidy
            ? "TIDY "
            : "DIRTY";
    const note = r.error ?? r.skipped;
    console.log(`${state}  ${r.file}${note ? `  ${note}` : ""}`);
  }
}

// Skipped files never affect the exit code; they are not dirty, just not
// judgeable by this pipeline.
process.exit(
  results.some((r) => r.error)
    ? 2
    : !write && results.some((r) => !r.tidy && !r.skipped)
      ? 1
      : 0,
);
