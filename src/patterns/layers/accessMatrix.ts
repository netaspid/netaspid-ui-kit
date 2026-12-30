import type { Runtime } from '../runtime'

export function createAccessMatrix(runtime: Runtime) {
  const { msg, chip, drawAll, txt, notify } = runtime.surface
  runtime.scenes.factories.AccessMatrix = () => ({ base: Array(20).fill(0), settled: Array(20).fill(0), version: 1 })
  runtime.scenes.renderers.AccessMatrix = (s) => {
    const changes = s.base.map((v, i) => (v !== s.settled[i] ? i : -1)).filter((i) => i >= 0)
    return (
      runtime.cards.panelBox(
        msg("Access policy | v") + s.version,
        runtime.objectExplorer.scrollableTable(
          [msg("Action"), ...runtime.boards.roles],
          runtime.boards.rights.map((a, j) => [
            a,
            ...runtime.boards.roles.map((n, k) => {
              const i = j * 4 + k,
                v = s.base[i],
                allowed = v === 1 || (!v && j <= [0, 1, 3, 4][k])
              return runtime.cards.act(
                'right:' + i,
                runtime.boards.permissions[v],
                k === 3 ? 'lock' : allowed ? 'check' : 'ban',
                'grantL ' + (allowed ? 'yes' : 'no') + (changes.includes(i) ? ' dirty' : ''),
                k === 3,
                `aria-label="${n}, ${a}, ${runtime.boards.permissions[v]}, ${allowed ? msg("yes") : msg("no")}"`,
              )
            }),
          ]),
        ) +
          runtime.cards.rowGroup(
            chip(msg("Access is available"), 'good', 'check'),
            chip(msg("Access denied"), 'bad', 'ban'),
            chip(msg("The owner is protected"), 'neutral', 'lock'),
          ),
      ) +
      runtime.cards.panelBox(
        `${msg("Changes in changes")} | ` + changes.length,
        drawAll(changes, (i) =>
          txt(
            runtime.boards.roles[i % 4] + ' | ' + runtime.boards.rights[Math.floor(i / 4)],
            runtime.boards.permissions[s.settled[i]] + ' → ' + runtime.boards.permissions[s.base[i]],
          ),
        ) || msg("The draft coincides with the current version"),
        runtime.cards.rowGroup(
          runtime.cards.act('cancel', msg("Cancel"), '', 'plain', !changes.length),
          runtime.cards.act('apply', msg("Apply"), 'check', '', !changes.length),
        ),
      )
    )
  }
  runtime.scenes.actions.AccessMatrix = (s, a, v) => {
    if (a === 'right' && +v % 4 !== 3) s.base[+v] = (s.base[+v] + 1) % 3
    if (a === 'cancel') s.base = s.settled.slice()
    if (a === 'apply') {
      s.settled = s.base.slice()
      s.version++
      notify(msg("Matrix updated"))
    }
  }

  const stages = [msg("Assembly"), msg("Tests"), msg("Analysis"), msg("Packaging"), msg("Release")],
    dependencies = [[], [0], [0], [1, 2], [3]]
  return { dependencies, stages }
}
