/**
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
const React = require('react');
    const h = React.createElement;

    const ROUTE = '/csdd-repositories';
    const RUN_ROUTE = '/csdd-run';
    const RUN_PRESET_ID = 'csdd-analyst-v7';
    const GIT_PANEL_ID = 'csddrepo-git-panel';

    const STYLE = `
.csddrepo-page { display: flex; flex-direction: column; gap: 18px; padding: 4px 2px 24px; }
.csddrepo-page * { box-sizing: border-box; }
.csddrepo-priority-line {
  margin: 0; font-size: 12px; line-height: 16px; font-weight: 700;
  color: var(--dsw-alias-state-error-primary);
}
.csddrepo-block {
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  border-radius: 12px; padding: 14px 16px;
  display: flex; flex-direction: column; gap: 12px;
}
.csddrepo-block-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.csddrepo-heading { margin: 0; font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.csddrepo-muted { color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 18px; margin: 0; }
.csddrepo-mono { font-family: ui-monospace, "Cascadia Mono", Consolas, monospace; font-size: 12px; }
.csddrepo-row { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); }
.csddrepo-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.csddrepo-label { font-size: 12px; font-weight: 550; color: var(--dsw-alias-label-secondary); }
.csddrepo-page .csddrepo-input, .csddrepo-page .csddrepo-select {
  width: 100%; min-width: 0; height: 32px; padding: 0 9px;
  border-radius: 8px; font-size: 13px;
  border: 1px solid var(--dsw-alias-border-l2);
  background-color: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
.csddrepo-page .csddrepo-input:focus, .csddrepo-page .csddrepo-select:focus {
  outline: 2px solid #1f6feb; outline-offset: 1px;
}
.csddrepo-page .csddrepo-btn {
  height: 32px; padding: 0 12px; border-radius: 8px; font-size: 12.5px; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l2);
  background-color: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}
.csddrepo-page .csddrepo-btn:hover { border-color: var(--dsw-alias-brand-primary); }
.csddrepo-page .csddrepo-btn-with-icon { display: inline-flex; align-items: center; gap: 6px; }
.csddrepo-page .csddrepo-btn:disabled { opacity: 0.55; cursor: default; }
.csddrepo-page .csddrepo-btn-primary {
  background-color: #1f6feb;
  border-color: #1f6feb;
  color: #ffffff;
  font-weight: 600;
}
.csddrepo-page .csddrepo-btn-primary:hover { background-color: #1a5fd0; border-color: #1a5fd0; }
.csddrepo-page .csddrepo-btn-check { display: inline-flex; align-items: center; gap: 6px; }
.csddrepo-page .csddrepo-btn-check-ok { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }
.csddrepo-page .csddrepo-btn-check-error { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }
.csddrepo-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.csddrepo-card {
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2); padding: 12px 14px;
  display: flex; flex-direction: column; gap: 10px;
}
.csddrepo-card-off { opacity: 0.62; }
.csddrepo-card-editing { border-color: #1f6feb; }
.csddrepo-card-head { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; min-height: 32px; }
.csddrepo-name { font-weight: 600; font-size: 13.5px; color: var(--dsw-alias-label-primary); }
.csddrepo-branch {
  font-size: 11px; padding: 1px 7px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary);
}
.csddrepo-choices { display: flex; gap: 8px; flex-wrap: wrap; }
.csddrepo-page .csddrepo-choice {
  display: inline-flex; align-items: center; gap: 6px; cursor: pointer; min-height: 32px;
  padding: 0 11px 0 9px; border-radius: 999px; font-size: 12.5px;
  border: 1px solid var(--dsw-alias-border-l2);
  background-color: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
}
.csddrepo-page .csddrepo-choice:hover { border-color: #1f6feb; }
.csddrepo-page .csddrepo-choice input { margin: 0; accent-color: #1f6feb; cursor: pointer; }
.csddrepo-page .csddrepo-choice-on {
  border-color: #1f6feb;
  box-shadow: inset 0 0 0 1px #1f6feb;
  font-weight: 600;
}
.csddrepo-page .csddrepo-choice-off { opacity: 0.55; cursor: default; }
.csddrepo-page .csddrepo-choice-off:hover { border-color: var(--dsw-alias-border-l2); }
.csddrepo-source {
  display: flex; gap: 8px; align-items: flex-start; flex-wrap: wrap;
  padding: 8px 10px; border-radius: 8px; border: 1px dashed var(--dsw-alias-border-l1);
}
.csddrepo-source-git { border-color: var(--dsw-alias-border-l2); }
.csddrepo-switch {
  display: inline-flex; align-items: center; gap: 7px; cursor: pointer; font-size: 12.5px;
  color: var(--dsw-alias-label-primary);
}
.csddrepo-page .csddrepo-switch input { width: 14px; height: 14px; accent-color: #1f6feb; cursor: pointer; }
.csddrepo-note-warn { color: var(--dsw-alias-state-error-primary); font-size: 12px; margin: 0; }
.csddrepo-hint { color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 16px; margin: 0; }
.csddrepo-error {
  border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 8px;
  padding: 8px 10px; color: var(--dsw-alias-state-error-primary); font-size: 12.5px;
}
.csddrepo-empty { color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
.csddrepo-spacer { flex: 1 1 auto; }
.csddrepo-collapse-head {
  display: inline-flex; align-items: center; gap: 8px; width: 100%; min-height: 28px;
  padding: 3px 0; cursor: pointer; text-align: left;
  background: none; border: 0; color: inherit; font: inherit;
}
.csddrepo-collapse-head:hover { color: #1f6feb; }
.csddrepo-page .csddrepo-btn:focus-visible,
.csddrepo-page .csddrepo-iconbtn:focus-visible,
.csddrepo-page .csddrepo-collapse-head:focus-visible,
.csddrepo-page .csddrepo-choice input:focus-visible,
.csddrepo-page .csddrepo-switch input:focus-visible {
  outline: 2px solid #1f6feb; outline-offset: 1px;
}
.csddrepo-chevron { display: inline-flex; color: var(--dsw-alias-label-secondary); transition: transform 120ms ease; }
.csddrepo-chevron-open { transform: rotate(90deg); }
.csddrepo-page .csddrepo-iconbtn {
  width: 32px; height: 32px; padding: 0; flex: 0 0 auto;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 8px; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l2);
  background-color: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
}
.csddrepo-page .csddrepo-iconbtn:hover { border-color: #1f6feb; color: var(--dsw-alias-label-primary); }
.csddrepo-page .csddrepo-iconbtn:disabled { opacity: 0.55; cursor: default; }
.csddrepo-source .csddrepo-iconbtn { align-self: center; }
.csddrepo-page .csddrepo-iconbtn-danger:hover {
  border-color: var(--dsw-alias-state-error-primary);
  color: var(--dsw-alias-state-error-primary);
}
.csddrepo-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.csddrepo-cache { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.csddrepo-progress { display: flex; flex-direction: column; gap: 4px; }
.csddrepo-progress-track {
  height: 6px; border-radius: 999px; overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  background-color: var(--dsw-alias-bg-layer-1);
}
.csddrepo-progress-bar { height: 100%; width: 0; border-radius: 999px; background-color: #1f6feb; transition: width 300ms ease; }
.csddrepo-progress-bar-indeterminate { width: 35%; animation: csddrepo-progress-move 1.1s ease-in-out infinite; }
@keyframes csddrepo-progress-move {
  from { margin-left: -35%; }
  to { margin-left: 100%; }
}
.csddrepo-progress-text { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.csddrepo-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; border: 0;
  overflow: hidden; white-space: nowrap; clip: rect(0 0 0 0);
}
.csddrepo-spin { display: inline-flex; animation: csddrepo-spin 900ms linear infinite; }
@keyframes csddrepo-spin { to { transform: rotate(360deg); } }
.csddrepo-workload-grid { display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); }
.csddrepo-page .csddrepo-level {
  display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
  min-height: 76px; padding: 9px 11px; border-radius: 10px; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l2);
  background-color: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary); text-align: left;
}
.csddrepo-page .csddrepo-level:hover { border-color: #1f6feb; }
.csddrepo-page .csddrepo-level-active {
  border-color: #1f6feb;
  box-shadow: inset 0 0 0 1px #1f6feb;
  background-color: color-mix(in srgb, #1f6feb 10%, var(--dsw-alias-bg-layer-2));
}
.csddrepo-level-name { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.csddrepo-level-count { font-size: 20px; font-weight: 650; line-height: 24px; }
.csddrepo-level-unit { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.csddrepo-workload-expert { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); }
`;

    const PHASE_LABELS = {
      prepare: 'подготовка',
      fetch: 'получение',
      write: 'запись файлов',
    };

    function formatBytes(value) {
      const bytes = Number(value);
      if (!Number.isFinite(bytes) || bytes <= 0) return '';
      const units = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'];
      let size = bytes;
      let unit = 0;
      while (size >= 1024 && unit < units.length - 1) {
        size /= 1024;
        unit += 1;
      }
      const digits = unit === 0 || size >= 100 ? 0 : size >= 10 ? 1 : 2;
      return `${size.toFixed(digits).replace('.', ',')} ${units[unit]}`;
    }

    function progressText(task) {
      const phase = PHASE_LABELS[task.phase] || 'обновление';
      if (task.done === true) return task.error ? 'не удалось' : 'готово';
      const parts = [];
      parts.push(task.percent === null ? phase : `${task.percent}%`);
      if (task.percent !== null) parts.push(phase);
      if (task.total > 0) parts.push(`${task.loaded} из ${task.total}`);
      if (task.speed > 0) parts.push(`${formatBytes(task.speed)}/с`);
      else if (task.bytes > 0) parts.push(`получено ${formatBytes(task.bytes)}`);
      return parts.join(' · ');
    }

    /** Seconds spent on the current download, for a Host without progress data. */
    function ElapsedLabel() {
      const [seconds, setSeconds] = React.useState(0);
      React.useEffect(() => {
        const startedAt = Date.now();
        const timer = setInterval(() => setSeconds(Math.round((Date.now() - startedAt) / 1000)), 1000);
        return () => clearInterval(timer);
      }, []);
      return seconds > 0 ? h('span', null, ` · ${seconds} с`) : null;
    }

    /** Put a path on the clipboard, with a fallback for a locked-down page. */
    async function copyText(value) {
      const text = String(value || '');
      if (text === '') return false;
      try {
        if (navigator.clipboard !== undefined && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch {
        // the page may deny the clipboard API; the textarea path below retries
      }
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      try {
        area.select();
        return document.execCommand('copy') === true;
      } catch {
        return false;
      } finally {
        document.body.removeChild(area);
      }
    }

    /** An icon button that copies a path and confirms it for a moment. */
    function CopyPathButton(props) {
      const [state, setState] = React.useState({ status: 'idle', at: 0 });
      React.useEffect(() => {
        if (state.status === 'idle') return undefined;
        const timer = setTimeout(() => setState({ status: 'idle', at: 0 }), 1500);
        return () => clearTimeout(timer);
      }, [state]);
      const copied = state.status === 'copied';
      const failed = state.status === 'failed';
      const label = copied ? 'Путь скопирован' : failed ? 'Не удалось скопировать путь' : 'Скопировать путь';
      return h(
        'span',
        { style: { display: 'inline-flex' } },
        h(IconButton, {
          icon: copied === true ? 'check' : 'copy',
          label,
          onClick: async () => {
            const ok = await copyText(props.value);
            setState({ status: ok ? 'copied' : 'failed', at: Date.now() });
          },
        }),
        h('span', { className: 'csddrepo-sr', role: 'status', 'aria-live': 'polite' }, copied || failed ? label : ''),
      );
    }

    function shortRevision(value) {
      const text = String(value || '');
      return text.length > 12 ? text.slice(0, 12) : text;
    }

    function Field(props) {
      return h('label', { className: 'csddrepo-field' }, h('span', { className: 'csddrepo-label' }, props.label), props.children);
    }

    function Switch(props) {
      return h(
        'label',
        { className: 'csddrepo-switch', title: props.hint || '' },
        h('input', {
          type: 'checkbox',
          checked: props.checked === true,
          onChange: (event) => props.onChange(event.target.checked),
        }),
        h('span', null, props.label),
      );
    }

    /** One exclusive connection choice: Git or the analyst's own folder. */
    function SourceChoice(props) {
      const value = props.value === 'local' ? 'local' : props.value === 'git' ? 'git' : '';
      return h(
        'div',
        {
          className: 'csddrepo-choices',
          role: 'radiogroup',
          'aria-label': props.label || 'Способ подключения',
          title: props.disabled === true ? props.hint || '' : '',
        },
        ...[
          ['git', 'Git'],
          ['local', 'Своя папка'],
        ].map(([optionValue, optionLabel]) =>
          h(
            'label',
            {
              key: optionValue,
              className: `csddrepo-choice${value === optionValue ? ' csddrepo-choice-on' : ''}${props.disabled === true ? ' csddrepo-choice-off' : ''}`,
            },
            h('input', {
              type: 'radio',
              name: props.name,
              value: optionValue,
              checked: value === optionValue,
              disabled: props.disabled === true,
              onChange: () => props.onChange(optionValue),
            }),
            h('span', null, optionLabel),
          ),
        ),
      );
    }

    /** One inline stroke icon; the page ships no icon package. */
    function IconGlyph(props) {
      const box = {
        width: 16,
        height: 16,
        viewBox: '0 0 16 16',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.6,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
      };
      if (props.name === 'check') return h('svg', box, h('path', { d: 'M3 8.4 6.3 11.7 13 4.6' }));
      if (props.name === 'download')
        return h('svg', box, h('path', { d: 'M8 2.6v7.1' }), h('path', { d: 'M4.9 6.8 8 9.9l3.1-3.1' }), h('path', { d: 'M2.9 12.9h10.2' }));
      if (props.name === 'edit') return h('svg', box, h('path', { d: 'M10.6 2.9l2.5 2.5-7.4 7.4-3.2.7.7-3.2z' }), h('path', { d: 'M9.1 4.4l2.5 2.5' }));
      if (props.name === 'trash')
        return h(
          'svg',
          box,
          h('path', { d: 'M2.6 4.4h10.8' }),
          h('path', { d: 'M6 4.4V2.9h4v1.5' }),
          h('path', { d: 'M4.6 4.4l.6 8.4h5.6l.6-8.4' }),
          h('path', { d: 'M6.7 6.9v3.6' }),
          h('path', { d: 'M9.3 6.9v3.6' }),
        );
      if (props.name === 'chevron') return h('svg', box, h('path', { d: 'M6 3.4 10.7 8 6 12.6' }));
      if (props.name === 'copy')
        return h(
          'svg',
          box,
          h('path', { d: 'M5.4 5.4h6.2v6.2H5.4z' }),
          h('path', { d: 'M3.4 10.6V3.4h7.2' }),
        );
      if (props.name === 'loading') return h('svg', box, h('path', { d: 'M8 2.4a5.6 5.6 0 1 0 5.6 5.6' }));
      if (props.name === 'close')
        return h('svg', box, h('path', { d: 'M3.6 3.6l8.8 8.8' }), h('path', { d: 'M12.4 3.6l-8.8 8.8' }));
      return null;
    }

    /** An icon-only action; the visible label lives in the tooltip. */
    function IconButton(props) {
      return h(
        'button',
        {
          type: 'button',
          className: `csddrepo-iconbtn${props.danger === true ? ' csddrepo-iconbtn-danger' : ''}`,
          title: props.label,
          'aria-label': props.label,
          disabled: props.disabled === true,
          onClick: props.onClick,
        },
        h('span', { className: props.spinning === true ? 'csddrepo-spin' : undefined }, h(IconGlyph, { name: props.spinning === true ? 'loading' : props.icon })),
      );
    }

    function BranchPicker(props) {
      const value = props.value || '';
      const options = props.branches || [];
      const known = options.includes(value);
      return h(
        'div',
        { className: 'csddrepo-row' },
        h(
          Field,
          { label: 'Ветка' },
          h(
            'select',
            { className: 'csddrepo-select', value: known ? value : '', onChange: (event) => props.onChange(event.target.value) },
            h('option', { value: '' }, options.length === 0 ? 'ветка по умолчанию (HEAD)' : 'ветка по умолчанию (HEAD)'),
            ...(known ? [] : value ? [h('option', { key: 'saved', value }, value)] : []),
            ...options.map((branch) => h('option', { key: branch, value: branch }, branch)),
          ),
        ),
        h(
          'div',
          { className: 'csddrepo-actions', style: { alignItems: 'flex-end' } },
          h(
            'button',
            { type: 'button', className: 'csddrepo-btn', disabled: props.busy, onClick: props.onLoad },
            props.busy ? 'Загрузка…' : 'Загрузить ветки',
          ),
        ),
      );
    }

    function RepositoryEditor(props) {
      const draft = props.draft;
      const set = (patch) => props.onChange({ ...draft, ...patch });
      const setGit = (patch) => set({ git: { ...draft.git, ...patch } });
      const setLocal = (patch) => set({ local: { ...draft.local, ...patch } });
      const source = draft.git.enabled ? 'git' : draft.local.enabled ? 'local' : 'git';
      return h(
        'div',
        { className: 'csddrepo-card csddrepo-card-editing' },
        h(
          'div',
          { className: 'csddrepo-card-head' },
          h('span', { className: 'csddrepo-name' }, props.title),
          draft.id ? h('span', { className: 'csddrepo-muted' }, draft.name || 'без названия') : null,
        ),
        h(
          Field,
          { label: 'Название' },
          h('input', {
            className: 'csddrepo-input',
            value: draft.name,
            placeholder: 'ТМС',
            autoFocus: true,
            onChange: (event) => set({ name: event.target.value }),
          }),
        ),
        h(SourceChoice, {
          name: 'csddrepo-draft-source',
          label: 'Способ подключения',
          value: source,
          onChange: (value) =>
            set({
              git: { ...draft.git, enabled: value === 'git' },
              local: { ...draft.local, enabled: value === 'local' },
            }),
        }),
        source === 'git'
          ? h(
              'div',
              { className: 'csddrepo-source csddrepo-source-git' },
              h(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: 10, width: '100%' } },
                h(
                  Field,
                  { label: 'Ссылка на репозиторий' },
                  h('input', {
                    className: 'csddrepo-input csddrepo-mono',
                    value: draft.git.url,
                    placeholder: 'https://git.sbertroika.ru/team/repository',
                    onChange: (event) => setGit({ url: event.target.value }),
                  }),
                ),
                h(BranchPicker, {
                  value: draft.git.branch,
                  branches: props.branches,
                  busy: props.branchesBusy,
                  onChange: (branch) => setGit({ branch }),
                  onLoad: props.onLoadBranches,
                }),
              ),
            )
          : h(
              'div',
              { className: 'csddrepo-source' },
              h(
                'div',
                { style: { display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap', width: '100%' } },
                h(
                  'div',
                  { style: { flex: '1 1 320px', minWidth: 0 } },
                  h(
                    Field,
                    { label: 'Путь к папке' },
                    h('input', {
                      className: 'csddrepo-input csddrepo-mono',
                      value: draft.local.path,
                      placeholder: 'C:\\work\\repository',
                      onChange: (event) => setLocal({ path: event.target.value }),
                    }),
                  ),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'csddrepo-btn',
                    onClick: async () => {
                      const picked = await props.pickDirectory();
                      if (typeof picked === 'string') setLocal({ path: picked });
                    },
                  },
                  'Выбрать папку',
                ),
              ),
            ),
        props.error ? h('div', { className: 'csddrepo-error' }, props.error) : null,
        h(
          'div',
          { className: 'csddrepo-actions' },
          h(
            'button',
            { type: 'button', className: 'csddrepo-btn csddrepo-btn-primary', disabled: props.busy, onClick: props.onSave },
            props.busy ? 'Сохранение…' : 'Сохранить',
          ),
          h('button', { type: 'button', className: 'csddrepo-btn', onClick: props.onCancel }, 'Отмена'),
        ),
      );
    }

    function RepositoryCard(props) {
      const repo = props.repo;
      const source = repo.git.enabled ? 'git' : repo.local.enabled ? 'local' : '';
      const both = repo.git.enabled && repo.local.enabled;
      const busy = props.busy;
      const syncing = props.syncing;
      const locked = props.locked === true;
      const task = props.task;
      const running = task !== undefined && task !== null && task.done !== true;
      const cachePath = String(repo.git.cachePath || props.fallbackPath || '');
      const cacheBytes = Number(repo.git.cacheBytes) || 0;
      const localBytes = Number(repo.local.bytes) || 0;
      const actions = [
        h(IconButton, {
          icon: 'edit',
          label: locked ? 'Сначала закончите редактирование другой карточки' : 'Изменить репозиторий',
          disabled: locked,
          onClick: () => props.onEdit(repo),
        }),
        h(IconButton, { icon: 'trash', label: 'Удалить репозиторий', danger: true, onClick: () => props.onDelete(repo) }),
      ];
      const statusTarget = source === 'git' ? repo.git : repo.local;
      const available = statusTarget.status === 'ok';
      const failed = statusTarget.status === 'error';
      const statusError = String(statusTarget.lastError || '');
      const revision =
        source === 'git'
          ? repo.git.status === 'ok' && repo.git.resolvedCommit
            ? shortRevision(repo.git.resolvedCommit)
            : ''
          : repo.local.status === 'ok' && repo.local.resolvedCommit
            ? shortRevision(repo.local.resolvedCommit)
            : '';
      return h(
        'div',
        { className: `csddrepo-card${repo.git.enabled || repo.local.enabled ? '' : ' csddrepo-card-off'}` },
        h(
          'div',
          { className: 'csddrepo-card-head' },
          h('span', { className: 'csddrepo-name' }, repo.name),
          h('span', { className: 'csddrepo-spacer' }),
          h(
            'button',
            {
              type: 'button',
              className: `csddrepo-btn csddrepo-btn-check${available === true ? ' csddrepo-btn-check-ok' : ''}${failed === true ? ' csddrepo-btn-check-error' : ''}`,
              title: failed === true ? String(statusError || 'Проверить доступность') : 'Проверить доступность',
              onClick: () => props.onCheck(repo.id),
            },
            busy ? h('span', { className: 'csddrepo-spin' }, h(IconGlyph, { name: 'loading' })) : null,
            available === true ? 'Доступен' : 'Проверить',
          ),
        ),
        h(SourceChoice, {
          name: `csddrepo-source-${repo.id}`,
          label: `Способ подключения: ${repo.name}`,
          value: source,
          disabled: locked || busy || syncing || running,
          hint: locked ? 'Сначала закончите редактирование другой карточки' : '',
          onChange: (value) => props.onSource(repo.id, value),
        }),
        h(
          'div',
          { className: `csddrepo-source${source === 'git' ? ' csddrepo-source-git' : ''}` },
          source === 'git'
            ? h(
                'span',
                { className: 'csddrepo-muted csddrepo-mono csddrepo-truncate', style: { flex: '1 1 200px' } },
                repo.git.url || 'ссылка не задана',
              )
            : source === 'local'
              ? h(
                  'span',
                  { className: 'csddrepo-muted csddrepo-mono csddrepo-truncate', style: { flex: '1 1 200px' } },
                  repo.local.path || 'путь не задан',
                )
              : h('span', { className: 'csddrepo-muted' }, 'источник не выбран'),
          source === 'git' && repo.git.branch ? h('span', { className: 'csddrepo-branch' }, repo.git.branch) : null,
          source === 'local' && localBytes > 0 ? h('span', { className: 'csddrepo-branch' }, formatBytes(localBytes)) : null,
          revision ? h('span', { className: 'csddrepo-muted csddrepo-mono' }, revision) : null,
          source === 'local' && repo.local.path ? h(CopyPathButton, { value: repo.local.path }) : null,
          ...actions,
        ),
        source === 'git'
          ? h(
              'div',
              { className: 'csddrepo-cache' },
              h(
                'span',
                {
                  className: 'csddrepo-hint csddrepo-mono csddrepo-truncate',
                  style: { flex: '1 1 160px' },
                  title: cachePath,
                },
                cachePath ? `Папка с файлами репозитория: ${cachePath}` : 'Папка с файлами репозитория:',
              ),
              cacheBytes > 0 ? h('span', { className: 'csddrepo-branch' }, formatBytes(cacheBytes)) : null,
              cachePath === '' ? null : h(CopyPathButton, { value: cachePath }),
              cachePath === '' || repo.git.status === 'error'
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'csddrepo-btn csddrepo-btn-with-icon',
                      disabled: busy || syncing || running,
                      title: 'Загрузить копию репозитория в кэш',
                      onClick: () => props.onSync(repo.id),
                    },
                    h(IconGlyph, { name: 'download' }),
                    syncing || running ? 'Загрузка…' : repo.git.status === 'error' ? 'Повторить' : 'Загрузить',
                  )
                : null,
            )
          : null,
        task
          ? h(
              'div',
              { className: 'csddrepo-progress' },
              task.done === true && task.error
                ? h('p', { className: 'csddrepo-note-warn' }, `Синхронизация: ${task.error}`)
                : h(
                    'div',
                    { className: 'csddrepo-progress-track' },
                    h('div', {
                      className: `csddrepo-progress-bar${task.percent === null && task.done !== true ? ' csddrepo-progress-bar-indeterminate' : ''}`,
                      style: task.percent === null ? undefined : { width: `${task.percent}%` },
                    }),
                  ),
              h('span', { className: 'csddrepo-progress-text' }, progressText(task)),
              h('span', { className: 'csddrepo-sr', role: 'status', 'aria-live': 'polite' }, PHASE_LABELS[task.phase] || ''),
            )
          : syncing
            ? h(
                'div',
                { className: 'csddrepo-progress' },
                h(
                  'div',
                  { className: 'csddrepo-progress-track' },
                  h('div', { className: 'csddrepo-progress-bar csddrepo-progress-bar-indeterminate' }),
                ),
                h('span', { className: 'csddrepo-progress-text' }, 'Загрузка копии и запись файлов', h(ElapsedLabel, null)),
                h('span', { className: 'csddrepo-sr', role: 'status', 'aria-live': 'polite' }, 'Идёт загрузка копии репозитория'),
              )
            : null,
        both ? h('p', { className: 'csddrepo-note-warn' }, 'Включены оба способа: аналитик использует Git, своя папка проигнорирована.') : null,
        repo.git.enabled && repo.git.lastError ? h('p', { className: 'csddrepo-hint' }, `Git: ${repo.git.lastError}`) : null,
        repo.local.enabled && repo.local.lastError ? h('p', { className: 'csddrepo-hint' }, `Своя папка: ${repo.local.lastError}`) : null,
      );
    }

    /** The saved account: fields appear only on request or when nothing is saved. */
    function CredentialSection(props) {
      const credential = props.credential || { configured: false, username: '' };
      const editing = props.editing === true;
      const showForm = credential.configured !== true || editing;
      return h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        h(
          'div',
          { className: 'csddrepo-block-head' },
          h(
            'span',
            { className: 'csddrepo-label' },
            credential.configured ? `Учётные данные: сохранены (${credential.username})` : 'Учётные данные: не сохранены',
          ),
          credential.configured && !editing
            ? h(
                'div',
                { className: 'csddrepo-actions' },
                h('button', { type: 'button', className: 'csddrepo-btn', onClick: props.onEdit }, 'Изменить'),
                h(IconButton, { icon: 'trash', label: 'Удалить учётные данные', danger: true, onClick: props.onClear }),
              )
            : null,
        ),
        showForm
          ? h(
              'div',
              { className: 'csddrepo-row' },
              h(
                Field,
                { label: 'Логин' },
                h('input', {
                  className: 'csddrepo-input',
                  value: props.credentials.username,
                  autoComplete: 'off',
                  onChange: (event) => props.onChange({ ...props.credentials, username: event.target.value }),
                }),
              ),
              h(
                Field,
                { label: 'Пароль или токен' },
                h('input', {
                  className: 'csddrepo-input',
                  type: 'password',
                  value: props.credentials.password,
                  autoComplete: 'new-password',
                  onChange: (event) => props.onChange({ ...props.credentials, password: event.target.value }),
                }),
              ),
            )
          : null,
        showForm
          ? h(
              'div',
              { className: 'csddrepo-actions' },
              h('button', { type: 'button', className: 'csddrepo-btn', onClick: props.onSave }, 'Сохранить учётные данные'),
              editing ? h('button', { type: 'button', className: 'csddrepo-btn', onClick: props.onCancel }, 'Отмена') : null,
            )
          : null,
      );
    }

    /** The Git block: collapsed by default, engine fields only in expert mode. */
    function GitSettingsBlock(props) {
      const open = props.open === true;
      const expert = props.expert === true;
      const form = props.form;
      const setForm = (patch) => props.onFormChange({ ...form, ...patch });
      return h(
        'div',
        { className: 'csddrepo-block' },
        h(
          'h3',
          { className: 'csddrepo-heading', style: { margin: 0 } },
          h(
            'button',
            {
              type: 'button',
              className: 'csddrepo-collapse-head',
              'aria-expanded': open ? 'true' : 'false',
              'aria-controls': GIT_PANEL_ID,
              onClick: props.onToggle,
            },
            h('span', { className: `csddrepo-chevron${open ? ' csddrepo-chevron-open' : ''}` }, h(IconGlyph, { name: 'chevron' })),
            h('span', null, 'Git и учётные данные'),
          ),
        ),
        open && form
          ? h(
              'div',
              { id: GIT_PANEL_ID, style: { display: 'flex', flexDirection: 'column', gap: 12 } },
              h(
                'div',
                { className: 'csddrepo-actions' },
                h(Switch, {
                  checked: expert,
                  label: 'Режим эксперта',
                  hint: 'Показать движок Git, путь к git.exe, каталог кэша и исключения',
                  onChange: props.onExpertChange,
                }),
              ),
              h(
                'div',
                { className: 'csddrepo-row' },
                h(
                  Field,
                  { label: 'Сервер Git' },
                  h('input', {
                    className: 'csddrepo-input csddrepo-mono',
                    value: form.server,
                    onChange: (event) => setForm({ server: event.target.value }),
                  }),
                ),
                h(
                  Field,
                  { label: 'Синхронизация' },
                  h(
                    'select',
                    {
                      className: 'csddrepo-select',
                      value: String(form.syncMinutes ?? 0),
                      onChange: (event) => setForm({ syncMinutes: Number(event.target.value) }),
                    },
                    h('option', { value: '0' }, 'отключена'),
                    h('option', { value: '1' }, 'каждую минуту'),
                    h('option', { value: '5' }, 'каждые 5 минут'),
                    h('option', { value: '10' }, 'каждые 10 минут'),
                  ),
                ),
                expert
                  ? h(
                      Field,
                      { label: 'Движок Git' },
                      h(
                        'select',
                        { className: 'csddrepo-select', value: form.engine, onChange: (event) => setForm({ engine: event.target.value }) },
                        h('option', { value: 'bundled' }, 'встроенный — без установленного Git'),
                        h('option', { value: 'system' }, 'системный git.exe'),
                      ),
                    )
                  : null,
                expert
                  ? h(
                      Field,
                      { label: 'Путь к git.exe (для системного движка)' },
                      h('input', {
                        className: 'csddrepo-input csddrepo-mono',
                        value: form.executable,
                        placeholder: 'git',
                        onChange: (event) => setForm({ executable: event.target.value }),
                      }),
                    )
                  : null,
                expert
                  ? h(
                      Field,
                      { label: 'Каталог кэша' },
                      h('input', {
                        className: 'csddrepo-input csddrepo-mono',
                        value: form.cacheDir,
                        onChange: (event) => setForm({ cacheDir: event.target.value }),
                      }),
                    )
                  : null,
                expert
                  ? h(
                      Field,
                      { label: 'Исключать из копии (через запятую)' },
                      h('input', {
                        className: 'csddrepo-input csddrepo-mono',
                        value: form.exclusionsText,
                        placeholder: 'node_modules',
                        onChange: (event) => setForm({ exclusionsText: event.target.value }),
                      }),
                    )
                  : null,
              ),
              expert ? h('p', { className: 'csddrepo-hint' }, props.engineHint) : null,
              h(CredentialSection, {
                credential: props.credential,
                credentials: props.credentials,
                editing: props.credentialEditing,
                onChange: props.onCredentialsChange,
                onEdit: props.onCredentialEdit,
                onCancel: props.onCredentialCancel,
                onSave: props.onCredentialSave,
                onClear: props.onCredentialClear,
              }),
              h(
                'div',
                { className: 'csddrepo-actions' },
                h('button', { type: 'button', className: 'csddrepo-btn csddrepo-btn-primary', onClick: props.onSaveGit }, 'Сохранить настройки Git'),
              ),
            )
          : null,
      );
    }

    function subagentWord(count) {
      const lastTwo = Math.abs(Number(count)) % 100;
      const last = lastTwo % 10;
      if (lastTwo >= 11 && lastTwo <= 14) return 'субагентов';
      if (last === 1) return 'субагент';
      if (last >= 2 && last <= 4) return 'субагента';
      return 'субагентов';
    }

    function WorkloadBlock(props) {
      const value = props.value;
      const open = props.open === true;
      const set = (patch) => props.onChange({ ...value, ...patch });
      const setLevel = (index, text) => {
        const levels = value.levels.slice();
        levels[index] = text === '' ? 0 : Number(text);
        set({ levels });
      };
      return h(
        'div',
        { className: 'csddrepo-block' },
        h(
          'h3',
          { className: 'csddrepo-heading', style: { margin: 0 } },
          h(
            'button',
            {
              type: 'button',
              className: 'csddrepo-collapse-head',
              'aria-expanded': open ? 'true' : 'false',
              'aria-controls': 'csddrepo-workload-panel',
              onClick: props.onToggle,
            },
            h('span', { className: `csddrepo-chevron${open ? ' csddrepo-chevron-open' : ''}` }, h(IconGlyph, { name: 'chevron' })),
            h('span', null, 'Регулировка нагрузок'),
          ),
        ),
        open
          ? h(
              'div',
              { id: 'csddrepo-workload-panel', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
              h(
                'div',
                { className: 'csddrepo-actions', style: { alignItems: 'flex-end' } },
                h(
                  'div',
                  { style: { flex: '1 1 220px', minWidth: 0 } },
                  h(
                    Field,
                    { label: 'Уровень' },
                    h(
                      'select',
                      {
                        className: 'csddrepo-select',
                        value: String(value.selected),
                        disabled: props.busy,
                        onChange: (event) => set({ selected: Number(event.target.value) }),
                      },
                      ...value.levels.map((limit, index) =>
                        h('option', { key: index, value: String(index + 1) }, `Уровень ${index + 1} — ${limit} ${subagentWord(limit)}`),
                      ),
                    ),
                  ),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'csddrepo-btn csddrepo-btn-primary',
                    disabled: props.busy,
                    onClick: props.onSave,
                  },
                  props.busy ? 'Применение…' : 'Применить',
                ),
              ),
              h(
                'div',
                { className: 'csddrepo-actions' },
                h(
                  'label',
                  { className: 'csddrepo-switch' },
                  h('input', {
                    type: 'checkbox',
                    checked: value.expert === true,
                    onChange: (event) => set({ expert: event.target.checked }),
                  }),
                  h('span', null, 'Режим эксперта'),
                ),
              ),
              value.applied === false
                ? h(
                    'p',
                    { className: 'csddrepo-note-warn' },
                    `Лимит не применён: ${value.reason || 'нет связи с настройками субагентов'}`,
                  )
                : null,
              value.expert === true
                ? h(
                    'div',
                    { className: 'csddrepo-workload-expert' },
                    ...value.levels.map((limit, index) =>
                      h(
                        Field,
                        { key: index, label: `Уровень ${index + 1}` },
                        h('input', {
                          className: 'csddrepo-input',
                          type: 'number',
                          min: 1,
                          max: 20,
                          value: limit,
                          disabled: props.busy,
                          onChange: (event) => setLevel(index, event.target.value),
                        }),
                      ),
                    ),
                  )
                : null,
              props.notice ? h('p', { className: 'csddrepo-muted', style: { margin: 0 } }, props.notice) : null,
            )
          : null,
      );
    }

    function RepositoriesPage(props) {
      const call = props.call;
      const [data, setData] = React.useState(null);
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState('');
      const [syncing, setSyncing] = React.useState('');
      const [draft, setDraft] = React.useState(null);
      const [draftError, setDraftError] = React.useState('');
      const [branches, setBranches] = React.useState([]);
      const [branchesBusy, setBranchesBusy] = React.useState(false);
      const [gitForm, setGitForm] = React.useState(null);
      const [gitOpen, setGitOpen] = React.useState(false);
      const [expert, setExpert] = React.useState(false);
      const [credentials, setCredentials] = React.useState({ username: '', password: '' });
      const [credentialEditing, setCredentialEditing] = React.useState(false);
      const [notice, setNotice] = React.useState('');
      const [syncResult, setSyncResult] = React.useState(null);
      const [tasks, setTasks] = React.useState({});
      const [syncedPaths, setSyncedPaths] = React.useState({});
      const [workloadDraft, setWorkloadDraft] = React.useState(null);
      const [workloadBusy, setWorkloadBusy] = React.useState(false);
      const [workloadNotice, setWorkloadNotice] = React.useState('');
      const [workloadOpen, setWorkloadOpen] = React.useState(false);
      const [reposOpen, setReposOpen] = React.useState(false);

      const reload = React.useCallback(async () => {
        const result = await call('state');
        if (!result.ok) {
          setError(result.error.message);
          return;
        }
        setData(result.value);
        setDraft(current => {
          if (!current || !current.id) return current;
          const stillExists = (result.value.repositories || []).some((row) => row.id === current.id);
          return stillExists ? current : null;
        });
        setError('');
      }, [call]);

      React.useEffect(() => {
        reload();
      }, [reload]);

      const tasksRef = React.useRef({});
      const tasksSignature = React.useRef('');

      React.useEffect(() => {
        let alive = true;
        let timer = null;
        const schedule = (delay) => {
          timer = setTimeout(tick, delay);
        };
        const tick = async () => {
          const result = await call('progress', {});
          if (!alive) return;
          let delay = 5000;
          if (result.ok) {
            const next = {};
            for (const task of result.value.tasks || []) next[task.id] = task;
            // a running task is polled closely; an idle page is polled rarely
            delay = Object.keys(next).length > 0 ? 1500 : 5000;
            const signature = JSON.stringify(next);
            if (signature !== tasksSignature.current) {
              const finished = Object.keys(tasksRef.current).some(
                (id) => next[id] === undefined || (next[id].done === true && tasksRef.current[id].done !== true),
              );
              tasksSignature.current = signature;
              tasksRef.current = next;
              setTasks(next);
              if (finished) await reload();
            }
          }
          if (alive) schedule(delay);
        };
        tick();
        return () => {
          alive = false;
          if (timer !== null) clearTimeout(timer);
        };
      }, [call, reload]);

      React.useEffect(() => {
        const timer = setInterval(() => {
          reload();
        }, 30000);
        return () => clearInterval(timer);
      }, [reload]);

      React.useEffect(() => {
        if (data && gitForm === null) {
          setGitForm({
            engine: data.git.engine,
            executable: data.git.executable,
            server: data.git.server,
            cacheDir: data.git.cacheDir,
            exclusionsText: (data.git.exclusions || []).join(', '),
            syncMinutes: data.git.syncMinutes ?? 0,
          });
        }
      }, [data, gitForm]);

      React.useEffect(() => {
        if (data && data.workload && workloadDraft === null) {
          setWorkloadDraft({
            selected: data.workload.selected,
            expert: data.workload.expert,
            levels: data.workload.levels.slice(),
            configuredLimit: data.workload.configuredLimit,
            appliedLimit: data.workload.appliedLimit,
            applied: data.workload.applied,
            reason: data.workload.reason,
          });
        }
      }, [data, workloadDraft]);

      if (error !== '') {
        return h(
          'div',
          { className: 'csddrepo-page' },
          h('style', null, STYLE),
          h('div', { className: 'csddrepo-error' }, error),
          h('button', { type: 'button', className: 'csddrepo-btn', onClick: () => reload() }, 'Повторить'),
        );
      }
      if (!data) {
        return h('div', { className: 'csddrepo-page' }, h('style', null, STYLE), h('p', { className: 'csddrepo-muted' }, 'Загрузка настроек…'));
      }

      const repos = data.repositories || [];
      const engineLabel =
        data.git.engine === 'system'
          ? `системный git — ${data.git.system?.version || 'не найден'}`
          : 'встроенный (Git устанавливать не нужно)';

      const saveWorkload = async () => {
        setWorkloadBusy(true);
        setWorkloadNotice('');
        const result = await call('saveWorkload', { workload: workloadDraft });
        setWorkloadBusy(false);
        if (!result.ok) {
          setWorkloadNotice(result.error.message);
          return;
        }
        const next = result.value.workload;
        setWorkloadDraft({
          selected: next.selected,
          expert: next.expert,
          levels: next.levels.slice(),
          configuredLimit: next.configuredLimit,
          appliedLimit: next.appliedLimit,
          applied: next.applied,
          reason: next.reason,
        });
        await reload();
        setWorkloadNotice(
          result.value.applied
            ? `Применено: ${next.effectiveLimit} субагентов одновременно`
            : `Настройка сохранена, но DSH применяет ${next.appliedLimit === null ? '—' : next.appliedLimit}: ${result.value.reason || next.reason}`,
        );
      };

      const startCreate = () => {
        setDraft({ id: '', name: '', role: 'code', git: { enabled: true, url: '', branch: '' }, local: { enabled: false, path: '' } });
        setBranches([]);
        setDraftError('');
      };

      const startEdit = (repo) => {
        const source = repo.git.enabled || !repo.local.enabled ? 'git' : 'local';
        setDraft({
          id: repo.id,
          name: repo.name,
          role: repo.role,
          git: { enabled: source === 'git', url: repo.git.url, branch: repo.git.branch },
          local: { enabled: source === 'local', path: repo.local.path },
        });
        setBranches(repo.git.branch ? [repo.git.branch] : []);
        setDraftError('');
      };

      const saveDraft = async () => {
        setBusy('draft');
        const result = await call('saveRepository', { repository: draft });
        setBusy('');
        if (!result.ok) {
          setDraftError(result.error.message);
          return;
        }
        setDraft(null);
        await reload();
        setNotice('Репозиторий сохранён');
      };

      const changeDraft = (next) => {
        setDraft(next);
        if (draftError !== '') setDraftError('');
      };

      const cancelDraft = () => {
        setDraft(null);
        setDraftError('');
      };

      const loadBranches = async () => {
        setBranchesBusy(true);
        const result = await call('listBranches', { url: draft.git.url });
        setBranchesBusy(false);
        if (!result.ok) {
          setDraftError(result.error.message);
          return;
        }
        setBranches(result.value.branches || []);
        setDraftError('');
        if (!draft.git.branch && result.value.defaultBranch) {
          setDraft({ ...draft, git: { ...draft.git, branch: result.value.defaultBranch } });
        }
      };

      const setSource = async (id, source) => {
        const repo = repos.find((entry) => entry.id === id);
        if (!repo) return;
        const missing = source === 'git' ? String(repo.git.url || '') === '' : String(repo.local.path || '') === '';
        if (missing) {
          setDraft({
            id: repo.id,
            name: repo.name,
            role: repo.role,
            git: { enabled: source === 'git', url: repo.git.url, branch: repo.git.branch },
            local: { enabled: source === 'local', path: repo.local.path },
          });
          setBranches(repo.git.branch ? [repo.git.branch] : []);
          setDraftError(source === 'git' ? 'Укажите ссылку на репозиторий' : 'Укажите путь к своей папке');
          return;
        }
        const result = await call('setSource', { id, source });
        if (!result.ok) setNotice(result.error.message);
        await reload();
      };

      const checkOne = async (id) => {
        setBusy(id);
        const result = await call('checkRepository', { id });
        setBusy('');
        if (!result.ok) setNotice(result.error.message);
        await reload();
      };

      const syncOne = async (id) => {
        setSyncing(id);
        setSyncResult(null);
        setNotice('Загрузка репозитория может занять несколько минут.');
        const result = await call('syncRepository', { id });
        setSyncing('');
        if (!result.ok) {
          setNotice(result.error.message);
          return;
        }
        if (result.value.status === 'error') {
          setNotice(`Загрузить не удалось: ${result.value.problem || result.value.name}`);
          await reload();
          return;
        }
        setSyncResult(result.value);
        if (typeof result.value.path === 'string' && result.value.path !== '') {
          setSyncedPaths((current) => ({ ...current, [id]: result.value.path }));
        }
        setNotice('');
        await reload();
      };

      const remove = async (repo) => {
        const result = await call('deleteRepository', { id: repo.id });
        if (!result.ok) setNotice(result.error.message);
        await reload();
      };

      const saveGit = async () => {
        const exclusions = String(gitForm.exclusionsText || '')
          .split(/[,;\s]+/)
          .map((value) => value.trim())
          .filter((value) => value !== '');
        const saved = await call('saveGitSettings', { ...gitForm, exclusions });
        if (!saved.ok) {
          setNotice(saved.error.message);
          return;
        }
        setGitForm({
          engine: saved.value.git.engine,
          executable: saved.value.git.executable,
          server: saved.value.git.server,
          cacheDir: saved.value.git.cacheDir,
          exclusionsText: (saved.value.git.exclusions || []).join(', '),
          syncMinutes: saved.value.git.syncMinutes ?? 0,
        });
        await reload();
        setNotice('Настройки Git сохранены');
      };

      const saveAccount = async () => {
        const result = await call('saveCredentials', credentials);
        if (!result.ok) {
          setNotice(result.error.message);
          return;
        }
        setCredentialEditing(false);
        setCredentials({ username: '', password: '' });
        await reload();
        setNotice('Учётные данные сохранены');
      };

      const startCredentialEdit = () => {
        setCredentials({ username: data.credential?.username || '', password: '' });
        setCredentialEditing(true);
      };

      const cancelCredentialEdit = () => {
        setCredentialEditing(false);
        setCredentials({ username: '', password: '' });
      };

      const clearAccount = async () => {
        const result = await call('clearCredentials', {});
        if (!result.ok) {
          setNotice(result.error.message);
          return;
        }
        setCredentialEditing(false);
        setCredentials({ username: '', password: '' });
        await reload();
        setNotice('Учётные данные удалены');
      };

      return h(
        'div',
        { className: 'csddrepo-page' },
        h('style', null, STYLE),

        h(GitSettingsBlock, {
          open: gitOpen,
          expert,
          form: gitForm,
          engineHint: `Движок: ${engineLabel}. Системный: ${data.git.system?.available ? data.git.system.version : 'не найден'}.`,
          credential: data.credential,
          credentials,
          credentialEditing,
          onFormChange: setGitForm,
          onExpertChange: setExpert,
          onToggle: () => setGitOpen(!gitOpen),
          onSaveGit: saveGit,
          onCredentialsChange: setCredentials,
          onCredentialEdit: startCredentialEdit,
          onCredentialCancel: cancelCredentialEdit,
          onCredentialSave: saveAccount,
          onCredentialClear: clearAccount,
        }),

        h(
          'div',
          { className: 'csddrepo-block' },
          h(
            'h3',
            { className: 'csddrepo-heading', style: { margin: 0 } },
            h(
              'button',
              {
                type: 'button',
                className: 'csddrepo-collapse-head',
                'aria-expanded': reposOpen ? 'true' : 'false',
                'aria-controls': 'csddrepo-repos-panel',
                onClick: () => setReposOpen(!reposOpen),
              },
              h('span', { className: `csddrepo-chevron${reposOpen ? ' csddrepo-chevron-open' : ''}` }, h(IconGlyph, { name: 'chevron' })),
              h('span', null, 'Репозитории для сверки'),
            ),
          ),
          reposOpen
            ? h(
                'div',
                { id: 'csddrepo-repos-panel', style: { display: 'flex', flexDirection: 'column', gap: 12 } },
                h(
                  'div',
                  { className: 'csddrepo-actions' },
                  h(
                    'button',
                    { type: 'button', className: 'csddrepo-btn csddrepo-btn-primary', onClick: startCreate, disabled: draft !== null },
                    'Добавить репозиторий',
                  ),
                ),
                syncResult
                  ? h(
                      'p',
                      { className: 'csddrepo-muted' },
                      `Загружено: ${syncResult.name || syncResult.id} — ${syncResult.branch || 'ветка по умолчанию'}` +
                        `${syncResult.revision ? ` @ ${shortRevision(syncResult.revision)}` : ''}${syncResult.files ? `, файлов: ${syncResult.files}` : ''}` +
                        `${syncResult.excluded ? `, исключено поддеревьев: ${syncResult.excluded}` : ''}`,
                    )
                  : null,
                notice ? h('p', { className: 'csddrepo-muted' }, notice) : null,
                draft && draft.id === ''
                  ? h(RepositoryEditor, {
                      title: 'Новый репозиторий',
                      draft,
                      branches,
                      branchesBusy,
                      error: draftError,
                      busy: busy === 'draft',
                      onChange: changeDraft,
                      onSave: saveDraft,
                      onCancel: cancelDraft,
                      onLoadBranches: loadBranches,
                      pickDirectory: props.pickDirectory,
                    })
                  : null,
                repos.length === 0
                  ? h('p', { className: 'csddrepo-empty' }, 'Пока нет ни одного репозитория. Добавьте карточку: название и способ подключения.')
                  : h('p', { className: 'csddrepo-priority-line' }, 'Внимание! Заданный репозиторий Git всегда приоритетнее локальной папки!'),
                ...repos.map((repo) =>
                  draft && draft.id === repo.id
                    ? h(RepositoryEditor, {
                        key: repo.id,
                        title: 'Изменить репозиторий',
                        draft,
                        branches,
                        branchesBusy,
                        error: draftError,
                        busy: busy === 'draft',
                        onChange: changeDraft,
                        onSave: saveDraft,
                        onCancel: cancelDraft,
                        onLoadBranches: loadBranches,
                        pickDirectory: props.pickDirectory,
                      })
                    : h(RepositoryCard, {
                        key: repo.id,
                        repo,
                        busy: busy === repo.id,
                        syncing: syncing === repo.id,
                        locked: draft !== null,
                        task: tasks[repo.id],
                        fallbackPath: syncedPaths[repo.id] || '',
                        onSource: setSource,
                        onCheck: checkOne,
                        onSync: syncOne,
                        onEdit: startEdit,
                        onDelete: remove,
                      }),
                ),
              )
            : null,
        ),

        workloadDraft
          ? h(WorkloadBlock, {
              value: workloadDraft,
              open: workloadOpen,
              busy: workloadBusy,
              notice: workloadNotice,
              onToggle: () => setWorkloadOpen(!workloadOpen),
              onChange: (next) => {
                setWorkloadDraft(next);
                setWorkloadNotice('');
              },
              onSave: saveWorkload,
            })
          : null,
      );
    }

    /* ---- The run window: which repositories this session processes ---- */

    /** Russian names of the card roles the settings page keeps. */
    const RUN_ROLES = { code: 'код', 'base-adr': 'базовые ADR', 'prior-art': 'ранее выпущенное' };

    const RUN_STYLE = `
/* Dock: the chip starts on the input card's left edge and the manual switch ends
   on its right edge — the card's borders, not the chat column's. The slot
   conversation.input.dock is as wide as the conversation column, while the card
   is the composer's own width, so the dock copies the card's geometry instead of
   stretching across the slot: the same side clearance as padding, then the
   card's cap (--dsh-composer-card-max-width) centred by auto margins. The row is
   therefore exactly as wide as the input field, and the same nesting keeps the
   two in step in the docked, hero and embedded occurrences. */
.csddrun-dock {
  display: flex; flex-direction: column; align-items: flex-start; gap: 4px;
  box-sizing: border-box;
  width: 100%;
  padding: 0 var(--dsh-composer-side-clearance, 16px);
  font-size: 12.5px; line-height: 18px;
}
/* One row across the input card: the chip on the left, the manual switch pushed
   to the right edge of the same row. */
.csddrun-dock-row,
.csddrun-dock-error {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--dsh-composer-card-max-width, 100%);
  margin-inline: auto;
}
.csddrun-dock-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-start; }
.csddrun-chip {
  display: flex; align-items: center; gap: 8px; min-width: 0;
  padding: 4px 8px 4px 10px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
}
.csddrun-chip-title { white-space: nowrap; color: var(--dsw-alias-label-secondary); }
.csddrun-chip-value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.csddrun-chip-value.is-muted { font-weight: 500; color: var(--dsw-alias-label-secondary); }
.csddrun-chip-value.is-error { color: var(--dsw-alias-state-error-primary); }
.csddrun-manual {
  display: inline-flex; flex: none; align-items: center; gap: 6px;
  white-space: nowrap; cursor: pointer; color: var(--dsw-alias-label-primary);
}
.csddrun-manual input { flex: none; width: 14px; height: 14px; margin: 0; accent-color: #1f6feb; cursor: pointer; }
.csddrun-manual input:disabled { cursor: default; }
/* In the dock the switch owns the right end of the row (the window header keeps
   its own grouping, so this is scoped to the dock row). */
.csddrun-dock-row .csddrun-manual { margin-inline-start: auto; }
.csddrun-dock-error { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-state-error-primary); }

/* Window: a sheet of the chat column, never wider than it. */
.csddrun-backdrop { position: fixed; inset: 0; z-index: 9000; background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.4)); }
.csddrun-dialog {
  position: absolute; top: 50%; transform: translateY(-50%);
  box-sizing: border-box; max-height: calc(100vh - 32px); overflow: auto;
  display: flex; flex-direction: column; gap: 10px;
  padding: 14px 16px 12px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel, 0 24px 64px rgba(0, 0, 0, 0.35));
  font-size: 13px; line-height: 19px;
}
.csddrun-dialog:focus { outline: none; }
.csddrun-dialog *, .csddrun-dialog *::before, .csddrun-dialog *::after { box-sizing: border-box; }
.csddrun-head { display: flex; align-items: center; gap: 10px; }
.csddrun-head-actions { display: flex; flex: none; align-items: center; gap: 8px; margin-inline-start: auto; }
.csddrun-title {
  flex: 1 1 auto; min-width: 0; margin: 0;
  font-size: 14px; font-weight: 600; line-height: 22px; overflow-wrap: break-word;
}
.csddrun-note { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 17px; }
.csddrun-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.csddrun-card {
  display: flex; align-items: flex-start; gap: 8px; min-width: 0;
  padding: 7px 10px 7px 9px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2); cursor: pointer;
}
.csddrun-card:hover { border-color: #1f6feb; }
.csddrun-card.is-off { opacity: 0.62; cursor: default; background: var(--dsw-alias-bg-layer-1); }
.csddrun-card.is-off:hover { border-color: var(--dsw-alias-border-l1); }
.csddrun-card input { width: 14px; height: 14px; margin: 2px 0 0; flex: none; accent-color: #1f6feb; cursor: pointer; }
.csddrun-card input:disabled { cursor: default; }
.csddrun-card-main { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.csddrun-card-lead { display: flex; align-items: center; gap: 6px; min-width: 0; }
.csddrun-card-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; font-size: 12.5px; }
.csddrun-pill {
  flex: none; padding: 0 6px; border-radius: 999px; white-space: nowrap;
  border: 1px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary);
  font-size: 10px; line-height: 15px;
}
.csddrun-card-detail {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  direction: rtl; text-align: left;
  font-family: ui-monospace, "Cascadia Mono", Consolas, monospace;
  font-size: 11px; color: var(--dsw-alias-label-secondary);
}
.csddrun-card-detail.is-missing { direction: ltr; color: var(--dsw-alias-state-error-primary); }
.csddrun-empty { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 18px; }
.csddrun-btn {
  display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  cursor: pointer; font: inherit; font-size: 12.5px; white-space: nowrap;
}
.csddrun-btn:hover { border-color: #1f6feb; }
.csddrun-btn:disabled { opacity: 0.55; cursor: default; }
.csddrun-btn-primary { background: #1f6feb; border-color: #1f6feb; color: #fff; font-weight: 600; }
.csddrun-btn-primary:hover { background: #1a5fd0; border-color: #1a5fd0; }
.csddrun-btn-danger { border-color: transparent; background: transparent; color: var(--dsw-alias-state-error-primary); }
.csddrun-btn-danger:hover { border-color: var(--dsw-alias-state-error-primary); }
.csddrun-iconbtn {
  display: inline-flex; flex: none; align-items: center; justify-content: center;
  width: 32px; height: 32px; padding: 0; border-radius: 8px; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
}
.csddrun-iconbtn:hover { border-color: #1f6feb; color: var(--dsw-alias-label-primary); }
.csddrun-iconbtn:disabled { opacity: 0.55; cursor: default; }
.csddrun-btn:focus-visible, .csddrun-iconbtn:focus-visible, .csddrun-card input:focus-visible {
  outline: 2px solid #1f6feb; outline-offset: 1px;
}
.csddrun-error {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 8px;
  padding: 8px 10px; color: var(--dsw-alias-state-error-primary); font-size: 12.5px;
}
.csddrun-error.is-pinned { position: sticky; top: 0; z-index: 1; background: var(--dsw-alias-bg-layer-1); }
.csddrun-error-text { flex: 1 1 160px; min-width: 0; }
.csddrun-foot { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 2px; }
.csddrun-foot-spacer { flex: 1 1 auto; }
`;

    /** The shared snapshot the chip and the window both read. */
    const runState = {
      sessionId: null,
      generation: 0,
      cards: [],
      selected: [],
      manual: false,
      open: false,
      draft: null,
      error: '',
      loading: false,
      loaded: false,
      saving: false,
    };

    const runListeners = new Set();
    /** The control that had focus when the window opened, to give it back. */
    let runFocusReturn = null;

    function runEmit() {
      for (const listener of [...runListeners]) {
        try {
          listener();
        } catch (error) {
          // A broken subscriber must not break the other one.
          console.error(error);
        }
      }
    }

    function runPatch(next) {
      Object.assign(runState, next);
      runEmit();
    }

    function useRunStore() {
      const [, force] = React.useState(0);
      React.useEffect(() => {
        const listener = () => force((value) => value + 1);
        runListeners.add(listener);
        return () => {
          runListeners.delete(listener);
        };
      }, []);
      return runState;
    }

    async function runCall(method, args) {
      try {
        const response = await fetch(RUN_ROUTE, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ method, args: args || {} }),
          credentials: 'same-origin',
        });
        const text = await response.text();
        if (text === '') {
          return { ok: false, error: { message: `Маршрут выбора репозиториев ответил HTTP ${response.status} без тела. Обновите страницу, а если ответ повторится — перезапустите приложение: маршрут регистрируется при старте Host, одной перезагрузки страницы мало.` } };
        }
        try {
          return JSON.parse(text);
        } catch {
          return { ok: false, error: { message: `Маршрут выбора репозиториев ответил не JSON (HTTP ${response.status}).` } };
        }
      } catch (error) {
        return { ok: false, error: { message: String(error && error.message ? error.message : error) } };
      }
    }

    /** Read the session's cards and choice from the Host. */
    async function loadRunTargets(sessionId) {
      const generation = runState.generation + 1;
      runPatch({ generation, sessionId, loading: true, error: '' });
      const response = await runCall('state', { sessionId });
      if (runState.generation !== generation) return;
      if (!response.ok) {
        // A stale card list must never be mistaken for this session's.
        runPatch({
          loading: false,
          loaded: false,
          cards: [],
          selected: [],
          manual: false,
          error: (response.error && response.error.message) || 'Не удалось прочитать список репозиториев.',
        });
        return;
      }
      const value = response.value || {};
      runPatch({
        loading: false,
        loaded: true,
        cards: Array.isArray(value.cards) ? value.cards : [],
        selected: Array.isArray(value.selected) ? value.selected.filter((name) => typeof name === 'string') : [],
        manual: value.manual === true,
      });
    }

    async function openRunDialog() {
      // The card list belongs to the settings page, which may have added or
      // removed a card since the last read: ask the Host on every opening.
      if (runState.sessionId !== null && !runState.loading) await loadRunTargets(runState.sessionId);
      const failed = !runState.loaded && runState.error !== '';
      runPatch({
        open: true,
        error: failed ? runState.error : '',
        draft: { selected: [...runState.selected], manual: runState.manual },
      });
    }

    /** Retry a failed read from inside the window and prefill it when it lands. */
    async function reloadRunFromWindow() {
      if (runState.sessionId === null) return;
      await loadRunTargets(runState.sessionId);
      if (!runState.loaded) return;
      runPatch({ error: '', draft: { selected: [...runState.selected], manual: runState.manual } });
    }

    function closeRunDialog() {
      runPatch({ open: false, draft: null, error: '' });
    }

    async function saveRunTargets() {
      const draft = runState.draft;
      if (draft === null || runState.sessionId === null) return;
      runPatch({ saving: true, error: '' });
      const response = await runCall('save', {
        sessionId: runState.sessionId,
        repos: draft.selected,
        manual: draft.manual,
      });
      if (!response.ok) {
        runPatch({ saving: false, error: (response.error && response.error.message) || 'Не удалось сохранить выбор.' });
        return;
      }
      const value = response.value || {};
      runPatch({
        saving: false,
        loaded: true,
        open: false,
        draft: null,
        selected: Array.isArray(value.selected) ? value.selected : draft.selected,
        manual: value.manual === true,
      });
    }

    async function clearRunTargets() {
      if (runState.sessionId === null) return;
      runPatch({ saving: true, error: '' });
      const response = await runCall('clear', { sessionId: runState.sessionId });
      if (!response.ok) {
        runPatch({ saving: false, error: (response.error && response.error.message) || 'Не удалось сбросить выбор.' });
        return;
      }
      runPatch({ saving: false, loaded: true, open: false, draft: null, selected: [], manual: false });
    }

    /** Flip the manual switch from the dock: saved at once, rolled back on error. */
    async function toggleRunManual(next) {
      if (runState.sessionId === null || runState.saving) return;
      const previous = runState.manual;
      runPatch({ manual: next, saving: true, error: '' });
      const response = await runCall('save', {
        sessionId: runState.sessionId,
        repos: runState.selected,
        manual: next,
      });
      if (!response.ok) {
        runPatch({
          saving: false,
          manual: previous,
          error: (response.error && response.error.message) || 'Не удалось переключить ручной режим.',
        });
        return;
      }
      const value = response.value || {};
      runPatch({
        saving: false,
        loaded: true,
        selected: Array.isArray(value.selected) ? value.selected : runState.selected,
        manual: value.manual === true,
      });
    }

    /**
     * Bind the dock chip to the session's preset, as the GAP window does: the
     * window belongs to `csdd-analyst-v7` sessions only.
     */
    function useRunSession(props) {
      const sessionId = props.sessionId;
      const preset = props.useSessions((session) => {
        const row = session.byId[sessionId];
        const value = row && row.projectionValues ? row.projectionValues.agentPreset : undefined;
        return typeof value === 'string' ? value : undefined;
      });
      const ours = preset === RUN_PRESET_ID;
      React.useEffect(() => {
        if (ours && runState.sessionId !== sessionId) void loadRunTargets(sessionId);
        return () => {
          if (runState.open && runState.sessionId === sessionId) runPatch({ open: false, draft: null });
        };
      }, [ours, sessionId]);
      return ours;
    }

    /** The chip above the composer with the «Ручной ввод» switch beside it. */
    function RunTargetsChip(props) {
      const store = useRunStore();
      const ours = useRunSession(props);
      if (!ours) return null;
      const same = store.sessionId === props.sessionId;
      const ready = same && store.loaded;
      const busy = !ready && (!same || store.loading);
      const failed = same && !store.loaded && !store.loading && store.error !== '';
      const enabledCount = ready ? store.cards.filter((card) => card.enabled).length : 0;
      const selectedCount = ready ? store.selected.length : 0;
      const text = store.manual
        ? 'вручную'
        : selectedCount === 0
          ? `не выбрано`
          : `${selectedCount} из ${enabledCount}`;
      const shown = failed ? 'не удалось прочитать' : busy ? 'загрузка…' : text;
      const valueClass = failed
        ? 'csddrun-chip-value is-error'
        : !store.manual && selectedCount === 0
          ? 'csddrun-chip-value is-muted'
          : 'csddrun-chip-value';
      return h(
        'div',
        { className: 'csddrun-dock' },
        h('style', null, RUN_STYLE),
        h(
          'div',
          { className: 'csddrun-dock-row' },
          h(
            'div',
            { className: 'csddrun-chip' },
            h('span', { className: 'csddrun-chip-title' }, 'Репозитории для прогона:'),
            h('span', { className: valueClass, title: shown }, shown),
            h(
              'button',
              { type: 'button', className: 'csddrun-btn', disabled: busy, onClick: () => void openRunDialog() },
              failed ? 'Повторить' : 'Выбрать',
            ),
          ),
          h(
            'label',
            { className: 'csddrun-manual', title: 'Отключить настройки и задать репозитории в чате' },
            h('input', {
              type: 'checkbox',
              checked: store.manual,
              disabled: store.saving || busy,
              'aria-label': 'Ручной ввод',
              onChange: (event) => void toggleRunManual(event.target.checked),
            }),
            'Ручной ввод',
          ),
        ),
        store.error !== '' && store.loaded
          ? h('div', { className: 'csddrun-dock-error', role: 'alert', title: store.error }, store.error)
          : null,
      );
    }

    /**
     * The chat column's own geometry, read from the input card the conversation
     * shell publishes and, failing that, from its seat and composer variables.
     * A page without those marks gets a centred fallback.
     */
    function measureRunColumn() {
      const viewport = window.innerWidth;
      const clamp = (left, width) => {
        const boundedLeft = Math.max(16, Math.min(left, Math.max(16, viewport - 48)));
        const room = Math.max(0, viewport - boundedLeft - 16);
        const boundedWidth = Math.max(Math.min(280, room), Math.min(width, room));
        return { left: Math.round(boundedLeft), width: Math.round(boundedWidth) };
      };
      const card = document.querySelector('[data-composer-card]');
      if (card !== null && card !== undefined) {
        const rect = card.getBoundingClientRect();
        if (rect.width > 0) return clamp(rect.left, rect.width);
      }
      const seat = document.querySelector('[data-composer-seat]');
      const host = seat !== null && seat !== undefined
        ? seat
        : document.querySelector('[data-conversation-region="chat"]');
      if (host === null || host === undefined) return clamp(24, 560);
      const rect = host.getBoundingClientRect();
      if (!(rect.width > 0)) return clamp(24, 560);
      const style = window.getComputedStyle(host);
      const clearance = Number.parseFloat(style.getPropertyValue('--dsh-composer-side-clearance')) || 16;
      const cardMax = resolveRunLength(host, '--dsh-composer-card-max-width');
      const width = cardMax > 0 ? Math.min(rect.width - 2 * clearance, cardMax) : rect.width - 2 * clearance;
      const left = rect.left + (cardMax > 0 ? Math.max(clearance, (rect.width - cardMax) / 2) : clearance);
      return clamp(left, width);
    }

    /** Resolve one composer variable to pixels through a throwaway child. */
    function resolveRunLength(host, name) {
      const probe = document.createElement('div');
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.pointerEvents = 'none';
      probe.style.height = '0';
      probe.style.width = `var(${name})`;
      host.appendChild(probe);
      const value = probe.getBoundingClientRect().width;
      host.removeChild(probe);
      return Number.isFinite(value) ? value : 0;
    }

    /** The floating list of cards, mounted in the frame-wide overlay layer. */
    function RunTargetsDialog() {
      const store = useRunStore();
      const [anchor, setAnchor] = React.useState(() => ({ left: 24, width: 560 }));
      const sheet = React.useRef(null);

      React.useLayoutEffect(() => {
        if (!store.open) return undefined;
        const update = () => setAnchor(measureRunColumn());
        let observed = null;
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { update(); watch(); }) : null;
        const watch = () => {
          if (observer === null) return;
          const card = document.querySelector('[data-composer-card]');
          const seat = card === null || card === undefined ? document.querySelector('[data-composer-seat]') : card;
          if (seat === null || seat === undefined || seat === observed) return;
          if (observed !== null) observer.unobserve(observed);
          observed = seat;
          observer.observe(seat);
        };
        update();
        watch();
        window.addEventListener('resize', update);
        return () => {
          window.removeEventListener('resize', update);
          if (observer !== null) observer.disconnect();
        };
      }, [store.open]);

      React.useLayoutEffect(() => {
        if (!store.open) return undefined;
        runFocusReturn = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        if (sheet.current !== null) sheet.current.focus();
        return () => {
          if (runFocusReturn !== null && runFocusReturn.isConnected) runFocusReturn.focus();
          runFocusReturn = null;
        };
      }, [store.open]);

      React.useEffect(() => {
        if (!store.open) return undefined;
        const onKey = (event) => {
          if (event.key === 'Escape' && runState.saving !== true) closeRunDialog();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
      }, [store.open]);

      if (!store.open || store.draft === null) return null;
      const draft = store.draft;
      const busy = store.saving;
      const reading = store.loading && !store.loaded;
      const loadFailed = !store.loaded && !reading && store.error !== '';
      const noCards = store.cards.length === 0;
      const stored = store.loaded && (store.selected.length > 0 || store.manual);
      const update = (next) => runPatch({ draft: { ...draft, ...next }, error: '' });
      const toggleCard = (name) => {
        const selected = draft.selected.includes(name)
          ? draft.selected.filter((entry) => entry !== name)
          : [...draft.selected, name];
        update({ selected });
      };
      // Keep Tab inside the window: it is an aria-modal dialog over a live page.
      const trapFocus = (event) => {
        if (event.key !== 'Tab' || sheet.current === null) return;
        const focusable = [...sheet.current.querySelectorAll('button, input, [tabindex]:not([tabindex="-1"])')]
          .filter((element) => element.disabled !== true && element.offsetParent !== null);
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        const onControl = active !== null && active !== sheet.current && sheet.current.contains(active);
        if (!onControl) {
          event.preventDefault();
          (event.shiftKey === true ? last : first).focus();
          return;
        }
        if (event.shiftKey === true && active === first) {
          event.preventDefault();
          last.focus();
        } else if (event.shiftKey !== true && active === last) {
          event.preventDefault();
          first.focus();
        }
      };

      return h(
        'div',
        {
          className: 'csddrun-backdrop',
          onClick: (event) => {
            if (event.target === event.currentTarget && !busy) closeRunDialog();
          },
        },
        h(
          'div',
          {
            className: 'csddrun-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': 'Репозитории для прогона',
            tabIndex: -1,
            ref: sheet,
            style: { left: anchor.left, width: anchor.width },
            onKeyDown: trapFocus,
          },
          h('style', null, RUN_STYLE),
          h(
            'div',
            { className: 'csddrun-head' },
            h('h2', { className: 'csddrun-title' }, 'Репозитории для прогона'),
            h(
              'div',
              { className: 'csddrun-head-actions' },
              h(
                'label',
                { className: 'csddrun-manual', title: 'Отключить настройки и задать репозитории в чате' },
                h('input', {
                  type: 'checkbox',
                  checked: draft.manual,
                  disabled: busy,
                  'aria-label': 'Ручной ввод',
                  onChange: (event) => update({ manual: event.target.checked }),
                }),
                'Ручной ввод',
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'csddrun-iconbtn',
                  title: 'Закрыть окно',
                  'aria-label': 'Закрыть',
                  disabled: busy,
                  onClick: closeRunDialog,
                },
                h(IconGlyph, { name: 'close' }),
              ),
            ),
          ),
          draft.manual
            ? h(
                'p',
                { className: 'csddrun-note' },
                'Ручной режим: настройки не используются. Напишите в чате Git URL или локальные пути — агент будет работать по ним.',
              )
            : h('p', { className: 'csddrun-note' }, 'Отметьте репозитории, которые обрабатывает этот прогон.'),
          loadFailed
            ? h(
                'div',
                { className: 'csddrun-error', role: 'alert' },
                h('span', { className: 'csddrun-error-text' }, store.error),
                h(
                  'button',
                  { type: 'button', className: 'csddrun-btn', onClick: () => void reloadRunFromWindow() },
                  'Повторить',
                ),
              )
            : reading
              ? h('p', { className: 'csddrun-empty' }, 'Читаю карточки репозиториев…')
              : store.error !== ''
                ? h(
                    'div',
                    { className: 'csddrun-error is-pinned', role: 'alert' },
                    h('span', { className: 'csddrun-error-text' }, store.error),
                    h('button', { type: 'button', className: 'csddrun-btn', disabled: busy, onClick: () => void saveRunTargets() }, 'Повторить'),
                  )
                : noCards
                  ? h(
                      'p',
                      { className: 'csddrun-empty' },
                      'В «Настройке репозиториев СберТройки» нет ни одной карточки: создайте её на вкладке настроек и откройте это окно снова.',
                    )
                  : h(
                      'ul',
                      { className: 'csddrun-list' },
                      ...store.cards.map((card) =>
                        h(
                          'li',
                          { key: card.id || card.name },
                          h(
                            'label',
                            { className: card.enabled ? 'csddrun-card' : 'csddrun-card is-off' },
                            h('input', {
                              type: 'checkbox',
                              checked: draft.selected.includes(card.name),
                              disabled: busy || !card.enabled,
                              onChange: () => toggleCard(card.name),
                            }),
                            h(
                              'span',
                              { className: 'csddrun-card-main' },
                              h(
                                'span',
                                { className: 'csddrun-card-lead' },
                                h('span', { className: 'csddrun-card-name', title: card.name }, card.name),
                                h('span', { className: 'csddrun-pill' }, RUN_ROLES[card.role] || card.role),
                              ),
                              h(
                                'span',
                                { className: card.enabled ? 'csddrun-card-detail' : 'csddrun-card-detail is-missing', title: card.detail },
                                card.enabled ? card.detail : `${card.detail}: выбрать нельзя`,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
          draft.manual || loadFailed || noCards
            ? null
            : draft.selected.length === 0
              ? h('p', { className: 'csddrun-empty' }, 'Будут обработаны все включённые репозитории.')
              : h('p', { className: 'csddrun-empty' }, `Выбрано репозиториев: ${draft.selected.length}.`),
          h(
            'div',
            { className: 'csddrun-foot' },
            stored
              ? h(
                  'button',
                  { type: 'button', className: 'csddrun-btn csddrun-btn-danger', disabled: busy, onClick: () => void clearRunTargets() },
                  'Очистить',
                )
              : null,
            h('span', { className: 'csddrun-foot-spacer' }),
            h('button', { type: 'button', className: 'csddrun-btn', disabled: busy, onClick: closeRunDialog }, 'Отмена'),
            h(
              'button',
              { type: 'button', className: 'csddrun-btn csddrun-btn-primary', disabled: busy || loadFailed, onClick: () => void saveRunTargets() },
              busy ? 'Сохранение…' : 'Сохранить',
            ),
          ),
        ),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        const call = async (method, args) => {
          try {
            const response = await fetch(ROUTE, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ method, args: args || {} }),
              credentials: 'same-origin',
            });
            const text = await response.text();
            if (text === '') {
              return {
                ok: false,
                error: {
                  code: 'transport',
                  message: `Маршрут настроек ответил HTTP ${response.status} без тела. Перезагрузите страницу; если не помогло — переустановите плагин.`,
                },
              };
            }
            try {
              return JSON.parse(text);
            } catch {
              return {
                ok: false,
                error: { code: 'transport', message: `Маршрут настроек ответил не JSON (HTTP ${response.status}).` },
              };
            }
          } catch (error) {
            return { ok: false, error: { code: 'transport', message: String(error && error.message ? error.message : error) } };
          }
        };
        const pickDirectory = async () => {
          const workspace = ctx.get('uiWorkspace');
          if (workspace === undefined) return null;
          try {
            return await workspace.pickDirectory();
          } catch {
            return null;
          }
        };
        ctx.slots.inject('settings.section', () =>
          ctx.slots.register(
            { name: 'settings.section', id: 'csdd-repositories', order: 30, label: 'Настройка репозиториев СберТройки' },
            (props) => h(RepositoriesPage, { ...props, call, pickDirectory }),
          ),
        );
        ctx.slots.inject('conversation.input.dock', () =>
          ctx.slots.register(
            { name: 'conversation.input.dock', id: 'csdd-run-chip', order: 16, label: 'Репозитории для прогона' },
            RunTargetsChip,
          ),
        );
        ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register(
            { name: 'shell.overlay', id: 'csdd-run-dialog', order: 41, label: 'Окно «Репозитории для прогона»' },
            RunTargetsDialog,
          ),
        );
      },
    };
    })()

    const gapHalf = (() => {
const React = require('react')
    const h = React.createElement
    const ROUTE = '/gap-analyst'
    const PRESET_IDS = ['gap-analyst-v5', 'gap-analyst-v2']
    const NAME_LIMIT = 120
    const MIN_SYSTEMS = 2
    const MAX_SYSTEMS = 8
    /** A leading LEFT-TO-RIGHT MARK keeps a path one LTR run, so the RTL
     * ellipsis clips its start instead of reordering its segments. */
    const LRM = '\u200E'

    const ORDINALS = ['первой', 'второй', 'третьей', 'четвёртой', 'пятой', 'шестой', 'седьмой', 'восьмой']
    /** «Имя первой системы» — the label the user asked for, by position. */
    function nameLabel(index) {
      return ORDINALS[index] === undefined ? `Имя системы ${index + 1}` : `Имя ${ORDINALS[index]} системы`
    }

    const STYLE = `
/* The dock row: the chip shrinks to its own text on the input card's left
   edge, and the manual switch rides the card's right edge. The composer
   variables come from the conversation shell, with plain fallbacks for the
   hero occurrence. */
.gapanalyst-dock {
  align-self: flex-start;
  box-sizing: border-box;
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  width: 100%;
  max-width: min(
    calc(100% - 2 * var(--dsh-composer-side-clearance, 16px)),
    var(--dsh-composer-card-max-width, 100%)
  );
  margin-inline-start: max(
    var(--dsh-composer-side-clearance, 16px),
    calc((100% - var(--dsh-composer-card-max-width, 100%)) / 2)
  );
}
.gapanalyst-chip {
  box-sizing: border-box;
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  min-width: 0;
  padding: 4px 8px 4px 10px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font-size: 12.5px; line-height: 18px;
}
.gapanalyst-chip-title {
  flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--dsw-alias-label-secondary);
}
.gapanalyst-chip-value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.gapanalyst-chip-value.is-empty { color: var(--dsw-alias-state-warn-primary); }
.gapanalyst-chip-value.is-error { color: var(--dsw-alias-state-error-primary); }
.gapanalyst-chip-error { flex: 1 1 100%; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 16px; }

/* The manual-mode switch: one control, mounted in the dock and in the window. */
.gapanalyst-toggle {
  display: inline-flex; flex: none; align-items: center; gap: 6px;
  padding: 2px 6px; border-radius: 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12.5px; line-height: 18px; white-space: nowrap;
  cursor: pointer; user-select: none;
}
.gapanalyst-toggle:hover { color: var(--dsw-alias-label-primary); }
.gapanalyst-toggle.is-dock { margin-inline-start: auto; }
.gapanalyst-toggle.is-busy { opacity: 0.55; cursor: default; }
.gapanalyst-toggle:focus-within { outline: 2px solid #1f6feb; outline-offset: 1px; }
.gapanalyst-toggle-input { width: 14px; height: 14px; margin: 0; accent-color: #1f6feb; cursor: pointer; }
.gapanalyst-toggle-input:disabled { cursor: default; }

/* Window: a left-anchored sheet of the chat column. */
.gapanalyst-backdrop { position: fixed; inset: 0; z-index: 9000; background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.4)); }
.gapanalyst-dialog {
  position: absolute; top: 50%; transform: translateY(-50%);
  box-sizing: border-box; max-height: calc(100vh - 32px); overflow: auto;
  display: flex; flex-direction: column; gap: 10px;
  padding: 14px 16px 12px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel, 0 24px 64px rgba(0, 0, 0, 0.35));
  font-size: 13px; line-height: 19px;
}
.gapanalyst-dialog:focus { outline: none; }
.gapanalyst-dialog *, .gapanalyst-dialog *::before, .gapanalyst-dialog *::after { box-sizing: border-box; }
.gapanalyst-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.gapanalyst-head-actions { display: flex; flex: none; align-items: center; gap: 8px; }
.gapanalyst-manual-hint { color: var(--dsw-alias-state-warn-primary); }
.gapanalyst-title { margin: 0; font-size: 14px; font-weight: 600; line-height: 22px; }
.gapanalyst-grid {
  display: grid; gap: 10px; align-items: start;
  grid-template-columns: repeat(auto-fit, minmax(232px, 1fr));
}
.gapanalyst-card {
  display: flex; flex-direction: column; min-width: 0;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
  /* A block scrolled into view must clear the pinned message above the grid. */
  scroll-margin-top: 44px;
}
.gapanalyst-card-head { display: flex; align-items: center; gap: 4px; padding: 6px 10px; min-height: 44px; }
.gapanalyst-card-toggle {
  display: flex; flex: 1 1 auto; align-items: center; gap: 8px; min-width: 0;
  padding: 3px 0; border: 0; background: none; color: inherit; font: inherit;
  text-align: left; cursor: pointer; border-radius: 6px;
}
.gapanalyst-card-toggle:hover .gapanalyst-card-name { color: var(--dsw-alias-brand-primary); }
.gapanalyst-card-name {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary);
}
.gapanalyst-card-body { display: flex; flex-direction: column; gap: 8px; padding: 0 10px 10px; }
.gapanalyst-chevron { display: inline-flex; flex: none; color: var(--dsw-alias-label-secondary); transition: transform 120ms ease; }
.gapanalyst-chevron.is-open { transform: rotate(90deg); }
.gapanalyst-label { display: block; font-size: 12px; font-weight: 550; color: var(--dsw-alias-label-secondary); }
.gapanalyst-input, .gapanalyst-select {
  width: 100%; min-width: 0; height: 32px; padding: 0 9px; border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
}
.gapanalyst-input::placeholder { color: var(--dsw-alias-label-tertiary); }
.gapanalyst-input:focus, .gapanalyst-select:focus { outline: 2px solid #1f6feb; outline-offset: 1px; }
.gapanalyst-input[aria-invalid='true'] { border-color: var(--dsw-alias-state-error-primary); }
.gapanalyst-repos { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.gapanalyst-repo-item { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.gapanalyst-repo {
  display: flex; align-items: center; gap: 6px; min-width: 0;
  padding: 4px 4px 4px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
  background: var(--dsw-alias-bg-base);
}
.gapanalyst-repo-main { display: flex; flex: 1 1 auto; flex-direction: column; gap: 1px; min-width: 0; }
.gapanalyst-repo-lead { display: flex; align-items: center; gap: 6px; min-width: 0; }
.gapanalyst-repo-name {
  flex: 0 1 auto;
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: 12.5px; font-weight: 600;
}
/* The path keeps its tail: overflow is clipped at the line START, so «…\\team\\repo»
   shows where the repository lives instead of its protocol. */
.gapanalyst-repo-path {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  direction: rtl; text-align: left;
  font-family: ui-monospace, "Cascadia Mono", Consolas, monospace;
  font-size: 11px; color: var(--dsw-alias-label-secondary);
}
.gapanalyst-repo-path.is-missing { direction: ltr; color: var(--dsw-alias-state-error-primary); }
.gapanalyst-pill {
  flex: none; padding: 1px 6px; border-radius: 999px; white-space: nowrap;
  border: 1px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary);
  font-size: 10px; line-height: 14px;
}
.gapanalyst-addrow { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.gapanalyst-addrow .gapanalyst-select { flex: 1 1 132px; }
.gapanalyst-btn {
  display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  cursor: pointer; font: inherit; font-size: 12.5px; white-space: nowrap;
}
.gapanalyst-btn:hover { border-color: var(--dsw-alias-brand-primary); }
.gapanalyst-btn:disabled { opacity: 0.55; cursor: default; }
.gapanalyst-btn-primary { background: #1f6feb; border-color: #1f6feb; color: #fff; font-weight: 600; }
.gapanalyst-btn-primary:hover { background: #1a5fd0; border-color: #1a5fd0; }
.gapanalyst-btn-danger { border-color: transparent; background: transparent; color: var(--dsw-alias-state-error-primary); }
.gapanalyst-btn-danger:hover { border-color: var(--dsw-alias-state-error-primary); }
.gapanalyst-iconbtn {
  display: inline-flex; flex: none; align-items: center; justify-content: center;
  width: 32px; height: 32px; padding: 0; border-radius: 8px; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
}
.gapanalyst-iconbtn:hover { border-color: #1f6feb; color: var(--dsw-alias-label-primary); }
.gapanalyst-iconbtn:disabled { opacity: 0.55; cursor: default; }
.gapanalyst-iconbtn-danger:hover { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
.gapanalyst-btn:focus-visible, .gapanalyst-iconbtn:focus-visible,
.gapanalyst-card-toggle:focus-visible, .gapanalyst-input:focus-visible, .gapanalyst-select:focus-visible {
  outline: 2px solid #1f6feb; outline-offset: 1px;
}
.gapanalyst-empty { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 18px; }
.gapanalyst-error {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 8px;
  padding: 8px 10px; color: var(--dsw-alias-state-error-primary); font-size: 12.5px;
}
.gapanalyst-error.is-pinned {
  position: sticky; top: 0; z-index: 1;
  background: var(--dsw-alias-bg-layer-1);
}
.gapanalyst-error-text { flex: 1 1 160px; min-width: 0; }
.gapanalyst-foot { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 2px; }
.gapanalyst-foot-spacer { flex: 1 1 auto; }
`

    /** The shared snapshot both registrations read. */
    const state = {
      sessionId: null,
      generation: 0,
      loading: false,
      loaded: false,
      cards: [],
      config: null,
      manual: false,
      manualSaving: false,
      lastUsed: null,
      open: false,
      draft: null,
      error: '',
      errorIndex: -1,
      errorAt: 0,
      saving: false,
    }

    const listeners = new Set()
    /** The control that had focus when the window opened, to give it back. */
    let focusReturn = null
    /** Client-only identity for a system block: fold state and pending choices
     * ride it instead of the block's position, so removing a block cannot move
     * another block's state onto it. */
    let systemSeq = 0

    function emit() {
      for (const listener of [...listeners]) {
        try {
          listener()
        } catch (error) {
          // A broken subscriber must not break the other one.
          console.error(error)
        }
      }
    }

    function patch(next) {
      Object.assign(state, next)
      emit()
    }

    function useStore() {
      const [, force] = React.useState(0)
      React.useEffect(() => {
        const listener = () => force((value) => value + 1)
        listeners.add(listener)
        return () => {
          listeners.delete(listener)
        }
      }, [])
      return state
    }

    async function call(method, args) {
      try {
        const response = await fetch(ROUTE, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ method, args: args || {} }),
          credentials: 'same-origin',
        })
        const text = await response.text()
        if (text === '') {
          return { ok: false, error: { message: `Маршрут GAP-аналитика ответил HTTP ${response.status} без тела. Перезагрузите страницу.` } }
        }
        try {
          return JSON.parse(text)
        } catch {
          return { ok: false, error: { message: `Маршрут GAP-аналитика ответил не JSON (HTTP ${response.status}).` } }
        }
      } catch (error) {
        return { ok: false, error: { message: String(error && error.message ? error.message : error) } }
      }
    }

    function newSystem(name) {
      systemSeq += 1
      return { key: `s${systemSeq}`, name: name === undefined ? '' : String(name), repos: [] }
    }

    /** The stored systems, carrying a fresh client-only key each. */
    function cloneSystems(systems) {
      return (Array.isArray(systems) ? systems : []).map((system) => ({
        ...newSystem(system && system.name ? system.name : ''),
        repos: (Array.isArray(system && system.repos) ? system.repos : []).map((repo) => ({
          name: String(repo && repo.name ? repo.name : ''),
          focus: String(repo && repo.focus ? repo.focus : ''),
        })),
      }))
    }

    /**
     * Prefill the window: the session's saved systems, else the last used ones,
     * else the two empty blocks a comparison starts from.
     */
    function draftFrom(systems) {
      const source = cloneSystems(systems)
      while (source.length < MIN_SYSTEMS) source.push(newSystem())
      const trimmed = source.slice(0, MAX_SYSTEMS)
      // Above two systems only the first block opens: names and repository
      // counts stay readable while the window keeps its height.
      const expanded = {}
      for (const system of trimmed) expanded[system.key] = trimmed.length <= 2 || system === trimmed[0]
      return { systems: trimmed, expanded, choices: {}, baseline: signature(trimmed) }
    }

    /** What a save would post, as one comparable string: the dirty check. */
    function signature(systems) {
      return JSON.stringify((Array.isArray(systems) ? systems : []).map((system) => ({
        name: String(system && system.name ? system.name : '').trim(),
        repos: (Array.isArray(system && system.repos) ? system.repos : []).map((repo) => ({
          name: String(repo && repo.name ? repo.name : '').trim(),
          focus: String(repo && repo.focus ? repo.focus : '').trim(),
        })),
      })))
    }

    function cardByName(cards, name) {
      return cards.find((card) => card.name === name)
    }

    /**
     * The address a card shows. A Host that predates the `path` field sends the
     * composed line instead (`Git <url> · ветка <branch>`), so the source word
     * and the branch caption are stripped: the window prints the bare address.
     */
    function cardAddress(card) {
      if (card === undefined) return ''
      if (card.path) return card.path
      return String(card.detail ? card.detail : '')
        .replace(/^Git\s+/, '')
        .replace(/^Локальная папка\s+/, '')
        .replace(/\s*·\s*ветка\s+/g, ' · ')
    }

    function availableCards(cards, system) {
      const used = new Set((system.repos || []).map((repo) => repo.name))
      return cards.filter((card) => card.enabled && !used.has(card.name))
    }

    /** @returns the first problem and the block that owns it (to open it). */
    function validateDraft(systems) {
      if (systems.length < MIN_SYSTEMS) return { message: `Нужно не меньше ${MIN_SYSTEMS} систем.`, key: '' }
      if (systems.length > MAX_SYSTEMS) return { message: `Не больше ${MAX_SYSTEMS} систем.`, key: '' }
      const names = new Set()
      for (let index = 0; index < systems.length; index += 1) {
        const system = systems[index]
        const name = system.name.trim()
        if (name === '') return { message: `Задайте ${nameLabel(index).toLowerCase()}.`, key: system.key }
        if (name.length > NAME_LIMIT) return { message: `${nameLabel(index)} длиннее ${NAME_LIMIT} символов.`, key: system.key }
        if (names.has(name.toLowerCase())) return { message: 'Имена систем должны различаться.', key: system.key }
        names.add(name.toLowerCase())
        if (system.repos.length === 0) return { message: `Добавьте репозиторий в систему «${name}».`, key: system.key }
      }
      return { message: '', key: '' }
    }

    async function load(sessionId) {
      const generation = state.generation + 1
      patch({ generation, sessionId, loading: true, error: '', errorIndex: -1, manualSaving: false })
      const response = await call('state', { sessionId })
      if (state.generation !== generation) return
      if (!response.ok) {
        // Drop the previous answer with the failure: a stale card list or a
        // stale system list must never be mistaken for this session's.
        patch({
          loading: false,
          loaded: false,
          cards: [],
          config: null,
          manual: false,
          lastUsed: null,
          error: (response.error && response.error.message) || 'Не удалось прочитать настройки GAP-анализа.',
        })
        return
      }
      const value = response.value || {}
      patch({
        loading: false,
        loaded: true,
        cards: Array.isArray(value.cards) ? value.cards : [],
        config: Array.isArray(value.config) ? value.config : null,
        manual: value.manual === true,
        lastUsed: Array.isArray(value.lastUsed) ? value.lastUsed : null,
      })
    }

    async function openDialog() {
      // The card list belongs to the repository settings page, which may have
      // added or removed a repository since the last read. Ask the Host on every
      // opening: a cached list would hide a repository added after the first open
      // until the page is reloaded.
      if (state.sessionId !== null && !state.loading) await load(state.sessionId)
      // A failed read keeps its message: it is what the window has to show.
      const failed = !state.loaded && state.error !== ''
      patch({
        open: true,
        error: failed ? state.error : '',
        errorIndex: -1,
        draft: draftFrom(state.config || state.lastUsed),
      })
    }

    /** Retry a failed read from inside the window and prefill it when it lands. */
    async function reloadFromWindow() {
      if (state.sessionId === null) return
      await load(state.sessionId)
      if (!state.loaded) return
      patch({ error: '', errorIndex: -1, draft: draftFrom(state.config || state.lastUsed) })
    }

    function closeDialog() {
      patch({ open: false, draft: null, error: '', errorIndex: -1 })
    }

    async function saveDialog() {
      const draft = state.draft
      if (draft === null) return
      // Validation reads the draft rows (they carry the block key); the Host
      // receives only the two documented fields.
      const problem = validateDraft(draft.systems)
      if (problem.message !== '') {
        // Open the block the message is about, so the field it names is visible.
        const index = draft.systems.findIndex((system) => system.key === problem.key)
        const expanded = problem.key === '' ? draft.expanded : { ...draft.expanded, [problem.key]: true }
        patch({
          error: problem.message,
          errorIndex: index,
          errorAt: state.errorAt + 1,
          draft: { ...draft, expanded },
        })
        return
      }
      const systems = draft.systems.map((system) => ({
        name: system.name.trim(),
        repos: system.repos.map((repo) => ({ name: repo.name, focus: repo.focus.trim() })),
      }))
      patch({ saving: true, error: '', errorIndex: -1 })
      const response = await call('save', { sessionId: state.sessionId, systems })
      if (!response.ok) {
        patch({ saving: false, error: (response.error && response.error.message) || 'Не удалось сохранить системы.' })
        return
      }
      const saved = response.value && Array.isArray(response.value.systems) ? response.value.systems : systems
      patch({ saving: false, open: false, draft: null, config: saved, lastUsed: saved })
    }

    async function clearConfig() {
      if (state.sessionId === null) return
      patch({ saving: true, error: '', errorIndex: -1 })
      const response = await call('clear', { sessionId: state.sessionId })
      if (!response.ok) {
        patch({ saving: false, error: (response.error && response.error.message) || 'Не удалось убрать настройку.' })
        return
      }
      // The Host keeps `lastUsed` globally; the page forgets it here so that a
      // window opened right after a clear starts from empty blocks instead of
      // the systems the user just removed.
      patch({ saving: false, config: null, lastUsed: null, open: false, draft: null })
    }

    /**
     * Switch manual mode. The Host owns the value, so the control follows the
     * answer and a failure puts the previous state back with a message.
     */
    async function setManual(value) {
      if (state.sessionId === null || !state.loaded || state.manualSaving) return
      const generation = state.generation
      const previous = state.manual
      const wanted = value === true
      patch({ manual: wanted, manualSaving: true, error: '', errorIndex: -1 })
      const response = await call('mode', { sessionId: state.sessionId, manual: wanted })
      // Another session took over while the switch was in flight: its state wins.
      if (state.generation !== generation) return
      if (!response.ok) {
        patch({
          manual: previous,
          manualSaving: false,
          error: (response.error && response.error.message) || 'Не удалось переключить ручной режим.',
        })
        return
      }
      const saved = response.value && typeof response.value.manual === 'boolean' ? response.value.manual : wanted
      patch({ manual: saved, manualSaving: false })
    }

    /**
     * The chat column's own geometry, read from the input card the conversation
     * shell publishes (`data-composer-card`) and, failing that, from its seat and
     * the composer variables: the window is a sheet of that column, so it starts
     * on the card's left edge and never outgrows the card. A page without those
     * marks (an embedded view, an older shell) gets a centred fallback instead of
     * a broken position.
     */
    function measureChatColumn() {
      const viewport = window.innerWidth
      const clamp = (left, width) => {
        const boundedLeft = Math.max(16, Math.min(left, Math.max(16, viewport - 48)))
        const room = Math.max(0, viewport - boundedLeft - 16)
        const boundedWidth = Math.max(Math.min(280, room), Math.min(width, room))
        return { left: Math.round(boundedLeft), width: Math.round(boundedWidth) }
      }
      const card = document.querySelector('[data-composer-card]')
      if (card !== null && card !== undefined) {
        const rect = card.getBoundingClientRect()
        if (rect.width > 0) return clamp(rect.left, rect.width)
      }
      const seat = document.querySelector('[data-composer-seat]')
      const host = seat !== null && seat !== undefined
        ? seat
        : document.querySelector('[data-conversation-region="chat"]')
      if (host === null || host === undefined) return clamp(24, viewport - 48)
      const rect = host.getBoundingClientRect()
      if (!(rect.width > 0)) return clamp(24, viewport - 48)
      const style = window.getComputedStyle(host)
      const clearance = Number.parseFloat(style.getPropertyValue('--dsh-composer-side-clearance')) || 16
      const cardMax = resolveLength(host, '--dsh-composer-card-max-width')
      const width = cardMax > 0 ? Math.min(rect.width - 2 * clearance, cardMax) : rect.width - 2 * clearance
      const left = rect.left + (cardMax > 0 ? Math.max(clearance, (rect.width - cardMax) / 2) : clearance)
      return clamp(left, width)
    }

    /**
     * Resolve one composer variable to pixels. A custom property comes back as
     * its unresolved token, so the measurement runs through a throwaway child
     * whose width the browser resolves like any other declaration. The probe
     * rides the same seat the variable is declared above, so a percentage in it
     * resolves against the box that would apply it.
     */
    function resolveLength(host, name) {
      const probe = document.createElement('div')
      probe.style.position = 'absolute'
      probe.style.visibility = 'hidden'
      probe.style.pointerEvents = 'none'
      probe.style.height = '0'
      probe.style.width = `var(${name})`
      host.appendChild(probe)
      const value = probe.getBoundingClientRect().width
      host.removeChild(probe)
      return Number.isFinite(value) ? value : 0
    }

    /** One inline stroke icon; the page ships no icon package. */
    function IconGlyph(props) {
      const box = {
        width: 16,
        height: 16,
        viewBox: '0 0 16 16',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.6,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
      }
      if (props.name === 'chevron') return h('svg', box, h('path', { d: 'M6 3.4 10.7 8 6 12.6' }))
      if (props.name === 'plus') return h('svg', box, h('path', { d: 'M8 3.2v9.6' }), h('path', { d: 'M3.2 8h9.6' }))
      if (props.name === 'close') return h('svg', box, h('path', { d: 'M3.6 3.6l8.8 8.8' }), h('path', { d: 'M12.4 3.6l-8.8 8.8' }))
      if (props.name === 'trash')
        return h(
          'svg',
          box,
          h('path', { d: 'M2.6 4.4h10.8' }),
          h('path', { d: 'M6 4.4V2.9h4v1.5' }),
          h('path', { d: 'M4.6 4.4l.6 8.4h5.6l.6-8.4' }),
          h('path', { d: 'M6.7 6.9v3.6' }),
          h('path', { d: 'M9.3 6.9v3.6' }),
        )
      return null
    }

    /** An icon-only action; its name lives in the tooltip and the label. */
    function IconButton(props) {
      return h(
        'button',
        {
          type: 'button',
          className: `gapanalyst-iconbtn${props.danger === true ? ' gapanalyst-iconbtn-danger' : ''}`,
          title: props.label,
          'aria-label': props.label,
          disabled: props.disabled === true,
          onClick: props.onClick,
        },
        h(IconGlyph, { name: props.icon }),
      )
    }

    /**
     * The manual-mode switch. The dock and the window mount the same component
     * over one shared store, so both controls always show the same state.
     */
    function ManualToggle(props) {
      const busy = props.busy === true
      const disabled = busy || props.disabled === true
      return h(
        'label',
        {
          className: `gapanalyst-toggle${props.dock === true ? ' is-dock' : ''}${busy ? ' is-busy' : ''}`,
          title: 'Ручной ввод: системы и пути задаёт человек в чате, настройки окна не используются',
          'data-gap-analyst-manual': props.dock === true ? 'dock' : 'dialog',
        },
        h('input', {
          className: 'gapanalyst-toggle-input',
          type: 'checkbox',
          checked: props.checked === true,
          disabled,
          onChange: (event) => props.onChange(event.target.checked),
        }),
        h('span', null, 'Ручной ввод'),
      )
    }

    /**
     * Bind one slot component to the session's preset.
     *
     * Several slots may host this plugin for the same session, so the store
     * keeps the loaded systems and a second mount reuses them instead of
     * refetching; only the open window is closed on unmount.
     */
    function useGapSession(props) {
      const sessionId = props.sessionId
      const preset = props.useSessions((session) => {
        const row = session.byId[sessionId]
        const value = row && row.projectionValues ? row.projectionValues.agentPreset : undefined
        return typeof value === 'string' ? value : undefined
      })
      const ours = typeof preset === 'string' && PRESET_IDS.includes(preset)
      React.useEffect(() => {
        if (ours && state.sessionId !== sessionId) void load(sessionId)
        return () => {
          if (state.open && state.sessionId === sessionId) patch({ open: false, draft: null })
        }
      }, [ours, sessionId])
      return { sessionId, ours }
    }

    /** The chip above the composer: it owns the session and preset check. */
    function GapChip(props) {
      const store = useStore()
      const { sessionId, ours } = useGapSession(props)
      if (!ours) return null
      const current = store.sessionId === sessionId ? store.config : null
      const failed = store.sessionId === sessionId && !store.loaded && store.error !== ''
      const ready = store.sessionId === sessionId && store.loaded
      const busy = store.loading && !store.loaded
      const names = current === null ? [] : current.map((system) => system.name)
      const text = names.length === 0 ? 'не заданы' : names.join(' ↔ ')
      const shown = failed ? 'не удалось прочитать' : busy ? 'загрузка…' : text
      const valueClass = failed
        ? 'gapanalyst-chip-value is-error'
        : current === null && !busy ? 'gapanalyst-chip-value is-empty' : 'gapanalyst-chip-value'
      // A failed switch belongs to the dock while the window is closed; with
      // the window open its own alert shows the message.
      const switchError = ready && !store.open && store.error !== ''
      return h(
        'div',
        { className: 'gapanalyst-dock' },
        h('style', null, STYLE),
        h(
          'div',
          { className: 'gapanalyst-chip' },
          h('span', { className: 'gapanalyst-chip-title' }, 'Системы для GAP-анализа:'),
          h('span', { className: valueClass, title: shown }, shown),
          h(
            'button',
            { type: 'button', className: 'gapanalyst-btn', onClick: () => void openDialog(), disabled: busy },
            failed ? 'Повторить' : current === null ? 'Задать' : 'Изменить',
          ),
        ),
        h(ManualToggle, {
          dock: true,
          checked: ready && store.manual === true,
          disabled: !ready || busy,
          busy: store.manualSaving === true,
          onChange: (value) => void setManual(value),
        }),
        switchError ? h('span', { className: 'gapanalyst-chip-error', role: 'alert' }, store.error) : null,
      )
    }

    /** One system block: its name, its repositories, and its own fold. */
    function SystemCard(props) {
      const {
        index, system, cards, expanded, choice, invalid, disabled, removable,
        onToggle, onName, onChoice, onAdd, onRemoveRepo, onRemoveSystem,
      } = props
      const options = availableCards(cards, system)
      // The block is named by its position and the name the user gave it; a
      // repository count says nothing about which system this is.
      const given = system.name.trim()
      const title = given === '' ? `Система ${index + 1}` : `Система ${index + 1}: ${given}`
      const header = h(
        'div',
        { className: 'gapanalyst-card-head' },
        h(
          'button',
          {
            type: 'button',
            className: 'gapanalyst-card-toggle',
            onClick: onToggle,
            'aria-expanded': expanded === true,
            'aria-controls': expanded === true ? `gapanalyst-body-${system.key}` : undefined,
            title: expanded === true ? 'Свернуть систему' : 'Развернуть систему',
          },
          h('span', { className: expanded === true ? 'gapanalyst-chevron is-open' : 'gapanalyst-chevron' }, h(IconGlyph, { name: 'chevron' })),
          h('span', { className: 'gapanalyst-card-name' }, title),
        ),
        removable === true
          ? h(IconButton, { icon: 'trash', label: `Удалить систему ${index + 1}`, danger: true, disabled, onClick: onRemoveSystem })
          : null,
      )
      if (expanded !== true) {
        return h('section', { className: 'gapanalyst-card', 'data-gap-system': index }, header)
      }
      return h(
        'section',
        { className: 'gapanalyst-card', 'data-gap-system': index },
        header,
        h(
          'div',
          { className: 'gapanalyst-card-body', id: `gapanalyst-body-${system.key}` },
          h('label', { className: 'gapanalyst-label', htmlFor: `gapanalyst-name-${system.key}` }, nameLabel(index)),
          h('input', {
            id: `gapanalyst-name-${system.key}`,
            className: 'gapanalyst-input',
            type: 'text',
            value: system.name,
            placeholder: index === 0 ? 'Например: ТКП-3' : index === 1 ? 'Например: ТКП-2' : 'Например: АБС',
            maxLength: NAME_LIMIT,
            disabled,
            'aria-invalid': invalid === true,
            onChange: (event) => onName(index, event.target.value),
          }),
          system.repos.length === 0
            ? h('p', { className: 'gapanalyst-empty' }, 'Репозитории не выбраны.')
            : [
                h('p', { className: 'gapanalyst-label gapanalyst-repos-label', key: 'repos-label' }, 'Репозитории:'),
                h(
                  'ul',
                  { className: 'gapanalyst-repos', key: 'repos' },
                  ...system.repos.map((repo, repoIndex) => {
                    const card = cardByName(cards, repo.name)
                    const key = `${system.key}:${repo.name}`
                    const path = card === undefined ? 'Карточка удалена из настроек' : cardAddress(card)
                    const pill = card === undefined
                      ? ''
                      : card.source === 'git'
                        ? card.branch ? `Git · ${card.branch}` : 'Git'
                        : card.source === 'local' ? 'папка' : 'нет источника'
                    return h(
                      'li',
                      { className: 'gapanalyst-repo-item', key },
                      h(
                        'div',
                        { className: 'gapanalyst-repo' },
                        h(
                          'div',
                          { className: 'gapanalyst-repo-main' },
                          // The source badge rides the name: the line below is the
                          // address alone, so it can lose its start without losing
                          // the repository's own identity.
                          h(
                            'div',
                            { className: 'gapanalyst-repo-lead' },
                            h('span', { className: 'gapanalyst-repo-name', title: repo.name }, repo.name),
                            pill === '' ? null : h('span', { className: 'gapanalyst-pill', title: path }, pill),
                          ),
                          card === undefined
                            ? h('span', { className: 'gapanalyst-repo-path is-missing' }, path)
                            : h('span', { className: 'gapanalyst-repo-path', title: path }, `${LRM}${path}`),
                        ),
                        h(IconButton, {
                          icon: 'trash',
                          label: `Убрать репозиторий ${repo.name}`,
                          danger: true,
                          disabled,
                          onClick: () => onRemoveRepo(index, repoIndex),
                        }),
                      ),
                    )
                  }),
                ),
              ],
          // Always offered: an empty list is a plain empty list, not a reason to
          // take the control away.
          h(
            'div',
            { className: 'gapanalyst-addrow' },
            h(
              'select',
              {
                className: 'gapanalyst-select',
                value: choice === undefined ? '' : choice,
                disabled,
                'aria-label': 'Репозиторий для добавления',
                onChange: (event) => onChoice(index, event.target.value),
              },
              h('option', { value: '' }, 'Добавить репозиторий…'),
              ...options.map((option) => h(
                'option',
                { key: option.name, value: option.name, title: cardAddress(option) },
                `${option.name} — ${option.source === 'git' ? (option.branch ? `Git · ${option.branch}` : 'Git') : 'папка'}`,
              )),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'gapanalyst-btn',
                disabled: disabled || choice === undefined || choice === '',
                onClick: () => onAdd(index),
              },
              'Добавить',
            ),
          ),
        ),
      )
    }

    /** The floating window mounted in the frame-wide overlay layer. */
    function GapDialog() {
      const store = useStore()
      const [anchor, setAnchor] = React.useState(() => ({ left: 24, width: 640 }))
      const sheet = React.useRef(null)

      // Measured before the first paint, so the sheet never shows up at the
      // viewport edge and then jumps onto the chat column. The card itself is
      // observed: the column also changes without a window resize (sidebar,
      // width handle), and the sheet must follow it.
      React.useLayoutEffect(() => {
        if (!store.open) return undefined
        const update = () => setAnchor(measureChatColumn())
        let observed = null
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { update(); watch() }) : null
        const watch = () => {
          if (observer === null) return
          const card = document.querySelector('[data-composer-card]')
          const seat = card === null || card === undefined ? document.querySelector('[data-composer-seat]') : card
          if (seat === null || seat === undefined || seat === observed) return
          if (observed !== null) observer.unobserve(observed)
          observed = seat
          observer.observe(seat)
        }
        update()
        watch()
        window.addEventListener('resize', update)
        return () => {
          window.removeEventListener('resize', update)
          if (observer !== null) observer.disconnect()
        }
      }, [store.open])

      // Focus belongs to the window while it is up, and goes back to the chip
      // afterwards: the composer behind the scrim must not swallow keystrokes.
      React.useLayoutEffect(() => {
        if (!store.open) return undefined
        focusReturn = document.activeElement instanceof HTMLElement ? document.activeElement : null
        if (sheet.current !== null) sheet.current.focus()
        return () => {
          if (focusReturn !== null && focusReturn.isConnected) focusReturn.focus()
          focusReturn = null
        }
      }, [store.open])

      React.useEffect(() => {
        if (!store.open) return undefined
        const onKey = (event) => {
          if (event.key === 'Escape' && state.saving !== true) closeDialog()
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
      }, [store.open])

      // A validation message opens the block it is about; bring that block into
      // view, because the message itself sits next to the buttons at the bottom.
      React.useEffect(() => {
        if (!store.open || store.errorIndex < 0) return
        const element = document.querySelector(`[data-gap-system="${store.errorIndex}"]`)
        if (element !== null && typeof element.scrollIntoView === 'function') element.scrollIntoView({ block: 'nearest' })
      }, [store.errorAt, store.open, store.errorIndex])

      if (!store.open || store.draft === null) return null
      const draft = store.draft
      const busy = store.saving
      const reading = store.loading && !store.loaded
      const loadFailed = !store.loaded && !reading && store.error !== ''
      // A card with no enabled source is not part of any run, so a window with
      // no usable card is as empty as a window with no cards at all.
      const noCards = store.cards.every((card) => card.enabled !== true)

      const update = (next) => patch({ draft: { ...draft, ...next }, error: '', errorIndex: -1 })
      const writeSystem = (system, change) => {
        update({ systems: draft.systems.map((row) => (row.key === system.key ? { ...row, ...change } : row)) })
      }
      const updateName = (index, value) => {
        const system = draft.systems[index]
        if (system !== undefined) writeSystem(system, { name: value })
      }
      const setChoice = (index, value) => {
        const system = draft.systems[index]
        if (system !== undefined) update({ choices: { ...draft.choices, [system.key]: value } })
      }
      const addRepo = (index) => {
        const system = draft.systems[index]
        if (system === undefined) return
        const name = draft.choices[system.key]
        if (name === undefined || name === '') return
        const card = cardByName(store.cards, name)
        if (card === undefined) return
        update({
          systems: draft.systems.map((row) => (row.key === system.key
            ? { ...row, repos: [...row.repos, { name, focus: '' }] }
            : row)),
          choices: { ...draft.choices, [system.key]: '' },
        })
      }
      const removeRepo = (index, repoIndex) => {
        const system = draft.systems[index]
        if (system === undefined) return
        update({
          systems: draft.systems.map((row) => (row.key === system.key
            ? { ...row, repos: row.repos.filter((_repo, where) => where !== repoIndex) }
            : row)),
        })
      }
      const addSystem = () => {
        if (draft.systems.length >= MAX_SYSTEMS) return
        const system = newSystem()
        // Only the new block opens: the rest fold to a header row each.
        const expanded = {}
        for (const row of draft.systems) expanded[row.key] = false
        expanded[system.key] = true
        update({ systems: [...draft.systems, system], expanded })
      }
      const removeSystem = (index) => {
        if (draft.systems.length <= MIN_SYSTEMS) return
        const removed = draft.systems[index]
        if (removed === undefined) return
        const systems = draft.systems.filter((_system, position) => position !== index)
        const expanded = { ...draft.expanded }
        delete expanded[removed.key]
        // Two blocks fit side by side, so they all open again; above that the
        // survivors keep the fold state they had.
        if (systems.length <= MIN_SYSTEMS) for (const system of systems) expanded[system.key] = true
        const choices = { ...draft.choices }
        delete choices[removed.key]
        update({ systems, expanded, choices })
      }
      const toggleSystem = (index) => {
        const system = draft.systems[index]
        if (system === undefined) return
        update({ expanded: { ...draft.expanded, [system.key]: draft.expanded[system.key] !== true } })
      }
      // Keep Tab inside the window: it is an aria-modal dialog over a live page.
      // The container itself takes focus on open, so "not on a control" is also
      // a wrap case — otherwise Shift+Tab from it walks into the page behind.
      const trapFocus = (event) => {
        if (event.key !== 'Tab' || sheet.current === null) return
        const focusable = [...sheet.current.querySelectorAll('button, input, select, [tabindex]:not([tabindex="-1"])')]
          .filter((element) => element.disabled !== true && element.offsetParent !== null)
        if (focusable.length === 0) {
          event.preventDefault()
          return
        }
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        const onControl = active !== null && active !== sheet.current && sheet.current.contains(active)
        if (!onControl) {
          event.preventDefault()
          ;(event.shiftKey === true ? last : first).focus()
          return
        }
        if (event.shiftKey === true && active === first) {
          event.preventDefault()
          last.focus()
        } else if (event.shiftKey !== true && active === last) {
          event.preventDefault()
          first.focus()
        }
      }
      const dirty = signature(draft.systems) !== draft.baseline

      return h(
        'div',
        {
          className: 'gapanalyst-backdrop',
          // A click on the scrim is the accidental close: it is refused while a
          // save runs and while the form holds unsaved edits. Escape, «Отмена»
          // and the cross stay deliberate ways out.
          onClick: (event) => {
            if (event.target === event.currentTarget && !busy && !dirty) closeDialog()
          },
        },
        h(
          'div',
          {
            className: 'gapanalyst-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': 'Системы для GAP-анализа',
            tabIndex: -1,
            ref: sheet,
            style: { left: anchor.left, width: anchor.width },
            onKeyDown: trapFocus,
          },
          h('style', null, STYLE),
          h(
            'div',
            { className: 'gapanalyst-head' },
            h('h2', { className: 'gapanalyst-title' }, 'Системы для GAP-анализа'),
            h(
              'div',
              { className: 'gapanalyst-head-actions' },
              h(ManualToggle, {
                checked: store.manual === true,
                disabled: busy || reading || loadFailed,
                busy: store.manualSaving === true,
                onChange: (value) => void setManual(value),
              }),
              h(IconButton, { icon: 'close', label: 'Закрыть окно', disabled: busy, onClick: closeDialog }),
            ),
          ),
          // The window stays usable in manual mode, but its choice is no longer
          // what the run reads: say so where the person is about to pick.
          store.manual === true
            ? h(
                'p',
                { className: 'gapanalyst-empty gapanalyst-manual-hint' },
                'Включён ручной ввод: выбор систем в этом окне не будет использован — системы и пути человек задаёт в чате.',
              )
            : null,
          // Pinned under the title: the block a message talks about is what
          // scrolls, so the reason must not scroll away with it.
          loadFailed || store.error === ''
            ? null
            : h('div', { className: 'gapanalyst-error is-pinned', role: 'alert' }, h('span', { className: 'gapanalyst-error-text' }, store.error)),
          loadFailed
            ? h(
                'div',
                { className: 'gapanalyst-error', role: 'alert' },
                h('span', { className: 'gapanalyst-error-text' }, store.error),
                h(
                  'button',
                  { type: 'button', className: 'gapanalyst-btn', onClick: () => void reloadFromWindow() },
                  'Повторить чтение',
                ),
              )
            : reading
              ? h('p', { className: 'gapanalyst-empty' }, 'Читаю настройки репозиториев…')
              : noCards
                ? h('p', { className: 'gapanalyst-empty' }, 'В «Настройке репозиториев СберТройки» нет ни одной карточки с включённым источником — выбирать нечего.')
                : h(
                    'div',
                    { className: 'gapanalyst-grid' },
                    ...draft.systems.map((system, index) => h(SystemCard, {
                      key: system.key,
                      index,
                      system,
                      cards: store.cards,
                      expanded: draft.expanded[system.key] === true,
                      choice: draft.choices[system.key],
                      invalid: store.errorIndex === index,
                      disabled: busy,
                      removable: draft.systems.length > MIN_SYSTEMS,
                      onToggle: () => toggleSystem(index),
                      onName: updateName,
                      onChoice: setChoice,
                      onAdd: addRepo,
                      onRemoveRepo: removeRepo,
                      onRemoveSystem: () => removeSystem(index),
                    })),
                  ),
          h(
            'div',
            { className: 'gapanalyst-foot' },
            noCards || loadFailed || draft.systems.length >= MAX_SYSTEMS
              ? null
              : h(
                  'button',
                  { type: 'button', className: 'gapanalyst-btn', disabled: busy, onClick: addSystem },
                  h(IconGlyph, { name: 'plus' }),
                  'Добавить систему',
                ),
            store.config === null
              ? null
              : h('button', { type: 'button', className: 'gapanalyst-btn gapanalyst-btn-danger', disabled: busy, onClick: () => void clearConfig() }, 'Убрать настройку'),
            h('span', { className: 'gapanalyst-foot-spacer' }),
            h('button', { type: 'button', className: 'gapanalyst-btn', disabled: busy, onClick: closeDialog }, 'Отмена'),
            h(
              'button',
              { type: 'button', className: 'gapanalyst-btn gapanalyst-btn-primary', disabled: busy || noCards || loadFailed, onClick: () => void saveDialog() },
              busy ? 'Сохранение…' : 'Сохранить',
            ),
          ),
        ),
      )
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register(
          { name: 'conversation.input.dock', id: 'gap-analyst-chip', order: 15, label: 'Системы для GAP-анализа' },
          GapChip,
        ))
        ctx.slots.inject('shell.overlay', () => ctx.slots.register(
          { name: 'shell.overlay', id: 'gap-analyst-dialog', order: 40, label: 'Окно «Системы для GAP-анализа»' },
          GapDialog,
        ))
      },
    }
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
