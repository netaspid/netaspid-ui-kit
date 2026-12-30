import type { Runtime } from '../runtime'
import type { Child } from '../model'
import { esc, icon } from './surface'

export function createPrimitives(runtime: Runtime) {
  const { drawAll } = runtime.surface
  const progressRing = (v: number, tone = 'var(--hi)', w = 50) =>
    `<svg role="img" aria-label="${v} %" width="${w}" height="${w}" viewBox="0 0 52 52"><circle cx="26" cy="26" r="21" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="26" cy="26" r="21" fill="none" stroke="${tone}" stroke-linecap="round" stroke-width="4" pathLength="100" stroke-dasharray="${Math.min(100, v)} 100" transform="rotate(-90 26 26)"/><text x="26" y="30" text-anchor="middle" fill="var(--fg)" font-size="12" font-weight="700">${v}</text></svg>`
  const accentColor = (i: number) => ['#5784ed', '#0da78b', '#9871e8', '#e09639', '#d85f83', '#439bb9'][i % 6]
  const marker = (str: string, i: number, ic = '') =>
    `<span class="sig3" style="--sig:${accentColor(i)}">${
      ic
        ? icon(ic)
        : esc(
            str
              .split(' ')
              .map((m) => m[0])
              .join('')
              .slice(0, 2),
          )
    }</span>`
  const meter = (a: number, b = 100, h = 0) =>
    `<span class="meter3" style="--m:${Math.max(0, Math.min(100, (100 * a) / Math.max(1, b)))}%;--sig:${accentColor(h)}"></span>`
  const miniChart = (vs: number[], h = 0, mode = 'line') => {
    const max = Math.max(...vs, 1),
      p = vs.map((v, i) => [3 + (i * 114) / (vs.length - 1), 38 - (34 * v) / max]),
      l = p.map((a) => a.join(',')).join(' ')
    return `<svg class="mini3" viewBox="0 0 120 42" role="img" aria-label="${vs.join(' | ')}" style="color:${accentColor(h)}">${mode === 'line' ? `<polygon points="3,41 ${l} 117,41" fill="currentColor" opacity=".1"/><polyline points="${l}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="117" cy="${p.at(-1)![1]}" r="2.7" fill="currentColor"/>` : drawAll(p, ([x, y], i) => runtime.graphics.rect((i * 120) / p.length, y, 100 / p.length, 40 - y, i === p.length - 1 ? 'currentColor' : 'color-mix(in srgb,currentColor 60%,transparent)', 2))}</svg>`
  }
  const mutedText = (str: Child) => '<span class="mut3">' + str + '</span>'
  const statusPill = (label: Child, i = 0) => `<span class="pill3" style="--sig:${accentColor(i)}"><i></i>${label}</span>`
  const actionButton = (cmd: string, label: Child, ic = '', kind = '', extra = '') =>
    `<button type="button" class="bt3 ${kind}" data-ra="${cmd}" ${extra}>${ic ? icon(ic) : ''}${label}</button>`
  const iconAction = (cmd: string, ic: string, title: string, off = false) =>
    actionButton(cmd, '', ic, 'sq3', `aria-label="${esc(title)}" title="${esc(title)}" ${off ? 'disabled' : ''}`)
  const checkbox = (cmd: string, on: boolean, label: string) =>
    actionButton(
      cmd,
      on ? icon('check') : '',
      '',
      'ck3',
      `role="checkbox" aria-label="${esc(label)}" aria-checked="${!!on}"`,
    )
  const headerRow = (text: Child, side?: Child) => `<div class="both3"><b>${text}</b>${side}</div>`
  const inlineGroup = (...nodes: Child[]) => `<div class="lane3">${nodes.join('')}</div>`
  const stack = (...nodes: Child[]) => `<div class="vgroup3">${nodes.join('')}</div>`
  return { marker, iconAction, actionButton, inlineGroup, statusPill, mutedText, checkbox, stack, progressRing, accentColor, miniChart, meter, headerRow }
}
