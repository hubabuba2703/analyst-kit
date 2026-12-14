#!/usr/bin/env node
/**
 * Рергенерация содержимого kit из двух отдельных бандлов.
 *
 * Kit — самодостаточный суперсет: он НЕ зависит от пакетов csdd-analyst-v7 и
 * gap-analyst-v5 (pnpm запрещает exotic-зависимости в подзависимостях), а несёт
 * их код и ассеты внутри себя. Этот скрипт копирует код, скиллы и ассеты из
 * рабочих папок и переписывает патч под kit.
 *
 * Запуск:  node scripts/sync.mjs [--check]
 *   --check  только сравнить, ничего не записывая (для теста на расхождение).
 *
 * Источники по умолчанию — соседние папки:
 *   ../csdd-analyst-v7, ../gap-analyst-v5
 * Переопределение:  CSDD_SOURCE=... GAP_SOURCE=... node scripts/sync.mjs
 */
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const kitRoot = path.resolve(here, '..')
const checkOnly = process.argv.includes('--check')
const csddSource = path.resolve(process.env.CSDD_SOURCE ?? path.join(kitRoot, '..', 'csdd-analyst-v7'))
const gapSource = path.resolve(process.env.GAP_SOURCE ?? path.join(kitRoot, '..', 'gap-analyst-v5'))

const CSDD_PRESET = 'csdd-analyst-v7'
const GAP_PRESET = 'gap-analyst-v5'
const kitPackageName = JSON.parse(fs.readFileSync(path.join(kitRoot, 'package.json'), 'utf8')).name

const changes = []

function write(relative, content) {
  const target = path.join(kitRoot, relative)
  const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : undefined
  if (current === content) return
  changes.push(relative)
  if (checkOnly) return
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}

function read(relative) {
  return fs.readFileSync(path.join(kitRoot, relative), 'utf8')
}

/** Copy a directory tree, returning the list of files it wrote. */
function copyTree(sourceDir, targetRelative, skip = []) {
  const written = []
  const walk = (dir, relative) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (skip.includes(entry.name)) continue
      const from = path.join(dir, entry.name)
      const to = path.join(relative, entry.name)
      if (entry.isDirectory()) walk(from, to)
      else written.push([path.join(targetRelative, to), fs.readFileSync(from, 'utf8')])
    }
  }
  walk(sourceDir, '')
  for (const [relative, content] of written) write(relative, content)
  return written.map(([relative]) => relative)
}

/** Rewrite one bundle's patch rows for the kit: relative module, kit package name. */
function rowsFor(sourceFile, packageName, kind, presetId) {
  const text = fs.readFileSync(sourceFile, 'utf8')
  const marker = text.indexOf('- insert:')
  if (marker < 0) throw new Error(`${sourceFile}: no "insert:" block`)
  let rows = text.slice(marker + '- insert:'.length)
  rows = rows.replace(/^\n+/, '')

  // 1. The profile-level plugin row: point at the kit module and pass the kind.
  const pluginRow = `      name: ${packageName}`
  if (!rows.includes(pluginRow)) throw new Error(`${sourceFile}: plugin row "${packageName}" not found`)
  rows = rows.replace(
    `${pluginRow}\n`,
    `      name: ./index.js\n      config:\n        kind: ${kind}\n`,
  )

  // 2. The GAP preset mounts the same module as a scoped tool provider.
  //
  // A preset's rows are imported by a tree whose resolution base is the profile
  // directory, and DSH only rewrites relative names of profile-level rows (it
  // descends into `group` rows, not into a preset's plugin list). A relative
  // `./index.js` inside the preset therefore resolved to `<profile>/index.js`,
  // its import failed, and the whole preset was reported broken and hidden from
  // the preset selector. Name the installed kit package instead: bare names
  // resolve from the profile's node_modules, exactly as the standalone bundle
  // names itself.
  if (kind === 'gap') {
    const scoped = `            name: ${packageName}\n            config:\n              role: tool`
    if (!rows.includes(scoped)) throw new Error(`${sourceFile}: scoped tool row not found`)
    rows = rows.replace(scoped, `            name: ${kitPackageName}\n            config:\n              kind: gap\n              role: tool`)
  }

  // 3. The skill directory must resolve through the kit package, not the source package.
  const skillNeedle = `resolve("${packageName}/package.json");return p.join(p.dirname(f),"presets","${presetId}"`
  if (!rows.includes(skillNeedle)) throw new Error(`${sourceFile}: skill directory expression not found`)
  rows = rows.replace(skillNeedle, `resolve("dsh-analyst-kit/package.json");return p.join(p.dirname(f),"presets","${presetId}"`)

  return rows.trimEnd() + '\n'
}

