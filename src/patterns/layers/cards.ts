import type { Runtime } from '../runtime'
import type { Child } from '../model'
import { icon } from './surface'

export function createCards(runtime: Runtime) {
  const { drawAll, msg, colors, chip, range, txt, bar, linkTo, products } = runtime.surface
  const cell = (label: Child, val: Child, hint = '', ic = '') =>
    `<div class="statCell"><span>${ic ? icon(ic) : ''}${label}</span><strong>${val}</strong>${hint ? `<small>${hint}</small>` : ''}</div>`
  const num2 = (i: number) => String(i).padStart(2, '0')
  const rowGroup = (...a: Child[]) => '<div class="labRow">' + a.join('') + '</div>'
  const spacedRow = (...a: Child[]) => '<div class="labRow apart">' + a.join('') + '</div>'
  const statistics = (...a: Child[]) => '<div class="statList">' + a.join('') + '</div>'
  const panelBox = (title: Child, body: string, extra = '') =>
    `<section class="labBox">${title ? spacedRow('<h3>' + title + '</h3>', extra) : ''}${body}</section>`
  const act = (key: string, text: string, ic = '', kind = 'plain', off = false, extra = '') =>
    `<button type="button" class="uBtn ${kind}" data-lab="${key}" ${off ? 'disabled' : ''} ${extra}>${ic ? icon(ic) : ''}${text}</button>`
  const toggleAction = (key: string, label: string, on: boolean, cl = '', attrs = '') =>
    `<button type="button" ${attrs} class="${cl}" aria-pressed="${!!on}" data-lab="${key}">${label}</button>`
  const sceneTabs = (key: string, labels: string[], v: number) =>
    '<div class="labTabs">' + drawAll(labels, (m, i) => toggleAction(key + ':' + i, m, i === v)) + '</div>'
  const tape = (items: [string, number, string][]) =>
    `<div class="labTape">${drawAll(items, ([name, v, color]) => `<i style="flex:${v};background:${color}" title="${name} | ${v}"></i>`)}</div>${runtime.graphics.legend(
      items.map(([name, v]) => name + ' ' + v),
      items.map((a) => a[2]),
    )}`
  const volumeTape = (a: number, b: number, c: number) =>
    tape([
      [msg("Data"), a, colors[0]],
      [msg("Reserve"), b, colors[1]],
      [msg("Available"), c, 'var(--lineC)'],
    ])
  const pathSet = (a: boolean, b: boolean) =>
    ['A', 'B']
      .map((l, k) =>
        spacedRow(
          rowGroup(icon('server'), `${msg("Node")} ` + l, icon('right'), icon('sas')),
          [a, b][k] ? chip(msg("12 Gbit/s")) : chip(msg("No way"), 'bad', 'path-off'),
        ),
      )
      .join('')
  const sensors = () =>
    statistics(
      cell(msg("Power"), '2 / 2', msg("PSU A + B"), 'psu'),
      cell(msg("Cooling"), '4 / 4', msg("4,120 rpm"), 'fan'),
      cell(msg("Entrance"), '23 °C', msg("Normal"), 'temperature'),
    )
  const ticket = (k: number, name: string, person: string, time: string, urgent: boolean) =>
    `<div class="ticketL">${spacedRow('<small>T-' + k + '</small>', chip(time, urgent ? 'warn' : 'neutral', 'timer'))}<b>${name}</b>${rowGroup(icon('user'), person)}</div>`
  const bookingHours = (busy: number[], sel = -1) =>
    `<div class="miniLane">${drawAll(range(9), (i) => `<span class="${busy.includes(i) ? 'busy' : ''} ${i === sel ? 'chosen' : ''}">${9 + i}</span>`)}</div>`
  function fragment(n: string): string {
    const samples: Record<string, () => string> = {
      MetricToken: () =>
        statistics(
          cell(msg("Delay p99"), msg("0,82 ms"), msg("−0,14 half-hour"), 'activity'),
          cell(msg("Peak"), msg("1,12 ms"), '13:25', 'trend-up'),
        ),
      CapacitySegments: () => spacedRow(`<b>${msg("Busy")} 70 %</b>`, msg("80 TiB")) + volumeTape(48, 8, 24),
      PathMatrix: () => pathSet(true, false),
      SensorBank: sensors,
      SlotMatrix: () =>
        `<div class="miniCells">${drawAll(range(18), (i) => `<span class="${[1, 9, 10, 12].includes(i) ? 'vacant' : ''}">${'ABC'[Math.floor(i / 6)] + ((i % 6) + 1)}</span>`)}</div>` +
        runtime.graphics.legend([msg("Busy"), msg("Empty")], [colors[0], 'var(--line)']),
      CompareTable: () =>
        runtime.equipment.utable(
          ['', 'NVMe-A', 'SSD-B', 'Δ'],
          [
            [msg("TiB"), '48', '32', '+16'],
            [msg("Tomov"), '9', '6', '+3'],
            [msg("Discs"), '12', '12', '0'],
          ],
        ),
      PropertyGrid: () => txt(msg("Controller"), 'B') + txt(msg("Serial №"), 'KTA-204-17') + txt('FC', msg("32 Gbit/s")),
      RelationMap: () =>
        rowGroup(icon('pool'), '01', icon('right'), icon('volume'), '02', icon('right'), icon('server'), 'DB'),
      EventRibbon: () =>
        spacedRow('09:00', '15:00') +
        tape([
          [msg("Norma, h"), 4, colors[1]],
          [msg("Failure, h"), 1, 'var(--warnP)'],
          [msg("No data, h"), 1, 'var(--line)'],
        ]),
      ActivityFeed: () =>
        txt(msg("13:47 | Igor"), msg("Apply")) +
        txt(msg("12:33 | Anna"), msg("At work")) +
        txt(msg("12:04 | Igor"), msg("Created")),
      ChangeSet: () =>
        spacedRow(`<b>${msg("Changes in changes")}</b>`, chip(msg("2 field"), 'neutral')) +
        txt(msg("Remarks"), '2 → 3') +
        txt(msg("Limit"), msg("4 → 8 TB")),
      PermissionCell: () => txt(msg("Analyst"), chip(msg("Reading"), 'good', 'check')) + txt(msg("Reports"), msg("From the group")),
      QueueCard: () => ticket(182, msg("Delivery check"), msg("Anna"), msg("It’s left 2 h"), true),
      BookingLane: () => txt(msg("Negotiating 02"), msg("10 to 12 h")) + bookingHours([1, 2]),
      StepGraph: () =>
        rowGroup(chip(msg("Assembly")), icon('right'), chip(msg("Test"), 'bad'), icon('right'), chip(msg("Release"), 'neutral')),
      ProductPrice: () =>
        txt(msg("Cable DAC"), msg("12 pcs.")) +
        rowGroup('<strong>2 400 ₽</strong>', '<s>2 900 ₽</s>', chip('−17 %', 'good')),
      ItemStepper: () =>
        `<div class="labRow" data-qty="3">${act('step:-1', '', 'minus', 'plain tiny', false, `aria-label="${msg("Decrease")}"`)}<output>3 ${msg("from")} 8 ${msg("pcs")}.</output>${act('step:1', '', 'plus', 'plain tiny', false, `aria-label="${msg("Increase")}"`)}</div>`,
      ApprovalCard: () =>
        txt(msg("Editorial review"), '1 / 2') +
        bar(50) +
        spacedRow(chip(msg("Igor"), 'good', 'check'), chip(msg("Anna"), 'warn', 'clock')),
      ReviewThread: () =>
        `<div class="labQuote">${msg("Duration of delivery")}</div>` +
        txt(msg("Anna"), '12:03') +
        msg("Clarify, are the weekends considered?."),
      MultiFacet: () =>
        txt(msg("Region"), msg("Centre | 12")) + txt(msg("Warehouse"), msg("East | 4")) + txt(msg("Available"), chip(msg("3 position"))),
    }
    return '<div class="patternL">' + samples[n]() + '</div>'
  }
  function related(names: string[], title: string) {
    return names?.length
      ? `<div class="relL"><b>${title}</b>${drawAll(names.slice(0, 8), (n) => `<a href="${linkTo('item-' + n)}">${products[n].title}${icon('chevron-right')}</a>`)}</div>`
      : ''
  }
  return { fragment, spacedRow, volumeTape, num2, panelBox, statistics, cell, act, sceneTabs, toggleAction, pathSet, rowGroup, sensors, ticket, tape }
}
