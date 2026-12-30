import type { Runtime } from '../runtime'
import type { SceneStates } from '../model'
import { esc, icon, themes, styles, pick } from './surface'

export function createWorkspaceStudio(runtime: Runtime) {
  const { msg, toggle, txt, bar, ink, events, saveAs, asJSON } = runtime.surface
  const okProfile = (p: SceneStates["WorkspaceStudio"]) =>
    p &&
    [0, 1].includes(p.id) &&
    Array.isArray(p.items) &&
    p.items.length === 2 &&
    p.items.every(
      (v) =>
        v &&
        Object.hasOwn(styles, v.style) &&
        Object.hasOwn(themes, v.theme) &&
        typeof v.accent === 'string' &&
        /^#[a-f0-9]{6}$/i.test(v.accent) &&
        [12, 14, 16, 18, 20].includes(v.size) &&
        [0, 4, 8, 12, 18, 24].includes(v.radius) &&
        [20, 24, 32, 40, 48, 56, 64].includes(v.height) &&
        typeof v.locked === 'boolean' &&
        typeof v.detail === 'boolean' &&
        typeof v.keys === 'string' &&
        v.keys.length < 64,
    )

  runtime.scenes.factories.WorkspaceStudio = runtime.dashboardStudio.profileDefault
  const selectField = (label: string, key: string, opts: Record<string, string>, selected: string | number) =>
    `<label>${label}<select data-prof="${key}">${Object.entries(opts)
      .map(([v, n]) => `<option value="${v}" ${String(selected) === v ? 'selected' : ''}>${n}</option>`)
      .join('')}</select></label>`
  const pixelOptions = (arr: number[]) => Object.fromEntries(arr.map(v => [v, v + ' px']))
  runtime.scenes.renderers.WorkspaceStudio = (s) => {
    const p = s.items[s.id],
      t = pick(p.style, p.theme).tokens.color,
      col = p.locked ? t.accent : p.accent
    return (
      runtime.cards.spacedRow(
        runtime.cards.sceneTabs('id', [msg("Operator"), msg("Editorial")], s.id),
        runtime.cards.rowGroup(
          runtime.cards.act('exportp', 'JSON', 'download'),
          `<label class="uBtn plain inputFile">${icon('upload')}${msg("Import")}<input type="file" id="profFile" accept=".json"></label>`,
          runtime.cards.act('savep', msg("Save"), 'save', ''),
        ),
      ) +
      `<div class="labSplit">${runtime.cards.panelBox(msg("Settings"), `<div class="profL">${selectField(msg("Style"), 'style', Object.fromEntries(Object.entries(styles).map(([k, v]) => [k, v.name])), p.style)}${selectField(msg("Theme"), 'theme', themes, p.theme)}${selectField(msg("Text"), 'size', pixelOptions([12, 14, 16, 18, 20]), p.size)}${selectField(msg("Radius"), 'radius', pixelOptions([0, 4, 8, 12, 18, 24]), p.radius)}${selectField(msg("Height"), 'height', pixelOptions([20, 24, 32, 40, 48, 56, 64]), p.height)}<label>${msg("Accent")}<input type="color" value="${col}" data-prof="accent" ${p.locked ? 'disabled' : ''}></label><label>HEX<input data-prof="accent" value="${col}" maxlength="7" ${p.locked ? 'disabled' : ''}></label><label>${msg("Search")}<input value="${esc(p.keys)}" data-shortcut id="profKeys" readonly></label></div>` + toggle(msg("Banning your accent"), p.locked, 'switch', 'data-prof="locked"') + toggle(msg("Show metrics"), p.detail, 'switch', 'data-prof="detail"'))}
 <div class="previewL" style="background:${t.canvas};color:${t.text};font-size:${p.size}px;font-family:${p.style === 'material' || p.style === 'premium' ? 'var(--mont)' : 'var(--plex)'}"><div style="background:${t.surface};border-radius:${p.radius}px">${runtime.cards.spacedRow(`<b>${msg("My projects")}</b>`, icon('folder'))}${txt(msg("Quick search"), esc(p.keys))}${p.detail ? txt(msg("Memory"), '42 %') + bar(42, col) : ''}<div style="border-radius:${p.radius}px;background:${col};color:${ink(col)};height:${p.height}px;line-height:${p.height}px;text-align:center;font-size:${Math.min(p.size, p.height * 0.62)}px">${msg("Create a project")}</div></div></div></div>`
    )
  }
  runtime.scenes.actions.WorkspaceStudio = (s, a, v) => {
    if (a === 'id') s.id = +v
    if (a === 'savep') events.current.onChange?.(structuredClone(s))
    if (a === 'exportp') saveAs(asJSON(s), 'workspaces.json')
  }
  return { okProfile }
}
