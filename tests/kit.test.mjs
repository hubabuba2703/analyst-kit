// Verification for the analyst kit: the bundle manifest, the generated patch, the
// two plugin modules, the combined client file and drift against the sources.
// Runs with plain Node: the kit has no dependencies.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const csddSource = path.resolve(process.env.CSDD_SOURCE ?? path.join(root, '..', 'csdd-analyst-v7'))
const gapSource = path.resolve(process.env.GAP_SOURCE ?? path.join(root, '..', 'gap-analyst-v5'))

const failures = []
function check(name, condition, detail) {
  if (condition) console.log(`ok   ${name}`)
  else {
    failures.push(`${name}${detail === undefined ? '' : ` — ${detail}`}`)
    console.log(`FAIL ${name}${detail === undefined ? '' : ` — ${detail}`}`)
  }
}

const hash = (file) => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const text = (relative) => fs.readFileSync(path.join(root, relative), 'utf8')

// 1. Manifest.
const manifest = JSON.parse(text('package.json'))
check('manifest: name and version', manifest.name === 'dsh-analyst-kit' && /^\d+\.\d+\.\d+$/.test(manifest.version), `${manifest.name}@${manifest.version}`)
check('manifest: declares the bundle patch', manifest.dsh?.bundle?.patch === './cordis.patch.yml', JSON.stringify(manifest.dsh))
check('manifest: declares the web client', manifest.dsh?.client?.platform === 'web')
check(
  'manifest: no external dependencies',
  manifest.dependencies === undefined && manifest.peerDependencies === undefined && manifest.optionalDependencies === undefined,
  JSON.stringify({ dependencies: manifest.dependencies, peerDependencies: manifest.peerDependencies }),
)
check('manifest: files ship code, presets and the patch', ['index.js', 'client.js', 'cordis.patch.yml', 'presets/**'].every((entry) => manifest.files.includes(entry)))
check('manifest: exports locale and icon', Boolean(manifest.exports['./locale/*.json']) && Boolean(manifest.exports['./icon']))

