/**
 * Shared workload profile for GAP- and CSDD-analyst runs.
 *
 * Five levels are exposed in the repository settings page. The selected level
 * maps to an integer number of concurrently active subagents. Expert mode lets
 * the user edit every level's number; validation stays on the Host so a broken
 * settings document can never reach a workflow with a non-positive limit.
 */

export const LEVEL_COUNT = 5
export const MIN_LIMIT = 1
export const MAX_LIMIT = 20
export const DEFAULT_LEVELS = Object.freeze([3, 5, 8, 12, 20])
export const DEFAULT_SELECTED = 3

/** The profile used when the settings document has no valid workload section. */
export function defaultWorkload() {
  return {
    version: 1,
    selected: DEFAULT_SELECTED,
    expert: false,
    levels: [...DEFAULT_LEVELS],
  }
}

/** Validate one integer limit. */
function normalizeLimit(value) {
  const number = typeof value === 'number' ? value : Number(value)
  if (!Number.isInteger(number) || number < MIN_LIMIT || number > MAX_LIMIT) {
    throw new Error(`Лимит субагентов должен быть целым числом от ${MIN_LIMIT} до ${MAX_LIMIT}`)
  }
  return number
}

/** Validate and detach a workload profile from untrusted input. */
export function normalizeWorkload(input) {
  const source = input && typeof input === 'object' ? input : {}
  const rawLevels = Array.isArray(source.levels) ? source.levels : DEFAULT_LEVELS
  if (rawLevels.length !== LEVEL_COUNT) {
    throw new Error(`Нужно ровно ${LEVEL_COUNT} уровней нагрузки`)
  }
  const levels = rawLevels.map(normalizeLimit)
  for (let index = 1; index < levels.length; index += 1) {
    if (levels[index] < levels[index - 1]) {
      throw new Error('Значения уровней должны не убывать: уровень 1 ≤ уровень 2 ≤ … ≤ уровень 5')
    }
  }
  const selected = source.selected === undefined ? DEFAULT_SELECTED : Number(source.selected)
  if (!Number.isInteger(selected) || selected < 1 || selected > LEVEL_COUNT) {
    throw new Error(`Уровень должен быть целым числом от 1 до ${LEVEL_COUNT}`)
  }
  return {
    version: 1,
    selected,
    expert: source.expert === true,
    levels,
  }
}

/** Read a stored workload, falling back to defaults for a damaged section. */
export function readWorkload(value) {
  try {
    return normalizeWorkload(value)
  } catch {
    return defaultWorkload()
  }
}

/** The configured number of concurrent subagents for the selected level. */
export function activeLimit(workload) {
  return workload.levels[workload.selected - 1]
}

/** A client-safe view of the profile plus the limit actually applied by DSH. */
export function workloadView(workload, coreLimit, reason = '') {
  const configuredLimit = activeLimit(workload)
  const appliedLimit = typeof coreLimit === 'number' ? coreLimit : null
  const applied = appliedLimit !== null && appliedLimit === configuredLimit
  const effectiveLimit = appliedLimit === null ? configuredLimit : Math.min(configuredLimit, appliedLimit)
  return {
    version: workload.version,
    selected: workload.selected,
    expert: workload.expert,
    levels: [...workload.levels],
    configuredLimit,
    appliedLimit,
    effectiveLimit,
    applied,
    reason: applied ? '' : reason || (appliedLimit === null
      ? 'Сервис настроек DSH недоступен'
      : `В DSH применён лимит ${appliedLimit}, а выбран уровень ${configuredLimit}`),
  }
}
