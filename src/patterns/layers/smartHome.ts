import type { Runtime } from '../runtime'
import { icon } from './surface'

export function createSmartHome(runtime: Runtime) {
  const { msg, drawAll, chip, notify, listen, scope, q } = runtime.surface
  runtime.scenes.factories.SmartHome = () => ({
    id: 0,
    saved: null,
    areas: runtime.sections.homeRooms.map((name, i) => ({
      name,
      temp: [22, 21, 19][i],
      target: [23, 21, 20][i],
      level: [64, 92, 42][i],
      light: true,
      blinds: 50,
      outlet: i === 1,
      online: true,
      humidity: [45, 48, 54][i],
    })),
  })
  runtime.scenes.renderers.SmartHome = (s) => {
    const r = s.areas[s.id],
      off = !r.online,
      attr = (key: string) => 'data-home="' + key + '" ' + (off ? 'disabled' : ''),
      watts = s.areas.reduce(
        (sum, a) => sum + (a.online ? (a.light ? a.level * 0.12 : 0) + (a.outlet ? 46 : 0) : 0),
        0,
      )
    return (
      runtime.cards.spacedRow(
        runtime.cards.rowGroup(runtime.cards.act('evening', msg("Evening"), 'graphite'), runtime.cards.act('away', msg("No one’s here"), 'door')),
        runtime.cards.rowGroup(
          runtime.cards.act('saveScene', msg("Save the stage"), 'save'),
          runtime.cards.act('loadScene', msg("My scene"), 'scene', '', !s.saved),
        ),
      ) +
      `<div class="labSplit">${runtime.cards.panelBox(msg("My house"), `<div class="floorD big">${drawAll(s.areas, (v, i) => runtime.cards.toggleAction('room:' + i, icon(runtime.sections.homePics[i]) + '<b>' + v.name + '</b>' + (v.online ? v.temp + ' °C' + (v.light ? ' | ' + v.level + ' %' : ` | ${msg("light out")}.`) : msg("No contact")), s.id === i))}</div>` + runtime.cards.statistics(runtime.cards.cell(msg("Devices"), '<span id="wattsD">' + Math.round(watts) + `</span> ${msg("Tue")}`, msg("Online"), 'energy'), runtime.cards.cell(msg("One day"), msg("8,4 kW | h"), msg("Home"), 'meter')) + runtime.cards.sceneTabs('room', runtime.sections.homeRooms, s.id))}${runtime.cards.panelBox(r.name, runtime.cards.spacedRow(runtime.sections.thermometer(r.target), runtime.cards.statistics(runtime.cards.cell(msg("Current"), r.temp + ' °C', off ? msg("Last one") : msg("In the room")), runtime.cards.cell(msg("Humidity"), r.humidity + ' %', off ? msg("Last one") : msg("Now")))) + runtime.sections.rangeField(msg("Prescription"), r.target, ' °C', 16, 28, attr('target')) + '<div class="ruleL"></div>' + runtime.desktopShell.deviceSwitch('light', runtime.cards.rowGroup(icon('lamp'), msg("Light")), r.light, off) + runtime.sections.rangeField(msg("Brightness"), r.level, '%', 1, 100, attr('level') + (r.light ? '' : ' disabled')) + runtime.sections.rangeField(msg("The curtains are open"), r.blinds, '%', 0, 100, attr('blinds')) + runtime.desktopShell.deviceSwitch('outlet', runtime.cards.rowGroup(icon('socket'), msg("Rosetta")), r.outlet, off) + runtime.cards.act('online', off ? msg("Get the link back") : msg("Simulate loss of communication"), 'wifi', 'ghost'), off ? chip(msg("No contact"), 'warn') : chip(msg("Online")))}</div>`
    )
  }
  runtime.scenes.actions.SmartHome = (s, a, v) => {
    const r = s.areas[s.id]
    if (a === 'room') s.id = +v
    if ((a === 'light' || a === 'outlet' || a === 'online') && (a === 'online' || r.online)) r[a] = !r[a]
    if (a === 'saveScene') {
      s.saved = s.areas.map(({ target, level, light, blinds, outlet }) => ({
        target,
        level,
        light,
        blinds,
        outlet,
      }))
      notify(msg("Scene saved for three rooms"))
    }
    if (['loadScene', 'away', 'evening'].includes(a)) {
      const missing: string[] = []
      s.areas.forEach((v, i) => {
        if (!v.online) {
          missing.push(v.name)
          return
        }
        Object.assign(
          v,
          a === 'loadScene'
            ? s.saved![i]
            : a === 'away'
              ? { target: 18, light: false, outlet: false, blinds: 0 }
              : { target: 22, light: true, level: 35, blinds: 20 },
        )
      })
      notify(
        missing.length ? `${msg("Missed")} | ` + missing.join(', ') : msg("Scene applied"),
        !missing.length,
      )
    }
  }
  listen(scope, 'input', (e) => {
    const el = e.target
    if (el.hasAttribute('data-desklight')) {
      runtime.scenes.states.DesktopShell.brightness = +el.value
      q('.wallD').style.filter = 'brightness(' + el.value + '%)'
    }
    if (!el.hasAttribute('data-home')) return
    const s = runtime.scenes.states.SmartHome,
      r = s.areas[s.id]
    if (!r.online) return
    r[el.dataset.home as 'target' | 'level' | 'blinds'] = +el.value
    q('#labRoot .dialD').outerHTML = runtime.sections.thermometer(r.target)
    q('#wattsD').textContent = String(Math.round(
      s.areas.reduce(
        (sum, a) => sum + (a.online ? (a.light ? a.level * 0.12 : 0) + (a.outlet ? 46 : 0) : 0),
        0,
      ),
    ))
    if (el.dataset.home === 'level') {
      const room = q('#labRoot .floorD [aria-pressed=true]')
      room.lastChild!.textContent = r.temp + ' °C | ' + r.level + ' %'
    }
  })
}