// 2. Generated patch.
const patch = text('cordis.patch.yml')
for (const id of ['csdd-repositories', 'preset-csdd-analyst-v7', 'gap-analyst-targets', 'preset-gap-analyst-v5']) {
  check(`patch: row ${id}`, new RegExp(`- id: ${id}$`, 'm').test(patch))
}
check('patch: both host rows mount the kit module relatively', (patch.match(/name: \.\/index\.js/g) ?? []).length === 2, String((patch.match(/name: \.\/index\.js/g) ?? []).length))
check('patch: csdd plugin row passes its kind', /name: \.\/index\.js\n\s+config:\n\s+kind: csdd/.test(patch))
check('patch: gap plugin row passes its kind', /name: \.\/index\.js\n\s+config:\n\s+kind: gap/.test(patch))
check('patch: the scoped tool row keeps role=tool', /kind: gap\n\s+role: tool/.test(patch))
check(
  'patch: the scoped tool row names the kit package, not a relative path',
  /- id: gap-targets\n\s+name: dsh-analyst-kit\n\s+config:\n\s+kind: gap\n\s+role: tool/.test(patch),
  'a relative name inside a preset resolves against the profile directory and breaks the preset',
)
check(
  'patch: both skill directories resolve through the kit package',
  (patch.match(/resolve\("dsh-analyst-kit\/package\.json"\)/g) ?? []).length === 2,
  String((patch.match(/resolve\("dsh-analyst-kit\/package\.json"\)/g) ?? []).length),
)
check('patch: no standalone package left as a module name', !/name: dsh-(csdd-analyst-v7|gap-analyst-v5)\s*$/m.test(patch))
check('patch: both presets keep their ids', /id: csdd-analyst-v7/.test(patch) && /id: gap-analyst-v5/.test(patch))
check(
  'patch: the preset cards carry no description',
  !/^ {8}description:/m.test(patch),
  'preset metadata is id/name/order/plugins; the card shows only the name',
)
check(
  'patch: the presets keep a name and an order',
  (patch.match(/^ {8}name: '/gm) ?? []).length >= 2 && (patch.match(/^ {8}order: \d+$/gm) ?? []).length === 2,
  `names ${(patch.match(/^ {8}name: '/gm) ?? []).length}, orders ${(patch.match(/^ {8}order: \d+$/gm) ?? []).length}`,
)

// 3. Modules.
const csdd = await import(pathToFileURL(path.join(root, 'plugins', 'csdd', 'index.js')).href)
const gap = await import(pathToFileURL(path.join(root, 'plugins', 'gap', 'index.js')).href)
const kit = await import(pathToFileURL(path.join(root, 'index.js')).href)
check('module csdd: exports apply', typeof csdd.apply === 'function' && typeof csdd.name === 'string')
check('module gap: exports apply', typeof gap.apply === 'function' && typeof gap.name === 'string')
check('kit: exports apply and name', typeof kit.apply === 'function' && kit.name === 'dsh-analyst-kit')
const dispatcher = text('index.js')
check('kit: dispatches on config.kind', dispatcher.includes('config.kind') || dispatcher.includes('config.kind ==='), 'no kind read')
check('kit: delegates to both halves', dispatcher.includes('gap.apply(ctx, config)') && dispatcher.includes('csdd.apply(ctx)'))

// 4. Client: one registration under the package name, both halves applied.
const client = text('client.js')
check('client: registers under the package name', client.includes("id: 'dsh-analyst-kit'"), 'the browser loader requires the package name')
check('client: exactly one loader call', (client.match(/__ModuleLoader__\.load\(/g) ?? []).length === 1, String((client.match(/__ModuleLoader__\.load\(/g) ?? []).length))
check('client: carries the repository settings page', client.includes('csdd-repositories') && client.includes('RepositoriesPage'))
check('client: carries the GAP chip and window', client.includes('gap-analyst-chip') && client.includes('gap-analyst-dialog'))
check('client: applies both halves', /csddHalf\.apply\(ctx\)/.test(client) && /gapHalf\.apply\(ctx\)/.test(client))
check('client: keeps the two halves in separate scopes', client.includes('const csddHalf = (() => {') && client.includes('const gapHalf = (() => {'))
check(
  'client: carries the CSDD run-targets chip and window',
  client.includes("id: 'csdd-run-chip'") && client.includes("id: 'csdd-run-dialog'"),
  'the CSDD selection surface is missing from the bundled client',
)
check(
  'client: both presets carry the manual switch',
  (client.match(/Ручной ввод/g) ?? []).length >= 5 && client.includes('data-gap-analyst-manual') && client.includes('toggleRunManual'),
  `manual switch markers: ${(client.match(/Ручной ввод/g) ?? []).length}`,
)
check(
  'client: the CSDD window re-reads cards on every open',
  /async function openRunDialog\(\)\s*\{[\s\S]{0,400}?loadRunTargets\(/.test(client),
  'the CSDD window must refresh the card list from the Host when it opens',
)
check(
  'client: the GAP window re-reads the card list on every open',
  /if \(state\.sessionId !== null && !state\.loading\) await load\(state\.sessionId\)/.test(client),
  'a cached card list hides a repository added after the first open until the page reloads',
)

// 3b. The scoped GAP tool takes no arguments, so it still declares an
// object-rooted parameters schema: DSH asserts the object root.
const gapModule = text('plugins/gap/index.js')
check(
  'gap module: gap_targets declares an object-rooted parameters schema',
  /parameters: \{\n\s+type: 'object',\n\s+additionalProperties: false,\n\s+properties: \{\},/.test(gapModule),
  'a bare `parameters: {}` is not an object-rooted schema',
)

// The merged client must actually register both halves when the page loads it.
const loaded = []
const reactStub = {
  createElement: () => null,
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect: () => {},
  useMemo: (factory) => factory(),
  useCallback: (callback) => callback,
  useRef: () => ({ current: null }),
}
const clientRequire = (name) => (name === 'react' ? reactStub : {})
new Function('window', 'require', client)({ __ModuleLoader__: { load: (module) => loaded.push(module) } }, clientRequire)
check('client: one module registered on load', loaded.length === 1, String(loaded.length))
check('client: registered id equals the package name', loaded[0]?.id === manifest.name, String(loaded[0]?.id))
let plugin
try {
  plugin = loaded[0].factory(clientRequire)
} catch (error) {
  check('client: factory runs', false, String(error && error.message))
}
check('client: factory returns a slots plugin', Boolean(plugin) && Array.isArray(plugin.inject) && plugin.inject.includes('slots') && typeof plugin.apply === 'function')
const sections = []
const slotCtx = {
  slots: {
    inject: (_slot, factory) => factory(),
    register: (options) => {
      sections.push(options)
      return () => {}
    },
  },
}
try {
  plugin.apply(slotCtx)
} catch (error) {
  check('client: apply runs', false, String(error && error.message))
}
check('client: registers the repository settings section', sections.some((entry) => entry.id === 'csdd-repositories'), JSON.stringify(sections.map((entry) => entry.id)))
check('client: registers the GAP chip', sections.some((entry) => entry.id === 'gap-analyst-chip'), JSON.stringify(sections.map((entry) => entry.id)))
check('client: registers the GAP window', sections.some((entry) => entry.id === 'gap-analyst-dialog'), JSON.stringify(sections.map((entry) => entry.id)))

// 5. Drift: every file the kit carries must match its source byte for byte.
function compareTree(kitRelative, sourceDir) {
  let compared = 0
  const walk = (dir, relative) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const from = path.join(dir, entry.name)
      const inside = path.join(relative, entry.name)
      if (entry.isDirectory()) {
        walk(from, inside)
        continue
      }
      const target = path.join(sourceDir, inside)
      compared += 1
      check(
        `sync: ${path.join(kitRelative, inside)} matches its source`,
        fs.existsSync(target) && hash(target) === hash(from),
        'run node scripts/sync.mjs',
      )
    }
  }
  if (fs.existsSync(path.join(root, kitRelative)) && fs.existsSync(sourceDir)) walk(path.join(root, kitRelative), '')
  return compared
}

let compared = 0
compared += compareTree(path.join('plugins', 'csdd'), csddSource)
compared += compareTree(path.join('plugins', 'gap'), gapSource)
compared += compareTree(path.join('presets', 'csdd-analyst-v7'), path.join(csddSource, 'presets', 'csdd-analyst-v7'))
compared += compareTree(path.join('presets', 'gap-analyst-v5'), path.join(gapSource, 'presets', 'gap-analyst-v5'))
if (compared === 0) console.log('note: sources not found next to the kit, the drift check was skipped')

console.log('')
if (failures.length === 0) console.log('ALL CHECKS PASSED')
else {
  console.log(`FAILURES (${failures.length}):`)
  for (const failure of failures) console.log(`- ${failure}`)
  process.exitCode = 1
}
