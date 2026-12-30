import type { Runtime } from '../runtime'
import { icon } from './surface'

export function createWarehouseMap(runtime: Runtime) {
  const { range, drawAll, msg, bar, txt, chip } = runtime.surface
  runtime.scenes.factories.WarehouseMap = () => ({ id: 4, view: 0, qty: range(24).map((i) => (7 * i + 4) % 13), picked: 0 })
  const addr = (i: number) => 'A' + (1 + Math.floor(i / 6)) + '-' + runtime.cards.num2(1 + (i % 6))
  runtime.scenes.renderers.WarehouseMap = (s) => {
    const qty = s.qty[s.id],
      total = s.qty.reduce((a, b) => a + b),
      blocked = s.id === 9
    const map = `<div class="stockL">${drawAll(s.qty, (q, i) => runtime.cards.toggleAction('select:' + i, `<span>${addr(i)}</span><strong>${i === 9 ? icon('lock') : s.view ? Math.round((q / 12) * 100) + ' %' : q + ` ${msg("pcs")}.`}</strong>${bar((q / 12) * 100, i === 9 ? 'var(--warnP)' : 'var(--hi)')}`, i === s.id, q ? '' : 'vacant'))}</div>`
    return (
      runtime.cards.statistics(
        runtime.cards.cell(msg("Residue"), total + ` ${msg("pcs")}.`, msg("24 cell"), 'warehouse'),
        runtime.cards.cell(msg("Available"), 288 - total + ` ${msg("place")}`, msg("Including lockdowns")),
        runtime.cards.cell(msg("In the rebound"), s.picked + ` ${msg("pcs")}.`, msg("Wave 08"), 'parcel'),
      ) +
      `<div class="labSplit wideL">${runtime.cards.panelBox(msg("Sector A"), map, runtime.cards.sceneTabs('view', [msg("Residue"), msg("Loading")], s.view))}${runtime.cards.panelBox(`${msg("Cell")} ` + addr(s.id), runtime.cards.statistics(runtime.cards.cell(msg("Residue"), qty + ' / 12', msg("pcs."))) + bar((qty / 12) * 100) + txt(msg("Status"), blocked ? chip(msg("Lockdown"), 'warn') : qty ? chip(msg("Available")) : chip(msg("Empty"), 'neutral')) + runtime.cards.act('take', msg("Recruitment | 1 pcs."), 'plus', '', !qty || blocked))}</div>`
    )
  }
  runtime.scenes.actions.WarehouseMap = (s, a, v) => {
    if (a === 'take' && s.qty[s.id] && s.id !== 9) {
      s.qty[s.id]--
      s.picked++
    } else if (a === 'view') s.view = +v
    else s.id = +v
  }
}
