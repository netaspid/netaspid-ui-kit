import type { Runtime } from '../runtime'
import type { useLocale } from '../../LocaleProvider'
import type { PatternProps, PatternDefinition, DomainProfile } from '../Pattern'
import type { Descriptor, Child, UiEvent } from '../model'
import type theme from '../../assets/tokens/enterprise/light.json'
import { appearanceCSS } from '../appearance'
import metadata from '../catalog.json'
import catalog from '../../assets/tokens/catalog.json'
import shared from '../../assets/tokens/shared.json'
import glyphs from '../../assets/icons/catalog.json'
const icons = import.meta.glob<string>('../../assets/icons/*.svg', { eager: true, query: '?raw', import: 'default' })
const artwork = import.meta.glob<string>('../../assets/art/*/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
})
const tokens = import.meta.glob<typeof theme>('../../assets/tokens/*/*.json', { eager: true, import: 'default' })
export const styles: Record<string, { name: string }> = catalog.styles
export const themes: Record<string, string> = catalog.themes
export const densitySettings = shared.density
export const iconLabels: Record<string, { name: string }> = glyphs.items
export const pick = (style: string, theme: string) => ({
  tokens: tokens['../../assets/tokens/' + style + '/' + theme + '.json'],
  art: artwork['../../assets/art/' + style + '/' + theme + '.svg'],
})
export const icon = (name: string) =>
  '<span class="ico" aria-hidden="true">' + (icons['../../assets/icons/' + name + '.svg'] ?? '') + '</span>'
export const esc = (value: unknown) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
  )
export const each = <T>(obj: Record<string, T>, fn: (key: string, value: T, index: number) => string) =>
  Object.entries(obj)
    .map(([k, v], i) => fn(k, v, i))
    .join('')
export const safeState = (value: unknown): unknown => {
  if (typeof value === 'string') return esc(value)
  if (Array.isArray(value)) return value.map(safeState)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, safeState(item)]))
  }
  return value
}
const safeProfile = (profile: DomainProfile): DomainProfile => ({
  ...profile,
  code: esc(profile.code),
  name: esc(profile.name),
  measure: esc(profile.measure),
  unit: esc(profile.unit),
  verb: esc(profile.verb),
  names: profile.names.map(esc) as DomainProfile["names"],
  stages: profile.stages.map(esc) as DomainProfile["stages"],
})