const header = `# Патч бандла «Аналитический kit»: два плагина и два пресета в одной установке.
#
# Kit — самодостаточный суперсет: код обоих плагинов и обеих половин клиента
# лежит в этом же пакете, внешних зависимостей нет. Поэтому он ставится и из
# архива GitHub, и из локальной папки, без git и без сети к другим репозиториям.
#
# Что монтируется:
#   1) \`csdd-repositories\` — вкладка «Настройка репозиториев СберТройки»,
#      встроенный Git, инструмент \`csdd_repositories_prepare\`;
#   2) пресет \`${CSDD_PRESET}\` со скиллом \`csdd-pipeline\` и ассетами;
#   3) \`gap-analyst-targets\` — маршрут окна «Системы для GAP-анализа»;
#   4) пресет \`${GAP_PRESET}\` со скиллом \`tz-coverage-table\`.
#
# Пресет GAP монтирует этот же модуль с \`config.kind = gap\`, \`role = tool\`,
# поэтому \`gap_targets\` виден только в его сессиях. Инструмент репозиториев
# берётся из строки 1 — отдельный бандл CSDD для kit не нужен.
#
# ВАЖНО: kit и отдельные бандлы \`csdd-analyst-v7\` / \`gap-analyst-v5\` — это
# альтернативы с одинаковыми id строк и пресетов. Держите выбранным либо kit,
# либо отдельные бандлы: одновременно они конфликтуют.
#
# Файл сгенерирован scripts/sync.mjs из рабочих бандлов; правьте источники, а не
# этот файл, и перегенерируйте: node scripts/sync.mjs
`

write(
  'cordis.patch.yml',
  `${header}- insert:\n${rowsFor(path.join(csddSource, 'cordis.patch.yml'), 'dsh-csdd-analyst-v7', 'csdd', CSDD_PRESET)}${rowsFor(path.join(gapSource, 'cordis.patch.yml'), 'dsh-gap-analyst-v5', 'gap', GAP_PRESET)}`,
)

// Plugin code: the two Host halves with their own libraries.
const skipTopLevel = ['.git', 'node_modules', 'presets', 'docs', 'tests', 'locale', 'client.js', 'package.json', 'cordis.patch.yml', 'README.md', 'CHANGELOG.md', 'INSTALL.md', 'icon.svg', 'LICENSE', '.gitignore', '.gitattributes']
copyTree(csddSource, 'plugins/csdd', skipTopLevel)
copyTree(gapSource, 'plugins/gap', skipTopLevel)

// Presets: skills, assets and the mapping docs travel with the declarations.
copyTree(path.join(csddSource, 'presets', CSDD_PRESET), path.join('presets', CSDD_PRESET))
copyTree(path.join(gapSource, 'presets', GAP_PRESET), path.join('presets', GAP_PRESET))

// Client halves: one module, one registration id (the browser loader requires the
// id to equal the package name), both halves applied inside that registration.
function factoryBody(file) {
  const text = fs.readFileSync(file, 'utf8')
  const anchor = '\n  factory(require) {'
  const start = text.indexOf(anchor)
  if (start < 0) throw new Error(`${file}: "factory(require) {" not found`)
  let body = text.slice(start + anchor.length)
  body = body.replace(/\s*\}\);?\s*$/, '')
  body = body.replace(/\n\s*\},?\s*$/, '')
  return body.trim()
}

const csddBody = factoryBody(path.join(csddSource, 'client.js'))
const gapBody = factoryBody(path.join(gapSource, 'client.js'))
write(
  'client.js',
  `/**
 * Browser half of the analyst kit: both pages in one client module.
 *
 * The browser loader registers a factory whose id equals the package name, so
 * the kit cannot register two modules: this file wraps each bundle's client
 * factory in its own scope and applies both from one plugin object.
 *
 * Assembled by scripts/sync.mjs from the two bundles. Do not edit by hand.
 */
window.__ModuleLoader__.load({
  id: 'dsh-analyst-kit',
  factory(require) {
    const csddHalf = (() => {
${csddBody}
    })()

    const gapHalf = (() => {
${gapBody}
    })()

    return {
      inject: ['slots'],
      apply(ctx) {
        csddHalf.apply(ctx)
        gapHalf.apply(ctx)
      },
    }
  },
})
`,
)

// Drift report: hashes of everything the kit copies, for the sync test.
const hashes = {}
for (const relative of [
  ...listFiles(path.join(kitRoot, 'plugins'), 'plugins'),
  ...listFiles(path.join(kitRoot, 'presets'), 'presets'),
]) {
  hashes[relative] = createHash('sha256').update(fs.readFileSync(path.join(kitRoot, relative))).digest('hex')
}
if (!checkOnly) {
  write('scripts/sync-manifest.json', `${JSON.stringify({ files: hashes }, null, 2)}\n`)
}

function listFiles(dir, prefix = '') {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relative = path.join(prefix, entry.name)
    if (entry.isDirectory()) out.push(...listFiles(path.join(dir, entry.name), relative))
    else out.push(relative)
  }
  return out
}

if (changes.length === 0) console.log('kit: everything is already in sync')
else if (checkOnly) {
  console.error(`kit: out of sync (${changes.length}):\n` + changes.map((item) => `  ${item}`).join('\n'))
  process.exitCode = 1
} else console.log(`kit: updated ${changes.length} file(s):\n` + changes.map((item) => `  ${item}`).join('\n'))
