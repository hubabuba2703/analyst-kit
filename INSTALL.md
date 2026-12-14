# Установка `analyst-kit`

Один бандл даёт оба аналитических контура: **CSDD-аналитик v7** (настройка
репозиториев, инструмент `csdd_repositories_prepare`, пресет `csdd-analyst-v7`) и
**GAP аналитик v5** (окно «Системы для GAP-анализа», инструмент `gap_targets`, пресет
`gap-analyst-v5`). Внешних зависимостей нет.

## Требования

* DeepSeek Harness линии **`0.2.2-rc.x`** (проверено на `0.2.2-rc.5`): пресеты
  ссылаются на штатные пакеты `@deepseek-ai/dsh-*`.
* Права **Full access** (или подтверждение установки): установка выполняет код
  плагинов в процессе Host.
* `git` в системе не нужен: архив качается по HTTPS, Git внутри плагина встроенный.

## Промпт для агента

```text
Установи бандл DeepSeek Harness из этого репозитория:
https://github.com/hubabuba2703/analyst-kit

1) plugin_manager, action=install_bundle,
   target=https://github.com/hubabuba2703/analyst-kit/archive/refs/tags/v1.0.0.tar.gz
   (если в системе есть git — можно target=github:hubabuba2703/analyst-kit#v1.0.0).
2) plugin_manager, action=list_bundles: dsh-analyst-kit enabled=true, installed=true,
   version=1.0.0, в rows — csdd-repositories, preset-csdd-analyst-v7,
   gap-analyst-targets, preset-gap-analyst-v5.
3) cordis_inspect_query, platform=host, provider=Config, method=listConfigs,
   input={"name": "@deepseek-ai/dsh-agent-preset"}: записи include:preset-csdd-analyst-v7
   и include:preset-gap-analyst-v5 должны быть со status="schema" (не "error").
4) Скажи мне, что установлено, и напомни: пресеты появятся в НОВОМ чате, страницу надо
   перезагрузить; репозитории заводятся во вкладке «Настройка репозиториев СберТройки»,
   системы для GAP задаются кнопкой над полем ввода.
Важно: не устанавливай одновременно csdd-analyst-v7 и gap-analyst-v5 — у них те же id
строк и пресетов, что и у kit. Если они уже стоят, сначала выключи их
(plugin_manager set_bundle enabled=false), потом ставь kit.
Если инструмент вернул incompatible-version, already-installed или другую ошибку —
остановись и покажи её целиком, ничего не переустанавливая наугад.
```

## Проверка после установки

1. `list_bundles`: `dsh-analyst-kit` `enabled: true`, `installed: true`, в `rows` четыре
   строки (два плагина и два пресета).
2. `Config.listConfigs` по `@deepseek-ai/dsh-agent-preset`: оба пресета со
   `status: schema`.
3. Новый чат → селектор пресетов: «CSDD-аналитик (СберТройка ПРО) v7» и «GAP аналитик
   v5».
4. CSDD-чат: «какие скиллы тебе доступны?» → `csdd-pipeline`. GAP-чат: над полем ввода
   появился чип «Системы для GAP-анализа»; скилл — `tz-coverage-table`.
5. Настройки → «Настройка репозиториев СберТройки» открывается, карточка сохраняется.

## Частые ответы инструмента

| Ответ | Что значит |
|---|---|
| `application: applied` | установлено и работает |
| `already-installed` | пакет уже стоит; для обновления сначала `remove_bundle` |
| `not-bundle` | по ссылке скачался не бандл (проверьте тег/архив) |
| пресет в статусе `error` | одна из строк не смонтировалась; покажите текст диагностики |
| два пресета дублируются в ростере | рядом с kit включён отдельный бандл: выключите его |

## Обновление и откат

* Обновление: `remove_bundle` → `install_bundle` с новым тегом. Данные сохраняются
  (`DSH_HOME/csdd-repositories.json`, `DSH_HOME/gap-targets.json`).
* Откат на отдельные бандлы: выключить `dsh-analyst-kit`, включить `dsh-csdd-analyst-v7`
  и/или `dsh-gap-analyst-v5` (если они установлены) — данные те же.
