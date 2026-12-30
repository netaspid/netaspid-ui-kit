import type { Runtime } from '../runtime'
import { icon } from './surface'

export function createPipelineMonitor(runtime: Runtime) {
  const { chip, msg, bar, txt } = runtime.surface
  runtime.scenes.factories.PipelineMonitor = () => ({
    id: 1,
    done: [true, false, true, false, false],
    attempts: [1, 1, 1, 0, 0],
  })
  runtime.scenes.renderers.PipelineMonitor = (s) => {
    const i = s.id,
      ready = (k: number) => runtime.accessMatrix.dependencies[k].every((p: number) => s.done[p]),
      status = (k: number) =>
        s.done[k]
          ? chip(msg("Done"))
          : k === 1
            ? chip(msg("Mistake"), 'bad')
            : ready(k)
              ? chip(msg("To launch"), 'neutral')
              : chip(msg("Waiting"), 'warn')
    const node = (k: number) => runtime.cards.toggleAction('select:' + k, `<b>${runtime.accessMatrix.stages[k]}</b>${status(k)}`, i === k, 'jobL')
    return (
      runtime.cards.panelBox(
        msg("Assembly №184"),
        `<div class="labScroll"><div class="jobsL">${node(0)}${icon('right')}<div>${node(1)}${node(2)}</div>${icon('right')}${node(3)}${icon('right')}${node(4)}</div></div>` +
          bar(s.done.filter(Boolean).length * 20),
        chip(s.done.filter(Boolean).length + ' / 5', 'neutral'),
      ) +
      runtime.cards.panelBox(
        runtime.accessMatrix.stages[i],
        txt(msg("Depends on"), runtime.accessMatrix.dependencies[i].map((k) => runtime.accessMatrix.stages[k]).join(', ') || ' / ') +
          txt(msg("Attempts"), s.attempts[i]) +
          `<pre class="logL">${[msg("Compilation completed | 41 s"), s.done[i] ? msg("Re-checking | 64 from 64 successfully") : msg("63 from 64 | the waiting time for the stand has expired"), msg("No mistakes | 11 s"), s.done[i] ? msg("Archives collected | 28 MB") : ready(i) ? msg("Checks passed") : msg("Not all checks passed"), s.done[i] ? msg("Version ready for release") : ready(i) ? msg("Archive ready for release") : msg("Waiting for packing")][i]}</pre>`,
        runtime.cards.act('run', i === 1 ? msg("Retry") : msg("Perform"), 'play', '', !ready(i) || s.done[i]),
      )
    )
  }
  runtime.scenes.actions.PipelineMonitor = (s, a, v) => {
    if (a === 'select') s.id = +v
    else if (!s.done[s.id] && runtime.accessMatrix.dependencies[s.id].every((i) => s.done[i])) {
      s.done[s.id] = true
      s.attempts[s.id]++
      if (s.id < 4) s.id = Math.max(s.id + 1, 3)
    }
  }
  const sections = [
    msg("Orders before 15:00 delivery service on the same working day."),
    msg("Delivery in the city takes two days. The notification will come to the specified number."),
    msg("If the address has changed, contact the dispatcher before transferring the cargo to the courier."),
  ]
  return { sections }
}
