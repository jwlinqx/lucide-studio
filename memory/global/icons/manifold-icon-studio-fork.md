---
name: manifold-icon-studio-fork
description: "The lucide-studio fork (Manifold-Icon-Studio), its fill-modes plan, traps, and the Bleuy pixel-art SVG optimizer pipeline it may host. Read before working on the icon studio."
metadata:
  node_type: memory
  type: project
  modified: 2026-12-07
---

Moved here from the Manifold repo's `memory/global/icons/` on 2026-12-07.

The user forked the official lucide-studio (Next.js, svgson + element-to-path + SVGO) to `jwlinqx/lucide-studio`, cloned at `LINQX Repos/Manifold-Icon-Studio/lucide-studio`. This is the real-repo replacement for the earlier Cowork artifact survey (verdict there was rewrite-not-extend; the fork supersedes the artifact).

Plan at `docs/fill-modes-plan.md` (2026-08-17, PROPOSED): three modes via `useQueryState("mode")` — stroke (default, must stay byte-identical), multi-color fill (per-path fill attribute, RULED over preserving rect/circle element identity which is deferred), pixel-art panel hosting the pixel-art SVG optimizer pipeline (below) (single-document stages only; cross-file alignment + palette snap deferred).

Key trap found in planning: `format`, `optimize`, `getPaths` are lodash.memoize'd on the SVG string ONLY — `_format` already takes an options arg the cache resolver ignores, so mode threading is silently cache-broken until the memoize key includes mode (plan Phase 0). Other chokepoints: format.ts whitelist lines 16-51 strips fill (circle dot-fill exception), output template 108-121; SvgPreview root attrs 806-819; `ColoredPath` renders rainbow debug colors, not real fill; `fillSmallCircles` force-overwrites fill; getRect/getCircle reverse-conversion drops fill when synthesizing elements.

Artifact ports (lint overlay, multi-size preview, tidy) explicitly deferred to a later pass.

Plan Phase 4 added 2026-08-17 (editor UX): zoom/pan MUST go through viewBox manipulation, not CSS transform (SvgEditor coord math depends on it); background submenu paints a wrapper div only; whole-shape drag + shift multi-select ALREADY EXIST (SvgEditor.tsx:425-465, hit area = stroke only) — the gap is arrow-key nudge; flexible panels via react-resizable-panels. Upstream jguddas/lucide-studio last commit 753b484 2026-03-15; clone has all 224 commits. ARCHIVED read-only 2026-09-19 at 224 commits: no public commits ever landed after the fork point, the revamped studio.lucide.dev (modifier application + style modes) is closed-source, and the user's fork is the only open lineage. Nothing can ever be merged from upstream; revamp features must be rebuilt (logged in handoff Open, 2026-09-24). Live studio.lucide.dev runs POST-March code the public repo lacks: preview stroke-weight tabs (?preview=1/3) + pixelated preview (?preview=pixelated), Code tab (?view=code) replacing menu-only react/data copy, Discord link, Report Bug tab. UI-level diff only; internals not comparable without source.

