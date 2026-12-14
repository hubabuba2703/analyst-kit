# Окно выбора репозиториев и ручной режим — план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development либо superpowers:executing-plans. Шаги отмечены `- [ ]`.

**Goal:** дать CSDD-аналитику окно выбора репозиториев прогона и обоим пресетам — тумблер «Ручной ввод», отключающий настройки.

**Architecture:** две независимые реализации (подход B): CSDD-половина получает свой стор `csdd-run-targets.json`, маршрут `/csdd-run` и фильтр в `csdd_repositories_prepare`; GAP-половина расширяет существующий стор `gap-targets.json` полем `manual`, маршрут получает метод `mode`, а `gap_targets` — ветку ручного режима. Клиент каждого пресета несёт свой чип и тумблер в `conversation.input.dock`, окно — в `shell.overlay`.

**Tech Stack:** Node ESM (без зависимостей), Cordis-плагины DSH 0.2.2-rc.5, React-компоненты через `window.__ModuleLoader__` (без JSX, `React.createElement`).

**Spec:** `analyst-kit/docs/superpowers/specs/2026-12-14-run-targets-design.md`,
`csdd-analyst-v7/docs/superpowers/specs/2026-12-14-csdd-run-targets-design.md`

## Global Constraints

- Никаких внешних зависимостей: только `node:*` и React из загрузчика.
- Запись файлов состояния — атомарная (`temp` + `rename`), чтение — на каждый запрос, без кеша в памяти.
- Секреты и URL с userinfo не попадают ни в окно, ни в ответы (использовать существующий `publicUrl`).
- Формы ответов маршрутов: `{ ok: true, value }` либо `{ ok: false, error: { code, message } }`; не-POST → 405; тело ≤ 1 МиБ; `connection.requestRejection` обязательна.
- `required` в схемах выхода инструментов не меняется — только необязательные поля.
- Правки только в источниках (`csdd-analyst-v7`, `gap-analyst-v5`); `analyst-kit` пересобирается `scripts/sync.mjs`, руками не правится.
- Русские тексты — только UTF-8; после правок прогонять `scan-mojibake.mjs`.
- Тесты запускаются встроенным Node: `& $env:DSH_NODE_EXECUTABLE --expose-internals <test>`, с `ELECTRON_RUN_AS_NODE=1`.

---

### Task 1: Стор выбора CSDD

**Files:**
- Modify: `csdd-analyst-v7/index.js` (константы рядом с `ROUTE_PATH`, новый стор после `createStore`)
- Test: `csdd-analyst-v7/tests/run-targets.test.mjs` (новый)

**Interfaces:**
- Produces: `createRunTargetStore()` → `{ read(), mutate(change) }`, файл `DSH_HOME/csdd-run-targets.json`,
  документ `{ version: 1, sessions: { [id]: { repos: string[], manual: boolean, updatedAt: string } } }`;
  `normalizeRunTargets(document)`; `RUN_TARGETS_ROUTE = '/csdd-run'`.

- [ ] **Step 1: Тест на изоляцию сессий и восстановление**

```js
// tests/run-targets.test.mjs
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const home = mkdtempSync(path.join(os.tmpdir(), 'csdd-run-'))
process.env.DSH_HOME = home

const { createRunTargetStore, normalizeRunTargets } = await import('../index.js')
const store = createRunTargetStore()
await store.mutate((doc) => ({ ...doc, sessions: { 'session-aaaa': { repos: ['A'], manual: false, updatedAt: 'x' } } }))
const second = await store.mutate((doc) => ({ ...doc, sessions: { ...doc.sessions, 'session-bbbb': { repos: ['B'], manual: true, updatedAt: 'y' } } }))
assert.deepEqual(Object.keys(second.sessions).sort(), ['session-aaaa', 'session-bbbb'])
assert.equal(second.sessions['session-aaaa'].repos[0], 'A')
writeFileSync(path.join(home, 'csdd-run-targets.json'), '{ broken')
assert.deepEqual((await store.read()).sessions, {})
const normalized = normalizeRunTargets({ sessions: { s1: { repos: ['A', 'A', ' '], manual: 1 } } })
assert.deepEqual(normalized.sessions.s1.repos, ['A'])
assert.equal(normalized.sessions.s1.manual, true)
console.log('ok run-targets store')
```

