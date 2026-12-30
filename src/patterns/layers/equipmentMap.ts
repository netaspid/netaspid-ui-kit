import type { Runtime } from '../runtime'
import type { Panel, SceneStates } from '../model'
import { icon } from './surface'

export function createEquipmentMap(runtime: Runtime) {
  const { msg, chip, range, drawAll, txt } = runtime.surface
  const slotColors = ['var(--goodP)', 'var(--warnP)', 'var(--badP)', 'var(--muted)', 'var(--muted)'],
    slotLabels = [msg("Fixed"), msg("Lost a way"), msg("Refusal"), msg("No data"), msg("Empty")]
  const slotHealth = (s: SceneStates["EquipmentMap"], i: number) => (i >= 22 ? 4 : i === 20 ? 3 : i === 16 ? 2 : s.lost.includes(i) ? 1 : 0)
  const temperature = (i: number) => (i === 16 ? 53 : i >= 22 || i === 20 ? null : 27 + ((i * 11) % 16))
  const slotName = (i: number) => `${msg("Slot")} ` + runtime.cards.num2(i + 1)
  const healthBadge = (h: number) =>
    chip(
      slotLabels[h],
      ['good', 'warn', 'bad', 'neutral', 'neutral'][h],
      ['success', 'path-off', 'error', 'help', 'minus'][h],
    )
  runtime.scenes.factories.EquipmentMap = () => ({ id: 7, view: 0, filter: 0, lost: [7], led: [] })
  function driveSlot(s: SceneStates["EquipmentMap"], i: number) {
    const h = slotHealth(s, i),
      temp = temperature(i),
      led = s.led.includes(i),
      hot = s.view === 2
    return `<button type="button" class="slotL h${h} ${hot ? 'thermal' : ''} ${led ? 'led' : ''}" aria-label="${slotName(i)} | ${slotLabels[h]}${led ? ` | ${msg("search")}` : ''}" data-lab="slot:${i}" aria-pressed="${s.id === i}" style="--state:${slotColors[h]};--heat:${temp ? (temp > 46 ? 'var(--badP)' : temp > 37 ? 'var(--warnP)' : '#2099bc') : 'var(--muted)'}"><span>${runtime.cards.num2(i + 1)}</span>${hot ? '<b>' + (temp ? temp + '°' : ' / ') + '</b>' : h === 4 ? ' / ' : h === 3 ? '?' : `<i></i><em></em><em></em><em></em><small>${h === 2 ? '×' : h === 1 ? '!' : ' |  | '}</small>`}</button>`
  }
  runtime.scenes.renderers.EquipmentMap = (s) => {
    const i = s.id,
      h = slotHealth(s, i),
      temp = temperature(i),
      led = s.led.includes(i),
      matches = (k: number) =>
        !s.filter ||
        (s.filter === 1 && [1, 2, 3].includes(slotHealth(s, k))) ||
        (s.filter === 2 && s.led.includes(k))
    const visible = range(24).filter(matches),
      none = visible.length === 0
    const physical = `<div class="chassisL ${s.view === 2 ? 'tempL' : ''}">${drawAll(range(24), (k) => `<div class="${matches(k) ? '' : 'dimL'}">${driveSlot(s, k)}</div>`)}</div>`
    const view = [0, 2].includes(s.view)
      ? physical
      : runtime.objectExplorer.scrollableTable(
          s.view === 1
            ? [msg("Bedroom"), msg("Status"), msg("Type"), msg("Heating"), msg("Search")]
            : [msg("Bedroom"), msg("Node A"), msg("Node B"), msg("Outcome")],
          visible.map((k) => {
            const st = slotHealth(s, k),
              label = runtime.cards.toggleAction('slot:' + k, slotName(k), s.id === k, 'pickL'),
              empty = st === 3 ? '?' : ' / '
            return s.view === 1
              ? [
                  label,
                  healthBadge(st),
                  st < 3 ? 'SAS SSD' : ' / ',
                  temperature(k) ? temperature(k) + ' °C' : ' / ',
                  s.led.includes(k) ? msg("On.") : ' / ',
                ]
              : [
                  label,
                  st > 2 ? empty : st < 2 ? chip(msg("Active")) : chip(msg("Refusal"), 'bad'),
                  st > 2 ? empty : st === 0 ? chip(msg("Active")) : chip(msg("No way"), 'bad'),
                  healthBadge(st),
                ]
          }),
        )
    const side = runtime.cards.panelBox(
      slotName(i),
      runtime.cards.spacedRow(healthBadge(h), led ? chip(msg("Search"), 'neutral', 'crosshair') : '') +
        (h < 3
          ? txt(msg("Carrier"), msg("SAS SSD | 3,84 TB")) +
            txt(msg("Serial №"), 'S24-D' + runtime.cards.num2(i + 1)) +
            txt(msg("Temperature"), temp + ' °C') +
            '<div class="ruleL"></div>' +
            runtime.cards.pathSet(h < 2, h === 0)
          : h === 3
            ? msg("Poll incomplete. The presence of the disc is unknown.")
            : msg("There’s no carrier in the compartment.")) +
        runtime.cards.rowGroup(
          runtime.cards.act('led', led ? msg("Remove the backlight") : msg("Light up"), 'crosshair', '', h > 2),
          runtime.cards.act('path', h === 1 ? msg("Back the way B") : msg("Turn off the path B"), 'multipath', 'plain', h > 1),
        ),
      icon('ssd'),
    )
    return (
      runtime.cards.spacedRow(
        runtime.cards.sceneTabs('view', [msg("Panel"), msg("Table"), msg("Temperature"), msg("Ways")], s.view),
        runtime.cards.sceneTabs('filter', [msg("All"), msg("Problems"), msg("Search")], s.filter),
      ) +
      `<div class="labSplit wideL">${runtime.cards.panelBox(msg("Shelf S-24"), view + (none ? msg("There are no compartments on this filter.") : !matches(i) ? msg("Selected slot outside the filter. Selection saved.") : '') + runtime.cards.rowGroup(...slotLabels.map((a, i) => healthBadge(i))) + runtime.cards.sensors(), `<small>2U | 24 ${msg("compartment")} | SAS 12G</small>`)}${side}</div>`
    )
  }
  runtime.scenes.actions.EquipmentMap = (s, a, v) => {
    if (a === 'view' || a === 'filter') s[a] = +v
    if (a === 'slot') s.id = +v
    if (a === 'led' || a === 'path') {
      const list = s[a === 'led' ? 'led' : 'lost']
      list.includes(s.id) ? list.splice(list.indexOf(s.id), 1) : list.push(s.id)
    }
  }
}
