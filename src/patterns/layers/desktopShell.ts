import type { Runtime } from '../runtime'
import { icon } from './surface'

export function createDesktopShell(runtime: Runtime) {
  const { msg, drawAll, txt, bar, chip, base, listen, scope, specName, popup } = runtime.surface
  runtime.scenes.factories.DesktopShell = () => ({
    d: 0,
    opened: [0, 1],
    mode: ['center', 'center'],
    menu: false,
    tray: false,
    wifi: true,
    brightness: 82,
    entry: 0,
    read: false,
  })
  runtime.scenes.renderers.DesktopShell = (s) => {
    const a = s.opened[s.d],
      m = s.mode[s.d],
      inner =
        a === 0
          ? runtime.cards.sceneTabs('file', [msg("Projects"), msg("Archives"), msg("Downloads")], s.entry) +
            drawAll(
              [
                [msg("Catalogue.html"), msg("Notes.txt")],
                [msg("Materials.zip"), msg("Fonts.zip")],
                [msg("Profile.json"), msg("Colors.json")],
              ][s.entry],
              (x, i) => txt(runtime.cards.rowGroup(icon('article'), x), [msg("1,4 MB"), msg("56 KB")][i]),
            )
          : a === 1
            ? runtime.sections.fixedProcesses() + bar(23) + `<small>${msg("Processor")} | 23 %</small>`
            : txt(msg("Available version 2.4"), chip(s.read ? msg("Read it") : msg("New"), s.read ? 'neutral' : 'good')) +
              runtime.cards.act('readD', msg("Mark the read"), 'check', 'plain', s.read)
    const win =
      a === null
        ? ''
        : `<section class="appD ${m}">${runtime.cards.spacedRow(
            runtime.cards.rowGroup(icon(runtime.sections.appGlyphs[a]), '<b>' + runtime.sections.appNames[a] + '</b>'),
            runtime.cards.rowGroup(
              ...[
                ['min', 'minus', msg("Fold")],
                ['max', 'maximize', msg("Change the size")],
                ['close', 'close', msg("Close the window")],
              ].map(([key, ic, label]) =>
                runtime.cards.act(key, '', ic, 'tiny ghost', false, 'aria-label="' + label + '"'),
              ),
            ),
          )}${inner}</section>`
    return (
      runtime.cards.spacedRow(
        runtime.cards.sceneTabs('desk', [msg("Work"), msg("Personal")], s.d),
        runtime.cards.sceneTabs('snap', [msg("Left"), msg("Downtown"), msg("Right")], ['lhs', 'center', 'rhs'].indexOf(m)),
      ) +
      `<div class="deskD"><div class="wallD" style="filter:brightness(${s.brightness}%)">${base.art}</div><div class="appsD">${win}${s.menu ? `<div class="flyD">${drawAll(runtime.sections.appNames, (v, i) => runtime.cards.act('open:' + i, v, runtime.sections.appGlyphs[i]))}</div>` : ''}${s.tray ? `<div class="flyD trayD">${deviceSwitch('wifi', 'Wi-Fi', s.wifi)}${runtime.sections.rangeField(msg("Brightness"), s.brightness, '%', 25, 100, 'data-desklight')}${runtime.cards.rowGroup(icon('battery'), '82 %')}</div>` : ''}</div>${runtime.cards.spacedRow(runtime.cards.rowGroup(runtime.cards.act('menu', msg("Launch"), 'launcher', ''), ...runtime.sections.appNames.map((v, i) => runtime.cards.act('open:' + i, '', runtime.sections.appGlyphs[i], (i === a ? '' : 'plain ') + 'tiny', false, 'aria-label="' + v + '"'))), runtime.cards.act('tray', '12:45', s.wifi ? 'wifi' : 'offline', 'ghost', false, `aria-label="${msg("Quick setups")}"`))}</div>`
    )
  }
  function deviceSwitch(key: string, title: string, on: boolean, off = false) {
    return runtime.cards.spacedRow(
      title,
      runtime.cards.act(
        key,
        on ? msg("On.") : msg("Off."),
        'power',
        on ? '' : 'plain',
        off,
        'aria-pressed="' + on + '" aria-label="' + title + '"',
      ),
    )
  }
  runtime.scenes.actions.DesktopShell = (s, a, v) => {
    const i = s.d
    s.menu = a === 'menu' && !s.menu
    s.tray = (a === 'tray' && !s.tray) || ['wifi', 'brightness'].includes(a)
    if (a === 'desk') s.d = +v
    if (a === 'snap') s.mode[i] = ['lhs', 'center', 'rhs'][+v]
    if (a === 'open') s.opened[i] = +v
    if (a === 'file') s.entry = +v
    if (a === 'readD') s.read = true
    if (a === 'wifi') s.wifi = !s.wifi
    if (a === 'max') s.mode[i] = s.mode[i] === 'max' ? 'center' : 'max'
    if (a === 'min' || a === 'close') {
      s.opened[i] = null
      if (a === 'close') s.mode[i] = 'center'
    }
  }
  listen(scope, 'keydown', (e) => {
    if (specName() === 'DesktopShell' && e.key === 'Escape' && !popup.open) runtime.scenes.doLab('dismissD')
  })
  const salesStages = [msg("Request"), msg("Proposal"), msg("Treaty"), msg("Completed")]
  return { salesStages, deviceSwitch }
}