export function createSurface(runtime: Runtime, root: ShadowRoot, definition: PatternDefinition, props: PatternProps, events: { current: PatternProps }, appearance: { style: string; theme: string; density: string }, localization: ReturnType<typeof useLocale>) {
  const { locale, translate } = localization
  const msg = (english: string) => esc(translate(english))
  const name = definition.name
  const groups: Record<string, { name: string; icon: string; items: string[]; scenario?: string }> = metadata.groups
  const products: Record<string, Descriptor> = Object.create(metadata.products)
  const descriptor: Descriptor = { ...products[name], ...definition }
  descriptor.title = msg(descriptor.title)
  if (descriptor.screen) {
    descriptor.screen = { ...descriptor.screen, head: msg(descriptor.screen.head), sub: msg(descriptor.screen.sub) }
  }
  if (definition.preset) {
    const [kind, label, options] = definition.preset
    descriptor.recipe = [
      kind,
      props.label === undefined ? msg(label ?? definition.title) : esc(props.label),
      props.options ? props.options.map(esc) : (options ?? []).map(msg),
    ]
  }
  if (props.profile) {
    if (props.profile.names.length !== 3 || props.profile.stages.length !== 3) {
      throw new Error('A profile requires three names and three stages')
    }
    const profile = safeProfile(props.profile)
    if (descriptor.group === 'scenarios') descriptor.story = profile
    else descriptor.domain = profile
  }
  products[name] = descriptor
  const allNames = Object.keys(metadata.products)
  const S = appearance.style,
    T = appearance.theme
  const density = appearance.density
  const base = pick(S, T),
    c = base.tokens.color,
    t = base.tokens,
    brand = styles[S]
  const scope = root.ownerDocument.createElement('div')
  scope.className = 'kit'
  Object.assign(scope.dataset, appearance)
  const style = root.ownerDocument.createElement('style')
  style.textContent = appearanceCSS
  scope.innerHTML =
    '<div class="content"></div><dialog id="uiDialog" aria-labelledby="modalHeading"></dialog><div id="toast" role="status" aria-live="polite"></div>'
  root.replaceChildren(style, scope)
  const q = <T extends HTMLElement = HTMLElement>(selector: string) => scope.querySelector<T>(selector)!
  const content = q('.content')
  const popup = q<HTMLDialogElement>('#uiDialog')
  const specName = () => name
  const linkTo = (target: string) => '#' + target
  const drawer = { open: false }
  const controller = new AbortController()
  const listen = (target: EventTarget, type: string, listener: (event: UiEvent) => void, capture: boolean | AddEventListenerOptions = false) =>
    target.addEventListener(type, listener as EventListener, { ...(typeof capture === 'boolean' ? { capture } : capture), signal: controller.signal })
  const timers = new Set<number>()
  const setTimeout = (fn: () => void, delay: number) => {
    const timer = window.setTimeout(() => {
      timers.delete(timer)
      fn()
    }, delay)
    timers.add(timer)
    return timer
  }
  const notify = (text: string, ok = true) => {
    const toast = q<HTMLElement & { timer?: number }>('#toast')
    toast.innerHTML = (ok ? icon('check') : icon('info')) + esc(text)
    toast.classList.add('show')
    window.clearTimeout(toast.timer)
    toast.timer = setTimeout(() => toast.classList.remove('show'), 2100)
  }
  const saveAs = (content: string, name: string, type = 'application/json') =>
    events.current.onExport?.({ content, name, type })
  const clip = (text: string) =>
    navigator.clipboard
      ?.writeText(text)
      .then(() => notify(msg("Copied")))
      .catch(() => notify(msg("Copy failed"), false))
  const emptySeries = Array(33).fill(0)
  const fixedRead = props.series?.read ?? emptySeries
  const fixedWrite = props.series?.write ?? emptySeries
  const lastPoint = fixedRead.length - 1
  const maximum = (values: readonly number[]) => values.reduce((peak, value) => Math.max(peak, value), 1)
  const chartScale = props.series ? Math.max(maximum(fixedRead), maximum(fixedWrite)) * 1.06 : 106
  if (
    props.series &&
    (lastPoint < 1 ||
      fixedWrite.length !== fixedRead.length ||
      !fixedRead.every(Number.isFinite) ||
      !fixedWrite.every(Number.isFinite))
  ) {
    throw new Error('Chart series must have equal lengths and at least two finite values')
  }
  const showList = (key: string) => runtime.widgets.widget(key, true)
  const go = (style: string, theme: string) => events.current.onAction?.('appearance:' + style + '/' + theme + '/' + density)
  function ratio(a: string, b: string) {
    const calc = (z: string) =>
      [0.2126, 0.7152, 0.0722].reduce((r, w, i) => {
        let v = parseInt(z.slice(1 + i * 2, 3 + i * 2), 16) / 255
        return r + w * (v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      }, 0)
    let vals = [calc(a), calc(b)].sort((x, y) => x - y)
    return (vals[1] + 0.05) / (vals[0] + 0.05)
  }
  function ink(h: string) {
    return ratio(h, '#FFFFFF') > ratio(h, '#000000') ? '#FFFFFF' : '#000000'
  }
  function table(cols: Child[], rows: Child[][]) {
    return `<div class="tableBox"><table><thead><tr>${cols.map((k) => '<th scope="col">' + k + '</th>').join('')}</tr></thead><tbody>${rows.map((a) => `<tr>${a.map((v) => '<td>' + v + '</td>').join('')}</tr>`).join('')}</tbody></table></div>`
  }
  const drawAll = <T>(arr: readonly T[], cb: (value: T, index: number) => string) => arr.map(cb).join(''),
    range = (n: number) => Array.from({ length: n }, (_, i) => i)
  const searchMatch = (s: string, z: string) =>
    z
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((v) => s.toLowerCase().includes(v))
  const btn = (a: string, txt: string, i = '', kind = '', extra = '') =>
    `<button type="button" class="uBtn ${kind}" data-act="${a}" ${extra}>${i ? icon(i) : ''}${txt}</button>`
  const ib = (a: string, i: string, title: string, extra = '') =>
    btn(a, '', i, 'tiny ghost', `aria-label="${title}" title="${title}" ${extra}`)
  const chip = (txt: Child, style = 'good', i = '') =>
    `<span class="uchip ${style}">${i ? icon(i) : '<i></i>'}${txt}</span>`
  const txt = (a: Child, b: Child) => `<div class="uLine"><span>${a}</span><b>${b}</b></div>`
  const pickOpt = (a: string, vals: string[], def = vals[0], lbl = msg("Selection")) =>
    `<label class="picker"><select aria-label="${lbl}" data-ctrl="${a}">${drawAll(vals, (v) => `<option ${def === v ? 'selected' : ''}>${v}</option>`)}</select>${icon('chevron-down')}</label>`
  const seg = (a: string, vals: string[], def = 0) =>
    `<div class="uSeg" role="group" aria-label="${esc(vals.join(', '))}">${drawAll(vals, (v, i) => `<button data-act="${a}" data-index="${i}" aria-pressed="${i === def}">${v}</button>`)}</div>`
  const toggle = (label: string, checked = true, role = 'switch', attr = '') =>
    `<label class="uToggle ${role}">${role === 'switch' ? `<span>${label}</span>` : ''}<input type="${role === 'radio' ? 'radio' : 'checkbox'}" ${checked ? 'checked' : ''} ${attr} ${role === 'switch' ? 'role="switch"' : ''}>${role !== 'switch' ? `<span>${label}</span>` : ''}</label>`
  const bar = (v: number, col = 'var(--hi)') =>
    `<div class="uMeter"><i style="width:${v}%;background:${col}"></i></div>`
  const asJSON = (obj: unknown) => JSON.stringify(obj, null, 2)
  function live(n: string, large = false): string {
    return `<div class="stage ${large ? 'large' : ''}" data-id="${n}" data-kind="${products[n].group}"><div class="scene">${(n === name ? runtime.render(runtime, n, large) : runtime.widgets.widget(n, large))}</div></div>`
  }
  function openDialog(head: string, content: string, slide = false) {
    if (popup.open) popup.close()
    popup.className = slide ? 'uiSide' : 'uiModal'
    popup.innerHTML = `<div class="between"><h2 id="modalHeading">${head}</h2>${ib('dismiss', 'close', msg("Close"))}</div><div class="popcontent">${content}</div><div id="popstatus" role="status"></div>`
    popup.showModal()
    popup.querySelector<HTMLInputElement>('input:not([type="hidden"])')?.focus()
  }
  function command(term = '') {
    openDialog(
      msg("Search UI Kit"),
      `<input type="search" class="control" id="cmdText" placeholder="${msg("Component or icon")}" aria-label="${msg("Search")} UI Kit" value="${esc(term)}"><div id="cmdList"></div>`,
    )
    cmdResults(term)
  }
  function cmdResults(s: string) {
    const items = allNames.filter((n) => searchMatch(n + ' ' + products[n].title, s)).slice(0, 9),
      igs = Object.keys(iconLabels)
        .filter((n) => searchMatch(n + ' ' + iconLabels[n].name, s))
        .slice(0, 6)
    q('#cmdList').innerHTML =
      drawAll(
        items,
        (n) =>
          `<a href="${linkTo('item-' + n)}" data-act="dismiss">${icon(groups[products[n].group].icon)}${n} <small>${products[n].title}</small></a>`,
      ) +
        drawAll(
          igs,
          (n) => `<button data-act="glyph" data-glyph="${n}">${icon(n)}${n} <small>${msg("Icon")}</small></button>`,
        ) || `<span class="small">${msg("Nothing found")}</span>`
  }
  const colors = ['var(--lineA)', 'var(--lineB)', 'var(--lineC)', 'var(--lineD)', 'var(--warnP)']
  const xy = (x: number, y: number) => x.toFixed(2) + ',' + y.toFixed(2)
  return { colors, drawAll, range, lastPoint, chartScale, xy, fixedRead, fixedWrite, msg, txt, bar, chip, c, products, listen, scope, toggle, pickOpt, btn, table, locale, groups, seg, ib, density, t, brand, T, linkTo, base, searchMatch, ink, go, notify, cmdResults, root, openDialog, q, popup, clip, showList, command, saveAs, asJSON, S, name, drawer, specName, events, props, descriptor, content, live, controller, timers }
}
