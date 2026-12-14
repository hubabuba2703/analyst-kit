/**
 * Host half of the analyst kit: one module, two plugin kinds.
 *
 * The kit is a self-contained superset of two bundles, so its patch mounts this
 * module twice and tells it which half to run through `config.kind`:
 *
 *  - `csdd` (default) — repository settings page, bundled Git and the
 *    `csdd_repositories_prepare` tool;
 *  - `gap` — the `/gap-analyst` route for the systems window; with
 *    `config.role = 'tool'` the same kind mounts only the `gap_targets` tool.
 *
 * The implementations live in `plugins/` and are copied from the standalone
 * bundles by `scripts/sync.mjs`; this file only routes.
 */
import * as csdd from './plugins/csdd/index.js'
import * as gap from './plugins/gap/index.js'

/** The Cordis plugin name. */
export const name = 'dsh-analyst-kit'

/** Hard services the mounted halves need. */
export const inject = ['tools']

/** Mount the half the row asks for. */
export function apply(ctx, config) {
  const kind = config !== null && typeof config === 'object' && typeof config.kind === 'string' ? config.kind : 'csdd'
  if (kind === 'gap') return gap.apply(ctx, config)
  return csdd.apply(ctx)
}