- [ ] **Step 2: Прогон — тест падает** (нет экспортов). Команда как в Global Constraints, ожидаем ошибку импорта.
- [ ] **Step 3: Реализация** — скопировать по образцу стора GAP (`createStore` в `plugins/gap/index.js`): очередь `tail`, `readJson`/`writeJson`, ключ `cleanSessionId`, лимит 50 по `updatedAt`, `normalizeRunTargets` фильтрует пустые имена и дубликаты, `manual` приводит к boolean.
- [ ] **Step 4: Прогон — тест зелёный.**
- [ ] **Step 5: Commit:** `git add -A && git commit -m "feat: стор выбора репозиториев прогона CSDD"`.

### Task 2: Маршрут `/csdd-run`

**Files:** Modify `csdd-analyst-v7/index.js`; Test `csdd-analyst-v7/tests/run-targets.test.mjs` (дополнить).

**Interfaces:**
- Consumes: `createRunTargetStore`, настройки через существующий `createStore()`.
- Produces: `dispatchRunTargets(ctx, settingsStore, runStore, method, args)` и `createRunTargetHandler(...)`;
  `state` → `{ presetId, cards, selected, manual, updatedAt, files }`; `save` → `{ sessionId, selected, manual, updatedAt }`; `clear` → `{ sessionId, cleared: true }`;
  `cards` — `{ id, name, role, enabled, source, detail, path, branch }`.

- [ ] **Step 1: Тест** — на настройках из двух карточек (одна с `git.enabled`, одна без источника): `state` возвращает обе, у второй `enabled: false`; `save` с именем второй → ошибка «не включён ни один источник»; `save` с неизвестным именем → «не найден»; `save` с первой → `selected: ['Первая']`; `clear` → пусто.
- [ ] **Step 2: Прогон — падает.**
- [ ] **Step 3: Реализация** — `state` читает настройки и стор; `save` валидирует по карточкам; `clear` удаляет запись. HTTP-обвязку скопировать из GAP `createHandler`/`readBody`/`sendJson`, маршрут зарегистрировать в `apply` рядом с `/csdd-repositories`.
- [ ] **Step 4: Прогон — зелёный.**
- [ ] **Step 5: Commit.**

### Task 3: Инструмент слушает сессию

**Files:** Modify `csdd-analyst-v7/index.js` (`ctx.tools.register` в `apply`); Test `tests/run-targets.test.mjs`.

**Interfaces:**
- Produces: `execute(input, exec)` читает `exec.agent.session.id`; выход дополнен `mode: "settings" | "manual"`.

- [ ] **Step 1: Тест** — фейковый `exec` с сессией: (а) запись `manual: true` → `ok:true`, `sources: []`, `mode:'manual'`; (б) запись `repos: ['Первая']` при двух включённых → в `sources` только «Первая»; (в) запись `repos: ['Исчезла']` → `ok:false` и `problems[0].name === 'Исчезла'`; (г) записи нет → все включённые, `mode:'settings'`.
- [ ] **Step 2: Прогон — падает.**
- [ ] **Step 3: Реализация** — вынести подготовку в `prepareSelected(ctx, settings, runtime, names)`: фильтр по именам до вызова `prepareAll`, отсутствующие/выключенные → problems, `ok = problems.length === 0`. В `execute` сначала прочитать стор, затем ветки по таблице спеки.
- [ ] **Step 4: Прогон — зелёный.** Отдельно прогнать `tests/smoke.mjs` — регрессий нет.
- [ ] **Step 5: Commit.**

### Task 4: Клиент CSDD, скилл, версия 7.1.0

**Files:** Modify `csdd-analyst-v7/client.js` (вторая регистрация в половине CSDD), `presets/csdd-analyst-v7/skills/csdd-pipeline/SKILL.md`, `package.json`, `CHANGELOG.md`.

**Interfaces:**
- Produces: регистрации `csdd-run-chip` (`conversation.input.dock`, order 16) и `csdd-run-dialog` (`shell.overlay`, order 41); компоненты `RunTargetsChip`, `RunTargetsDialog`; общий стор `runState` с полями `{ sessionId, cards, selected, manual, open, draft, error, loading, saving }`.