2026-10-20 plan review (commit d7ffcb0, the user's explicit yes): `docs/fill-modes-plan.md` is the current source of truth and supersedes the 2026-09-11 handoff (left stale by ruling). Rulings: mode inferred from the document (no `?mode=`, memoize keys stay single-arg), order 1 → 0 → 4.22 → 2a + Phase 5 (Sept asks) → 2b → 2T → 4.21/23, Phase 3 cut to its own later milestone, exports `var(--token, #hex)`, fill mode illustrations only, mode switch = transient override + red `fill` highlights in Source, viz ramps are not fill sources. TRAP: `format()` flattens `<g>` WITHOUT baking transforms and drops transform/style/class/dasharray; `scripts/check-tidy.ts` (`optimize(file) === file`, `--write`) skips such files; Manifold's `lint:icons` `tidy` rule (FAIL) shells out to it, 6 `view-*` icons stay hand-maintained (WARN). Studio needs `pnpm install` for the new `tsx` devDependency.

Rotation added 2026-10-01 (committed as d389840): src/lib/rotate.ts (90° CW about canvas center, svg-pathdata so arcs stay arcs, elliptical x-axis-rotation +90, 4x round-trip verified 0.001) + Menu "Rotate 90°" after flips + "?preview=rotated" fifth preview tab (static inline SVG in rotate(90 c c) group, non-interactive like pixelated). Sandbox build gotcha: pnpm 9 rejects the repo's pnpm-workspace.yaml and the lockfile doesn't match package.json overrides; build copies need --no-frozen-lockfile.

Radius handle affordance ported from artifact 2026-08-17 (committed c01b2fb 2026-09-11): svg-editor-radius hit dot relocated from circle CENTER to rim at arc angular midpoint (arcMidpoint helper; sweep-flag walk, no large-arc branch needed since center encodes it); selected arcs get pointer-events-none decoration layer = amber #fbbf24 spoke+rim dot (reshape) + blue #60a5fa center dot (move), white outlines; cursors move vs crosshair; radius hover reveals amber. Drag math untouched (keys off class + mouse delta, verified).

Arc multi-drag fix 2026-08-17 (committed c01b2fb 2026-09-11): arcs render class svg-editor-circle (SvgEditor.tsx:813) and the circle drag case bailed on i!==targetI, so grabbing an arc in a multi-selection tore it out of the group; fixed via effectiveSelectionType remap to svg-editor-path when selected.length>1. Single-arc drag + radius warp handle unchanged.

Token integration groundwork 2026-08-17 (committed c01b2fb 2026-09-11): plan Phase 2T = vendored primitives feed + token swatches in fill picker + CIEDE2000 provenance (1.5/4 thresholds from pixel-art spec) + off-system registry. Shipped now: scripts/sync-tokens.mjs (Manifold sibling repo, MANIFOLD_REPO env override), src/lib/tokens/primitives.json (700 stops incl viz ramps), scripts/audit-fills.mjs (vendored CIEDE2000, anchors validated 0.03/0.18/5.53), src/lib/token-candidates.json = 13 Bleuy off-system colors (earth tones + hat teals + sad blues, dE 4.07-10.53) with why/uses/nearestToken for future authoring per token $description convention. Review band NOT in registry, needs the user: #ed7023 1.86, #2b773b 3.05 vs viz praire.550 (better than the 5.53 vs green 500 in the spec), #231f20 3.06, #857f7b 3.45.

Preview modes rebuilt 2026-08-17 (committed c01b2fb 2026-09-11): ?preview=1|3|pixelated toggle row in IconEditor; SvgPreview/SvgEditor take strokeWidth prop (default 2, preview-only, exports untouched); PixelPreview = currentColor substituted with resolved theme color, blob-URL raster at native 24px on canvas, CSS image-rendering:pixelated upscale, re-rasters on value+theme change, non-interactive while active. next build unverifiable in sandbox (Google Fonts fetch blocked), tsc clean.

Pattern recognition extended 2026-08-17 (committed c01b2fb 2026-09-11): `src/lib/manifold-patterns.json` (26 entries with label/severity fields) merged at load in `get-pattern-matches.ts`; SvgPreview red/neutral now keys on severity, not the upstream name-length>16 hack. Signatures generated from `Manifold/assets/iconography/templates/{modifiers,templates}/svg` (39 files) by `scripts/generate-pattern.mjs`; `scripts/verify-patterns.mjs` asserts 39/39 self-match. Corner variants (tl/bl/tr/br) collapse via translation-invariance EXCEPT cog-settings/design/pen-edit whose bl/br are mirrored redraws = 2 keys sharing one label. Skipped as identical to lucide: plus-add=plus, x-delete=x, check-br=small-check. GOTCHA: check-br therefore renders as lucide's RED "small check consider increasing" warning; fix = shadow the lucide key in manifold-patterns.json (Map last-wins), needs the user's call. tsc --noEmit clean via ~/tmp full copy + pnpm.

Absorbed from lucide-icon-studio-artifact on 2026-08-25:

`/Users/jonathenwilks/Documents/Claude/Artifacts/lucide-icon-studio/index.html` — 1,448 lines, vanilla JS, no CDN deps, no Cowork bridge. Point editing with Bézier handles, lint overlay for off-grid anchors and padding/gap violations, break-apart, tidy, primitive re-joining (arcs → circle, lines → rect), multi-size preview, SVG/PNG export, localStorage autosave.

Worth reusing: `parsePathD` tokenizes all SVG path commands to absolute coords; `fmt()` handles 3-decimal rounding and `-0`; DOMParser → normalized model → re-serialize is the right architecture.

**Surveyed 2026-08-16 for hosting the pixel-art SVG optimizer pipeline. Verdict: rewrite, not extend.** ~20 globals with no state container, direct model mutation, UI and logic coupled (`drawGrid` reads checkbox state directly, `PV_SIZES` hardcoded, dragging mutates `model.nodes` in place), `baseView = {cx:12, cy:12, span:28}` hardcodes the 24x24 icon convention.

The specific blocker is the **single-document assumption** baked into the globals. Cross-file alignment and palette auditing are inherently multi-file and would mean threading a file collection through most of its 30+ functions. The user hasn't decided fix-vs-fresh yet.

Note: Cowork artifacts cannot use localStorage or any browser storage API — keep collections in memory. The existing studio uses localStorage, so that code does not survive a port into an artifact.

## Pixel-art SVG optimizer (Bleuy)
Bleuy (DispatchFlow driver mascot, a cyan truck) shipped as pixel art with one shape per pixel — 500 to 1800 nodes, 23 to 116 KB per file. Optimized 2026-08-16 to 5.6 to 12 KB, 76 to 90% reduction, sources untouched. Output in `LINQX UX/bleuy-optimized/`: 5 states (Hat, Default, sad, asleep, eyes-right) all on `viewBox="0 0 48 48"`, plus `xiq-logo.svg` and `xiq-logo-light.svg` extracted from the hat at 38x43.

**Full technique writeup: `LINQX UX/bleuy-optimized/pixel-art-svg-optimizer-spec.md`.** The user wants this ported into a tool panel — undecided between extending the icon studio fork above (or its predecessor artifact survey) or starting fresh.

Four hard-won bits worth not rediscovering:

- **Sub-pixel lattice recovery uses ordinal RANK of distinct sorted edge values, never `round(v/pitch)`** — division produced false collisions on ~100 of 771 cells from float drift. The hat's XIQ logo was 0.1-wide cells on a 0.1043 pitch, leaving a 0.004 gap everywhere; re-emitting at pitch size closed 9,848 color-leak runs down to 2.
- **Fill resolution has four sources**: `fill=`, `style="fill:"`, `class=` via `<style>`, and nothing-at-all which means BLACK. The `style="fill:"` case was caught only by the render diff, which is why verification is not optional.
- **Recolor verification assertion**: `differing_pixels == recolored_cells * scale²` exactly. Catches a missed cell and a geometry shift in one number.
- **Palette canonicalization is per COLOR, not per file** — Bleuy-sad straddled both palettes. Resolve by CIEDE2000 against `design-system-tokens/dist/json/primitives.json`, not by cell-count majority. dE <1.5 = drift, snap it; dE >4 = real difference, escalate.

## Absorbed from bleuy-palette-open-items on 2026-08-25 (what's still unresolved)

11 near-duplicate color pairs harmonized across the Bleuy set 2026-08-16, all resolved onto the Hat/Default values, which turned out to be exact primitive ramp stops (cyan 150/300/500, XIQ green 500). Two greens deliberately left alone pending the user's call:

- **`#65b45a`** — 335 cells, consistent across all five files. dE 0.18 from XIQ green 300 (`#66b45b`). Almost certainly that stop with a round-trip error; snapping would be invisible and would put the green side fully on-ramp.
- **`#2b773b`** — 25 cells in sad/asleep/eyes-right. dE 5.53 from XIQ green 500 and 5.68 from LINQX green 500. Genuinely off-ramp, NOT drift. `#27761b` (exact XIQ green 500) appears only in Hat/Default. Likely meant to be the same green, but it's a real color decision.

**Bleuy rides the XIQ green ramp, not LINQX.** Expected for a FracPro/XIQ asset; matters if these land in a LINQX surface.

Also unresolved: **Bleuy-sad is missing the smokestacks** the other four states have. May be intentional; reads as an omission when the states cycle.

Not a defect but worth knowing — the pixel art bakes the official XIQ arc gradient (`#69b25f` → `#44c8f5`) into five flat steps, none of which are the true endpoints. And the extracted `xiq-logo.svg` arc endpoints measure 2.58 and 1.94 contrast on white, under the 3.0 non-text floor. Fine while the arc is decorative and the IQ carries the meaning.
