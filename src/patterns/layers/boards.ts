import type { Runtime } from '../runtime'
import type { History, SceneStates } from '../model'
import { icon } from './surface'

export function createBoards(runtime: Runtime) {
  const { msg, drawAll, range, chip, txt, notify } = runtime.surface
  const boardTasks = [
    msg("Check the invoice"),
    msg("Agree on delivery"),
    msg("Connect the branch"),
    msg("Check the delay"),
    msg("Prepare a report"),
    msg("Order consumables"),
  ]
  const createHistory = () => ({ past: [], future: [] }),
    cloneState = <T>(v: T) => JSON.parse(JSON.stringify(v))
  function updateHistory<T>(s: History<T>, change: (values: T) => void) {
    s.past.push(cloneState(s.values))
    if (s.past.length > 80) s.past.shift()
    s.future = []
    change(s.values)
  }
  function navigateHistory<T>(s: History<T>, a: string) {
    const from = a === 'undo' ? s.past : s.future,
      other = a === 'undo' ? s.future : s.past
    if (from.length) {
      other.push(cloneState(s.values))
      s.values = from.pop()!
    }
  }
  const historyControls = (s: History<unknown>) =>
    runtime.cards.rowGroup(
      runtime.cards.act('undo', msg("Cancel"), 'undo', 'plain', !s.past.length),
      runtime.cards.act('redo', msg("Retry"), 'redo', 'plain', !s.future.length),
    )
  runtime.scenes.factories.ServiceBoard = () => ({ ...createHistory(), values: [0, 0, 1, 1, 2, 2] })
  const taskState = [msg("Queue"), msg("At work"), msg("Resolved")]
  runtime.scenes.renderers.ServiceBoard = (s) =>
    runtime.cards.spacedRow(historyControls(s), `<small>${msg("Drag the card or press the arrow")}</small>`) +
    `<div class="lanesL">${drawAll(taskState, (title, i) => {
      const ids = range(6).filter((k) => s.values[k] === i)
      return `<section class="queueL" data-dest="${i}">${runtime.cards.spacedRow('<h3>' + title + '</h3>', chip(ids.length + (i === 1 ? ` ${msg("from")} 3` : ''), i === 1 && ids.length === 3 ? 'warn' : 'neutral'))}${drawAll(ids, (k) => `<article draggable="true" data-move="${k}">${runtime.cards.ticket(182 + k, boardTasks[k], [msg("Anna"), msg("Igor"), msg("Olga")][k % 3], i === 2 ? msg("Done") : k + 1 + ` ${msg("h")}`, !k && i !== 2)}${runtime.cards.spacedRow(runtime.cards.act('move:' + k + ':' + (i - 1), '', 'left', 'plain tiny', !i, `aria-label="${msg("Return")} T-` + (182 + k) + '"'), icon('grip'), runtime.cards.act('move:' + k + ':' + (i + 1), '', 'right', 'plain tiny', i === 2, `aria-label="${msg("Next")} T-` + (182 + k) + '"'))}</article>`)}${!ids.length ? `<small>${msg("Move your application here")}</small>` : ''}</section>`
    })}</div>` +
    txt(
      msg("Last change"),
      s.past.length ? boardTasks[s.past.at(-1)!.findIndex((v, i) => v !== s.values[i])] : msg("The starting line"),
    )
  runtime.scenes.actions.ServiceBoard = (s, a, v, w) => {
    if (a === 'move') {
      if (+w < 0 || +w > 2 || s.values[+v] === +w) return false
      if (+w === 1 && s.values.filter((x) => x === 1).length >= 3) {
        notify(msg("Limit reached. Complete one of the active appeals."), false)
        return false
      }
      updateHistory(s, (values) => (values[+v] = +w))
    } else navigateHistory(s, a)
  }
  const rooms = [msg("Orion"), msg("Sphere"), msg("Atlas"), msg("Lighthouse")]
  runtime.scenes.factories.ResourcePlanner = () => ({
    room: 0,
    time: 3,
    len: 2,
    booked: [],
    busy: [
      [0, 1, 2, 6],
      [1, 4, 5, 8],
      [0, 2, 5, 7],
      [2, 3, 6, 7],
    ],
  })
  const isOccupied = (s: SceneStates["ResourcePlanner"], r: number, h: number) =>
    s.busy[r].includes(h) || s.booked.some(([k, a, len]) => k === r && h >= a && h < a + len)
  const hasConflict = (s: SceneStates["ResourcePlanner"]) => s.time + s.len > 9 || range(s.len).some(i => isOccupied(s, s.room, s.time + i))
  runtime.scenes.renderers.ResourcePlanner = (s) =>
    runtime.cards.panelBox(
      msg("Working day | 09:00 / 18:00"),
      runtime.objectExplorer.scrollableTable(
        [msg("Hall"), ...range(9).map((i) => runtime.cards.num2(i + 9) + ':00')],
        rooms.map((r, j) => [
          r,
          ...range(9).map((h) =>
            runtime.cards.toggleAction(
              'start:' + j + ':' + h,
              isOccupied(s, j, h) ? msg("Busy") : msg("Freebies."),
              s.room === j && h >= s.time && h < s.time + s.len,
              'bookingL ' + (isOccupied(s, j, h) ? 'busy' : ''),
              'aria-label="' +
                r +
                ' | ' +
                runtime.cards.num2(h + 9) +
                ':00 | ' +
                (isOccupied(s, j, h) ? msg("Busy") : msg("Available")) +
                '"',
            ),
          ),
        ]),
      ),
      runtime.cards.sceneTabs('len', [msg("1 h"), msg("2 h"), msg("3 h")], s.len - 1),
    ) +
    runtime.cards.panelBox(
      rooms[s.room],
      runtime.cards.spacedRow(
        runtime.cards.rowGroup(
          runtime.cards.num2(s.time + 9) + ':00 / ' + runtime.cards.num2(s.time + 9 + s.len) + ':00',
          hasConflict(s) ? chip(s.time + s.len > 9 ? msg("After 18:00") : msg("Crossing"), 'bad') : chip(msg("Available")),
        ),
        runtime.cards.act('book', msg("Book"), 'event', '', hasConflict(s)),
      ),
    ) +
    runtime.cards.panelBox(
      msg("My reservations"),
      s.booked.length
        ? drawAll(s.booked, ([k, h, l]) => txt(rooms[k], runtime.cards.num2(h + 9) + ':00 / ' + runtime.cards.num2(h + 9 + l) + ':00'))
        : msg("No bookings yet"),
      runtime.cards.act('release', msg("Take off the last one"), 'undo', 'plain', !s.booked.length),
    )
  runtime.scenes.actions.ResourcePlanner = (s, a, v, w) => {
    if (a === 'start') {
      s.room = +v
      s.time = +w
    }
    if (a === 'len') s.len = 1 + +v
    if (a === 'book' && !hasConflict(s)) s.booked.push([s.room, s.time, s.len])
    if (a === 'release') s.booked.pop()
  }
  const roles = [msg("Guest"), msg("Analyst"), msg("Operator"), msg("Owner")],
    rights = [msg("Viewing"), msg("Reports"), msg("Unloading"), msg("Change of change"), msg("Removal")],
    permissions = [msg("In the role"), msg("Permission"), msg("Prohibit")]
  return { roles, rights, permissions, createHistory, historyControls, navigateHistory, updateHistory, cloneState }
}