- [ ] **Step 1: Компоненты** — по образцу `GapChip`/`GapDialog`: чип показывает «Репозитории: N из M» и тумблер «Ручной ввод» справа; окно — список галочек, неактивные карточки серые с причиной, подсказка при пустом выборе, кнопки «Сохранить»/«Отмена»/«Очистить», ошибка с «Повторить».
- [ ] **Step 2: Загрузка** — `load()` вызывается при смене сессии и **при каждом открытии**; `mode` сохраняется сразу при переключении с откатом при ошибке.
- [ ] **Step 3: Скилл** — блок про окно и `mode: "manual"` (текст из спеки §5).
- [ ] **Step 4: Версия** — `7.1.0`, запись в CHANGELOG.
- [ ] **Step 5: Проверка** — `node --check`-эквивалент: импорт модуля в тесте (`tests/run-targets.test.mjs` уже импортирует `../index.js`), прогон `smoke.mjs`, `scan-mojibake.mjs` по репозиторию.
- [ ] **Step 6: Commit.**

### Task 5: GAP — ручной режим, версия 5.1.0

**Files:** Modify `gap-analyst-v5/index.js` (стор, `dispatch`, `registerTool`), `gap-analyst-v5/client.js` (тумблер), `presets/gap-analyst-v5/skills/tz-coverage-table/SKILL.md`, `package.json`, `CHANGELOG.md`; Test `tests/host.test.mjs`.

**Interfaces:**
- Produces: `normalizeTargets` сохраняет `manual`; `dispatch` принимает метод `mode` (`{ sessionId, manual }` → `{ sessionId, manual, updatedAt }`); `state` возвращает `manual`; `gap_targets` при `manual` отдаёт `{ configured: false, manual: true, systems: [], message: … }`, схема выхода получает необязательное `manual: boolean`.

- [ ] **Step 1: Тесты** — стор сохраняет `manual` и не теряет `systems`; `mode` переключает без потери систем; `gap_targets` при `manual` возвращает `manual: true`; без записи — прежний ответ.
- [ ] **Step 2: Прогон — падает.**
- [ ] **Step 3: Реализация** — минимальные правки трёх мест; тексты из спеки §2.
- [ ] **Step 4: Клиент** — тумблер в чипе и в шапке окна, сохранение через `mode`, откат при ошибке.
- [ ] **Step 5: Скилл** — абзац про `manual: true`.
- [ ] **Step 6: Версия 5.1.0**, CHANGELOG.
- [ ] **Step 7: Прогон тестов зелёный; Commit.**

### Task 6: Кит 1.1.0

**Files:** `analyst-kit/scripts/sync.mjs` (без правок), `analyst-kit/{client.js,plugins/**,cordis.patch.yml,scripts/sync-manifest.json}` (генерация), `package.json`, `CHANGELOG.md`, `INSTALL.md`, `README.md`, `tests/kit.test.mjs`.

- [ ] **Step 1: sync** — `node scripts/sync.mjs`; `--check` чист.
- [ ] **Step 2: Тест кита** — добавить проверки: `csdd-run-chip`, `csdd-run-dialog`, тумблеры в обеих половинах (`csdd-run-manual`, `gap-analyst-manual`).
- [ ] **Step 3: Версия 1.1.0**, CHANGELOG, INSTALL (раздел «Окно выбора и ручной режим»), README (строка).
- [ ] **Step 4: Прогон** — `sync --check`, `tests/kit.test.mjs`, `scan-mojibake.mjs`.
- [ ] **Step 5: Commit.**

### Task 7: Публикация

- [ ] **Step 1: Теги и релизы** — `csdd-analyst-v7` `v7.1.0`, `gap-analyst-v5` `v5.1.0`, `analyst-kit` `v1.1.0`, заметки из CHANGELOG.
- [ ] **Step 2: Проверка установки** — архив кита ставится в временную папку через pnpm, версия `1.1.0`, в установленном `client.js` есть `csdd-run-dialog`.
- [ ] **Step 3: Ручной чек-лист** из спеки (8 пунктов) — выдать пользователю.
